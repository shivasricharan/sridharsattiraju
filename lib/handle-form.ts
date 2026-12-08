import type { z } from "zod";
import { fieldErrors } from "./lead-schema";
import { deliverLead, type Lead } from "./leads";
import { allowRequest } from "./rate-limit";

const reply = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function handleForm<T extends { website: string; elapsedMs: number }>(
  request: Request,
  schema: z.ZodType<T>,
  toLead: (input: T) => Lead,
) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && URL.parse(origin)?.host !== host) return reply(403, { message: "Request not allowed." });
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { message: "Unsupported request." });

  const raw = await request.text();
  if (raw.length > 8000) return reply(413, { message: "Message is too long." });

  const ip =
    request.headers.get("x-nf-client-connection-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (!(await allowRequest(ip))) return reply(429, { message: "Too many attempts. Please try again in a few minutes." });

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { message: "Unreadable request." });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) return reply(422, { message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) });

  // Bots fill the hidden field or submit instantly. Answer as if accepted, store nothing.
  if (parsed.data.website || parsed.data.elapsedMs < 2500) return reply(200, { ok: true });

  let delivered = false;
  try {
    delivered = await deliverLead(toLead(parsed.data));
  } catch {
    console.error("Lead delivery is misconfigured. Check environment variables.");
  }
  return delivered
    ? reply(200, { ok: true })
    : reply(503, { message: "We could not record your request just now. Please email or call us instead." });
}
