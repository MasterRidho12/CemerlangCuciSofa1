"use client";

import { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import {
  ADVANTAGES,
  BUSINESS,
  REVIEW_TOPICS,
  type AdvantageId,
} from "@/data/business";
import { GoogleMark } from "./Icons";
import { Reveal } from "./Reveal";

export function WhyUs() {
  const [highlighted, setHighlighted] = useState<AdvantageId | null>(null);

  return (
    <section
      id="keunggulan"
      className="bg-white py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#8C5100] uppercase">
                Kenapa Memilih Dimooy Sablon
              </p>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#101114] sm:text-5xl">
                Bukan sekadar janji—ini yang dipuji 42 pelanggan asli.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base lg:col-span-5 lg:justify-self-end">
              Setiap keunggulan kami lahir dari pola ulasan nyata di Google
              Maps. Klik salah satu topik di bawah foto untuk menyorot poin
              terkait.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: airy editorial photo stage + interactive review topic pills */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#ECE7DC] shadow-[0_20px_50px_rgba(13,14,17,0.09)] sm:aspect-[16/10] lg:aspect-[5/4]">
              <Image
                src="/images/workshop-jahit.jpg"
                alt="Penjahit mengoperasikan mesin jahit industri di ruang produksi konveksi Dimooy Sablon"
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0D0E11]/82 via-[#0D0E11]/12 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0D0E11]/72 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl font-extrabold tabular-nums text-[#FFAE1B]">
                    {BUSINESS.rating}
                  </span>
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#FFAE1B]"
                      aria-label="Rating sempurna 5 dari 5 bintang"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-0.5 text-xs text-zinc-200">
                      {BUSINESS.reviewCount} ulasan · 100% bintang 5
                    </p>
                  </div>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <GoogleMark className="h-4.5 w-4.5" />
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                Topik ulasan terbanyak di Google Maps
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {REVIEW_TOPICS.map((topic) => {
                  const isActive = highlighted === topic.linkedAdvantage;
                  return (
                    <button
                      key={topic.label}
                      type="button"
                      onClick={() =>
                        setHighlighted((prev) =>
                          prev === topic.linkedAdvantage
                            ? null
                            : topic.linkedAdvantage
                        )
                      }
                      aria-pressed={isActive}
                      className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? "bg-[#0D0E11] text-white shadow-sm"
                          : "bg-[#F3EFE6] text-[#101114] hover:bg-[#FFAE1B]/30"
                      }`}
                    >
                      <span>{topic.label}</span>
                      <span
                        className={`font-display tabular-nums ${
                          isActive ? "text-[#FFAE1B]" : "text-[#8C5100]"
                        }`}
                      >
                        {topic.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: borderless open typographic rows instead of repetitive boxed cards */}
          <div className="border-t border-[#101114]/14 lg:col-span-7">
            {ADVANTAGES.map((item, index) => {
              const active = highlighted === item.id;
              const dimmed = highlighted !== null && !active;
              return (
                <Reveal key={item.id} delayMs={index * 70}>
                  <article
                    onMouseEnter={() => setHighlighted(item.id)}
                    onMouseLeave={() => setHighlighted(null)}
                    className={`group relative border-b border-[#101114]/14 py-7 transition-all duration-300 sm:py-9 ${
                      active
                        ? "rounded-2xl bg-[#FAF8F3] px-5 -mx-5 sm:px-7 sm:-mx-7 border-transparent"
                        : dimmed
                          ? "opacity-45"
                          : "opacity-100"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-7 bottom-7 w-1 rounded-full bg-[#FFAE1B] transition-opacity duration-300 ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-8">
                      <span
                        className={`font-display shrink-0 text-3xl leading-none font-extrabold tabular-nums transition-colors duration-300 sm:text-4xl ${
                          active
                            ? "text-[#8C5100]"
                            : "text-[#101114]/20 group-hover:text-[#8C5100]"
                        }`}
                      >
                        {item.number}
                      </span>

                      <div className="flex-1">
                        <span className="text-[11px] font-bold tracking-[0.16em] text-[#8C5100] uppercase">
                          {item.keyword}
                        </span>
                        <h3 className="font-display mt-1.5 text-xl leading-snug font-extrabold tracking-[-0.02em] text-[#101114] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
