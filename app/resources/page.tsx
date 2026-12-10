import { TopicFilter } from "@/components/topic-filter";
import { PageHero, RiskNote } from "@/components/ui";
import { authors } from "@/lib/authors";
import { getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { disclosures } from "@/lib/site";
import { topics } from "@/lib/topics";

export const metadata = pageMeta("Resources", "Plain-language investor education on mutual funds, habits, goals, risk, documentation and retirement.", "/resources");

export default function Resources() {
  const items = getArticles().map((a) => ({
    slug: a.slug, title: a.title, description: a.description, topic: a.topic, readingMinutes: a.readingMinutes,
    author: authors[a.author].name, avatar: authors[a.author].avatar, pending: a.reviewStatus !== "approved",
  }));
  return (
    <>
      <PageHero eyebrow="Resources" crumb="Resources" path="/resources" title="Investor education, in plain language." lead={disclosures.education} />
      <div className="wrap section">
        <TopicFilter topics={topics} items={items} />
        <div className="mt-8"><RiskNote /></div>
      </div>
    </>
  );
}
