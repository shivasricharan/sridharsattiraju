"use client";
import { useRef, useState } from "react";
import type { z } from "zod";
import { fieldErrors } from "@/lib/lead-schema";

export function useLeadForm(endpoint: string, schema: z.ZodType, build: (data: FormData) => object) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");
  const started = useRef(0);

  const onStart = () => { started.current ||= Date.now(); };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = { ...build(data), website: String(data.get("website") ?? ""), elapsedMs: started.current ? Date.now() - started.current : 0 };
    const focusFirst = (found: Record<string, string>) => {
      const first = Object.keys(found)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
    };
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      const found = fieldErrors(parsed.error);
      setErrors(found);
      setMessage("Please check the highlighted fields.");
      focusFirst(found);
      return;
    }
    setErrors({});
    setMessage("");
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { setStatus("sent"); return; }
      setErrors(json.errors ?? {});
      setMessage(json.message ?? "Something went wrong. Please try again.");
    } catch {
      setMessage("Something went wrong. Please check your connection and try again.");
    }
    setStatus("idle");
  }

  return { errors, status, message, onSubmit, onStart };
}
