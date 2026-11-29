"use server";

/**
 * Partner portal: sign in, forgot password, new password, sign out.
 *
 * Partner accounts live in the CRM (Website -> Partner requests): the team
 * generates each partner's password there. Every action is rate-limited per
 * hashed IP and per email and validates input with inline field errors.
 */
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash } from "node:crypto";
import { z } from "zod";
import { UNKNOWN_IP, clientIpFrom, hashIp, rateLimit } from "@/features/rfq/rate-limit";
import { isCrmLeadsConfigured, sendLeadToCrm } from "@/features/enquiry/crm";
import { isEmailConfigured, sendEnquiryNotification } from "@/features/enquiry/email";
import { COMPANY, LOGIN_HREF, SITE_URL } from "@/lib/company";
import { crmPartnerForgot, crmPartnerLogin, crmPartnerReset, endPartnerSession, isPartnerPortalConfigured, startPartnerSession } from "./session";

export type AuthState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors?: Partial<Record<"email" | "password" | "confirm", string>>; email?: string }
  | { status: "success"; message: string };

const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address, like name@agency.com.").max(320);
const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password.").max(200),
});

const emailKey = (email: string) => createHash("sha256").update(`partner:${email}`).digest("hex").slice(0, 32);

/** Both the visitor's IP and the account's email are limited, so neither can be hammered. */
async function limited(name: "auth" | "reset", email: string) {
  // The CRM also locks an account after 8 wrong passwords; this stops floods before they reach it.
  const ip = clientIpFrom(await headers());
  const byIp = ip === UNKNOWN_IP ? { allowed: true, retryAfterSeconds: 0 } : rateLimit(name, hashIp(ip));
  const byEmail = rateLimit(name, emailKey(email));
  if (byIp.allowed && byEmail.allowed) return null;
  const minutes = Math.max(1, Math.ceil(Math.max(byIp.retryAfterSeconds, byEmail.retryAfterSeconds) / 60));
  return `Too many attempts. Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`;
}

export async function partnerSignIn(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "");
  const parsed = loginSchema.safeParse({ email, password: String(formData.get("password") ?? "") });
  if (!parsed.success) {
    const fieldErrors: Partial<Record<"email" | "password", string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as "email" | "password";
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", fieldErrors, email };
  }

  const blocked = await limited("auth", parsed.data.email);
  if (blocked) return { status: "error", message: blocked, email };

  if (!isPartnerPortalConfigured()) {
    return {
      status: "error",
      message: `The online partner portal is opening soon. Until then, your rates, files and documents come from your ops contact or ${COMPANY.email.b2b}.`,
      email,
    };
  }

  const r = await crmPartnerLogin(parsed.data.email, parsed.data.password);
  if (!r.ok) {
    if (r.reason === "PENDING")
      return {
        status: "error",
        message: "Thank you, your partner request is being reviewed. We send your password by email once your account is approved, usually within one working day.",
        email,
      };
    if (r.reason === "DISABLED") return { status: "error", message: `This partner account is not active. Please contact ${COMPANY.email.b2b}.`, email };
    if (r.code === "RATE_LIMITED") return { status: "error", message: r.message ?? "Too many attempts. Please try again later.", email };
    if (r.status === 401) return { status: "error", message: "The email or password is not correct.", fieldErrors: { password: "Check your password, or use “Forgot password?”." }, email };
    return { status: "error", message: `We could not sign you in right now. Please try again in a minute or write to ${COMPANY.email.b2b}.`, email };
  }

  await startPartnerSession(r.data.partner, formData.get("remember") === "on");
  redirect("/partner");
}

export async function partnerSignOut() {
  await endPartnerSession();
  redirect(LOGIN_HREF);
}

/** Choose a new password from the emailed link (/partner-login/new-password?token=). */
export async function setNewPassword(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const token = String(formData.get("token") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 10) return { status: "error", fieldErrors: { password: "Use at least 10 characters." } };
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) return { status: "error", fieldErrors: { password: "Use letters and at least one number." } };
  if (password !== confirm) return { status: "error", fieldErrors: { confirm: "The two passwords are not the same." } };
  if (!/^[A-Za-z0-9_-]{20,200}$/.test(token)) return { status: "error", message: "This link is not valid. Ask for a new one below." };

  const ip = clientIpFrom(await headers());
  if (ip !== UNKNOWN_IP && !rateLimit("reset", hashIp(ip)).allowed) return { status: "error", message: "Too many attempts. Please try again in a few minutes." };

  const r = await crmPartnerReset(token, password);
  if (r.ok) return { status: "success", message: "Your new password is saved. You can sign in with it now." };
  if (r.status === 422) return { status: "error", message: r.message ?? "This link has expired or was already used. Ask for a new one below." };
  return { status: "error", message: `We could not save your password right now. Please try again in a minute or write to ${COMPANY.email.b2b}.` };
}

/**
 * "Forgot password". Always answers the same way whether or not the email
 * belongs to a partner, so the form cannot be used to discover accounts.
 * The CRM emails a one-hour link and flags the request in Partner requests.
 * Without the CRM, the request goes to the B2B team by email.
 */
export async function requestPasswordReset(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = emailSchema.safeParse(String(formData.get("email") ?? ""));
  if (!parsed.success) return { status: "error", fieldErrors: { email: parsed.error.issues[0]?.message ?? "Enter a valid email address." } };
  const email = parsed.data;

  const blocked = await limited("reset", email);
  if (blocked) return { status: "error", message: blocked, email };

  const done: AuthState = {
    status: "success",
    message: "If this email belongs to a partner account, we have sent a link to choose a new password. It works for one hour. Check your spam folder if you do not see it within a few minutes.",
  };

  // Honeypot: bots get the same answer and nothing is sent.
  if (String(formData.get("website_url") ?? "") !== "") return done;

  if (isPartnerPortalConfigured()) {
    const r = await crmPartnerForgot(email);
    if (r.ok) return done;
  }

  // Fallback (CRM unreachable): the B2B team gets the request and replies by hand.
  const message = "Partner portal: password reset requested from the website. Please check the account and reply to the partner.";
  try {
    if (isCrmLeadsConfigured()) {
      const result = await sendLeadToCrm({
        formType: "CONTACT",
        name: email.split("@")[0]!.slice(0, 120).padEnd(2, "-"),
        email,
        message,
        pageUrl: `${SITE_URL}/partner-login/reset`,
        consent: true,
        captchaToken: "",
        visitorIp: clientIpFrom(await headers()),
      });
      if (result.status === "created") return done;
    }
    if (isEmailConfigured()) await sendEnquiryNotification("partner", "RESET", { email, message }, "/partner-login/reset");
    else console.error("Password reset request: neither the CRM nor SMTP is configured");
  } catch (error) {
    console.error("Password reset request failed", error);
  }
  return done;
}
