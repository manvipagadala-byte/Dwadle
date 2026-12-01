"use client";
import { useEffect, useState } from "react";
import TopicView from "@/components/topic/TopicView";
import type { Topic } from "@/types";

export default function HistoryPage() {
  const [topics, setTopics] = useState<Topic[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<Topic | null>(null);

  useEffect(() => {
    fetch("/api/topic").then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error); setTopics(d); }).catch((e) => setError(e.message));
  }, []);

  async function show(id: string) {
    const r = await fetch(`/api/topic/${id}`);
    if (r.ok) { setOpen(await r.json()); window.scrollTo({ top: 0, behavior: "smooth" }); }
  }

  if (open) return (
    <div>
      <button className="btn-ghost mb-6 -ml-3" onClick={() => setOpen(null)}>← All topics</button>
      <TopicView topic={open} />
    </div>
  );
  return (
    <div>
      <p className="eyebrow">History</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">Every topic so far</h1>
      {error && <p role="alert" className="mt-6 text-red-700">{error}</p>}
      {!topics && !error && <p className="mt-8 text-warm-gray">Loading…</p>}
      {topics?.length === 0 && <p className="mt-8 text-warm-gray">Nothing here yet. Open today's topic to begin.</p>}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {topics?.map((t) => (
          <li key={t._id}>
            <button onClick={() => show(t._id)} className="card block h-full w-full text-left transition-shadow hover:shadow-soft-lg">
              <span className="eyebrow">{new Date(t.dateAssigned).toLocaleDateString(undefined, { dateStyle: "medium", timeZone: "UTC" })}</span>
              <h2 className="mt-2 text-2xl">{t.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm">{t.description}</p>
              <div className="mt-4 flex gap-2"><span className="chip">{t.category}</span><span className="chip capitalize">{t.difficulty}</span></div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
