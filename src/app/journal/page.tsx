"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useDebounce } from "@/hooks/useDebounce";
import type { JournalEntry } from "@/types";

export default function JournalPage() {
  const [q, setQ] = useState("");
  const [favorite, setFavorite] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dq = useDebounce(q);

  useEffect(() => {
    const p = new URLSearchParams();
    if (dq) p.set("q", dq);
    if (favorite) p.set("favorite", "true");
    if (bookmarked) p.set("bookmarked", "true");
    let cancelled = false;
    fetch("/api/journal?" + p)
      .then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error); return d; })
      .then((d) => { if (!cancelled) { setEntries(d); setError(null); } })
      .catch((e) => { if (!cancelled) setError(e.message); });
    return () => { cancelled = true; };
  }, [dq, favorite, bookmarked]);

  return (
    <div>
      <p className="eyebrow">Journal</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">Everything you've noticed</h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <input className="input max-w-md" type="search" placeholder="Search topics, reflections, tags…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search journal" />
        <button onClick={() => setFavorite(!favorite)} aria-pressed={favorite} className={favorite ? "btn-primary" : "btn-outline"}>★ Favorites</button>
        <button onClick={() => setBookmarked(!bookmarked)} aria-pressed={bookmarked} className={bookmarked ? "btn-primary" : "btn-outline"}>Bookmarked</button>
      </div>
      {error && <p role="alert" className="mt-6 text-sm text-red-700 dark:text-red-400">{error}</p>}
      {!entries && !error && <p className="mt-8 text-warm-gray">Loading…</p>}
      {entries && entries.length === 0 && <p className="mt-8 text-warm-gray">No entries yet. <Link href="/today" className="text-clay underline">Write your first one</Link>.</p>}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {entries?.map((e) => (
          <li key={e._id}>
            <Link href={`/journal/${e._id}`} className="card block transition-shadow hover:shadow-soft-lg">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{new Date(e.date).toLocaleDateString(undefined, { dateStyle: "medium" })}</span>
                <span aria-label="flags">{e.isFavorite && "★ "}{e.isBookmarked && "🔖"}</span>
              </div>
              <h2 className="mt-2 text-2xl">{e.topicTitle}</h2>
              <p className="mt-2 line-clamp-3 text-sm">{e.reflectionText || e.creativeConnectionText || "No text yet."}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">{e.topicCategory}</span>
                {e.mood && <span className="chip capitalize">{e.mood}</span>}
                {e.tags.map((t) => <span key={t} className="text-xs text-warm-gray">#{t}</span>)}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
