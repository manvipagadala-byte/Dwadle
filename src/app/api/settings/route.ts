import { connectDB } from "@/lib/db/connect";
import { getOrCreateSettings } from "@/lib/db/models/Settings";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";

const EDITABLE = ["darkMode", "dailyReminderEnabled", "dailyReminderTime", "preferredCategories", "excludedCategories", "readingGoalMinutes"];

export async function GET() {
  try {
    await connectDB();
    return ok((await getOrCreateSettings()).toObject());
  } catch (err) {
    return fail(err);
  }
}

export async function PATCH(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const s = await getOrCreateSettings();
    for (const k of EDITABLE) if (body[k] !== undefined) s.set(k, body[k]);
    await s.save();
    return ok(s.toObject());
  } catch (err) {
    return fail(err);
  }
}
export const POST = PATCH;
