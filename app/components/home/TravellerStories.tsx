import Image from "next/image";
import Link from "next/link";
import type { FeaturedStory } from "@/types/homepage";
import { EmptyState } from "@/app/components/ui/EmptyState";

interface TravellerStoriesProps {
  stories: FeaturedStory[];
}

export function TravellerStories({ stories }: TravellerStoriesProps) {
  return (
    <section className="border-y border-border-stone bg-mist/60 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-ochre uppercase">
              From the Community
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Traveller Stories
            </h2>
          </div>
          <Link
            href="/stories"
            className="text-sm font-medium text-pine transition hover:text-pine-dark"
          >
            Read all stories →
          </Link>
        </div>

        <div className="mt-8">
          {stories.length === 0 ? (
            <EmptyState
              title="No featured stories right now"
              description="First-hand trail journals and mountain road-trip logs from Bharat Bound explorers will appear here once featured."
              actionLabel="Share Your Story"
              actionHref="/stories/new"
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {stories.map((story) => (
                <article
                  key={story.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border-stone bg-surface transition hover:shadow-md"
                >
                  <Link href={`/stories/${story.slug}`} className="flex flex-1 flex-col">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist">
                      <Image
                        src={story.cover_image_url}
                        alt={story.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-xs text-ink-muted">
                        {story.location_label && (
                          <span className="font-medium text-pine">
                            {story.location_label}
                          </span>
                        )}
                        {story.read_time_minutes && (
                          <span>• {story.read_time_minutes} min read</span>
                        )}
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-base font-semibold text-ink group-hover:text-pine">
                        {story.title}
                      </h3>
                      {story.excerpt && (
                        <p className="mt-1.5 line-clamp-2 text-sm text-ink-muted">
                          {story.excerpt}
                        </p>
                      )}
                      {story.author_name && (
                        <div className="mt-auto flex items-center gap-2.5 pt-4">
                          {story.author_avatar_url ? (
                            <Image
                              src={story.author_avatar_url}
                              alt={story.author_name}
                              width={28}
                              height={28}
                              className="h-7 w-7 rounded-full object-cover"
                            />
                          ) : (
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mist text-xs font-semibold text-pine">
                              {story.author_name.charAt(0).toUpperCase()}
                            </span>
                          )}
                          <span className="text-xs font-medium text-ink">
                            {story.author_name}
                          </span>
                        </div>
                      )}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}