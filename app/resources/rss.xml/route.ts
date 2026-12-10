import { getArticles } from "@/lib/content";
import { disclosures, siteUrl } from "@/lib/site";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function GET() {
  const base = siteUrl();
  const items = getArticles()
    .map((a) => `<item><title>${esc(a.title)}</title><link>${base}/resources/${a.slug}</link><guid>${base}/resources/${a.slug}</guid><description>${esc(a.description)}</description><pubDate>${a.date.toUTCString()}</pubDate></item>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SS Works Resources</title><link>${base}/resources</link><description>${esc(disclosures.education)}</description>${items}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
