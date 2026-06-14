// ─── Surya Homes · Marketplace Listings Management ──────────────────────────

import { MarketplaceListing, marketplaceListings as defaultListings } from '@/data/listings';

const LISTINGS_KEY = 'surya_marketplace_listings_v1';

// Initialize with default YouTube URLs
const YOUTUBE_SAMPLES = [
  'https://www.youtube.com/embed/dQw4w9WgXcQ',
  'https://www.youtube.com/embed/9bZkp7q19f0',
  'https://www.youtube.com/embed/kJQP7kiw5Fk',
  'https://www.youtube.com/embed/60ItHLz5WEA',
  'https://www.youtube.com/embed/fJ9rUzIMcZQ',
];

export function getListings(): MarketplaceListing[] {
  if (typeof window === 'undefined') return defaultListings;
  try {
    const stored = localStorage.getItem(LISTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    // Initialize with default data + random YouTube URLs
    const initialized = defaultListings.map((listing, index) => ({
      ...listing,
      youtubeUrl: YOUTUBE_SAMPLES[index % YOUTUBE_SAMPLES.length],
    }));
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(initialized));
    return initialized;
  } catch {
    return defaultListings;
  }
}

export function saveListings(listings: MarketplaceListing[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
}

export function updateListingYoutubeUrl(id: string, youtubeUrl: string): boolean {
  const listings = getListings();
  const index = listings.findIndex(l => l.id === id);
  if (index === -1) return false;
  
  listings[index] = { ...listings[index], youtubeUrl };
  saveListings(listings);
  return true;
}

export function getListingById(id: string): MarketplaceListing | null {
  const listings = getListings();
  return listings.find(l => l.id === id) || null;
}

export function initializeListings() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(LISTINGS_KEY)) {
    const initialized = defaultListings.map((listing, index) => ({
      ...listing,
      youtubeUrl: YOUTUBE_SAMPLES[index % YOUTUBE_SAMPLES.length],
    }));
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(initialized));
  }
}
