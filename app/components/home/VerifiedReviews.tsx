import type { VerifiedReview } from "@/types/homepage";
import { EmptyState } from "@/app/components/ui/EmptyState";

interface VerifiedReviewsProps {
  reviews: VerifiedReview[];
}

export function VerifiedReviews({ reviews }: VerifiedReviewsProps) {
  return (
    <section className="border-t border-border-stone bg-mist/40 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-widest text-pine uppercase">
            Completed Bookings Only
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Verified Traveller Reviews
          </h2>
        </div>

        <div className="mt-8">
          {reviews.length === 0 ? (
            <EmptyState
              title="Verified reviews coming soon"
              description="Only approved reviews from travellers who have completed a Bharat Bound booking are showcased here."
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <figure
                  key={review.id}
                  className="flex flex-col rounded-2xl border border-border-stone bg-surface p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      aria-label={`Rated ${review.rating} out of 5`}
                      className="flex items-center gap-0.5 text-ochre"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={i < review.rating ? "opacity-100" : "opacity-25"}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-medium text-pine">
                      Verified Booking
                    </span>
                  </div>

                  {review.title && (
                    <h3 className="mt-3 text-base font-semibold text-ink">
                      {review.title}
                    </h3>
                  )}

                  <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    “{review.body}”
                  </blockquote>

                  <figcaption className="mt-5 border-t border-border-stone pt-3.5 text-xs">
                    <p className="font-semibold text-ink">
                      {review.reviewer_name}
                      {review.reviewer_city ? `, ${review.reviewer_city}` : ""}
                    </p>
                    {(review.package_title || review.travelled_month) && (
                      <p className="mt-0.5 text-ink-muted">
                        {[review.package_title, review.travelled_month]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}