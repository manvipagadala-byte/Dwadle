"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import TopicView from "./TopicView";
import JournalForm from "@/components/journal/JournalForm";
import type { JournalEntry, Topic } from "@/types";

export default function TodayExperience() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/topic/today", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setTopic(data);
      const j = await fetch(`/api/journal?topicId=${data._id}`).then((r) => (r.ok ? r.json() : []));
      setEntry(j[0] ?? null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) {
    return (
      <div className="card animate-pulse space-y-4" aria-busy="true">
        <p className="eyebrow">Choosing today's topic…</p>
        <div className="h-12 w-2/3 rounded bg-beige/60 dark:bg-ink-700" />
        <div className="h-4 w-full rounded bg-beige/60 dark:bg-ink-700" />
        <div className="h-4 w-5/6 rounded bg-beige/60 dark:bg-ink-700" />
        <p className="text-xs text-warm-gray">The first visit of the day can take 10–20 seconds while the topic is generated.</p>
      </div>
    );
  }
  if (error || !topic) {
    return (
      <div className="card" role="alert">
        <h2 className="text-2xl">Today's topic couldn't be loaded</h2>
        <p className="mt-3 rounded-xl bg-red-700/10 p-3 font-mono text-xs text-red-800 dark:text-red-300">{error}</p>
        <p className="mt-4 text-sm">Open <Link href="/api/health" target="_blank" className="text-clay underline dark:text-clay-light">/api/health</Link> to see which connection (MongoDB, Gemini, Wikipedia, YouTube) is failing and how to fix it.</p>
        <button onClick={load} className="btn-primary mt-5">Try again</button>
      </div>
    );
  }
  return (
    <TopicView topic={topic}>
      <section className="card">
        <p className="eyebrow mb-1">Your journal</p>
        <h2 className="mb-6 text-2xl">Connect it, then reflect</h2>
        <JournalForm topicId={topic._id} initial={entry} prompt={`How is ${topic.title} like ${topic.randomConnection.name}?`} />
      </section>
    </TopicView>
  );
}
