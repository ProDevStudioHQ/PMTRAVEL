"use client";

/**
 * Client Components: the partner sign-in and password-reset cards.
 * Inline errors are tied to their fields (aria-invalid + aria-describedby);
 * the gold submit button shows a spinner and is disabled while pending.
 */
import Link from "next/link";
import { useActionState, useId, useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";
import { partnerSignIn, requestPasswordReset, setNewPassword, type AuthState } from "@/features/partner/actions";
import { LOGIN_HREF, PARTNER_HREF } from "@/lib/company";

const initial: AuthState = { status: "idle" };

const input =
  "min-h-12 w-full rounded-xl border bg-white px-4 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-navy focus:ring-2 focus:ring-gold/40 focus:outline-none";

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending || undefined}
      className="shine inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 text-[0.9375rem] font-semibold text-navy transition-colors hover:bg-[color-mix(in_srgb,var(--color-gold)_85%,white)] disabled:cursor-wait disabled:opacity-80"
    >
      {pending ? <Loader2 aria-hidden="true" size={18} className="animate-spin" /> : null}
      {pending ? pendingLabel : label}
    </button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-terracotta-700">
      <AlertCircle aria-hidden="true" size={15} />
      {message}
    </p>
  );
}

function FormAlert({ state }: { state: AuthState }) {
  if (state.status === "error" && state.message)
    return (
      <div role="alert" className="flex gap-3 rounded-xl border border-terracotta/40 bg-terracotta/5 p-4 text-sm text-ink">
        <AlertCircle aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-terracotta-700" />
        {state.message}
      </div>
    );
  if (state.status === "success")
    return (
      <div role="status" className="flex gap-3 rounded-xl border border-zellige/30 bg-zellige/5 p-4 text-sm text-ink">
        <CheckCircle2 aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-zellige" />
        {state.message}
      </div>
    );
  return null;
}

export function SignInForm() {
  const id = useId();
  const [state, action] = useActionState(partnerSignIn, initial);
  const [show, setShow] = useState(false);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const email = state.status === "error" ? state.email : undefined;

  return (
    <form action={action} noValidate className="space-y-5">
      <FormAlert state={state} />
      <div>
        <label htmlFor={`${id}-email`} className="block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={email}
          key={email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          className={`${input} mt-2 ${errors.email ? "border-terracotta-600" : "border-line"}`}
          placeholder="name@agency.com"
        />
        <FieldError id={`${id}-email-error`} message={errors.email} />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor={`${id}-password`} className="block text-sm font-medium text-ink">
            Password
          </label>
          <Link href="/partner-login/reset" className="text-sm font-medium text-terracotta-700 underline-offset-4 hover:underline">
            Forgot password?
          </Link>
        </div>
        <div className="relative mt-2">
          <input
            id={`${id}-password`}
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            required
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? `${id}-password-error` : undefined}
            className={`${input} pr-12 ${errors.password ? "border-terracotta-600" : "border-line"}`}
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-pressed={show}
            aria-controls={`${id}-password`}
            className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:text-ink"
          >
            {show ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
            <span className="sr-only">{show ? "Hide password" : "Show password"}</span>
          </button>
        </div>
        <FieldError id={`${id}-password-error`} message={errors.password} />
      </div>

      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink">
        <input type="checkbox" name="remember" className="size-5 rounded border-line accent-navy" />
        Remember me on this device
      </label>

      <SubmitButton label="Sign in" pendingLabel="Signing in…" />

      <p className="text-center text-sm text-muted">
        Not a partner yet?{" "}
        <Link href={`${PARTNER_HREF}#apply`} className="font-semibold text-terracotta-700 underline underline-offset-4">
          Apply
        </Link>
      </p>
    </form>
  );
}

export function ResetForm() {
  const id = useId();
  const [state, action] = useActionState(requestPasswordReset, initial);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  if (state.status === "success")
    return (
      <div className="space-y-6">
        <FormAlert state={state} />
        <Link href="/partner-login" className="inline-flex min-h-11 items-center text-sm font-semibold text-terracotta-700 underline underline-offset-4">
          Back to sign in
        </Link>
      </div>
    );

  return (
    <form action={action} noValidate className="space-y-5">
      <FormAlert state={state} />
      {/* Honeypot, hidden from people and screen readers. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Website <input type="text" name="website_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="block text-sm font-medium text-ink">
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.status === "error" ? state.email : undefined}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          className={`${input} mt-2 ${errors.email ? "border-terracotta-600" : "border-line"}`}
          placeholder="name@agency.com"
        />
        <FieldError id={`${id}-email-error`} message={errors.email} />
      </div>
      <SubmitButton label="Send reset instructions" pendingLabel="Sending…" />
      <p className="text-center text-sm text-muted">
        Remembered it?{" "}
        <Link href="/partner-login" className="font-semibold text-terracotta-700 underline underline-offset-4">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}

/** Password field with show / hide, used twice on the new-password form. */
function PasswordInput({ id, name, label, error, autoComplete, hint }: { id: string; name: string; label: string; error?: string; autoComplete: string; hint?: string }) {
  const [show, setShow] = useState(false);
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          required
          minLength={10}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${input} pr-12 ${error ? "border-terracotta-600" : "border-line"}`}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-pressed={show}
          aria-controls={id}
          className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:text-ink"
        >
          {show ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
          <span className="sr-only">{show ? "Hide password" : "Show password"}</span>
        </button>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/** From the emailed link: choose a new password (twice). */
export function NewPasswordForm({ token }: { token: string }) {
  const id = useId();
  const [state, action] = useActionState(setNewPassword, initial);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  if (state.status === "success")
    return (
      <div className="space-y-6">
        <FormAlert state={state} />
        <Link
          href={LOGIN_HREF}
          className="shine inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gold px-6 text-[0.9375rem] font-semibold text-navy"
        >
          Sign in
        </Link>
      </div>
    );

  return (
    <form action={action} noValidate className="space-y-5">
      <FormAlert state={state} />
      <input type="hidden" name="token" value={token} />
      <PasswordInput
        id={`${id}-password`}
        name="password"
        label="New password"
        autoComplete="new-password"
        error={errors.password}
        hint="At least 10 characters, with letters and a number."
      />
      <PasswordInput id={`${id}-confirm`} name="confirm" label="Repeat the new password" autoComplete="new-password" error={errors.confirm} />
      <SubmitButton label="Save my new password" pendingLabel="Saving…" />
      <p className="text-center text-sm text-muted">
        Link expired?{" "}
        <Link href="/partner-login/reset" className="font-semibold text-terracotta-700 underline underline-offset-4">
          Ask for a new one
        </Link>
      </p>
    </form>
  );
}

