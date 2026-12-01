"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { sendContact, type ContactResult } from "@/app/actions/contact";
import { site } from "@/lib/data";
import { ArrowRight, pillButton } from "./PageHeader";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const topics = ["Full-time role", "Freelance project", "Just saying hi"] as const;
const FAILURE = "Sorry, your message couldn’t be sent. Please try again in a moment.";
// Keep "Sending…" on screen long enough to read.
const MIN_SENDING_MS = 600;

const field =
  "min-h-12 w-full rounded-xl border bg-panel px-4 py-3 text-[16px] text-text-primary placeholder:text-text-secondary/70 focus:border-accent-text focus:outline-none";

/** Design (canvas "Contacts"): topic chips, name, email, company, message, then a sent state. */
export function ContactForm() {
  const [topic, setTopic] = useState<(typeof topics)[number]>(topics[0]);
  const [step, setStep] = useState<"form" | "sending" | "sent">("form");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [banner, setBanner] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("topic", topic);
    setErrors({});
    setBanner(null);
    setStep("sending");

    const started = Date.now();
    let result: ContactResult;
    try {
      result = await sendContact(data);
    } catch {
      result = { ok: false, message: FAILURE };
    }
    const wait = MIN_SENDING_MS - (Date.now() - started);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));

    if (result.ok) {
      form.reset();
      setStep("sent");
    } else {
      setErrors(result.fieldErrors ?? {});
      setBanner(result.fieldErrors ? null : (result.message ?? FAILURE));
      setStep("form");
    }
  }

  if (step === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 rounded-2xl bg-panel p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-white">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </span>
        <h2 className="text-[28px] font-normal leading-tight">Thanks, your message is on its way.</h2>
        <p className="text-[16px] leading-[1.6] text-text-secondary">
          I’ll reply to your email within 1 working day. Meanwhile, you can look through more of my work.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/projects" className={pillButton}>
            See my work <ArrowRight />
          </Link>
          <button
            type="button"
            onClick={() => setStep("form")}
            className="min-h-12 cursor-pointer rounded-full border border-line px-[22px] text-[15px] font-medium hover:border-border-control"
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  const sending = step === "sending";
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {banner && (
        <p role="alert" className="rounded-xl border border-error px-4 py-3 text-[15px] text-error">
          {banner}{" "}
          <a href={`mailto:${site.email}`} className="underline">
            Email me instead
          </a>
        </p>
      )}
      <fieldset disabled={sending} className="flex flex-col gap-6">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 text-[15px] text-text-secondary">What is this about?</legend>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={t === topic}
                onClick={() => setTopic(t)}
                className={`h-11 cursor-pointer rounded-full border px-[18px] text-[14px] font-medium transition-colors ${
                  t === topic
                    ? "border-action-primary bg-action-primary text-text-inverse"
                    : "border-line bg-panel hover:border-border-control"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-[15px]">
            Your name
            <input
              name="name"
              type="text"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`${field} ${errors.name ? "border-error" : "border-line"}`}
            />
            {errors.name && <span id="name-error" className="text-[14px] text-error">{errors.name}</span>}
          </label>
          <label className="flex flex-col gap-2 text-[15px]">
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`${field} ${errors.email ? "border-error" : "border-line"}`}
            />
            {errors.email && <span id="email-error" className="text-[14px] text-error">{errors.email}</span>}
          </label>
        </div>
        <label className="flex flex-col gap-2 text-[15px]">
          Company (optional)
          <input name="company" type="text" autoComplete="organization" className={`${field} border-line`} />
        </label>
        <label className="flex flex-col gap-2 text-[15px]">
          Message
          <textarea
            name="message"
            rows={6}
            placeholder="Tell me a bit about the role or project."
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${field} resize-y ${errors.message ? "border-error" : "border-line"}`}
          />
          {errors.message && <span id="message-error" className="text-[14px] text-error">{errors.message}</span>}
        </label>
        {/* Honeypot for bots: hidden from people and screen readers. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </fieldset>
      <button type="submit" disabled={sending} aria-busy={sending} className={`${pillButton} disabled:cursor-wait disabled:opacity-70`}>
        {sending ? (
          <>
            <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none" />
            Sending…
          </>
        ) : (
          <>
            Send message <ArrowRight />
          </>
        )}
      </button>
    </form>
  );
}
