import Link from "next/link";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/lib/data/static-homepage";
import { cacheLife } from "next/cache";
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}
export async  function Footer() {
   const currentYear = await getCurrentYear();
  return (
    <footer className="border-t border-border-stone bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold text-ink"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pine text-sm font-bold text-white">
                BB
              </span>
              <span>Bharat Bound</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              A Himalayan travel discovery and explorer-community platform built
              for authentic mountain journeys across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border-stone px-3.5 py-1.5 text-xs font-medium text-ink-muted transition hover:border-pine hover:text-pine"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Explore Regions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {FOOTER_COLUMNS.explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-pine">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {FOOTER_COLUMNS.platform.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-pine">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-ink uppercase">
              Bharat Bound
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              {FOOTER_COLUMNS.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-pine">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border-stone pt-6 text-xs text-ink-muted sm:flex-row">
            <p>© {currentYear} Bharat Bound. All rights reserved.</p>
          <p>Crafted for Himalayan explorers.</p>
        </div>
      </div>
    </footer>
  );
}