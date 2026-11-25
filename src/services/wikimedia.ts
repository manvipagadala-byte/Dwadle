interface WikimediaImage {
  title: string;
  url: string;
  descriptionurl: string;
}

const WIKIMEDIA_API_BASE = 'https://commons.wikimedia.org/w/api.php';

export async function getWikimediaImages(searchTerm: string, limit: number = 5): Promise<WikimediaImage[]> {
  try {
    const url = `${WIKIMEDIA_API_BASE}?action=query&generator=search&gsrsearch=${encodeURIComponent(searchTerm)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|extmetadata&format=json&origin=*`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (!data.query?.pages) {
      return [];
    }
    
    const images: WikimediaImage[] = Object.values(data.query.pages)
      .map((page: any) => ({
        title: page.title,
        url: page.imageinfo?.[0]?.url || '',
        descriptionurl: page.imageinfo?.[0]?.descriptionurl || '',
      }))
      .filter((img) => img.url.length > 0);
    
    return images;
  } catch (error) {
    console.error('Error fetching Wikimedia images:', error);
    return [];
  }
}

export async function getBestWikimediaImage(searchTerm: string): Promise<string | null> {
  try {
    const images = await getWikimediaImages(searchTerm, 3);
    
    if (images.length === 0) {
      return null;
    }
    
    // Return the first image (most relevant)
    return images[0].url;
  } catch (error) {
    console.error('Error fetching best Wikimedia image:', error);
    return null;
  }
}