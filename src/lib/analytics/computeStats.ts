import { Topic } from "@/lib/db/models/Topic";
import { JournalEntry } from "@/lib/db/models/JournalEntry";
import { getOrCreateSettings } from "@/lib/db/models/Settings";
import { CATEGORIES } from "@/lib/utils/categories";

export async function getAnalyticsSummary() {
  const [settings, topics, entries] = await Promise.all([
    getOrCreateSettings(),
    Topic.find({}, { category: 1, readingTimeMinutes: 1, dateAssigned: 1 }).lean<{ category: string; readingTimeMinutes?: number; dateAssigned: Date }[]>(),
    JournalEntry.find({}, { date: 1 }).lean<{ date: Date }[]>(),
  ]);

  const byCat = new Map<string, number>();
  for (const t of topics) byCat.set(t.category, (byCat.get(t.category) || 0) + 1);
  const categoryBreakdown = [...byCat.entries()].map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count);

  const monthly = new Map<string, number>();
  for (const t of topics) {
    const m = new Date(t.dateAssigned).toISOString().slice(0, 7);
    monthly.set(m, (monthly.get(m) || 0) + 10);
  }
  for (const e of entries) {
    const m = new Date(e.date).toISOString().slice(0, 7);
    monthly.set(m, (monthly.get(m) || 0) + 5);
  }
  const max = Math.max(1, ...monthly.values());
  const monthlyCuriosityScore = [...monthly.entries()]
    .map(([month, raw]) => ({ month, score: Math.round((raw / max) * 100) }))
    .sort((a, b) => a.month.localeCompare(b.month));

  const minutes = topics.reduce((s, t) => s + (t.readingTimeMinutes || 0), 0);
  return {
    streak: { current: settings.streak.current, longest: settings.streak.longest },
    topicsCompleted: topics.length,
    reflectionsWritten: entries.length,
    hoursLearned: Math.round((minutes / 60) * 10) / 10,
    categoriesExplored: byCat.size,
    totalCategories: CATEGORIES.length,
    mostExploredCategory: categoryBreakdown[0] ?? null,
    leastExploredCategory: categoryBreakdown.length ? categoryBreakdown[categoryBreakdown.length - 1] : null,
    categoryBreakdown,
    monthlyCuriosityScore,
  };
}

export async function getHeatmapData() {
  const [topics, entries] = await Promise.all([
    Topic.find({}, { dateAssigned: 1 }).lean<{ dateAssigned: Date }[]>(),
    JournalEntry.find({}, { date: 1 }).lean<{ date: Date }[]>(),
  ]);
  const byDate = new Map<string, number>();
  for (const t of topics) {
    const d = new Date(t.dateAssigned).toISOString().slice(0, 10);
    byDate.set(d, (byDate.get(d) || 0) + 1);
  }
  for (const e of entries) {
    const d = new Date(e.date).toISOString().slice(0, 10);
    byDate.set(d, (byDate.get(d) || 0) + 1);
  }
  return [...byDate.entries()].map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date));
}
