import { connectDB } from "@/lib/db/connect";
import { Topic } from "@/lib/db/models/Topic";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";

/** Lists all past topics (newest first) for the History page. */
export async function GET() {
  try {
    await connectDB();
    const topics = await Topic.find({}, { title: 1, category: 1, difficulty: 1, description: 1, readingTimeMinutes: 1, dateAssigned: 1, "randomConnection.name": 1, wikipedia: 1 })
      .sort({ dateAssigned: -1 })
      .lean();
    return ok(topics);
  } catch (err) {
    return fail(err);
  }
}
