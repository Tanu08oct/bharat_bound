import Image from "next/image";
import Link from "next/link";
import { ADVENTURE_CATEGORIES } from "@/lib/data/static-homepage";

export function PopularAdventures() {
  return (
    <section className="border-y border-border-stone bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
              By Experience
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Popular Adventures
            </h2>
          </div>
          <Link
            href="/adventures"
            className="text-sm font-medium text-pine transition hover:text-pine-dark"
          >
            View all adventures →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {ADVENTURE_CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/adventures/${category.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border-stone bg-mist"
            >
              <Image
                src={category.imageUrl}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <span className="block text-sm font-semibold leading-snug text-white">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}