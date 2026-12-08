import { createHash } from "node:crypto";
import { getStore } from "@netlify/blobs";

export const WINDOW_MS = 10 * 60 * 1000;
export const LIMIT = 5;
export const STORE_TIMEOUT_MS = 1500;
const memory = new Map<string, number[]>();

function withTimeout<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Rate-limit store timed out")), STORE_TIMEOUT_MS);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

/**
 * Sliding window per hashed IP. Each instance counts in memory; on Netlify the count is
 * also shared through Blobs. A slow or failing store never blocks an enquiry. Best effort.
 */
export async function allowRequest(ip: string, now = Date.now()): Promise<boolean> {
  const key = createHash("sha256").update(ip).digest("hex").slice(0, 32);
  const recent = (hits: number[]) => hits.filter((t) => now - t < WINDOW_MS);

  const local = recent(memory.get(key) ?? []);
  if (local.length >= LIMIT) return false;
  memory.set(key, [...local, now]);

  try {
    return await withTimeout(
      (async () => {
        const store = getStore("rate-limit");
        const hits = recent(((await store.get(key, { type: "json" })) as number[] | null) ?? []);
        if (hits.length >= LIMIT) return false;
        await store.setJSON(key, [...hits, now]);
        return true;
      })(),
    );
  } catch (error) {
    // Only the error type is logged; no visitor data.
    console.warn(`Rate-limit store unavailable: ${error instanceof Error ? error.name : "unknown"}`);
    return true;
  }
}
