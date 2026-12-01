import { fetchWikipediaData } from "@/lib/external/wikipedia";
import { ok, fail } from "@/lib/api";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const title = new URL(req.url).searchParams.get("title");
  if (!title) return fail("Missing ?title=", 400);
  return ok(await fetchWikipediaData(title));
}
