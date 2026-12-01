import { connectDB } from "@/lib/db/connect";
import { generateJSON } from "@/lib/ai/gemini";
import { fetchWikipediaData } from "@/lib/external/wikipedia";
import { ok } from "@/lib/api";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type Check = { status: "ok" | "fail" | "skipped"; detail: string };

async function run(name: string, fn: () => Promise<string>): Promise<[string, Check]> {
  try {
    return [name, { status: "ok", detail: await fn() }];
  } catch (e) {
    return [name, { status: "fail", detail: (e as Error).message }];
  }
}

/** GET /api/health — verifies env vars and every external connection, with actionable messages. */
export async function GET() {
  const env = {
    MONGODB_URI: !!process.env.MONGODB_URI,
    GEMINI_API_KEY: !!process.env.GEMINI_API_KEY,
    YOUTUBE_API_KEY: !!process.env.YOUTUBE_API_KEY,
  };
  const results = await Promise.all([
    run("mongodb", async () => {
      const m = await connectDB();
      await m.connection.db!.admin().ping();
      return "Connected and ping succeeded";
    }),
    run("gemini", async () => {
      const r = await generateJSON<{ ping: string }>('Return JSON {"ping":"pong"}', 0);
      return "Model responded: " + JSON.stringify(r);
    }),
    run("wikipedia", async () => {
      const w = await fetchWikipediaData("Stoicism");
      if (!w.articleUrl) throw new Error("Wikipedia returned no result (network blocked?)");
      return "Fetched summary for Stoicism";
    }),
    run("youtube", async () => {
      if (!process.env.YOUTUBE_API_KEY) throw new Error("YOUTUBE_API_KEY not set (optional; videos will be hidden)");
      const u = new URL("https://www.googleapis.com/youtube/v3/search");
      u.search = new URLSearchParams({ part: "snippet", q: "stoicism", type: "video", maxResults: "1", key: process.env.YOUTUBE_API_KEY }).toString();
      const res = await fetch(u);
      if (!res.ok) throw new Error("YouTube API HTTP " + res.status + ": " + (await res.text()).slice(0, 200));
      return "Search succeeded";
    }),
  ]);
  const checks = Object.fromEntries(results);
  const healthy = checks.mongodb.status === "ok" && checks.gemini.status === "ok";
  return ok({ healthy, env, checks }, healthy ? 200 : 503);
}
