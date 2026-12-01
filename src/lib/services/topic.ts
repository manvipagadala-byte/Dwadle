import { Topic } from "@/lib/db/models/Topic";
import { getOrCreateSettings } from "@/lib/db/models/Settings";
import { connectDB } from "@/lib/db/connect";
import { startOfDayUTC } from "@/lib/utils/date";
import { generateUniqueTopic, normalizeTitle } from "@/lib/ai/generateTopic";
import { generateRandomConnection, generateReflectiveQuestions, generateRabbitHole } from "@/lib/ai/generateExtras";
import { fetchWikipediaData } from "@/lib/external/wikipedia";
import { fetchYouTubeVideo } from "@/lib/external/youtube";

/** Returns today's topic; generates + stores it on the first request of the day. */
export async function getOrCreateTodayTopic() {
  await connectDB();
  const today = startOfDayUTC();

  const existing = await Topic.findOne({ dateAssigned: today }).lean();
  if (existing) return existing;

  const settings = await getOrCreateSettings();
  const base = await generateUniqueTopic({
    preferred: settings.preferredCategories,
    excluded: settings.excludedCategories,
  });

  const [connection, questions, rabbitHole, wikipedia, youtube] = await Promise.all([
    generateRandomConnection(base.title, base.category),
    generateReflectiveQuestions(base.title, base.description).catch(() => [] as string[]),
    generateRabbitHole(base.title, base.category).catch(() => []),
    fetchWikipediaData(base.title),
    fetchYouTubeVideo(base.title),
  ]);

  try {
    const doc = await Topic.create({
      ...base,
      titleNormalized: normalizeTitle(base.title),
      readingTimeMinutes: Number(base.readingTimeMinutes) || 5,
      randomConnection: connection,
      aiQuestions: questions,
      rabbitHole,
      wikipedia,
      youtube,
      dateAssigned: today,
    });
    return doc.toObject();
  } catch (err) {
    // Two simultaneous requests: the unique dateAssigned index rejected ours, so return the winner.
    if ((err as { code?: number }).code === 11000) {
      const winner = await Topic.findOne({ dateAssigned: today }).lean();
      if (winner) return winner;
    }
    throw err;
  }
}
