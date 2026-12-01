"use client";
import { useState } from "react";
import VoiceRecorder from "./VoiceRecorder";
import type { JournalEntry, Mood } from "@/types";

const MOODS: Mood[] = ["curious", "inspired", "excited", "calm", "challenged", "confused"];

export default function JournalForm({ topicId, initial, prompt }: { topicId: string; initial?: JournalEntry | null; prompt?: string }) {
  const [connection, setConnection] = useState(initial?.creativeConnectionText ?? "");
  const [reflection, setReflection] = useState(initial?.reflectionText ?? "");
  const [raw, setRaw] = useState(initial?.voiceTranscriptRaw ?? "");
  const [mood, setMood] = useState<Mood | null>(initial?.mood ?? null);
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [fav, setFav] = useState(initial?.isFavorite ?? false);
  const [bookmark, setBookmark] = useState(initial?.isBookmarked ?? false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [err, setErr] = useState("");

  async function save() {
    setState("saving"); setErr("");
    try {
      const res = await fetch("/api/journal", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topicId, creativeConnectionText: connection, reflectionText: reflection, voiceTranscriptRaw: raw,
          mood, isFavorite: fav, isBookmarked: bookmark,
          tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");
      setState("saved");
    } catch (e) {
      setErr((e as Error).message); setState("error");
    }
  }

  const label = "eyebrow mb-2 block";
  return (
    <div className="space-y-6">
      <div>
        <label htmlFor="conn" className={label}>Your connection</label>
        <textarea id="conn" rows={4} className="input" value={connection} onChange={(e) => setConnection(e.target.value)}
          placeholder={prompt || "How are these two things alike? Could one solve the other's problem?"} />
      </div>
      <div>
        <label htmlFor="refl" className={label}>Reflection</label>
        <textarea id="refl" rows={6} className="input" value={reflection} onChange={(e) => setReflection(e.target.value)} placeholder="What stayed with you? What surprised you?" />
        <div className="mt-3">
          <VoiceRecorder onText={(t) => { setReflection((p) => (p ? p + " " : "") + t); setRaw((p) => (p ? p + " " : "") + t); }} />
        </div>
      </div>
      <div>
        <span className={label}>Mood</span>
        <div className="flex flex-wrap gap-2">
          {MOODS.map((m) => (
            <button key={m} type="button" onClick={() => setMood(mood === m ? null : m)} aria-pressed={mood === m}
              className={`rounded-full border px-3 py-1 text-xs capitalize transition-colors ${mood === m ? "border-forest bg-forest text-warm-white" : "border-beige text-warm-gray hover:bg-beige/40 dark:border-ink-700"}`}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="tags" className={label}>Tags (comma separated)</label>
        <input id="tags" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="systems, patterns, nature" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} /> Favorite</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={bookmark} onChange={(e) => setBookmark(e.target.checked)} /> Bookmark</label>
        <button onClick={save} disabled={state === "saving"} className="btn-primary ml-auto">{state === "saving" ? "Saving…" : "Save entry"}</button>
      </div>
      {state === "saved" && <p role="status" className="text-sm text-forest dark:text-forest-light">Saved to your journal. Your streak is updated.</p>}
      {state === "error" && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{err}</p>}
    </div>
  );
}
