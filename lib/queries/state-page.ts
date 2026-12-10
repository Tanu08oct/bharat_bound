import { cache } from "react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  StateAdventureCategory,
  StateDestinationCard,
  StateDetailPayload,
  StateDetailRecord,
  StateDistrictCard,
  StateItineraryCard,
} from "@/types/state-page";

interface DestinationQueryRow {
  id: string;
  name: string;
  slug: string;
  short_description: string | null;
  best_time_to_visit: string | null;
  difficulty: string | null;
  altitude_meters: number | null;
  activities: unknown;
  is_featured_in_state: boolean;
  state_featured_order: number | null;
  display_order: number;
  district: {
    id: string;
    name: string;
    slug: string;
    state_id: string;
    status: string;
  };
  hero_image: StateDestinationCard["hero_image"];
}

interface ItineraryLinkQueryRow {
  display_order: number | null;
  itinerary: {
    id: string;
    title: string;
    slug: string;
    short_description: string | null;
    duration_days: number | null;
    travel_style: string | null;
    route_overview: string | null;
    display_order: number | null;
    status: string;
    featured_image: StateItineraryCard["featured_image"];
  };
}

function parseHighlights(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
      }
    } catch {
      return [];
    }
  }
  return [];
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const getStateDetailBySlug = cache(
  async (slug: string): Promise<StateDetailPayload | null> => {
    const supabase = await createSupabaseServerClient();

    const { data: stateRow, error: stateError } = await supabase
      .from("states")
      .select(
        `
        id,
        name,
        slug,
        short_description,
        detailed_overview,
        hero_image_id,
        highlights,
        seo_title,
        meta_description,
        canonical_url,
        og_title,
        og_description,
        og_image_id,
        show_adventure_categories,
        status,
        display_order,
        created_at,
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

    const state: StateDetailRecord = {
      ...(stateRow as unknown as Omit<StateDetailRecord, "highlights">),
      highlights: parseHighlights(stateRow.highlights),
    };

    const [districtsRes, destinationsRes, itinerariesRes] = await Promise.all([
      supabase
        .from("districts")
        .select(
          `
          id,
          name,
          slug,
          short_description,
          display_order,
          hero_image:media_assets!districts_hero_image_id_fkey(*)
        `
        )
        .eq("state_id", state.id)
        .eq("status", "published")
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
          is_featured_in_state,
          state_featured_order,
          display_order,
          district:districts!inner(id, name, slug, state_id, status),
          hero_image:media_assets!destinations_hero_image_id_fkey(*)
        `
        )
        .eq("district.state_id", state.id)
        .eq("district.status", "published")
        .eq("status", "published")
        .order("is_featured_in_state", { ascending: false })
        .order("state_featured_order", { ascending: true })
        .order("display_order", { ascending: true })
        .limit(9),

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
            travel_style,
            route_overview,
            display_order,
            status,
            featured_image:media_assets!itineraries_featured_image_id_fkey(*)
          )
        `
        )
        .eq("state_id", state.id)
        .eq("itinerary.status", "published")
        .order("display_order", { ascending: true }),
    ]);

    const districts = (districtsRes.data ?? []) as unknown as StateDistrictCard[];

    // Deduplicate destinations by ID
    const seenIds = new Set<string>();
    const destinations: StateDestinationCard[] = [];
    const destinationRows = (destinationsRes.data ?? []) as unknown as DestinationQueryRow[];

    for (const row of destinationRows) {
      if (!seenIds.has(row.id)) {
        seenIds.add(row.id);
        destinations.push({
          id: row.id,
          name: row.name,
          slug: row.slug,
          short_description: row.short_description,
          best_time_to_visit: row.best_time_to_visit,
          difficulty: row.difficulty,
          altitude_meters: row.altitude_meters,
          activities: Array.isArray(row.activities)
            ? row.activities.filter((a): a is string => typeof a === "string")
            : [],
          is_featured_in_state: row.is_featured_in_state,
          state_featured_order: row.state_featured_order ?? undefined,
          display_order: row.display_order,
          district: {
            id: row.district.id,
            name: row.district.name,
            slug: row.district.slug,
          },
          hero_image: row.hero_image,
        });
      }
    }

    const itineraryRows = (itinerariesRes.data ?? []) as unknown as ItineraryLinkQueryRow[];
    const itineraries: StateItineraryCard[] = itineraryRows.map((link) => ({
      id: link.itinerary.id,
      title: link.itinerary.title,
      slug: link.itinerary.slug,
      short_description: link.itinerary.short_description,
      duration_days: link.itinerary.duration_days,
      travel_style: link.itinerary.travel_style,
      route_overview: link.itinerary.route_overview,
      display_order: link.display_order ?? link.itinerary.display_order ?? 0,
      featured_image: link.itinerary.featured_image,
    }));

    // Derive adventure categories only when enabled and backed by published data
    let adventureCategories: StateAdventureCategory[] = [];
    if (state.show_adventure_categories && destinations.length > 0) {
      const map = new Map<string, { name: string; count: number }>();
      for (const dest of destinations) {
        for (const activity of dest.activities) {
          const key = toSlug(activity);
          if (!key) continue;
          const prev = map.get(key);
          map.set(key, {
            name: prev?.name ?? activity.trim(),
            count: (prev?.count ?? 0) + 1,
          });
        }
      }
      adventureCategories = Array.from(map.entries())
        .map(([catSlug, val]) => ({ slug: catSlug, name: val.name, count: val.count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
    }

    return {
      state,
      districts,
      destinations,
      itineraries,
      adventureCategories,
    };
  }
);

