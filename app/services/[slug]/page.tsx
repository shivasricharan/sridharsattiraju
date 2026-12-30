import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta, PageHero, RiskNote } from "@/components/ui";
import { getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { serviceDetail, serviceDetails } from "@/lib/service-details";
import { services } from "@/lib/services";
import { disclosures } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => serviceDetails.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const d = serviceDetail(slug);
  return s && d ? pageMeta(`${s.name}: a plain-language guide`, d.summary.slice(0, 155), `/services/${slug}`) : {};
}

const Block = ({ title, items, ordered }: { title: string; items: string[]; ordered?: boolean }) => {
  const List = ordered ? "ol" : "ul";
  return (
    <section className="mt-10">
      <h2>{title}</h2>
      <List className={`mt-3 space-y-2 pl-6 ${ordered ? "list-decimal" : "list-disc"}`}>{items.map((i) => <li key={i}>{i}</li>)}</List>
    </section>
  );
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  const d = serviceDetail(slug);
  if (!s || !d) notFound();
  const articles = getArticles().filter((a) => d.related.includes(a.slug));
  const others = services.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero eyebrow="Service guide" crumb={s.name} path={`/services/${slug}`} title={`${s.name}, explained plainly`} lead={d.summary} />
      <div className="wrap section grid gap-12 lg:grid-cols-[1fr_300px]">
        <div className="max-w-3xl">
          <section>
            <h2>How it works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6">{d.howItWorks.map((i) => <li key={i}>{i}</li>)}</ol>
          </section>
          <Block title="What it can cost you" items={d.costs} />
          <Block title="What can go wrong" items={d.risks} />
          <Block title="Questions worth asking before you invest" items={d.questions} />
          <Block title="Typical documents" items={d.documents} />
          <Block title="When it may not suit you" items={d.notFor} />
          <section className="mt-10">
            <h2>What SS Works may help with</h2>
            <p className="mt-3">{s.helps}</p>
            <p className="mt-3 border-l-4 border-gold bg-sand px-4 py-3">{s.disclosure}</p>
          </section>
          {articles.length > 0 && (
            <section className="mt-10">
              <h2>Related reading</h2>
              <ul className="mt-3 space-y-2">{articles.map((a) => <li key={a.slug}><Link className="link" href={`/resources/${a.slug}`}>{a.title}</Link></li>)}</ul>
            </section>
          )}
          <div className="mt-10"><RiskNote /></div>
          <p className="mt-4 text-base text-muted">{disclosures.education} This page describes a category in general and does not recommend any product.</p>
        </div>
        <aside aria-label="Other service guides" className="h-fit rounded-2xl border border-line bg-white p-5">
          <h2 className="!text-lg">Other guides</h2>
          <ul className="mt-3 space-y-1">{others.map((o) => <li key={o.slug}><Link className="link inline-block py-1" href={`/services/${o.slug}`}>{o.name}</Link></li>)}</ul>
          <p className="mt-4"><Link className="btn-primary w-full" href="/contact">Start a Conversation</Link></p>
        </aside>
      </div>
      <ContactCta />
    </>
  );
}
