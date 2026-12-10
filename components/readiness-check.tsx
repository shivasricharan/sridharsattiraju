"use client";
import Link from "next/link";
import { useState } from "react";
import { Field, Honeypot } from "./form-fields";
import { useLeadForm } from "./use-lead-form";
import { readinessSchema } from "@/lib/lead-schema";
import { questions, reflect } from "@/lib/readiness";

function OptIn({ completed }: { completed: boolean }) {
  const { errors, status, message, onSubmit, onStart } = useLeadForm("/api/readiness", readinessSchema, (d) => ({
    name: String(d.get("name") ?? ""), email: String(d.get("email") ?? ""), phone: String(d.get("phone") ?? ""),
    consent: d.get("consent") === "on", completed, // answers are never included
  }));
  if (status === "sent") return <p role="status" className="mt-4 font-semibold">Thank you. Your contact details were saved. Your answers were not.</p>;
  return (
    <details className="mt-6">
      <summary className="cursor-pointer py-2 font-semibold text-navy">Optional: share your contact details</summary>
      <form onSubmit={onSubmit} onFocus={onStart} noValidate className="relative mt-3 grid gap-4 sm:grid-cols-3">
        <p className="sm:col-span-3">Only the time, the details you enter here, your consent and the fact that you completed the check are saved. Your answers stay in your browser.</p>
        <Field id="name" label="Name (optional)" error={errors.name}>{(a) => <input {...a} className="field" autoComplete="name" />}</Field>
        <Field id="email" label="Email (optional)" error={errors.email}>{(a) => <input {...a} className="field" type="email" autoComplete="email" />}</Field>
        <Field id="phone" label="Phone (optional)" error={errors.phone}>{(a) => <input {...a} className="field" type="tel" autoComplete="tel" />}</Field>
        <label className="flex items-start gap-3 sm:col-span-3">
          <input type="checkbox" name="consent" className="mt-1 size-5 accent-navy" />
          <span>I consent to SS Works saving these details and my completion status.</span>
        </label>
        <Honeypot />
        <div className="sm:col-span-3">
          <p role="alert" className="mb-2 font-semibold text-[#a11212]">{errors.consent ?? message}</p>
          <button type="submit" className="btn-secondary" disabled={status === "sending"}>Save my details</button>
        </div>
      </form>
    </details>
  );
}

export function ReadinessCheck() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const answered = Object.keys(answers).length;

  return (
    <section id="readiness" aria-labelledby="readiness-title" className="card scroll-mt-6">
      <h2 id="readiness-title">Investor Readiness Check</h2>
      <p className="mt-2 text-muted">An optional reflection to help you prepare for a conversation. It is not a risk profile or assessment. Nothing is stored unless you choose to.</p>
      <form className="mt-5 space-y-6" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
        {questions.map((q) => (
          <fieldset key={q.id}>
            <legend className="font-semibold">{q.text}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {q.options.map((o, i) => (
                <label key={o.label} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 has-checked:border-navy has-checked:bg-sage">
                  <input type="radio" name={q.id} className="accent-navy" checked={answers[q.id] === i} onChange={() => setAnswers({ ...answers, [q.id]: i })} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button type="submit" className="btn-primary">See my reflection</button>
      </form>
      <div aria-live="polite">
        {done && (
          <div className="mt-6 rounded-xl bg-sage p-5">
            <h3>Your reflection</h3>
            <p className="mt-2">{reflect(answers)}</p>
            <p className="mt-2 text-base">This is for education only. It is not personalised investment advice and does not suggest any product or allocation.</p>
            <p className="mt-4"><Link className="btn-primary" href="/contact">Request a conversation</Link></p>
          </div>
        )}
      </div>
      {done && <OptIn completed={answered === questions.length} />}
    </section>
  );
}
