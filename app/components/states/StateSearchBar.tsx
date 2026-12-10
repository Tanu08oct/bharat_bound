"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

interface StateSearchBarProps {
  stateName: string;
  stateSlug: string;
}

export function StateSearchBar({ stateName, stateSlug }: StateSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("state", stateSlug);
    if (query.trim()) params.set("q", query.trim());
    if (type !== "all") params.set("type", type);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label={`Search destinations, districts, and itineraries in ${stateName}`}
      className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-white/35 bg-white/95 p-2 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
    >
      <label htmlFor="state-search-input" className="sr-only">
        Search within {stateName}
      </label>
      <input
        id="state-search-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search destinations, districts, or itineraries in ${stateName}...`}
        className="w-full flex-1 bg-transparent px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
      />

      <div className="hidden h-6 w-px bg-border-stone sm:block" aria-hidden="true" />

      <label htmlFor="state-search-type" className="sr-only">
        Filter by content type
      </label>
      <select
        id="state-search-type"
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="rounded-xl bg-mist/80 px-3.5 py-2.5 text-sm font-medium text-ink focus:outline-none sm:bg-transparent"
      >
        <option value="all">All in {stateName}</option>
        <option value="destinations">Destinations</option>
        <option value="districts">Districts</option>
        <option value="itineraries">Itineraries</option>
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