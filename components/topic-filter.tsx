"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Item = { slug: string; title: string; description: string; topic: string; readingMinutes: number; author: string; avatar: string; pending: boolean };

export function TopicFilter({ topics, items }: { topics: readonly string[]; items: Item[] }) {
  const [topic, setTopic] = useState("All");
  const shown = items.filter((i) => topic === "All" || i.topic === topic);
  return (
    <>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
        {["All", ...topics].map((t) => (
          <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}
            className={`min-h-11 rounded-full border px-4 font-semibold ${topic === t ? "border-navy bg-navy text-white" : "border-line bg-white text-navy"}`}>{t}</button>
        ))}
      </div>
      <p role="status" className="mt-4 text-muted">{shown.length} {shown.length === 1 ? "article" : "articles"}</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((a) => (
          <li key={a.slug} className="card">
            <p className="eyebrow">{a.topic}</p>
            <h2 className="!text-xl"><Link href={`/resources/${a.slug}`}>{a.title}</Link></h2>
            <p className="mt-2 text-muted">{a.description}</p>
            <p className="mt-4 flex items-center gap-3 text-base">
              <Image src={a.avatar} alt="" width={36} height={36} className="rounded-full" />
              <span>{a.author} · {a.readingMinutes} min read</span>
            </p>
            {a.pending && <p className="mt-2 text-base font-semibold text-gold-ink">Draft awaiting owner review</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
