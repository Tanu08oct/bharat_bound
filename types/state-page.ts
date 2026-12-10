import type { MediaAssetRecord } from "@/lib/media";

export interface StateDetailRecord {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  detailed_overview: string | null;
  hero_image_id: string | null;
  highlights: string[];
  seo_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image_id: string | null;
  show_adventure_categories: boolean;
  status: "draft" | "published";
  display_order: number;
  created_at: string;
  updated_at: string;
  hero_image: MediaAssetRecord | null;
  og_image: MediaAssetRecord | null;
}

export interface StateDistrictCard {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  display_order: number;
  hero_image: MediaAssetRecord | null;
}

export interface StateDestinationCard {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  best_time_to_visit: string | null;
  difficulty: string | null;
  altitude_meters: number | null;
  activities: string[];
  is_featured_in_state?: boolean;
  state_featured_order?: number;
  display_order: number;
  district: {
    id: string;
    name: string;
    slug: string;
  };
  hero_image: MediaAssetRecord | null;
}

export interface StateItineraryCard {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  duration_days: number | null;
  travel_style: string | null;
  route_overview: string | null;
  display_order: number;
  featured_image: MediaAssetRecord | null;
}

export interface StateAdventureCategory {
  name: string;
  slug: string;
  count: number;
}

export interface StateDetailPayload {
  state: StateDetailRecord;
  districts: StateDistrictCard[];
  destinations: StateDestinationCard[];
  itineraries: StateItineraryCard[];
  adventureCategories: StateAdventureCategory[];
}