// import type { StateRecord } from "@/types/regional";

// interface StateOverviewProps {
//   state: StateRecord;
// }

// export function StateOverview({ state }: StateOverviewProps) {
//   const highlights = Array.isArray(state.highlights) ? state.highlights : [];

//   return (
//     <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//       <div className="grid gap-10 lg:grid-cols-12">
//         <div className="lg:col-span-7">
//           <p className="text-xs font-semibold tracking-widest text-pine uppercase">
//             Regional Overview
//           </p>
//           <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
//             Exploring {state.name}
//           </h2>
//           <p className="mt-4 text-base leading-relaxed text-ink">
//             {state.short_description}
//           </p>
//           {state.detailed_overview && (
//             <div className="mt-4 space-y-4 text-sm leading-7 text-ink-muted whitespace-pre-line">
//               {state.detailed_overview}
//             </div>
//           )}
//         </div>

//         {highlights.length > 0 && (
//           <aside className="lg:col-span-5">
//             <div className="rounded-2xl border border-border-stone bg-surface p-6">
//               <h3 className="text-sm font-semibold tracking-wide text-ink uppercase">
//                 Key Highlights
//               </h3>
//               <ul className="mt-4 space-y-3.5">
//                 {highlights.map((item, idx) => (
//                   <li key={`${item.title}-${idx}`} className="flex gap-3">
//                     <span
//                       aria-hidden="true"
//                       className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ochre"
//                     />
//                     <div>
//                       <p className="text-sm font-semibold text-ink">
//                         {item.title}
//                       </p>
//                       {item.description && (
//                         <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
//                           {item.description}
//                         </p>
//                       )}
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </aside>
//         )}
//       </div>
//     </section>
//   );
// }
import type { StateDetailRecord } from "@/types/state-page";

interface StateOverviewProps {
  state: StateDetailRecord;
}

export function StateOverview({ state }: StateOverviewProps) {
  const hasOverview = Boolean(state.detailed_overview?.trim());
  const hasHighlights = state.highlights.length > 0;

  if (!hasOverview && !hasHighlights) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className={hasHighlights ? "lg:col-span-7" : "lg:col-span-9"}>
          <p className="text-xs font-semibold tracking-widest text-pine uppercase">
            Regional Overview
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Discover {state.name}
          </h2>
          {hasOverview && (
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink-muted whitespace-pre-line">
              {state.detailed_overview}
            </div>
          )}
        </div>

        {hasHighlights && (
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-border-stone bg-surface p-6 sm:p-7">
              <h3 className="text-xs font-semibold tracking-widest text-ochre uppercase">
                State Highlights
              </h3>
              <ul className="mt-5 space-y-3.5">
                {state.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pine"
                    />
                    <span className="text-sm leading-relaxed text-ink">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}