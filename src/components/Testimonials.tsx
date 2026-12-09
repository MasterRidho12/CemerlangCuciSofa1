import { ArrowUpRight, Star } from "lucide-react";
import {
  BUSINESS,
  FEATURED_REVIEW,
  SECONDARY_REVIEWS,
} from "@/data/business";
import { GoogleMark } from "./Icons";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <section
      id="testimoni"
      className="bg-[#FAF8F3] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#8C5100] uppercase">
                Testimoni Asli Google Maps
              </p>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#101114] sm:text-5xl">
                42 ulasan masuk, semuanya bintang lima.
              </h2>
            </div>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[46px] w-fit items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#101114] shadow-[0_8px_28px_rgba(13,14,17,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(13,14,17,0.11)]"
            >
              <GoogleMark className="h-4 w-4 shrink-0" />
              <span>
                Baca semua {BUSINESS.reviewCount} ulasan ({BUSINESS.rating}★)
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#101114]"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Hero spotlight review breaking grid monotony */}
        <Reveal delayMs={60}>
          <article className="relative mt-10 overflow-hidden rounded-[32px] bg-[#0D0E11] p-6 text-white shadow-[0_24px_60px_rgba(13,14,17,0.14)] sm:p-10 lg:mt-12 lg:p-12">
            <span
              aria-hidden="true"
              className="font-display pointer-events-none absolute -top-6 right-8 select-none text-[10rem] leading-none font-extrabold text-[#FFAE1B]/12 sm:text-[14rem]"
            >
              &ldquo;
            </span>

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="flex items-center gap-1 text-[#FFAE1B]"
                    aria-label={`${FEATURED_REVIEW.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: FEATURED_REVIEW.rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="h-4.5 w-4.5 fill-current"
                          aria-hidden="true"
                        />
                      )
                    )}
                  </div>
                  <span className="rounded-full border border-white/16 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-zinc-200">
                    {FEATURED_REVIEW.serviceHint}
                  </span>
                </div>

                <blockquote className="font-display mt-6 text-2xl leading-[1.2] font-bold tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.35rem]">
                  &ldquo;{FEATURED_REVIEW.quote}&rdquo;
                </blockquote>

                <div className="mt-7 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="font-display inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFAE1B] text-xs font-extrabold text-[#0D0E11]"
                  >
                    {FEATURED_REVIEW.initials}
                  </span>
                  <div>
                    <p className="text-sm leading-snug font-bold text-white sm:text-base">
                      {FEATURED_REVIEW.author}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-400">
                      <GoogleMark className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {FEATURED_REVIEW.meta} · {FEATURED_REVIEW.timeAgo}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {FEATURED_REVIEW.ownerReply && (
                <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm lg:col-span-4">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-[#FFAE1B] uppercase">
                    Balasan Dimooy Sablon
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    &ldquo;{FEATURED_REVIEW.ownerReply}&rdquo;
                  </p>
                </div>
              )}
            </div>
          </article>
        </Reveal>

        {/* Three airy companion verbatim Google Maps reviews */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {SECONDARY_REVIEWS.map((review, index) => (
            <Reveal key={review.author} delayMs={90 + index * 80}>
              <article className="flex h-full flex-col justify-between rounded-[26px] bg-white p-6 shadow-[0_12px_36px_rgba(13,14,17,0.05)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-[#FFAE1B]"
                      aria-label={`${review.rating} dari 5 bintang`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-[#F4F0E7] px-2.5 py-1 text-[11px] font-bold text-[#8C5100]">
                      {review.serviceHint}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-[15px] leading-relaxed text-zinc-800">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-7 flex items-center justify-between gap-3 border-t border-[#EFECE4] pt-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#101114] text-xs font-bold text-[#FFAE1B]"
                    >
                      {review.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm leading-snug font-bold text-[#101114]">
                        {review.author}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {review.meta} · {review.timeAgo}
                      </p>
                    </div>
                  </div>
                  <GoogleMark className="h-4 w-4 shrink-0" />
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
