import { connectDB } from "@/lib/db/connect";
import { getAnalyticsSummary } from "@/lib/analytics/computeStats";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await connectDB();
    return ok(await getAnalyticsSummary());
  } catch (err) {
    return fail(err);
  }
}
