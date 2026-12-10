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
import { getStateDetailBySlug } from "@/lib/queries/state-page";
import { resolveMediaUrl } from "@/lib/media";



interface StatePageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://bharatbound.in";

export async function generateMetadata({
  params,
}: StatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const payload = await getStateDetailBySlug(slug);

  if (!payload) {
    return {
      title: "State Not Found | Bharat Bound",
      robots: { index: false, follow: false },
    };
  }

  const { state } = payload;
  const title = state.seo_title || `${state.name} Travel Guide | Bharat Bound`;
  const description = state.meta_description || state.short_description;
  const canonical = state.canonical_url || `${SITE_URL}/states/${state.slug}`;
  const ogImageUrl =
    resolveMediaUrl(state.og_image) || resolveMediaUrl(state.hero_image);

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

export default async function StateDetailPage({ params }: StatePageProps) {
  const { slug } = await params;
  const payload = await getStateDetailBySlug(slug);

  if (!payload) {
    notFound();
  }

  const { state, districts, destinations, itineraries, adventureCategories } =
    payload;

  const pageUrl = state.canonical_url || `${SITE_URL}/states/${state.slug}`;
  const heroUrl = resolveMediaUrl(state.hero_image);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "States",
            item: `${SITE_URL}/states`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main className="flex-1">
        <StateHero state={state} />
        <StateOverview state={state} />
        <StateItineraries stateName={state.name} itineraries={itineraries} />
        <StateDistricts
          stateName={state.name}
          stateSlug={state.slug}
          districts={districts}
        />
        <StateDestinations
          stateName={state.name}
          destinations={destinations}
        />
        {state.show_adventure_categories && (
          <StateAdventureCategories
            stateName={state.name}
            stateSlug={state.slug}
            categories={adventureCategories}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}