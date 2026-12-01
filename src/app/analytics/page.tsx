"use client";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Summary {
  streak: { current: number; longest: number };
  topicsCompleted: number; reflectionsWritten: number; hoursLearned: number;
  categoriesExplored: number; totalCategories: number;
  mostExploredCategory: { category: string; count: number } | null;
  leastExploredCategory: { category: string; count: number } | null;
  categoryBreakdown: { category: string; count: number }[];
  monthlyCuriosityScore: { month: string; score: number }[];
}

function Heatmap({ cells }: { cells: { date: string; count: number }[] }) {
  const map = new Map(cells.map((c) => [c.date, c.count]));
  const days: { date: string; count: number }[] = [];
  const end = new Date();
  for (let i = igWeeks() * 7 - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate() - i));
    const k = d.toISOString().slice(0, 10);
    days.push({ date: k, count: map.get(k) || 0 });
  }
  const shade = (n: number) => (n === 0 ? "bg-beige/50 dark:bg-ink-700" : n === 1 ? "bg-forest/40" : n === 2 ? "bg-forest/70" : "bg-forest");
  return (
    <div className="overflow-x-auto">
      <div className="grid grid-flow-col grid-rows-7 gap-1" style={{ width: "max-content" }}>
        {days.map((d) => <div key={d.date} title={`${d.date}: ${d.count}`} className={`h-3.5 w-3.5 rounded-sm ${shade(d.count)}`} />)}
      </div>
    </div>
  );
}
function igWeeks() { return 20; }

export default function AnalyticsPage() {
  const [s, setS] = useState<Summary | null>(null);
  const [heat, setHeat] = useState<{ date: string; count: number }[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetch("/api/analytics/summary"), fetch("/api/analytics/heatmap")])
      .then(async ([a, b]) => { const da = await a.json(); if (!a.ok) throw new Error(da.error); setS(da); if (b.ok) setHeat(await b.json()); })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p role="alert" className="text-red-700">{error}</p>;
  if (!s) return <p className="text-warm-gray">Loading…</p>;

  const stats: [string, string | number][] = [
    ["Current streak", `${s.streak.current} d`], ["Longest streak", `${s.streak.longest} d`],
    ["Topics", s.topicsCompleted], ["Hours learned", s.hoursLearned],
    ["Categories", `${s.categoriesExplored}/${s.totalCategories}`], ["Reflections", s.reflectionsWritten],
  ];
  const tick = { fontSize: 11, fill: "#8A8378" };
  return (
    <div className="space-y-8">
      <div><p className="eyebrow">Analytics</p><h1 className="mt-2 text-4xl sm:text-5xl">Your curiosity, mapped</h1></div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map(([l, v]) => (
          <div key={l} className="card !p-5"><p className="eyebrow">{l}</p><p className="mt-2 font-serif text-3xl text-ink-800 dark:text-cream">{v}</p></div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card !p-5"><p className="eyebrow">Most explored</p><p className="mt-2 font-serif text-xl">{s.mostExploredCategory ? `${s.mostExploredCategory.category} (${s.mostExploredCategory.count})` : "—"}</p></div>
        <div className="card !p-5"><p className="eyebrow">Least explored</p><p className="mt-2 font-serif text-xl">{s.leastExploredCategory ? `${s.leastExploredCategory.category} (${s.leastExploredCategory.count})` : "—"}</p></div>
      </div>
      <div className="card"><p className="eyebrow mb-4">Learning heatmap · last 20 weeks</p><Heatmap cells={heat} /></div>
      <div className="card">
        <p className="eyebrow mb-4">Categories explored</p>
        {s.categoryBreakdown.length === 0 ? <p className="text-sm text-warm-gray">No data yet.</p> : (
          <div className="h-72"><ResponsiveContainer><BarChart data={s.categoryBreakdown.slice(0, 12)} margin={{ left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8DCC8" vertical={false} />
            <XAxis dataKey="category" tick={tick} interval={0} angle={-30} textAnchor="end" height={70} />
            <YAxis allowDecimals={false} tick={tick} />
            <Tooltip /><Bar dataKey="count" fill="#3F5B4C" radius={[6, 6, 0, 0]} />
          </BarChart></ResponsiveContainer></div>
        )}
      </div>
      <div className="card">
        <p className="eyebrow mb-4">Monthly curiosity score</p>
        {s.monthlyCuriosityScore.length === 0 ? <p className="text-sm text-warm-gray">No data yet.</p> : (
          <div className="h-60"><ResponsiveContainer><LineChart data={s.monthlyCuriosityScore} margin={{ left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8DCC8" vertical={false} />
            <XAxis dataKey="month" tick={tick} /><YAxis domain={[0, 100]} tick={tick} /><Tooltip />
            <Line type="monotone" dataKey="score" stroke="#3B6EA5" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart></ResponsiveContainer></div>
        )}
      </div>
    </div>
  );
}
