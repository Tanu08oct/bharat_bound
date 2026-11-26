import Image from "next/image";
import Link from "next/link";
import { HIMALAYAN_REGIONS } from "@/lib/data/static-homepage";

export function ExploreRegions() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-pine uppercase">
            Four Himalayan Frontiers
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Explore Regions
          </h2>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          Choose your mountain territory to browse regional trails, seasonal
          guides, and expedition itineraries.
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HIMALAYAN_REGIONS.map((region) => (
          <Link
            key={region.slug}
            href={`/regions/${region.slug}`}
            className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-border-stone bg-mist"
          >
            <Image
              src={region.imageUrl}
              alt={region.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <div className="relative p-5 text-white">
              <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
                {region.altitudeRange}
              </span>
              <h3 className="mt-2 text-xl font-semibold">{region.name}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/85">
                {region.tagline}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}