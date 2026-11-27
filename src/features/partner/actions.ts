"use server";

/**
 * Partner portal: sign in and password reset requests.
 *
 * The portal backend (partner accounts, sessions, reset tokens) does not
 * exist yet, so sign-in never pretends to authenticate. Both actions are
 * rate-limited per hashed IP and per email, validate input with inline field
 * errors, and are ready to call a real auth API: replace the marked block in
 * each with that call.
 */
import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { z } from "zod";
import { UNKNOWN_IP, clientIpFrom, hashIp, rateLimit } from "@/features/rfq/rate-limit";
import { isCrmLeadsConfigured, sendLeadToCrm } from "@/features/enquiry/crm";
import { isEmailConfigured, sendEnquiryNotification } from "@/features/enquiry/email";
import { COMPANY, SITE_URL } from "@/lib/company";

export type AuthState =
  | { status: "idle" }
  | { status: "error"; message?: string; fieldErrors?: Partial<Record<"email" | "password", string>>; email?: string }
  | { status: "success"; message: string };

const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address, like name@agency.com.").max(320);
const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password.").max(200),
});

const emailKey = (email: string) => createHash("sha256").update(`partner:${email}`).digest("hex").slice(0, 32);

/** Both the visitor's IP and the account's email are limited, so neither can be hammered. */
async function limited(name: "auth" | "reset", email: string) {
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

  // --- Replace with the partner portal's auth call when it exists. ---
  return {
    status: "error",
    message: `The online partner portal is opening soon. Until then, your rates, files and documents come from your ops contact or ${COMPANY.email.b2b}.`,
    email,
  };
}

/**
 * Password reset request. Always answers the same way whether or not the
 * email belongs to a partner, so the form cannot be used to discover accounts.
 * Until the portal can send reset links itself, the request goes to the B2B
 * team (CRM lead, else email), who reply to the partner directly.
 */
export async function requestPasswordReset(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = emailSchema.safeParse(String(formData.get("email") ?? ""));
  if (!parsed.success) return { status: "error", fieldErrors: { email: parsed.error.issues[0]?.message ?? "Enter a valid email address." } };
  const email = parsed.data;

  const blocked = await limited("reset", email);
  if (blocked) return { status: "error", message: blocked, email };

  const done: AuthState = {
    status: "success",
    message: "If this email belongs to a partner account, you will receive instructions to reset your password within one working day.",
  };

  // Honeypot: bots get the same answer and nothing is sent.
  if (String(formData.get("website_url") ?? "") !== "") return done;

  // --- Replace with the partner portal's reset-link call when it exists. ---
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
