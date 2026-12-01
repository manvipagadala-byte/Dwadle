"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import VoiceRecorder from "@/components/journal/VoiceRecorder";
import type { JournalEntry } from "@/types";

export default function EntryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [e, setE] = useState<JournalEntry | null>(null);
  const [tags, setTags] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/journal/${id}`).then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error); setE(d); setTags(d.tags.join(", ")); }).catch((x) => setError(x.message));
  }, [id]);

  async function patch(body: Partial<JournalEntry>, note = "Saved") {
    const r = await fetch(`/api/journal/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const d = await r.json();
    if (!r.ok) { setMsg(d.error); return; }
    setE(d); setMsg(note);
  }
  async function remove() {
    if (!confirm("Delete this entry permanently?")) return;
    const r = await fetch(`/api/journal/${id}`, { method: "DELETE" });
    if (r.ok) router.push("/journal");
  }

  if (error) return <p role="alert" className="text-red-700">{error}</p>;
  if (!e) return <p className="text-warm-gray">Loading…</p>;
  return (
    <div className="max-w-2xl space-y-6">
      <Link href="/journal" className="btn-ghost -ml-3">← Journal</Link>
      <p className="eyebrow">{new Date(e.date).toLocaleDateString(undefined, { dateStyle: "full" })} · {e.topicCategory}</p>
      <h1 className="text-4xl sm:text-5xl">{e.topicTitle}</h1>
      <div className="flex gap-3">
        <button className={e.isFavorite ? "btn-primary" : "btn-outline"} onClick={() => patch({ isFavorite: !e.isFavorite })}>★ Favorite</button>
        <button className={e.isBookmarked ? "btn-primary" : "btn-outline"} onClick={() => patch({ isBookmarked: !e.isBookmarked })}>Bookmark</button>
      </div>
      <div className="card space-y-5">
        <div><label className="eyebrow mb-2 block" htmlFor="c">Connection</label>
          <textarea id="c" rows={4} className="input" value={e.creativeConnectionText} onChange={(x) => setE({ ...e, creativeConnectionText: x.target.value })} /></div>
        <div><label className="eyebrow mb-2 block" htmlFor="r">Reflection</label>
          <textarea id="r" rows={6} className="input" value={e.reflectionText} onChange={(x) => setE({ ...e, reflectionText: x.target.value })} />
          <div className="mt-3"><VoiceRecorder onText={(t) => setE((p) => p && { ...p, reflectionText: (p.reflectionText ? p.reflectionText + " " : "") + t })} /></div></div>
        <div><label className="eyebrow mb-2 block" htmlFor="t">Tags</label>
          <input id="t" className="input" value={tags} onChange={(x) => setTags(x.target.value)} /></div>
        <div className="flex items-center gap-3">
          <button className="btn-primary" onClick={() => patch({ creativeConnectionText: e.creativeConnectionText, reflectionText: e.reflectionText, tags: tags.split(",").map((s) => s.trim()).filter(Boolean) })}>Save changes</button>
          <button className="btn-outline" onClick={remove}>Delete</button>
          <span role="status" className="text-sm text-forest dark:text-forest-light">{msg}</span>
        </div>
      </div>
    </div>
  );
}
