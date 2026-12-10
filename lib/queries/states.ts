import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  DerivedAdventureCategory,
  DistrictSummary,
  StateDestinationSummary,
  StateItinerarySummary,
  StatePageData,
  StateRecord,
} from "@/types/regional";

const MEDIA_SELECT = `
  id,
  storage_bucket,
  storage_path,
  alt_text,
  title,
  description,
  caption,
  original_filename,
  photographer_credit,
  width,
  height
`;

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
type Relation<T> = T | T[] | null;

type RawDestinationRow = {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  best_time_to_visit: string | null;
  difficulty: string | null;
  altitude_meters: number | null;
  activities: string[] | null;
  state_featured_order: number | null;
  district: Relation<{
    id: string;
    name: string;
    slug: string;
    state_id: string;
    status: string;
  }>;
  hero_image: StateDestinationSummary["hero_image"] | StateDestinationSummary["hero_image"][] | null;
};

type RawItineraryLinkRow = {
  display_order: number | null;
  itinerary: Relation<
    Omit<StateItinerarySummary, "display_order"> & {
      display_order: number | null;
      status: string;
    }
  >;
};

function first<T>(value: Relation<T>): T | null {
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

export const getStatePageData = cache(
  async (slug: string): Promise<StatePageData | null> => {
    const supabase = await createSupabaseServerClient();

   // src/lib/queries/states.ts
const { data: stateRow, error: stateError } = await supabase
  .from("states")
  .select(
    `
    id,
    name,
    slug,
    short_description,
    detailed_overview,
    highlights,
    seo_title,
    meta_description,
    canonical_url,
    og_title,
    og_description,
    show_adventure_categories,
    display_order,
    updated_at,
    hero_image:media_assets!states_hero_image_id_fkey(*),
    og_image:media_assets!states_og_image_id_fkey(*)
  `
  )
  .eq("slug", slug)
  .eq("status", "published")
  .maybeSingle();

    if (stateError || !stateRow) {
      return null;
    }

    const state = stateRow as unknown as StateRecord;

    const [districtsRes, itineraryLinksRes, destinationsRes] =
      await Promise.all([
        supabase
          .from("districts")
          .select(
            `
            id,
            name,
            slug,
            short_description,
            display_order,
            hero_image:media_assets!districts_hero_image_id_fkey(${MEDIA_SELECT})
          `
          )
          .eq("state_id", state.id)
          .eq("status", "published")
          .order("display_order", { ascending: true }),

        supabase
          .from("itinerary_states")
          .select(
            `
            display_order,
            itinerary:itineraries!inner(
              id,
              title,
              slug,
              short_description,
              duration_days,
              estimated_budget_inr,
              travel_style,
              display_order,
              status,
              featured_image:media_assets!itineraries_featured_image_id_fkey(${MEDIA_SELECT})
            )
          `
          )
          .eq("state_id", state.id)
          .eq("itinerary.status", "published")
          .order("display_order", { ascending: true }),

        supabase
          .from("destinations")
          .select(
            `
            id,
            name,
            slug,
            short_description,
            best_time_to_visit,
            difficulty,
            altitude_meters,
            activities,
            state_featured_order,
            district:districts!inner(id, name, slug, state_id, status),
            hero_image:media_assets!destinations_hero_image_id_fkey(${MEDIA_SELECT})
          `
          )
          .eq("district.state_id", state.id)
          .eq("district.status", "published")
          .eq("status", "published")
          .eq("is_featured_in_state", true)
          .order("state_featured_order", { ascending: true })
          .order("display_order", { ascending: true }),
      ]);

    const districts = (districtsRes.data ?? []) as unknown as DistrictSummary[];

  const itineraries: StateItinerarySummary[] = (
  (itineraryLinksRes.data ?? []) as unknown as RawItineraryLinkRow[]
).flatMap((row): StateItinerarySummary[] => {
  const itinerary = first(row.itinerary);
  if (!itinerary) return [];

  return [
    {
      ...itinerary,
      display_order: row.display_order ?? itinerary.display_order,
    } as StateItinerarySummary,
  ];
});
    // Deduplicate destinations by id
   const seenDestIds = new Set<string>();
const featuredDestinations: StateDestinationSummary[] = [];

for (const raw of (destinationsRes.data ?? []) as unknown as RawDestinationRow[]) {
  if (seenDestIds.has(raw.id)) continue;

  const district = first(raw.district);
  if (!district) continue; // inner join should guarantee this, but it keeps TS happy

  seenDestIds.add(raw.id);
  featuredDestinations.push({
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    short_description: raw.short_description,
    best_time_to_visit: raw.best_time_to_visit,
    difficulty: raw.difficulty,
    altitude_meters: raw.altitude_meters,
    activities: raw.activities ?? [],
    state_featured_order: raw.state_featured_order,
    district: {
      id: district.id,
      name: district.name,
      slug: district.slug,
    },
    hero_image: first(raw.hero_image),
  } as StateDestinationSummary);
}

    // Conditionally derive adventure categories from published state destinations
    let adventureCategories: DerivedAdventureCategory[] = [];
    if (state.show_adventure_categories) {
      const counts = new Map<string, { name: string; count: number }>();
      for (const dest of featuredDestinations) {
        for (const activity of dest.activities) {
          const slugKey = toSlug(activity);
          if (!slugKey) continue;
          const existing = counts.get(slugKey);
          if (existing) {
            existing.count += 1;
          } else {
            counts.set(slugKey, { name: activity.trim(), count: 1 });
          }
        }
      }
      adventureCategories = Array.from(counts.entries())
        .map(([catSlug, val]) => ({
          slug: catSlug,
          name: val.name,
          count: val.count,
        }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    }

    return {
      state,
      itineraries,
      districts,
      featuredDestinations,
      adventureCategories,
    };
  }
);

export async function getPublishedStateSlugs(): Promise<
  Array<{ slug: string; updated_at: string }>
> {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase
    .from("states")
    .select("slug, updated_at")
    .eq("status", "published")
    .order("display_order", { ascending: true });

  return data ?? [];
}