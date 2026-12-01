export interface YouTubeData { videoId: string | null; title: string | null; thumbnailUrl: string | null }

/** Returns an empty result (never throws) if the key is missing, quota is exhausted, or nothing is found. */
export async function fetchYouTubeVideo(topic: string): Promise<YouTubeData> {
  const empty: YouTubeData = { videoId: null, title: null, thumbnailUrl: null };
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return empty;
  try {
    const url = new URL("https://www.googleapis.com/youtube/v3/search");
    url.search = new URLSearchParams({
      part: "snippet", q: `${topic} explained`, type: "video", videoEmbeddable: "true",
      safeSearch: "strict", maxResults: "1", key,
    }).toString();
    const res = await fetch(url);
    if (!res.ok) return empty;
    const item = (await res.json())?.items?.[0];
    if (!item?.id?.videoId) return empty;
    return {
      videoId: item.id.videoId,
      title: item.snippet?.title ?? null,
      thumbnailUrl: item.snippet?.thumbnails?.medium?.url ?? null,
    };
  } catch {
    return empty;
  }
}
