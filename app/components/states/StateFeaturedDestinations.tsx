// import Image from "next/image";
// import Link from "next/link";
// import { EmptyState } from "@/app/components/ui/EmptyState";
// import { getMediaPublicUrl } from "@/lib/media";
// import type { StateDestinationSummary } from "@/types/regional";

// interface StateFeaturedDestinationsProps {
//   stateName: string;
//   destinations: StateDestinationSummary[];
// }

// export function StateFeaturedDestinations({
//   stateName,
//   destinations,
// }: StateFeaturedDestinationsProps) {
//   return (
//     <section className="border-t border-border-stone bg-mist/50 py-14 lg:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div>
//           <p className="text-xs font-semibold tracking-widest text-pine uppercase">
//             Editor&apos;s Selection
//           </p>
//           <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
//             Featured Destinations in {stateName}
//           </h2>
//         </div>

//         <div className="mt-8">
//           {destinations.length === 0 ? (
//             <EmptyState
//               title={`No featured destinations in ${stateName} yet`}
//               description="Highlighted trails, valleys, and mountain towns across this state will appear here once featured."
//             />
//           ) : (
//             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {destinations.map((dest) => {
//                 const imgUrl = getMediaPublicUrl(dest.hero_image);
//                 return (
//                   <Link
//                     key={dest.id}
//                     href={`/destinations/${dest.slug}`}
//                     className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/30 hover:shadow-md"
//                   >
//                     <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
//                       {imgUrl && (
//                         <Image
//                           src={imgUrl}
//                           alt={dest.hero_image?.alt_text || dest.name}
//                           fill
//                           sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                           className="object-cover transition duration-300 group-hover:scale-105"
//                         />
//                       )}
//                       <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink backdrop-blur-sm">
//                         {dest.district.name}
//                       </span>
//                     </div>

//                     <div className="flex flex-1 flex-col p-5">
//                       <h3 className="text-lg font-semibold text-ink group-hover:text-pine">
//                         {dest.name}
//                       </h3>
//                       <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
//                         {dest.short_description}
//                       </p>

//                       <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-4 text-xs text-ink-muted">
//                         {dest.best_time_to_visit && (
//                           <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink">
//                             Best: {dest.best_time_to_visit}
//                           </span>
//                         )}
//                         {dest.altitude_meters && (
//                           <span className="tabular-nums">
//                             {dest.altitude_meters.toLocaleString("en-IN")} m
//                           </span>
//                         )}
//                         {dest.difficulty && <span>• {dest.difficulty}</span>}
//                       </div>
//                     </div>
//                   </Link>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/media";
import type { StateDestinationCard } from "@/types/state-page";

interface StateDestinationsProps {
  stateName: string;
  destinations: StateDestinationCard[];
}

export function StateDestinations({
  stateName,
  destinations,
}: StateDestinationsProps) {
  if (destinations.length === 0) return null;

  return (
    <section className="border-t border-border-stone bg-mist/50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-widest text-pine uppercase">
          Curated Places
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Featured Destinations in {stateName}
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((dest) => {
            const imgUrl = resolveMediaUrl(dest.hero_image);
            return (
              <Link
                key={dest.id}
                href={`/destinations/${dest.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/40 hover:shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                  {imgUrl && (
                    <Image
                      src={imgUrl}
                      alt={dest.hero_image?.alt_text || dest.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-ink">
                    {dest.district.name}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink group-hover:text-pine">
                    {dest.name}
                  </h3>
                  {dest.short_description && (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {dest.short_description}
                    </p>
                  )}

                  {(dest.best_time_to_visit || dest.altitude_meters || dest.difficulty) && (
                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4 text-xs text-ink-muted">
                      {dest.best_time_to_visit && (
                        <span className="rounded-full bg-mist px-2.5 py-1 font-medium text-ink">
                          {dest.best_time_to_visit}
                        </span>
                      )}
                      {dest.altitude_meters && (
                        <span className="tabular-nums">
                          {dest.altitude_meters.toLocaleString("en-IN")} m
                        </span>
                      )}
                      {dest.difficulty && <span>• {dest.difficulty}</span>}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}