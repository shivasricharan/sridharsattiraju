import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | SS Works`, description, url: path, siteName: "SS Works", locale: "en_IN", type: "website", images: ["/opengraph-image"] },
  };
}
