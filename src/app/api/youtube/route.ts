import { fetchYouTubeVideo } from "@/lib/external/youtube";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const query = new URL(req.url).searchParams.get("query");
  if (!query) return fail("Missing ?query=", 400);
  return ok(await fetchYouTubeVideo(query));
}
