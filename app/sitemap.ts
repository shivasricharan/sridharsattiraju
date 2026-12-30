import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { serviceDetails } from "@/lib/service-details";
import { nav, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    ...[...nav.map((n) => n.href), "/privacy", "/terms", "/first-conversation", "/how-i-am-paid", "/checklists", "/glossary", ...serviceDetails.map((s) => `/services/${s.slug}`)].map((p) => ({ url: `${base}${p === "/" ? "" : p}` })),
    ...getArticles().map((a) => ({ url: `${base}/resources/${a.slug}`, lastModified: a.date })),
  ];
}
