import type { MetadataRoute } from "next";
import { indexingAllowed, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return indexingAllowed()
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl()}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
