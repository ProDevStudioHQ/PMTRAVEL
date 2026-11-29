import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Compass, FileText, KeyRound, LogOut, Mail, Map, MessageCircle, Send } from "lucide-react";
import { buttonClasses } from "@/components/Button";
import { Section } from "@/components/Section";
import { partnerSignOut } from "@/features/partner/actions";
import { currentPartner } from "@/features/partner/session";
import { COMPANY, LOGIN_HREF } from "@/lib/company";

export const metadata: Metadata = { title: "Partner area", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const TILES = [
  { href: "/request-a-quote", icon: Send, title: "Request a quote", text: "Dates, pax and hotel level: a costed proposal at net rates within 24 hours." },
  { href: "/tours", icon: Map, title: "Tours", text: "Private and group circuits across Morocco, ready to white-label." },
  { href: "/experiences", icon: Compass, title: "Experiences", text: "Luxury, desert, adventure and culinary experiences to add to any trip." },
] as const;

/** The partner's home after signing in. Accounts come from the CRM (Website -> Partner requests). */
export default async function PartnerHomePage() {
  const partner = await currentPartner();
  if (!partner) redirect(LOGIN_HREF);
  const hello = partner.contactName || partner.company || partner.email;

  return (
    <>
      <section className="on-dark surface-deep zellige-bg bg-navy pt-36 pb-14 text-sand">
        <div className="mx-auto flex max-w-site flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <div>
            <p className="text-xs font-medium tracking-[0.15em] text-gold uppercase">Partner area</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight font-medium">Welcome, {hello}</h1>
            <p className="mt-2 text-sand/80">
              {partner.company}
              {partner.country ? ` · ${partner.country}` : ""} · {partner.email}
            </p>
          </div>
          <form action={partnerSignOut}>
            <button type="submit" className={buttonClasses("secondary", "dark")}>
              <LogOut aria-hidden="true" size={18} />
              <span>Sign out</span>
            </button>
          </form>
        </div>
      </section>

      <Section tone="sand">
        <ul className="grid gap-5 md:grid-cols-3">
          {TILES.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="pro-card group flex h-full flex-col rounded-2xl border border-line bg-ivory p-6 transition-colors hover:border-terracotta">
                <span className="grid size-12 place-items-center rounded-xl bg-terracotta-600/10 text-terracotta">
                  <t.icon aria-hidden="true" size={22} strokeWidth={1.75} />
                </span>
                <span className="mt-5 font-display text-xl font-semibold text-ink">{t.title}</span>
                <span className="mt-2 flex-1 text-[0.9375rem] text-muted">{t.text}</span>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta-700">
                  Open <ArrowRight aria-hidden="true" size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-ivory p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
              <FileText aria-hidden="true" size={20} className="text-terracotta" /> Your B2B team
            </h2>
            <p className="mt-2 text-[0.9375rem] text-muted">Net rates, proposals, confirmations and vouchers come from your ops contact.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${COMPANY.email.b2b}`} className={buttonClasses("primary", "light")}>
                <Mail aria-hidden="true" size={18} />
                <span>{COMPANY.email.b2b}</span>
              </a>
              <a href={COMPANY.whatsapp.url} target="_blank" rel="noopener" className={buttonClasses("whatsapp", "light")}>
                <MessageCircle aria-hidden="true" size={18} />
                <span>WhatsApp {COMPANY.phone.mobile.display}</span>
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-ivory p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-ink">
              <KeyRound aria-hidden="true" size={20} className="text-terracotta" /> Your password
            </h2>
            <p className="mt-2 text-[0.9375rem] text-muted">Choose your own password: we email you a secure link that works for one hour.</p>
            <Link href="/partner-login/reset" className={`${buttonClasses("secondary", "light")} mt-5`}>
              <KeyRound aria-hidden="true" size={18} />
              <span>Change my password</span>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
