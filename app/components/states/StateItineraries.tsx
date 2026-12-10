// import Image from "next/image";
// import Link from "next/link";
// import { EmptyState } from "@/components/ui/EmptyState";
// import { getMediaPublicUrl } from "@/lib/media";
// import type { StateItinerarySummary } from "@/types/regional";

// interface StateItinerariesProps {
//   stateName: string;
//   itineraries: StateItinerarySummary[];
// }

// export function StateItineraries({
//   stateName,
//   itineraries,
// }: StateItinerariesProps) {
//   return (
//     <section className="border-y border-border-stone bg-surface py-14 lg:py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div>
//           <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
//             Curated Routes
//           </p>
//           <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
//             Popular Itineraries in {stateName}
//           </h2>
//         </div>

//         <div className="mt-8">
//           {itineraries.length === 0 ? (
//             <EmptyState
//               title={`No published itineraries for ${stateName} yet`}
//               description="Multi-day regional itineraries and trail plans for this state will appear here once published."
//             />
//           ) : (
//             <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {itineraries.map((item) => {
//                 const imgUrl = getMediaPublicUrl(item.featured_image);
//                 return (
//                   <Link
//                     key={item.id}
//                     href={`/itineraries/${item.slug}`}
//                     className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-canvas transition hover:border-pine/30 hover:shadow-md"
//                   >
//                     <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
//                       {imgUrl && (
//                         <Image
//                           src={imgUrl}
//                           alt={item.featured_image?.alt_text || item.title}
//                           fill
//                           sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                           className="object-cover transition duration-300 group-hover:scale-105"
//                         />
//                       )}
//                       <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-sm">
//                         {item.duration_days}{" "}
//                         {item.duration_days === 1 ? "Day" : "Days"}
//                       </span>
//                       {item.travel_style && (
//                         <span className="absolute top-3 right-3 rounded-full bg-pine/90 px-2.5 py-1 text-[11px] font-medium text-white">
//                           {item.travel_style}
//                         </span>
//                       )}
//                     </div>

//                     <div className="flex flex-1 flex-col p-5">
//                       <h3 className="text-lg font-semibold text-ink group-hover:text-pine">
//                         {item.title}
//                       </h3>
//                       <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
//                         {item.short_description}
//                       </p>
//                       <span className="mt-auto pt-4 text-xs font-semibold text-pine">
//                         View day-wise plan →
//                       </span>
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
import type { StateItineraryCard } from "@/types/state-page";

interface StateItinerariesProps {
  stateName: string;
  itineraries: StateItineraryCard[];
}

export function StateItineraries({
  stateName,
  itineraries,
}: StateItinerariesProps) {
  if (itineraries.length === 0) return null;

  return (
    <section className="border-y border-border-stone bg-surface py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
          Curated Routes
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Popular Itineraries in {stateName}
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itineraries.map((item) => {
            const imgUrl = resolveMediaUrl(item.featured_image);
            return (
              <Link
                key={item.id}
                href={`/itineraries/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-canvas transition hover:border-pine/40 hover:shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist">
                  {imgUrl && (
                    <Image
                      src={imgUrl}
                      alt={item.featured_image?.alt_text || item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  )}
                  {item.duration_days && (
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-ink">
                      {item.duration_days}{" "}
                      {item.duration_days === 1 ? "Day" : "Days"}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-ink group-hover:text-pine">
                    {item.title}
                  </h3>
                  {item.short_description && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                      {item.short_description}
                    </p>
                  )}
                  {item.route_overview && (
                    <p className="mt-3 text-xs text-ink-muted">
                      {item.route_overview}
                    </p>
                  )}
                  <span className="mt-auto pt-4 text-xs font-semibold text-pine">
                    View itinerary →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}