import { z } from "zod";

const optional = z.preprocess((v) => (v === "" ? undefined : v), z.string().optional());
const optionalEmail = z.preprocess((v) => (v === "" ? undefined : v), z.email().optional());

const schema = z.object({
  GOOGLE_SHEETS_SPREADSHEET_ID: optional,
  GOOGLE_SERVICE_ACCOUNT_EMAIL: optionalEmail,
  GOOGLE_PRIVATE_KEY: optional,
  LEAD_NOTIFICATION_EMAIL: optionalEmail,
  GOOGLE_APPS_SCRIPT_URL: z.preprocess((v) => (v === "" ? undefined : v), z.url({ protocol: /^https$/, hostname: /^script\.google\.com$/ }).optional()),
  GOOGLE_APPS_SCRIPT_SECRET: optional,
  RESEND_API_KEY: optional,
  NOTIFICATION_FROM_EMAIL: optional,
});

/** Server-only configuration. Throws on malformed values without echoing them. */
export function serverEnv(source: Record<string, string | undefined> = process.env) {
  const parsed = schema.safeParse(source);
  if (!parsed.success) {
    throw new Error(`Invalid environment variables: ${parsed.error.issues.map((i) => i.path.join(".")).join(", ")}`);
  }
  const e = parsed.data;
  const sheets =
    e.GOOGLE_SHEETS_SPREADSHEET_ID && e.GOOGLE_SERVICE_ACCOUNT_EMAIL && e.GOOGLE_PRIVATE_KEY
      ? {
          spreadsheetId: e.GOOGLE_SHEETS_SPREADSHEET_ID,
          clientEmail: e.GOOGLE_SERVICE_ACCOUNT_EMAIL,
          privateKey: e.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
        }
      : null;
  const mail =
    e.RESEND_API_KEY && e.LEAD_NOTIFICATION_EMAIL
      ? {
          apiKey: e.RESEND_API_KEY,
          to: e.LEAD_NOTIFICATION_EMAIL,
          from: e.NOTIFICATION_FROM_EMAIL || "SS Works website <onboarding@resend.dev>",
        }
      : null;
  const script =
    e.GOOGLE_APPS_SCRIPT_URL && e.GOOGLE_APPS_SCRIPT_SECRET
      ? { url: e.GOOGLE_APPS_SCRIPT_URL, secret: e.GOOGLE_APPS_SCRIPT_SECRET }
      : null;
  return { sheets, mail, script };
}
