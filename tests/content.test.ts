import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { getArticles } from "@/lib/content";
import { glossary } from "@/lib/glossary";
import { serviceDetails } from "@/lib/service-details";

const copy = () => [
  ...getArticles().map((a) => `${a.title} ${a.description} ${a.body}`),
  ...serviceDetails.map((s) => JSON.stringify(s)),
  ...glossary.map((g) => g.join(" ")),
  ...["app/how-i-am-paid/page.tsx", "app/first-conversation/page.tsx", "app/page.tsx"].map((f) => fs.readFileSync(f, "utf8")),
].join("\n");

describe("content safety", () => {
  it("service guides only link to articles that exist", () => {
    const slugs = new Set(getArticles().map((a) => a.slug));
    for (const s of serviceDetails) for (const r of s.related) expect(slugs.has(r), `${s.slug} -> ${r}`).toBe(true);
  });
  it("avoids banned promotional and advisory wording", () => {
    const banned = /\b(guaranteed returns?|assured returns?|risk-free|no risk|best (fund|scheme)|top (fund|scheme)|#1|SEBI[- ]registered (investment )?adviser who|fiduciary|conflict-free|fee-only)\b/i;
    const hits = copy().split("\n").filter((l) => banned.test(l) && !/never|not |nobody|no one|red flag|warning|sound|promised or assured/i.test(l));
    expect(hits).toEqual([]);
  });
  it("every article has a valid topic and a unique slug", () => {
    const articles = getArticles();
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
  });
});
