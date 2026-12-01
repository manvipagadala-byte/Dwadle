export function startOfDayUTC(date: Date = new Date()): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}
export function isoDay(date: Date = new Date()): string {
  return startOfDayUTC(date).toISOString().slice(0, 10);
}
export function daysBetween(a: Date, b: Date): number {
  return Math.round((startOfDayUTC(a).getTime() - startOfDayUTC(b).getTime()) / 86400000);
}
/** Streak after completing something today. Same day = unchanged, next day = +1, gap = reset to 1. */
export function computeStreak(last: string | null, current: number, today = new Date()): number {
  if (!last) return 1;
  const gap = daysBetween(today, new Date(last));
  if (gap <= 0) return current || 1;
  if (gap === 1) return current + 1;
  return 1;
}
