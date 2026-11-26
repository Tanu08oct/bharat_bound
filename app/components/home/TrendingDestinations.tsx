import Image from "next/image";
import Link from "next/link";
import type { FeaturedDestination } from "@/types/homepage";
import { EmptyState } from "@/app/components/ui/EmptyState";

interface TrendingDestinationsProps {
  destinations: FeaturedDestination[];
}

export function TrendingDestinations({ destinations }: TrendingDestinationsProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-pine uppercase">
            Curated Picks
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Trending Destinations
          </h2>
        </div>
        <Link
          href="/destinations"
          className="text-sm font-medium text-pine transition hover:text-pine-dark"
        >
          Browse all destinations →
        </Link>
      </div>

      <div className="mt-8">
        {destinations.length === 0 ? (
          <EmptyState
            title="Featured destinations are being curated"
            description="Our editorial team is selecting the next set of Himalayan destinations to highlight here. You can still explore all published places."
            actionLabel="Explore Destinations"
            actionHref="/destinations"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((dest) => (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/30 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                  <Image
                    src={dest.cover_image_url}
                    alt={dest.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur-sm">
                    {dest.region}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink group-hover:text-pine">
                    {dest.name}
                  </h3>
                  {dest.summary && (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {dest.summary}
                    </p>
                  )}

                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 text-xs text-ink-muted">
                    {dest.best_season && (
                      <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink">
                        Best: {dest.best_season}
                      </span>
                    )}
                    {dest.altitude_meters && (
                      <span className="tabular-nums">
                        {dest.altitude_meters.toLocaleString("en-IN")} m
                      </span>
                    )}
                    {dest.difficulty && <span>• {dest.difficulty}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}