"use client";
import Link from "next/link";
import { Field, Honeypot } from "./form-fields";
import { useLeadForm } from "./use-lead-form";
import { contactMethods, contactSchema, interests } from "@/lib/lead-schema";

const build = (d: FormData) => {
  const q = new URLSearchParams(window.location.search);
  const text = (k: string) => String(d.get(k) ?? "");
  return {
    name: text("name"), email: text("email"), phone: text("phone"), city: text("city"),
    contactMethod: text("contactMethod"), interest: text("interest"), message: text("message"),
    consent: d.get("consent") === "on",
    utmSource: (q.get("utm_source") ?? "").slice(0, 100),
    utmMedium: (q.get("utm_medium") ?? "").slice(0, 100),
    utmCampaign: (q.get("utm_campaign") ?? "").slice(0, 100),
  };
};

export function ContactForm() {
  const { errors, status, message, onSubmit, onStart } = useLeadForm("/api/contact", contactSchema, build);

  if (status === "sent") {
    return (
      <div role="status" tabIndex={-1} ref={(el) => el?.focus()} className="card border-teal">
        <h2>Thank you. Your message has been received.</h2>
        <p className="mt-2">We will get back to you using your preferred contact method.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} onFocus={onStart} noValidate className="card relative grid gap-5 sm:grid-cols-2">
      <p className="sm:col-span-2">All fields are required. <strong>Do not include PAN, Aadhaar, bank details, passwords, OTPs or statements.</strong></p>
      <Field id="name" label="Name" error={errors.name}>{(a) => <input {...a} className="field" autoComplete="name" required maxLength={80} />}</Field>
      <Field id="email" label="Email" error={errors.email}>{(a) => <input {...a} className="field" type="email" autoComplete="email" required maxLength={120} />}</Field>
      <Field id="phone" label="Phone" error={errors.phone}>{(a) => <input {...a} className="field" type="tel" autoComplete="tel" required maxLength={18} />}</Field>
      <Field id="city" label="City" error={errors.city}>{(a) => <input {...a} className="field" autoComplete="address-level2" required maxLength={80} />}</Field>
      <Field id="contactMethod" label="Preferred contact method" error={errors.contactMethod}>
        {(a) => <select {...a} className="field" required defaultValue=""><option value="" disabled>Choose one</option>{contactMethods.map((m) => <option key={m}>{m}</option>)}</select>}
      </Field>
      <Field id="interest" label="Area of interest" error={errors.interest}>
        {(a) => <select {...a} className="field" required defaultValue=""><option value="" disabled>Choose one</option>{interests.map((m) => <option key={m}>{m}</option>)}</select>}
      </Field>
      <div className="sm:col-span-2">
        <Field id="message" label="Message" error={errors.message}>{(a) => <textarea {...a} className="field" rows={5} required maxLength={1500} />}</Field>
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 size-5 accent-navy" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>I consent to SS Works storing these details and contacting me about my enquiry, as described in the <Link className="link" href="/privacy">privacy policy</Link>.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1 text-base font-semibold text-[#a11212]">{errors.consent}</p>}
      </div>
      <Honeypot />
      <div className="sm:col-span-2">
        <p role="alert" className="mb-2 font-semibold text-[#a11212]">{message}</p>
        <button type="submit" className="btn-primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      </div>
    </form>
  );
}
