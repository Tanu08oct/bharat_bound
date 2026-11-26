"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export function UnifiedSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("all");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (scope !== "all") params.set("type", scope);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search Himalayan destinations, adventures and packages"
      className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-white/40 bg-white/95 p-2 shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
    >
      <label htmlFor="hero-search" className="sr-only">
        Search destinations, trails, regions or packages
      </label>
      <input
        id="hero-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search regions, treks, destinations, or stories..."
        className="w-full flex-1 bg-transparent px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
      />

      <div className="hidden h-6 w-px bg-border-stone sm:block" aria-hidden="true" />

      <label htmlFor="hero-scope" className="sr-only">
        Filter search category
      </label>
      <select
        id="hero-scope"
        value={scope}
        onChange={(e) => setScope(e.target.value)}
        className="rounded-xl bg-mist/70 px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none sm:bg-transparent"
      >
        <option value="all">Everything</option>
        <option value="destinations">Destinations</option>
        <option value="packages">Tour Packages</option>
        <option value="adventures">Adventures</option>
        <option value="stories">Stories</option>
      </select>

      <button
        type="submit"
        className="rounded-xl bg-pine px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:rounded-full"
      >
        Explore
      </button>
    </form>
  );
}