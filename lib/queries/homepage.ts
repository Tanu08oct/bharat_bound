import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type { HomepageData } from "@/types/homepage";

// Stateless client without cookies() so it can run safely inside "use cache"
function createPublicSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

export async function getHomepageData(): Promise<HomepageData> {
  "use cache";
  cacheLife({
    revalidate: 300, // 5 minutes (matches your previous revalidate = 300)
  });
  cacheTag("homepage-data");

  const supabase = createPublicSupabaseClient();

  const [destinationsRes, storiesRes, packagesRes, reviewsRes] =
    await Promise.all([
      supabase
        .from("destinations")
        .select(
          "id, slug, name, region, summary, cover_image_url, best_season, altitude_meters, difficulty"
        )
        .eq("status", "published")
        .eq("is_featured", true)
        .order("featured_order", { ascending: true, nullsFirst: false })
        .limit(6),

      supabase
        .from("travel_stories")
        .select(
          "id, slug, title, excerpt, cover_image_url, location_label, read_time_minutes, published_at, author_name, author_avatar_url"
        )
        .eq("status", "published")
        .eq("is_featured", true)
        .order("featured_order", { ascending: true, nullsFirst: false })
        .limit(4),

      supabase
        .from("tour_packages")
        .select(
          "id, slug, title, region, route_summary, duration_days, duration_nights, price_inr, season_window, difficulty, cover_image_url"
        )
        .eq("status", "published")
        .eq("is_featured", true)
        .order("featured_order", { ascending: true, nullsFirst: false })
        .limit(6),

      supabase
        .from("booking_reviews")
        .select(
          "id, rating, title, body, reviewer_name, reviewer_city, package_title, travelled_month, created_at"
        )
        .eq("is_approved", true)
        .eq("is_featured", true)
        .eq("booking_status", "completed")
        .order("featured_order", { ascending: true, nullsFirst: false })
        .limit(6),
    ]);

  return {
    destinations: destinationsRes.data ?? [],
    stories: storiesRes.data ?? [],
    packages: packagesRes.data ?? [],
    reviews: reviewsRes.data ?? [],
  };
}
