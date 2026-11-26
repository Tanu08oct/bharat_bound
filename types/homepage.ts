export interface RegionItem {
  slug: string;
  name: string;
  tagline: string;
  imageUrl: string;
  altitudeRange: string;
}

export interface AdventureCategory {
  slug: string;
  name: string;
  imageUrl: string;
}

export interface FeaturedDestination {
  id: string;
  slug: string;
  name: string;
  region: string;
  summary: string | null;
  cover_image_url: string;
  best_season: string | null;
  altitude_meters: number | null;
  difficulty: string | null;
}

export interface FeaturedStory {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string;
  location_label: string | null;
  read_time_minutes: number | null;
  published_at: string | null;
  author_name: string | null;
  author_avatar_url: string | null;
}

export interface FeaturedPackage {
  id: string;
  slug: string;
  title: string;
  region: string;
  route_summary: string | null;
  duration_days: number;
  duration_nights: number;
  price_inr: number;
  season_window: string | null;
  difficulty: string | null;
  cover_image_url: string;
}

export interface VerifiedReview {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  reviewer_name: string;
  reviewer_city: string | null;
  package_title: string | null;
  travelled_month: string | null;
  created_at: string;
}

export interface HomepageData {
  destinations: FeaturedDestination[];
  stories: FeaturedStory[];
  packages: FeaturedPackage[];
  reviews: VerifiedReview[];
}