// import Image from "next/image";
// import Link from "next/link";
// import { UnifiedSearchBar } from "@/app/components/home/UnifiedSearchBar";
// import { getMediaPublicUrl } from "@/lib/media";
// import type { StateRecord } from "@/types/regional";

// interface StateHeroProps {
//   state: StateRecord;
// }

// export function StateHero({ state }: StateHeroProps) {
//   const heroUrl = getMediaPublicUrl(state.hero_image);

//   return (
//     <section className="relative isolate overflow-hidden bg-ink">
//       <div className="relative min-h-[480px] w-full sm:min-h-[540px] lg:min-h-[600px]">
//         {heroUrl && (
//           <Image
//             src={heroUrl}
//             alt={state.hero_image?.alt_text || `${state.name} Himalayan landscape`}
//             title={state.hero_image?.title ?? undefined}
//             fill
//             priority
//             sizes="100vw"
//             className="object-cover object-center"
//           />
//         )}
//         <div
//           aria-hidden="true"
//           className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70"
//         />

//         <div className="relative mx-auto flex min-h-[480px] max-w-5xl flex-col justify-between px-4 py-8 sm:min-h-[540px] sm:px-6 lg:min-h-[600px]">
//           <nav aria-label="Breadcrumb" className="text-xs text-white/85">
//             <ol className="flex items-center gap-2">
//               <li>
//                 <Link href="/" className="transition hover:text-white">
//                   Home
//                 </Link>
//               </li>
//               <li aria-hidden="true">/</li>
//               <li>
//                 <Link href="/regions" className="transition hover:text-white">
//                   Regions
//                 </Link>
//               </li>
//               <li aria-hidden="true">/</li>
//               <li aria-current="page" className="font-medium text-white">
//                 {state.name}
//               </li>
//             </ol>
//           </nav>

//           <div className="my-auto py-10 text-center">
//             <span className="inline-flex rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
//               Himalayan Regional Guide
//             </span>
//             <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
//               {state.name}
//             </h1>
//             <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
//               {state.short_description}
//             </p>

//             <UnifiedSearchBar />
//           </div>

//           {state.hero_image?.photographer_credit && (
//             <p className="text-right text-[11px] text-white/70">
//               Photo: {state.hero_image.photographer_credit}
//             </p>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/media";
import type { StateDetailRecord } from "@/types/state-page";
import { StateSearchBar } from "./StateSearchBar";

interface StateHeroProps {
  state: StateDetailRecord;
}

export function StateHero({ state }: StateHeroProps) {
  const heroUrl = resolveMediaUrl(state.hero_image);


  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="relative min-h-[500px] w-full sm:min-h-[560px] lg:min-h-[620px]">
        {heroUrl ? (
          <Image
            src={heroUrl}
            alt={state.hero_image?.alt_text || `${state.name} mountain landscape`}
            title={state.hero_image?.title ?? undefined}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-pine-dark" aria-hidden="true" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/70"
        />

        <div className="relative mx-auto flex min-h-[500px] max-w-6xl flex-col justify-between px-4 py-7 sm:min-h-[560px] sm:px-6 lg:min-h-[620px] lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-white/85">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/states" className="transition hover:text-white">
                  States
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-white">
                {state.name}
              </li>
            </ol>
          </nav>

          <div className="my-auto py-10 text-center">
            <p className="inline-flex rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
              Himalayan Travel Guide
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {state.name}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {state.short_description}
            </p>

            <StateSearchBar stateName={state.name} stateSlug={state.slug} />
          </div>

          {state.hero_image?.photographer_credit ? (
            <p className="text-right text-[11px] text-white/75">
              Photo: {state.hero_image.photographer_credit}
            </p>
          ) : (
            <div />
          )}
        </div>
      </div>
    </section>
  );
}
