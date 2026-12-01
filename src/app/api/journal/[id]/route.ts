import mongoose from "mongoose";
import { connectDB } from "@/lib/db/connect";
import { JournalEntry } from "@/lib/db/models/JournalEntry";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";

const EDITABLE = ["creativeConnectionText", "reflectionText", "mood", "isFavorite", "isBookmarked", "tags"];

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) return fail("Invalid id", 400);
    await connectDB();
    const e = await JournalEntry.findById(params.id).lean();
    return e ? ok(e) : fail("Entry not found", 404);
  } catch (err) {
    return fail(err);
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) return fail("Invalid id", 400);
    await connectDB();
    const body = await req.json();
    const update: Record<string, unknown> = {};
    for (const k of EDITABLE) if (body[k] !== undefined) update[k] = body[k];
    if (Array.isArray(update.tags)) {
      update.tags = [...new Set((update.tags as string[]).map((t) => String(t).trim().toLowerCase()).filter(Boolean))];
    }
    const e = await JournalEntry.findByIdAndUpdate(params.id, { $set: update }, { new: true }).lean();
    return e ? ok(e) : fail("Entry not found", 404);
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    if (!mongoose.isValidObjectId(params.id)) return fail("Invalid id", 400);
    await connectDB();
    const e = await JournalEntry.findByIdAndDelete(params.id).lean();
    return e ? ok({ deleted: true }) : fail("Entry not found", 404);
  } catch (err) {
    return fail(err);
  }
}
