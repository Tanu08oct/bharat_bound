// import Link from "next/link";
// import type { DerivedAdventureCategory } from "@/types/regional";

// interface StateAdventureCategoriesProps {
//   stateName: string;
//   categories: DerivedAdventureCategory[];
// }

// export function StateAdventureCategories({
//   stateName,
//   categories,
// }: StateAdventureCategoriesProps) {
//   if (categories.length === 0) return null;

//   return (
//     <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//       <div>
//         <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
//           Experiences
//         </p>
//         <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
//           Adventures in {stateName}
//         </h2>
//       </div>

//       <div className="mt-6 flex flex-wrap gap-3">
//         {categories.map((cat) => (
//           <Link
//             key={cat.slug}
//             href={`/search?q=${encodeURIComponent(cat.name)}&type=adventures`}
//             className="inline-flex items-center gap-2 rounded-full border border-border-stone bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:border-pine hover:bg-mist hover:text-pine"
//           >
//             <span>{cat.name}</span>
//             <span className="rounded-full bg-mist px-2 py-0.5 text-xs tabular-nums text-ink-muted">
//               {cat.count}
//             </span>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }
import Link from "next/link";
import type { StateAdventureCategory } from "@/types/state-page";

interface StateAdventureCategoriesProps {
  stateName: string;
  stateSlug: string;
  categories: StateAdventureCategory[];
}

export function StateAdventureCategories({
  stateName,
  stateSlug,
  categories,
}: StateAdventureCategoriesProps) {
  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
        By Experience
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
        Adventures in {stateName}
      </h2>

      <div className="mt-6 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/search?state=${encodeURIComponent(stateSlug)}&q=${encodeURIComponent(cat.name)}`}
            className="inline-flex items-center gap-2 rounded-full border border-border-stone bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:border-pine hover:bg-mist hover:text-pine"
          >
            <span>{cat.name}</span>
            <span className="rounded-full bg-mist px-2 py-0.5 text-xs tabular-nums text-ink-muted">
              {cat.count}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}