import { z } from "zod";

export const contactMethods = ["Email", "Phone call", "WhatsApp"] as const;
export const interests = ["Mutual Funds", "NPS", "ETFs", "Bonds", "Fixed Deposits", "PMS", "General question"] as const;

// Identifiers visitors should never send. Rejected so they are not stored.
const PAN = /\b[A-Z]{5}[0-9]{4}[A-Z]\b/i;
const LONG_NUMBER = /\b\d(?:[ -]?\d){10,}\b/; // Aadhaar, card and account numbers
export const containsSensitiveId = (text: string) => PAN.test(text) || LONG_NUMBER.test(text);

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9 ()-]{8,18}$/, "Enter a valid phone number, for example +91 98765 43210.");
const name = z.string().trim().min(2, "Enter your name.").max(80, "Name is too long.");
const email = z.string().trim().max(120).pipe(z.email("Enter a valid email address."));
const utm = z.string().trim().max(100).optional().default("");

export const spamFields = {
  website: z.string().max(200).optional().default(""), // honeypot
  elapsedMs: z.number().nonnegative(),
};

export const contactSchema = z.strictObject({
  name,
  email,
  phone,
  city: z.string().trim().min(2, "Enter your city.").max(80),
  contactMethod: z.enum(contactMethods, "Choose how you would like to be contacted."),
  interest: z.enum(interests, "Choose an area of interest."),
  message: z
    .string()
    .trim()
    .min(10, "Add a short message of at least 10 characters.")
    .max(1500, "Keep your message under 1500 characters.")
    .refine((v) => !containsSensitiveId(v), "Please remove PAN, Aadhaar, account or card numbers from your message."),
  consent: z.literal(true, "Consent is needed before we can contact you."),
  utmSource: utm,
  utmMedium: utm,
  utmCampaign: utm,
  ...spamFields,
});

const emptyOr = <T extends z.ZodType>(s: T) => z.union([z.literal(""), s]).optional().default("");

/** Readiness check opt-in. Strict: quiz answers are rejected if ever sent. */
export const readinessSchema = z.strictObject({
  name: emptyOr(name),
  email: emptyOr(email),
  phone: emptyOr(phone),
  consent: z.literal(true, "Tick the consent box to save your details."),
  completed: z.boolean(),
  ...spamFields,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ReadinessInput = z.infer<typeof readinessSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}
