import type { MetadataRoute } from "next";
import { getPublishedStateSlugs } from "@/lib/queries/states";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://bharatbound.in";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const states = await getPublishedStateSlugs();

  return [
    { url: SITE_URL, lastModified: new Date() },
    ...states.map((s) => ({
      url: `${SITE_URL}/regions/${s.slug}`,
      lastModified: new Date(s.updated_at),
    })),
  ];
}