import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { JsonLd, RiskNote } from "@/components/ui";
import { authors } from "@/lib/authors";
import { getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { business, disclosures, siteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => getArticles().map((a) => ({ slug: a.slug }));
const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return getArticles().find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await find(params);
  return a ? pageMeta(a.title, a.description, `/resources/${a.slug}`) : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await find(params);
  if (!a) notFound();
  const author = authors[a.author];
  return (
    <article className="wrap section max-w-3xl">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description,
        datePublished: a.date.toISOString(), author: { "@type": "Person", name: business.name }, mainEntityOfPage: `${siteUrl()}/resources/${a.slug}` }} />
      <p><Link className="link" href="/resources">All resources</Link></p>
      <p className="eyebrow mt-6">{a.topic}</p>
      <h1>{a.title}</h1>
      <div className="mt-5 flex items-center gap-3">
        <Image src={author.image} alt="" width={56} height={56} className="rounded-full" />
        <p className="text-base">{author.name}<br /><span className="text-muted">{author.role} · <time dateTime={a.date.toISOString()}>{a.date.toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "UTC" })}</time> · {a.readingMinutes} min read</span></p>
      </div>
      {a.reviewStatus !== "approved" && <p className="mt-4 font-semibold text-gold-ink">Draft awaiting owner review</p>}
      <p className="mt-6 border-l-4 border-gold bg-sand px-4 py-3">{disclosures.education}</p>
      <div className="prose mt-8"><MDXRemote source={a.body} /></div>
      <div className="mt-8"><RiskNote /></div>
    </article>
  );
}
