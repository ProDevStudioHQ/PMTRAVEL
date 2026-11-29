import "server-only";
/**
 * Partner portal: talks to the CRM (accounts live there) and keeps the signed-in
 * partner in a signed, httpOnly cookie. Passwords never touch the website's
 * storage: they go straight to the CRM, which only keeps a bcrypt hash.
 */
import { cookies } from "next/headers";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export type Partner = { id: string; email: string; company: string; contactName: string | null; country: string | null };

const COOKIE = "pm_partner";
const SHORT_HOURS = 12;
const REMEMBER_DAYS = 30;

const base = () => (process.env.CRM_API_URL ?? "").trim().replace(/\/+$/, "");
export const isPartnerPortalConfigured = () => Boolean(base() && process.env.CRM_LEADS_KEY);

/** PARTNER_SESSION_SECRET if set, else derived from the CRM key (no extra setup needed). */
function secret(): string {
  const own = process.env.PARTNER_SESSION_SECRET?.trim();
  if (own) return own;
  return createHash("sha256").update(`pm-partner-session:${process.env.CRM_LEADS_KEY ?? ""}`).digest("hex");
}

const sign = (payload: string) => createHmac("sha256", secret()).update(payload).digest("base64url");

type CrmReply<T> = { ok: true; status: number; data: T } | { ok: false; status: number; code?: string; message?: string; reason?: string };

async function crm<T>(path: string, init: { method: "GET" | "POST"; body?: unknown }): Promise<CrmReply<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(`${base()}${path}`, {
      method: init.method,
      headers: { "Content-Type": "application/json", Accept: "application/json", "x-api-key": process.env.CRM_LEADS_KEY ?? "" },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      cache: "no-store",
      signal: controller.signal,
    });
    const json = (await res.json().catch(() => ({}))) as { error?: { code?: string; message?: string; fields?: Record<string, string> } } & T;
    if (res.ok) return { ok: true, status: res.status, data: json };
    return { ok: false, status: res.status, code: json.error?.code, message: json.error?.message, reason: json.error?.fields?.reason };
  } catch (error) {
    console.error(`[partner] CRM ${path} failed`, error);
    return { ok: false, status: 0 };
  } finally {
    clearTimeout(timer);
  }
}

export const crmPartnerLogin = (email: string, password: string) => crm<{ partner: Partner }>("/partners/login", { method: "POST", body: { email, password } });
export const crmPartnerForgot = (email: string) => crm<{ message: string }>("/partners/forgot", { method: "POST", body: { email } });
export const crmPartnerReset = (token: string, password: string) => crm<{ email: string }>("/partners/reset", { method: "POST", body: { token, password } });

export async function startPartnerSession(partner: Partner, remember: boolean) {
  const exp = Date.now() + (remember ? REMEMBER_DAYS * 86_400_000 : SHORT_HOURS * 3_600_000);
  const payload = Buffer.from(JSON.stringify({ id: partner.id, exp })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    ...(remember ? { maxAge: REMEMBER_DAYS * 86_400 } : {}),
  });
}

export async function endPartnerSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in partner, re-checked with the CRM so a disabled account is out at once. */
export async function currentPartner(): Promise<Partner | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw || !isPartnerPortalConfigured()) return null;
  const [payload, mac] = raw.split(".");
  if (!payload || !mac) return null;
  const expected = sign(payload);
  if (mac.length !== expected.length || !timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  let id: string;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { id?: string; exp?: number };
    if (!data.id || !data.exp || data.exp < Date.now()) return null;
    id = data.id;
  } catch {
    return null;
  }
  const r = await crm<{ partner: Partner }>(`/partners/me?id=${encodeURIComponent(id)}`, { method: "GET" });
  return r.ok ? r.data.partner : null;
}
