import Image from "next/image";
import { UnifiedSearchBar } from "./UnifiedSearchBar";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative min-h-[540px] w-full sm:min-h-[600px] lg:min-h-[660px]">
        <Image
          src="/images/hero/himalayan-ridge.jpg"
          alt="Panoramic view of snow-dusted Himalayan mountain ridges at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/65"
        />

        <div className="relative mx-auto flex min-h-[540px] max-w-5xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[600px] sm:px-6 lg:min-h-[660px]">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
            Himalayan Discovery &amp; Explorer Community
          </span>

          <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover the Indian Himalayas, One Trail at a Time
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
            Plan mountain journeys across Himachal Pradesh, Ladakh, Jammu &amp;
            Kashmir, and Uttarakhand with curated routes, expeditions, and real
            field stories.
          </p>

          <UnifiedSearchBar />
        </div>
      </div>
    </section>
  );
}