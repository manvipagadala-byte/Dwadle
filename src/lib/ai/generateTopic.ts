import { generateJSON } from "./gemini";
import { Topic } from "@/lib/db/models/Topic";
import { CATEGORIES, randomCategory } from "@/lib/utils/categories";

export interface GeneratedTopic {
  title: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  description: string;
  readingTimeMinutes: number;
  interestingReason: string;
  quote: string;
  quoteAuthor: string;
}

const MAX_ATTEMPTS = 4;

export const normalizeTitle = (t: string) => t.trim().toLowerCase();

function buildPrompt(used: string[], allowed: string[], nudge?: string) {
  const avoid = used.length
    ? `Do NOT repeat or closely paraphrase any of these already-used topics: ${used.join(", ")}.`
    : "No topics have been used yet.";
  const cats = nudge
    ? `Choose from the "${nudge}" category.`
    : `Choose from these categories: ${allowed.join(", ")}.`;
  return `You are the curator of "Curiosity Engine", which teaches one fascinating, well-established topic per day, like a museum placard: rich, precise, never clickbait.
${cats}
${avoid}
The title must be a concrete topic that has its own Wikipedia article (e.g. "Synesthesia", "Japanese joinery").
Return ONLY JSON with exactly this shape:
{"title":string,"category":string,"difficulty":"beginner"|"intermediate"|"advanced","description":string (2-3 sentences),"readingTimeMinutes":number (3-12),"interestingReason":string (1-2 sentences),"quote":string (a real, well-attributed quote about learning or curiosity),"quoteAuthor":string}`;
}

export async function generateUniqueTopic(opts: { preferred?: string[]; excluded?: string[] } = {}): Promise<GeneratedTopic> {
  const excluded = opts.excluded ?? [];
  let allowed = (opts.preferred?.length ? opts.preferred : [...CATEGORIES]).filter((c) => !excluded.includes(c));
  if (!allowed.length) allowed = CATEGORIES.filter((c) => !excluded.includes(c));

  const recent = await Topic.find({}, { title: 1 }).sort({ createdAt: -1 }).limit(150).lean<{ title: string }[]>();
  const used: string[] = recent.map((d) => d.title);

  let lastError: unknown = null;
  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    try {
      const nudge = i > 0 ? allowed[Math.floor(Math.random() * allowed.length)] ?? randomCategory(excluded) : undefined;
      const payload = await generateJSON<GeneratedTopic>(buildPrompt(used, allowed, nudge), 0.9 + i * 0.03);
      if (!payload?.title || !payload?.description) throw new Error("Gemini returned an incomplete topic.");
      const exists = await Topic.exists({ titleNormalized: normalizeTitle(payload.title) });
      if (!exists) return payload;
      used.push(payload.title);
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(
    `Could not generate a unique topic after ${MAX_ATTEMPTS} attempts.` + (lastError ? ` Last error: ${(lastError as Error).message}` : "")
  );
}
