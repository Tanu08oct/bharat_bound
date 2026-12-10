// import Image from "next/image";
// import Link from "next/link";
// import { EmptyState } from "@/app/components/ui/EmptyState";
// import { getMediaPublicUrl } from "@/lib/media";
// import type { DistrictSummary } from "@/types/regional";

// interface StateDistrictsProps {
//   stateName: string;
//   stateSlug: string;
//   districts: DistrictSummary[];
// }

// export function StateDistricts({
//   stateName,
//   stateSlug,
//   districts,
// }: StateDistrictsProps) {
//   return (
//     <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//       <div>
//         <p className="text-xs font-semibold tracking-widest text-pine uppercase">
//           By Territory
//         </p>
//         <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
//           Explore Districts in {stateName}
//         </h2>
//       </div>

//       <div className="mt-8">
//         {districts.length === 0 ? (
//           <EmptyState
//             title={`District guides for ${stateName} are coming soon`}
//             description="Published districts for this state will appear here once added."
//           />
//         ) : (
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {districts.map((district) => {
//               const imgUrl = getMediaPublicUrl(district.hero_image);
//               return (
//                 <Link
//                   key={district.id}
//                   href={`/regions/${stateSlug}/${district.slug}`}
//                   className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/30 hover:shadow-md"
//                 >
//                   <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
//                     {imgUrl && (
//                       <Image
//                         src={imgUrl}
//                         alt={district.hero_image?.alt_text || district.name}
//                         fill
//                         sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//                         className="object-cover transition duration-300 group-hover:scale-105"
//                       />
//                     )}
//                   </div>
//                   <div className="flex flex-1 flex-col p-4">
//                     <h3 className="text-base font-semibold text-ink group-hover:text-pine">
//                       {district.name}
//                     </h3>
//                     <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted">
//                       {district.short_description}
//                     </p>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/media";
import type { StateDistrictCard } from "@/types/state-page";

interface StateDistrictsProps {
  stateName: string;
  stateSlug: string;
  districts: StateDistrictCard[];
}

export function StateDistricts({
  stateName,
  stateSlug,
  districts,
}: StateDistrictsProps) {
  if (districts.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <p className="text-xs font-semibold tracking-widest text-pine uppercase">
        Regional Territories
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Explore Districts in {stateName}
      </h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {districts.map((district) => {
          const imgUrl = resolveMediaUrl(district.hero_image);
          return (
            <Link
              key={district.id}
              href={`/states/${stateSlug}/${district.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:border-pine/40 hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
                {imgUrl && (
                  <Image
                    src={imgUrl}
                    alt={district.hero_image?.alt_text || district.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-base font-semibold text-ink group-hover:text-pine">
                  {district.name}
                </h3>
                {district.short_description && (
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                    {district.short_description}
                  </p>
                )}
                <span className="mt-auto pt-3 text-xs font-medium text-pine">
                  Explore district →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}