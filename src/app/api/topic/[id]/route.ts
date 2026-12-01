import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { Topic } from "@/lib/db/models/Topic";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) return fail("Invalid topic id", 400);
    await connectDB();
    const topic = await Topic.findById(params.id).lean();
    return topic ? ok(topic) : fail("Topic not found", 404);
  } catch (err) {
    return fail(err);
  }
}
