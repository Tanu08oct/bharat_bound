import type { Metadata } from "next";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { HeroSection } from "@/app/components/home/HeroSection";
import { ExploreRegions } from "@/app/components/home/ExploreRegions";
import { PopularAdventures } from "@/app/components/home/PopularAdventures";
import { TrendingDestinations } from "@/app/components/home/TrendingDestinations";
import { TravellerStories } from "@/app/components/home/TravellerStories";
import { FeaturedPackages } from "@/app/components/home/FeaturedPackages";
import { VerifiedReviews } from "@/app/components/home/VerifiedReviews";
import { getHomepageData } from "@/lib/queries/homepage";

// export const revalidate = 300;

export const metadata: Metadata = {
  title: "Bharat Bound — Himalayan Travel Discovery & Explorer Community",
  description:
    "Explore Himachal Pradesh, Ladakh, Jammu & Kashmir, and Uttarakhand with curated destinations, adventure categories, tour packages, and community travel stories.",
};

export default async function HomePage() {
  const { destinations, stories, packages, reviews } = await getHomepageData();

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* 1. Header / Navigation */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero section */}
        <HeroSection />

        {/* 3. Explore Regions */}
        <ExploreRegions />

        {/* 4. Popular Adventures */}
        <PopularAdventures />

        {/* 5. Trending Destinations (Supabase manually featured) */}
        <TrendingDestinations destinations={destinations} />

        {/* 6. Traveller Stories (Supabase manually featured) */}
        <TravellerStories stories={stories} />

        {/* 7. Featured Tour Packages (Supabase manually featured) */}
        <FeaturedPackages packages={packages} />

        {/* 8. Verified Traveller Reviews (Supabase approved completed bookings) */}
        <VerifiedReviews reviews={reviews} />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}