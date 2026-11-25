interface WikipediaSearchResult {
  pageid: number;
  title: string;
  snippet: string;
}

interface WikipediaSummary {
  title: string;
  extract: string;
  pageid: number;
  thumbnail?: {
    source: string;
    width: number;
    height: number;
  };
  originalimage?: {
    source: string;
    width: number;
    height: number;
  };
  content_urls?: {
    desktop?: {
      page: string;
    };
  };
  description?: string;
}

interface WikipediaData {
  pageTitle: string;
  pageId: number;
  canonicalUrl: string;
  summary: string;
  thumbnail: string | null;
  description: string | null;
}

const WIKIPEDIA_API_BASE = 'https://en.wikipedia.org/api/rest_v1';
const WIKIPEDIA_REST_API = 'https://en.wikipedia.org/w/api.php';

// Simple in-memory cache
const wikipediaCache = new Map<string, WikipediaData>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

function getCacheKey(searchTerm: string): string {
  return searchTerm.toLowerCase().trim();
}

function getCachedData(searchTerm: string): WikipediaData | null {
  const key = getCacheKey(searchTerm);
  const cached = wikipediaCache.get(key);
  if (cached) {
    return cached;
  }
  return null;
}

function setCachedData(searchTerm: string, data: WikipediaData): void {
  const key = getCacheKey(searchTerm);
  wikipediaCache.set(key, data);
  
  // Set expiration
  setTimeout(() => {
    wikipediaCache.delete(key);
  }, CACHE_TTL);
}

function cleanSearchTerm(term: string): string {
  return term
    .replace(/:.*/g, '') // Remove everything after colon
    .replace(/[^\w\s-]/g, '') // Remove special characters except hyphens
    .trim();
}

async function searchWikipedia(searchTerm: string): Promise<WikipediaSearchResult | null> {
  try {
    const searchUrl = `${WIKIPEDIA_REST_API}?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&format=json&origin=*`;
    const searchResponse = await fetch(searchUrl);
    const searchData = await searchResponse.json();
    
    if (!searchData.query?.search?.[0]) {
      return null;
    }
    
    return searchData.query.search[0];
  } catch (error) {
    console.error('Wikipedia search error:', error);
    return null;
  }
}

async function getWikipediaSummary(pageTitle: string): Promise<WikipediaSummary | null> {
  try {
    const summaryUrl = `${WIKIPEDIA_API_BASE}/page/summary/${encodeURIComponent(pageTitle)}?origin=*`;
    const summaryResponse = await fetch(summaryUrl);
    
    if (!summaryResponse.ok) {
      return null;
    }
    
    const summary: WikipediaSummary = await summaryResponse.json();
    return summary;
  } catch (error) {
    console.error('Wikipedia summary error:', error);
    return null;
  }
}

async function getWikipediaData(searchTerm: string): Promise<WikipediaData | null> {
  // Check cache first
  const cached = getCachedData(searchTerm);
  if (cached) {
    return cached;
  }

  // Try multiple search strategies
  const searchStrategies = [
    searchTerm,
    cleanSearchTerm(searchTerm),
    searchTerm.split(':')[0], // Remove subtitle
    searchTerm.replace(/\s+/g, '-'), // Replace spaces with hyphens
  ];

  let bestResult: WikipediaSearchResult | null = null;
  
  for (const strategy of searchStrategies) {
    if (!strategy || strategy === searchTerm) continue; // Skip first if it's the same
    
    const result = await searchWikipedia(strategy);
    if (result) {
      bestResult = result;
      break;
    }
  }

  // If no alternative found, try original search
  if (!bestResult) {
    bestResult = await searchWikipedia(searchTerm);
  }

  if (!bestResult) {
    return null;
  }

  // Get full summary data
  const summary = await getWikipediaSummary(bestResult.title);
  if (!summary) {
    return null;
  }

  // Construct canonical URL
  const canonicalUrl = summary.content_urls?.desktop?.page ?? "";

  // Get best image
  let thumbnail: string | null = null;
  if (summary.originalimage?.source) {
    thumbnail = summary.originalimage.source;
  } else if (summary.thumbnail?.source) {
    thumbnail = summary.thumbnail.source;
  }

  const wikipediaData: WikipediaData = {
    pageTitle: summary.title,
    pageId: summary.pageid,
    canonicalUrl,
    summary: summary.extract || summary.description || '',
    thumbnail,
    description: summary.description || summary.extract?.substring(0, 200) || '',
  };

  // Cache the result
  setCachedData(searchTerm, wikipediaData);

  return wikipediaData;
}

async function getFallbackImage(searchTerm: string): Promise<string> {
  const fallbackImages = [
    'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800', // Brain/neuron
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800', // Science/abstract
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800', // Technology
    'https://images.unsplash.com/photo-1461301214746-1e790926d323?w=800', // Nature
    'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800', // Abstract
  ];

  // Simple hash-based selection for consistency
  const hash = searchTerm.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return fallbackImages[hash % fallbackImages.length];
}

export async function enrichTopicWithWikipedia(topic: {
  title: string;
  subtitle: string;
  category: string;
  difficulty: string;
  readingTime: number;
  explanation: string;
  whyItMatters: string;
  quote: string;
}) {
  try {
    // Search Wikipedia using only the title (not subtitle)
    const wikipediaData = await getWikipediaData(topic.title);
    
    if (wikipediaData) {
      return {
        ...topic,
        imageUrl: wikipediaData.thumbnail || await getFallbackImage(topic.title),
        wikipedia: {
          pageTitle: wikipediaData.pageTitle,
          pageId: wikipediaData.pageId,
          canonicalUrl: wikipediaData.canonicalUrl,
          summary: wikipediaData.summary,
          thumbnail: wikipediaData.thumbnail,
          description: wikipediaData.description,
        },
      };
    }

    // Fallback if Wikipedia fails
    return {
      ...topic,
      imageUrl: await getFallbackImage(topic.title),
      wikipedia: null,
    };
  } catch (error) {
    console.error('Error enriching topic with Wikipedia data:', error);
    // Return topic with fallback even if Wikipedia fails
    return {
      ...topic,
      imageUrl: await getFallbackImage(topic.title),
      wikipedia: null,
    };
  }
}

export function clearWikipediaCache(): void {
  wikipediaCache.clear();
}
