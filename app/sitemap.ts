import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/content";
import { nav, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    ...[...nav.map((n) => n.href), "/privacy", "/terms"].map((p) => ({ url: `${base}${p === "/" ? "" : p}` })),
    ...getArticles().map((a) => ({ url: `${base}/resources/${a.slug}`, lastModified: a.date })),
  ];
}
