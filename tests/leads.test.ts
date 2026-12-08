import { afterEach, describe, expect, it, vi } from "vitest";
import { serverEnv } from "@/lib/env";
import { handleForm } from "@/lib/handle-form";
import { contactSchema, readinessSchema } from "@/lib/lead-schema";
import { fromContact, toRow } from "@/lib/leads";
import { questions, reflect } from "@/lib/readiness";
import { SHEET_COLUMNS } from "@/lib/sheet-columns.mjs";

const valid = {
  name: "Test Person", email: "test@example.com", phone: "+91 98765 43210", city: "Hyderabad",
  contactMethod: "Email", interest: "NPS", message: "Please call me about onboarding.", consent: true, website: "", elapsedMs: 9000,
};
let ip = 0;
const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", host: "localhost", "x-forwarded-for": `10.0.0.${++ip}`, ...headers },
    body: JSON.stringify(body),
  });
const send = (req: Request) => handleForm(req, contactSchema, fromContact);

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("lead validation", () => {
  it("accepts a valid enquiry", () => expect(contactSchema.safeParse(valid).success).toBe(true));
  it("requires consent", () => expect(contactSchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it.each(["My PAN is ABCDE1234F thanks", "Aadhaar 1234 5678 9012 attached"])("rejects identifiers: %s", (message) => {
    expect(contactSchema.safeParse({ ...valid, message }).success).toBe(false);
  });
  it("rejects quiz answers sent with the readiness opt-in", () => {
    const base = { consent: true, completed: true, website: "", elapsedMs: 5000 };
    expect(readinessSchema.safeParse(base).success).toBe(true);
    expect(readinessSchema.safeParse({ ...base, answers: { horizon: 1 } }).success).toBe(false);
  });
});

describe("sheet rows", () => {
  it("matches the column list and neutralises formulas", () => {
    const row = toRow(fromContact(contactSchema.parse({ ...valid, name: "=HYPERLINK(1)" })));
    expect(row).toHaveLength(SHEET_COLUMNS.length);
    expect(row[1]).toBe("'=HYPERLINK(1)");
    expect(row[13]).toBe("New");
  });
});

describe("form handler", () => {
  it("does not claim success when nothing is configured", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await send(post(valid))).status).toBe(503);
  });
  it("emails the notification when configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("LEAD_NOTIFICATION_EMAIL", "owner@example.com");
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    expect((await send(post(valid))).status).toBe(200);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).to).toEqual(["owner@example.com"]);
  });
  it("sends the row to Apps Script and trusts only an ok reply", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("GOOGLE_APPS_SCRIPT_URL", "https://script.google.com/macros/s/test/exec");
    vi.stubEnv("GOOGLE_APPS_SCRIPT_SECRET", "test-secret");
    const fetchMock = vi.fn().mockResolvedValueOnce(Response.json({ ok: true })).mockResolvedValueOnce(Response.json({ ok: false }));
    vi.stubGlobal("fetch", fetchMock);
    expect((await send(post(valid))).status).toBe(200);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body).row).toHaveLength(SHEET_COLUMNS.length);
    expect((await send(post(valid))).status).toBe(503);
  });
  it("silently drops honeypot submissions", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect((await send(post({ ...valid, website: "spam" }))).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("blocks other origins", async () => {
    expect((await send(post(valid, { origin: "https://evil.example" }))).status).toBe(403);
  });
  it("rate limits repeated attempts", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await send(post({}, { "x-forwarded-for": "192.0.2.1" }))).status);
    expect(statuses).toEqual([422, 422, 422, 422, 422, 429]);
  });
  it("rejects malformed environment values", () => {
    expect(() => serverEnv({ LEAD_NOTIFICATION_EMAIL: "nope" })).toThrow(/LEAD_NOTIFICATION_EMAIL/);
  });
});

describe("readiness reflection", () => {
  it("never labels people or suggests products, whatever is chosen", () => {
    const banned = /aggressive|moderate|conservative|fund|equity|debt|allocat|scheme/i;
    for (let pick = 0; pick < 4; pick++) {
      const answers = Object.fromEntries(questions.map((q) => [q.id, Math.min(pick, q.options.length - 1)]));
      expect(reflect(answers)).not.toMatch(banned);
    }
  });
});
