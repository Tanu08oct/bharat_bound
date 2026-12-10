import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { StateHero } from "@/app/components/states/StateHero";
import { StateOverview } from "@/app/components/states/StateOverview";
import { StateItineraries } from "@/app/components/states/StateItineraries";
import { StateDistricts } from "@/app/components/states/StateDistricts";
import { StateDestinations } from "@/app/components/states/StateFeaturedDestinations";
import { StateAdventureCategories } from "@/app/components/states/StateAdventureCategories";
import { getStatePageData } from "@/lib/queries/states";



interface StatePageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://bharatbound.in";

function getMediaPublicUrl(media: unknown): string | undefined {
  if (typeof media === "string") return media;
  if (!media || typeof media !== "object") return undefined;

  const record = media as Record<string, unknown>;
  const url = record.public_url ?? record.publicUrl ?? record.url;
  return typeof url === "string" ? url : undefined;
}

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getStatePageData(slug);

  if (!data) {
    return { title: "Region Not Found — Bharat Bound" };
  }

  const { state } = data;
  const title = state.seo_title || `${state.name} Travel Guide — Bharat Bound`;
  const description = state.meta_description || state.short_description;
  const canonical = state.canonical_url || `${SITE_URL}/regions/${state.slug}`;
  const ogImageUrl =
    getMediaPublicUrl(state.og_image) || getMediaPublicUrl(state.hero_image);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: state.og_title || title,
      description: state.og_description || description,
      url: canonical,
      type: "website",
      images: ogImageUrl
        ? [
            {
              url: ogImageUrl,
              alt:
                state.og_image?.alt_text ||
                state.hero_image?.alt_text ||
                state.name,
            },
          ]
        : undefined,
    },
  };
}

export default async function StatePage({ params }: StatePageProps) {
  const { slug } = await params;
  const data = await getStatePageData(slug);

  if (!data) {
    notFound();
  }

  const {
    state,
    itineraries,
    districts,
    featuredDestinations,
    adventureCategories,
  } = data;

  const pageUrl = state.canonical_url || `${SITE_URL}/regions/${state.slug}`;
  const heroUrl = getMediaPublicUrl(state.hero_image);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Regions",
            item: `${SITE_URL}/regions`,
          },
          { "@type": "ListItem", position: 3, name: state.name, item: pageUrl },
        ],
      },
      {
        "@type": "TouristDestination",
        name: state.name,
        description: state.meta_description || state.short_description,
        url: pageUrl,
        image: heroUrl || undefined,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Header />

      <main className="flex-1">
        {/* 1. State Hero Section */}
        <StateHero
          state={state as unknown as Parameters<typeof StateHero>[0]["state"]}
        />

        {/* 2. State Overview */}
        <StateOverview
          state={state as unknown as Parameters<typeof StateOverview>[0]["state"]}
        />

        {/* 3. Popular Itineraries */}
        <StateItineraries
          stateName={state.name}
          itineraries={itineraries.map((itinerary) => ({
            ...itinerary,
            route_overview: "",
          }))}
        />

        {/* 4. Explore Districts */}
        <StateDistricts
          stateName={state.name}
          stateSlug={state.slug}
          districts={districts}
        />

        {/* 5. Featured Destinations */}
        <StateDestinations
          stateName={state.name}
          destinations={featuredDestinations.map((destination, index) => ({
            ...destination,
            display_order: index,
          }))}
        />

        {/* 6. Adventure Categories (Conditional) */}
        {state.show_adventure_categories && (
          <StateAdventureCategories
            stateName={state.name}
            stateSlug={state.slug}
            categories={adventureCategories}
          />
        )}
      </main>

      {/* 7. Global Footer */}
      <Footer />
    </div>
  );
}