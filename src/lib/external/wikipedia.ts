export interface WikipediaData {
  summary: string;
  imageUrl: string | null;
  articleUrl: string | null;
  fetchedAt: string;
}

const UA = { "User-Agent": "CuriosityEngine/1.0 (personal learning app)", Accept: "application/json" };

async function trySummary(title: string): Promise<WikipediaData | null> {
  try {
    const res = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title.replace(/ /g, "_")), {
      headers: UA,
      redirect: "follow",
    });
    if (!res.ok) return null;
    const d = await res.json();
    if (!d.extract || d.type === "disambiguation") return null;
    return {
      summary: d.extract,
      imageUrl: d.originalimage?.source || d.thumbnail?.source || null,
      articleUrl: d.content_urls?.desktop?.page || null,
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

async function searchTitle(q: string): Promise<string | null> {
  try {
    const url = new URL("https://en.wikipedia.org/w/api.php");
    url.search = new URLSearchParams({ action: "query", list: "search", srsearch: q, format: "json", srlimit: "1", origin: "*" }).toString();
    const res = await fetch(url, { headers: UA });
    if (!res.ok) return null;
    return (await res.json())?.query?.search?.[0]?.title ?? null;
  } catch {
    return null;
  }
}

/** Direct title lookup, then search fallback, then a graceful empty result (never throws). */
export async function fetchWikipediaData(title: string): Promise<WikipediaData> {
  const direct = await trySummary(title);
  if (direct) return direct;
  const hit = await searchTitle(title);
  if (hit) {
    const viaSearch = await trySummary(hit);
    if (viaSearch) return viaSearch;
  }
  return { summary: "No Wikipedia summary is available for this topic.", imageUrl: null, articleUrl: null, fetchedAt: new Date().toISOString() };
}
