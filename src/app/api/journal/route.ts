import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { Topic } from "@/lib/db/models/Topic";
import { JournalEntry } from "@/lib/db/models/JournalEntry";
import { getOrCreateSettings } from "@/lib/db/models/Settings";
import { computeStreak, isoDay } from "@/lib/utils/date";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Search + filter across every journal entry. ?q= ?tag= ?favorite=true ?bookmarked=true ?mood= */
export async function GET(req: Request) {
  try {
    await connectDB();
    const sp = new URL(req.url).searchParams;
    const filter: Record<string, unknown> = {};
    const q = sp.get("q")?.trim();
    if (q) {
      const re = new RegExp(esc(q), "i");
      filter.$or = [{ topicTitle: re }, { topicCategory: re }, { reflectionText: re }, { creativeConnectionText: re }, { tags: re }];
    }
    if (sp.get("topicId") && mongoose.isValidObjectId(sp.get("topicId"))) filter.topicId = sp.get("topicId");
    const tag = sp.get("tag");
    if (tag) filter.tags = tag.toLowerCase();
    if (sp.get("favorite") === "true") filter.isFavorite = true;
    if (sp.get("bookmarked") === "true") filter.isBookmarked = true;
    if (sp.get("mood")) filter.mood = sp.get("mood");
    const entries = await JournalEntry.find(filter).sort({ date: -1 }).limit(200).lean();
    return ok(entries);
  } catch (err) {
    return fail(err);
  }
}

/** Creates OR updates the entry for a topic (one entry per topic). Saving counts toward the streak. */
export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    if (!mongoose.isValidObjectId(body.topicId)) return fail("topicId is required", 400);
    const topic = await Topic.findById(body.topicId).lean<{ _id: unknown; title: string; category: string; readingTimeMinutes: number }>();
    if (!topic) return fail("Topic not found", 404);

    const tags = Array.isArray(body.tags)
      ? [...new Set(body.tags.map((t: string) => String(t).trim().toLowerCase()).filter(Boolean))]
      : undefined;

    const update: Record<string, unknown> = { topicTitle: topic.title, topicCategory: topic.category, readingTimeMinutes: topic.readingTimeMinutes };
    for (const k of ["creativeConnectionText", "reflectionText", "voiceTranscriptRaw", "mood", "isFavorite", "isBookmarked"]) {
      if (body[k] !== undefined) update[k] = body[k];
    }
    if (tags) update.tags = tags;

    const entry = await JournalEntry.findOneAndUpdate(
      { topicId: topic._id },
      { $set: update, $setOnInsert: { date: new Date() } },
      { upsert: true, new: true }
    ).lean();

    const settings = await getOrCreateSettings();
    const today = isoDay();
    if (settings.streak.lastCompletedDate !== today) {
      const current = computeStreak(settings.streak.lastCompletedDate, settings.streak.current);
      settings.streak.current = current;
      settings.streak.longest = Math.max(settings.streak.longest, current);
      settings.streak.lastCompletedDate = today;
      await settings.save();
    }
    return ok(entry, 201);
  } catch (err) {
    return fail(err);
  }
}
