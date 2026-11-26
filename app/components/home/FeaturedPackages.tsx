import Image from "next/image";
import Link from "next/link";
import type { FeaturedPackage } from "@/types/homepage";
import { EmptyState } from "@/app/components/ui/EmptyState";

interface FeaturedPackagesProps {
  packages: FeaturedPackage[];
}

export function FeaturedPackages({ packages }: FeaturedPackagesProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-pine uppercase">
            Guided Expeditions
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Featured Tour Packages
          </h2>
        </div>
        <Link
          href="/packages"
          className="text-sm font-medium text-pine transition hover:text-pine-dark"
        >
          View all packages →
        </Link>
      </div>

      <div className="mt-8">
        {packages.length === 0 ? (
          <EmptyState
            title="No featured tour packages yet"
            description="Seasonal Himalayan itineraries and guided group departures will appear here once published and featured."
            actionLabel="Browse All Packages"
            actionHref="/packages"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/30 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                  <Image
                    src={pkg.cover_image_url}
                    alt={pkg.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
                    {pkg.duration_nights}N / {pkg.duration_days}D
                  </span>
                  {pkg.difficulty && (
                    <span className="absolute top-3 right-3 rounded-full bg-ochre px-2.5 py-1 text-xs font-medium text-white">
                      {pkg.difficulty}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-pine">{pkg.region}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">
                    {pkg.title}
                  </h3>
                  {pkg.route_summary && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {pkg.route_summary}
                    </p>
                  )}

                  <div className="mt-auto flex items-end justify-between border-t border-border-stone pt-4">
                    <div>
                      <span className="block text-[11px] text-ink-muted">
                        Starting from
                      </span>
                      <span className="text-lg font-semibold tabular-nums text-ink">
                        ₹{pkg.price_inr.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="rounded-full bg-pine px-4 py-2 text-xs font-semibold text-white transition hover:bg-pine-dark"
                    >
                      View Itinerary
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}