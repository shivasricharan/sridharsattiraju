import { JWT } from "google-auth-library";
import { serverEnv } from "./env";
import type { ContactInput, ReadinessInput } from "./lead-schema";
import { SHEET_TAB } from "./sheet-columns.mjs";

export type Lead = {
  name: string; email: string; phone: string; city: string; contactMethod: string; interest: string;
  message: string; source: string; utmSource: string; utmMedium: string; utmCampaign: string;
};

/** Stops spreadsheet formula injection, including when the sheet is exported to CSV. */
export const safeCell = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

export function toRow(lead: Lead, now = new Date()): string[] {
  return [
    now.toISOString(), lead.name, lead.email, lead.phone, lead.city, lead.contactMethod, lead.interest,
    lead.message, "Yes", lead.source, lead.utmSource, lead.utmMedium, lead.utmCampaign, "New", "",
  ].map(safeCell);
}

export const fromContact = (c: ContactInput): Lead => ({
  name: c.name, email: c.email, phone: c.phone, city: c.city, contactMethod: c.contactMethod,
  interest: c.interest, message: c.message, source: "contact-form",
  utmSource: c.utmSource, utmMedium: c.utmMedium, utmCampaign: c.utmCampaign,
});

export const fromReadiness = (r: ReadinessInput): Lead => ({
  name: r.name, email: r.email, phone: r.phone, city: "", contactMethod: "", interest: "", message: "",
  source: r.completed ? "readiness-check (completed)" : "readiness-check (incomplete)",
  utmSource: "", utmMedium: "", utmCampaign: "",
});

async function appendToSheet(config: NonNullable<ReturnType<typeof serverEnv>["sheets"]>, row: string[]) {
  const client = new JWT({
    email: config.clientEmail,
    key: config.privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const range = encodeURIComponent(`'${SHEET_TAB}'!A:O`);
  await client.request({
    url: `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}:append`,
    method: "POST",
    params: { valueInputOption: "RAW", insertDataOption: "INSERT_ROWS" },
    data: { values: [row] },
    timeout: 8000,
  });
}

async function sendToScript(config: NonNullable<ReturnType<typeof serverEnv>["script"]>, row: string[]) {
  const res = await fetch(config.url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: config.secret, row }),
    signal: AbortSignal.timeout(15000),
  });
  // Apps Script answers 200 even on failure, so the body decides.
  const json = (await res.json()) as { ok?: boolean };
  if (!json.ok) throw new Error("Apps Script rejected the lead");
}

async function notify(config: NonNullable<ReturnType<typeof serverEnv>["mail"]>, lead: Lead) {
  const lines = [
    `Source: ${lead.source}`, `Name: ${lead.name}`, `Email: ${lead.email}`, `Phone: ${lead.phone}`,
    `City: ${lead.city}`, `Preferred contact: ${lead.contactMethod}`, `Interest: ${lead.interest}`,
    "", lead.message,
  ];
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: lead.email || undefined,
      subject: "New website enquiry",
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Email provider returned ${res.status}`);
}

/** True only if the lead reached at least one destination, so none is silently lost. */
export async function deliverLead(lead: Lead): Promise<boolean> {
  const { sheets, mail, script } = serverEnv();
  const tasks: [string, Promise<void>][] = [];
  // Apps Script takes precedence so a lead is never written twice.
  if (script) tasks.push(["script", sendToScript(script, toRow(lead))]);
  else if (sheets) tasks.push(["sheet", appendToSheet(sheets, toRow(lead))]);
  if (mail) tasks.push(["email", notify(mail, lead)]);
  const results = await Promise.allSettled(tasks.map(([, p]) => p));
  results.forEach((r, i) => {
    // Never log lead details or credentials.
    if (r.status === "rejected") console.error(`Lead delivery failed: ${tasks[i][0]}`);
  });
  return results.some((r) => r.status === "fulfilled");
}
