export interface MediaAsset {
  id: string;
  storage_bucket: string;
  storage_path: string;
  alt_text: string;
  title: string | null;
  description: string | null;
  caption: string | null;
  original_filename: string | null;
  photographer_credit: string | null;
  width: number | null;
  height: number | null;
}

export interface StateHighlight {
  title: string;
  description?: string;
}

export interface StateRecord {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  detailed_overview: string | null;
  highlights: StateHighlight[];
  seo_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  show_adventure_categories: boolean;
  display_order: number;
  updated_at: string;
  hero_image: MediaAsset | null;
  og_image: MediaAsset | null;
}

export interface DistrictSummary {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  display_order: number;
  hero_image: MediaAsset | null;
}

export interface StateDestinationSummary {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  best_time_to_visit: string | null;
  difficulty: string | null;
  altitude_meters: number | null;
  activities: string[];
  state_featured_order: number;
  district: {
    id: string;
    name: string;
    slug: string;
  };
  hero_image: MediaAsset | null;
}

export interface StateItinerarySummary {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  duration_days: number;
  estimated_budget_inr: number | null;
  travel_style: string | null;
  display_order: number;
  featured_image: MediaAsset | null;
}

export interface DerivedAdventureCategory {
  name: string;
  slug: string;
  count: number;
}

export interface StatePageData {
  state: StateRecord;
  itineraries: StateItinerarySummary[];
  districts: DistrictSummary[];
  featuredDestinations: StateDestinationSummary[];
  adventureCategories: DerivedAdventureCategory[];
}
