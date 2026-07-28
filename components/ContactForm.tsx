"use client";

import { FormEvent, useState } from "react";
import { ButtonAction } from "./Button";
import { IconCheck } from "./Icons";
import { siteInfo, services } from "@/data/siteData";
import { submitWebsiteForm } from "@/lib/submitWebsiteForm";

const fieldCls =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-[15px] text-forest placeholder:text-muted/60 transition-colors focus:border-champagne focus-visible:outline-none";
const labelCls = "text-sm font-medium text-forest";
const req = <span className="text-terracotta"> *</span>;

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Website contact form. `variant="compact"` renders the four homepage fields
 * (Name, Email, Phone, Message); `variant="full"` adds company / inquiry type /
 * service. Submits to the existing /api/forms/submit endpoint (SMTP via
 * nodemailer). Requires SMTP_* env vars to actually deliver mail.
 */
export default function ContactForm({
  variant = "full",
}: {
  variant?: "compact" | "full";
}) {
  const [status, setStatus] = useState<Status>("idle");
  const compact = variant === "compact";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      await submitWebsiteForm({
        formType: compact ? "contact" : "supply-inquiry",
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        inquiryType: data.inquiryType,
        service: data.service,
        message: data.message,
        companyWebsite: data.companyWebsite,
        pagePath: typeof window !== "undefined" ? window.location.pathname : "",
        createdAt: new Date().toISOString(),
      });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[28px] border border-line bg-white/85 p-6 backdrop-blur-sm sm:p-8"
      aria-label="Contact Jupiter Research Services"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className={labelCls}>
            Your Name{req}
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            className={fieldCls}
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelCls}>
            Your Email{req}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldCls}
            placeholder="you@company.com"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelCls}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldCls}
            placeholder="+1 000 000 0000"
          />
        </div>

        {!compact && (
          <>
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className={labelCls}>
                Company / Organization
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                className={fieldCls}
                placeholder="e.g. Sponsor, CRO, CDMO"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="inquiryType" className={labelCls}>
                Inquiry Type
              </label>
              <select
                id="inquiryType"
                name="inquiryType"
                className={fieldCls}
                defaultValue=""
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option>New project inquiry</option>
                <option>Request a quote</option>
                <option>Partnership</option>
                <option>General question</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="service" className={labelCls}>
                Service of Interest
              </label>
              <select
                id="service"
                name="service"
                className={fieldCls}
                defaultValue=""
              >
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((s) => (
                  <option key={s.slug}>{s.title}</option>
                ))}
                <option>Global Market Access</option>
              </select>
            </div>
          </>
        )}

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className={labelCls}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 4 : 5}
            className={`${fieldCls} resize-none`}
            placeholder="Tell us about your study, timelines and how we can help."
          />
        </div>
      </div>

      {/* Honeypot — visually hidden; real people never fill this, bots do. */}
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out if you&apos;re human:{" "}
          <input name="companyWebsite" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <ButtonAction
          type="submit"
          size="lg"
          arrow
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send Message"}
        </ButtonAction>
        <p className="text-xs text-muted">
          <span className="text-terracotta">*</span> Required fields
        </p>
      </div>

      {status === "sent" && (
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-forest">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage/20 text-sage">
            <IconCheck className="h-4 w-4" />
          </span>
          Thank you. Your message has been received — the Jupiter Research
          Services team will be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-sm font-medium text-terracotta" role="alert">
          Sorry, we couldn&apos;t send your message. Please call{" "}
          <a href={`tel:${siteInfo.phoneHref}`} className="underline">
            {siteInfo.phone}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${siteInfo.email}`} className="underline">
            {siteInfo.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
