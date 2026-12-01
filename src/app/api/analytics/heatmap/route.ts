import { connectDB } from "@/lib/db/connect";
import { getHeatmapData } from "@/lib/analytics/computeStats";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await connectDB();
    return ok(await getHeatmapData());
  } catch (err) {
    return fail(err);
  }
}
