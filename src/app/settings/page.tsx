"use client";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/utils/categories";
import type { Settings } from "@/types";

export default function SettingsPage() {
  const [s, setS] = useState<Settings | null>(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/settings").then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error); setS(d); }).catch((e) => setError(e.message));
  }, []);

  if (error) return <p role="alert" className="text-red-700">{error}</p>;
  if (!s) return <p className="text-warm-gray">Loading…</p>;

  const toggleCat = (key: "preferredCategories" | "excludedCategories", c: string) => {
    const other = key === "preferredCategories" ? "excludedCategories" : "preferredCategories";
    const has = s[key].includes(c);
    setS({ ...s, [key]: has ? s[key].filter((x) => x !== c) : [...s[key], c], [other]: s[other].filter((x) => x !== c) });
  };

  async function save() {
    if (!s) return;
    if (s.dailyReminderEnabled && typeof Notification !== "undefined" && Notification.permission === "default") await Notification.requestPermission();
    const r = await fetch("/api/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
    const d = await r.json();
    if (!r.ok) { setMsg(d.error); return; }
    document.documentElement.classList.toggle("dark", !!s.darkMode);
    try { localStorage.setItem("ce-theme", s.darkMode ? "dark" : "light"); } catch { /* ignore */ }
    setMsg("Settings saved.");
  }

  const Chips = ({ k, active }: { k: "preferredCategories" | "excludedCategories"; active: string }) => (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((c) => (
        <button key={c} type="button" onClick={() => toggleCat(k, c)} aria-pressed={s[k].includes(c)}
          className={`rounded-full border px-3 py-1 text-xs transition-colors ${s[k].includes(c) ? active : "border-beige text-warm-gray hover:bg-beige/40 dark:border-ink-700"}`}>{c}</button>
      ))}
    </div>
  );

  return (
    <div className="max-w-3xl space-y-8">
      <div><p className="eyebrow">Settings</p><h1 className="mt-2 text-4xl sm:text-5xl">Make it yours</h1></div>
      <div className="card space-y-5">
        <label className="flex items-center justify-between"><span>Dark mode</span><input type="checkbox" checked={s.darkMode} onChange={(e) => setS({ ...s, darkMode: e.target.checked })} /></label>
        <label className="flex items-center justify-between"><span>Daily reminder <span className="text-xs text-warm-gray">(browser notification while the app is open)</span></span><input type="checkbox" checked={s.dailyReminderEnabled} onChange={(e) => setS({ ...s, dailyReminderEnabled: e.target.checked })} /></label>
        <label className="flex items-center justify-between gap-4"><span>Reminder time</span><input type="time" className="input !w-auto" value={s.dailyReminderTime} onChange={(e) => setS({ ...s, dailyReminderTime: e.target.value })} /></label>
        <label className="flex items-center justify-between gap-4"><span>Reading goal (minutes / day)</span><input type="number" min={1} max={120} className="input !w-24" value={s.readingGoalMinutes} onChange={(e) => setS({ ...s, readingGoalMinutes: Number(e.target.value) || 1 })} /></label>
      </div>
      <div className="card"><p className="eyebrow mb-1">Preferred categories</p><p className="mb-4 text-sm text-warm-gray">Leave empty for everything. Applies to future topics.</p><Chips k="preferredCategories" active="border-forest bg-forest text-warm-white" /></div>
      <div className="card"><p className="eyebrow mb-4">Excluded categories</p><Chips k="excludedCategories" active="border-red-800/60 bg-red-800/10 text-red-900 dark:text-red-300" /></div>
      <div className="flex items-center gap-4"><button className="btn-primary" onClick={save}>Save settings</button><span role="status" className="text-sm text-forest dark:text-forest-light">{msg}</span></div>
    </div>
  );
}
