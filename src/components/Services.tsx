"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import {
  buildWhatsAppUrl,
  SERVICES,
  type ServiceId,
  type ServiceItem,
} from "@/data/business";
import { WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

type FilterValue = "all" | ServiceId;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Semua" },
  ...SERVICES.map((s) => ({ value: s.id, label: s.shortLabel })),
];

const CUSTOM_INQUIRY_URL = buildWhatsAppUrl(
  "Halo Dimooy Sablon, saya ingin tanya apakah bisa buat pakaian custom model khusus (mis. crewneck/rugby, polo, atau PDL) beserta harga dan minimal ordernya?"
);

function PosterServiceCard({
  service,
  delayMs,
}: {
  service: ServiceItem;
  delayMs: number;
}) {
  return (
    <Reveal delayMs={delayMs} className="lg:col-span-7">
      <article className="group relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#0D0E11] text-white shadow-[0_20px_50px_rgba(13,14,17,0.12)] sm:min-h-[480px] lg:h-full lg:min-h-[510px]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 1023px) 100vw, 58vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,14,17,0.48)_0%,rgba(13,14,17,0.18)_34%,rgba(13,14,17,0.86)_72%,rgba(13,14,17,0.97)_100%)]"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-3 p-5 sm:p-7">
          <div className="flex items-center gap-2">
            <span className="font-display inline-flex h-8 items-center rounded-full bg-[#FFAE1B] px-3 text-xs font-extrabold tabular-nums text-[#0D0E11]">
              {service.number}
            </span>
            <span className="rounded-full border border-white/20 bg-[#0D0E11]/55 px-3 py-1 text-xs font-medium text-zinc-100 backdrop-blur-md">
              {service.tag}
            </span>
          </div>

          <a
            href={buildWhatsAppUrl(service.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Tanya harga ${service.title} via WhatsApp`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0D0E11]/50 text-white backdrop-blur-md transition-all duration-200 group-hover:border-[#FFAE1B] group-hover:bg-[#FFAE1B] group-hover:text-[#0D0E11]"
          >
            <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
          </a>
        </div>

        <div className="relative p-5 sm:p-7 lg:p-8">
          <h3 className="font-display max-w-lg text-2xl leading-[1.08] font-extrabold tracking-[-0.028em] text-white sm:text-3xl lg:text-[2.15rem]">
            {service.title}
          </h3>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-[15px]">
            {service.summary} {service.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {service.highlights.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-xs font-medium text-zinc-100 backdrop-blur-xs"
              >
                <Check
                  className="h-3 w-3 shrink-0 text-[#FFAE1B] stroke-[2.75]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(service.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FFAE1B] px-5 py-2.5 text-sm font-bold text-[#0D0E11] transition-all duration-200 hover:bg-[#FFC048] sm:w-auto sm:px-6"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Tanya Harga &amp; Minimal Order</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function LookbookServiceCard({
  service,
  delayMs,
}: {
  service: ServiceItem;
  delayMs: number;
}) {
  return (
    <Reveal delayMs={delayMs} className="lg:col-span-5">
      <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_14px_42px_rgba(13,14,17,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_54px_rgba(13,14,17,0.11)]">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE8DD]">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 42vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <span className="font-display absolute left-4 top-4 inline-flex h-7 items-center rounded-full bg-[#0D0E11]/88 px-3 text-xs font-bold tabular-nums text-[#FFAE1B] backdrop-blur-xs">
            {service.number}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#8C5100] uppercase">
              {service.tag}
            </p>
            <h3 className="font-display mt-2 text-2xl leading-[1.1] font-extrabold tracking-[-0.025em] text-[#101114]">
              {service.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
              {service.description}
            </p>

            <ul className="mt-4 space-y-2 text-[13px] font-medium text-zinc-700">
              {service.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C5100] stroke-[2.75]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <a
              href={buildWhatsAppUrl(service.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0D0E11] px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#FFAE1B] hover:text-[#0D0E11]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Tanya Harga &amp; Minimal Order</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Services() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const spotlight =
    filter === "all" ? null : SERVICES.find((s) => s.id === filter) ?? null;

  return (
    <section
      id="layanan"
      className="relative bg-[#FAF8F3] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#8C5100] uppercase">
                Katalog &amp; Layanan Utama
              </p>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#101114] sm:text-5xl">
                Diproduksi rapi sesuai karakter tim Anda.
              </h2>
            </div>

            {/* Interactive scrollable pill category selector */}
            <div
              role="tablist"
              aria-label="Filter kategori layanan"
              className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-[#ECE7DC] p-1.5"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(option.value)}
                    className={`min-h-[38px] shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 sm:text-[13px] ${
                      active
                        ? "bg-[#0D0E11] text-white shadow-sm"
                        : "text-zinc-700 hover:text-[#0D0E11]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {spotlight ? (
          <article
            key={spotlight.id}
            className="animate-panel-in mt-10 grid grid-cols-1 overflow-hidden rounded-[32px] bg-white shadow-[0_20px_60px_rgba(13,14,17,0.08)] lg:mt-12 lg:grid-cols-12"
          >
            <div className="relative aspect-[16/10] w-full bg-[#ECE7DC] lg:col-span-7 lg:aspect-auto lg:min-h-[470px]">
              <Image
                src={spotlight.image}
                alt={spotlight.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
              <span className="font-display absolute left-5 top-5 inline-flex h-8 items-center rounded-full bg-[#FFAE1B] px-3.5 text-xs font-extrabold tabular-nums text-[#0D0E11]">
                {spotlight.number} / 04
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
              <div>
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-zinc-500 transition-colors hover:text-[#0D0E11]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Semua layanan</span>
                </button>

                <p className="mt-5 text-xs font-bold tracking-[0.16em] text-[#8C5100] uppercase">
                  {spotlight.tag}
                </p>
                <h3 className="font-display mt-2 text-2xl leading-[1.08] font-extrabold tracking-[-0.03em] text-[#101114] sm:text-4xl">
                  {spotlight.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                  {spotlight.summary} {spotlight.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm font-medium text-zinc-800">
                  {spotlight.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFAE1B]/25 text-[#8C5100]">
                        <Check
                          className="h-3 w-3 stroke-[2.75]"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppUrl(spotlight.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#FFAE1B] px-6 py-3 text-sm font-bold text-[#0D0E11] transition-colors hover:bg-[#FFC048]"
                >
                  <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
                  <span>Tanya Harga &amp; Minimal Order</span>
                </a>
                <a
                  href="#cara-order"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-bold text-zinc-600 transition-colors hover:bg-[#F3EFE6] hover:text-[#0D0E11]"
                >
                  Susun brief lengkap sebelum chat →
                </a>
              </div>
            </div>
          </article>
        ) : (
          <div className="animate-panel-in mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-7">
            {SERVICES.map((service, index) =>
              service.variant === "poster" ? (
                <PosterServiceCard
                  key={service.id}
                  service={service}
                  delayMs={index % 2 === 0 ? 0 : 90}
                />
              ) : (
                <LookbookServiceCard
                  key={service.id}
                  service={service}
                  delayMs={index % 2 === 0 ? 0 : 90}
                />
              )
            )}
          </div>
        )}

        {/* Open hairline editorial strip instead of another heavy box */}
        <Reveal delayMs={80}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-y border-[#101114]/14 py-6 sm:flex-row sm:items-center lg:mt-14">
            <p className="font-display text-lg font-bold tracking-tight text-[#101114] sm:text-xl">
              Butuh model khusus seperti{" "}
              <span className="text-[#8C5100]">
                crewneck/rugby, kaos polo, atau kemeja PDL
              </span>
              ?
            </p>
            <a
              href={CUSTOM_INQUIRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-bold text-[#101114] transition-colors hover:text-[#8C5100]"
            >
              <span className="underline decoration-[#FFAE1B] decoration-2 underline-offset-4">
                Kirim contoh model ke WA
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0E11] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#FFAE1B] group-hover:text-[#0D0E11]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
