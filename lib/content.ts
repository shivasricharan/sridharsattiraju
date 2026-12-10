import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { topics } from "./topics";

const DIR = path.join(process.cwd(), "content/articles");

const frontmatter = z.object({
  title: z.string(),
  description: z.string(),
  topic: z.enum(topics),
  tags: z.array(z.string()).default([]),
  author: z.enum(["sridhar-sattiraju"]),
  date: z.coerce.date(),
  reviewStatus: z.enum(["draft", "pending-owner-review", "approved"]),
  collection: z.enum(["ss-works", "serious-money-matters"]).default("ss-works"),
});

export type Article = z.infer<typeof frontmatter> & { slug: string; body: string; readingMinutes: number };

/**
 * Drafts are never published. Items awaiting review show on the preview with a label,
 * and are hidden once SITE_INDEXING=true (launch).
 */
export function getArticles(): Article[] {
  const launched = process.env.SITE_INDEXING === "true";
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const meta = frontmatter.parse(data);
      return { ...meta, slug: file.replace(/\.mdx$/, ""), body: content, readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)) };
    })
    .filter((a) => a.collection === "ss-works" && (a.reviewStatus === "approved" || (!launched && a.reviewStatus === "pending-owner-review")))
    .sort((a, b) => b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}
