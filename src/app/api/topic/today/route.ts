import { getOrCreateTodayTopic } from "@/lib/services/topic";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET() {
  try {
    return ok(await getOrCreateTodayTopic());
  } catch (err) {
    return fail(err);
  }
}
export const POST = GET;
