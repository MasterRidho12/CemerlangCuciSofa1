"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin, Star, Truck } from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS,
  getJakartaOpenStatus,
  MARQUEE_ITEMS,
} from "@/data/business";
import { GoogleMark, WhatsAppIcon } from "./Icons";

const HERO_WA_URL = buildWhatsAppUrl(
  "Halo Dimooy Sablon, saya ingin konsultasi dan kirim desain untuk pesanan sablon/konveksi."
);

export function Hero() {
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const status = getJakartaOpenStatus();
    setIsOpen(status ? status.isOpen : null);
  }, []);

  return (
    <section id="beranda" className="relative overflow-hidden bg-[#0D0E11] text-white">
      {/* Full-bleed edge-to-edge editorial stage */}
      <div className="relative flex min-h-[92svh] flex-col justify-between lg:min-h-[calc(100svh-42px)]">
        {/* Mirrored horizontal frame places glowing amber squeegee cleanly on the right focal plane */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/hero-sablon.jpg"
            alt="Pengrajin menarik rakel tinta kuning amber di atas kaos hitam pada meja sablon rel workshop Dimooy Sablon"
            fill
            priority
            sizes="100vw"
            className="-scale-x-100 object-cover object-[36%_40%] sm:object-[38%_42%] lg:object-center"
          />
          {/* Mobile readability scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0E11]/88 via-[#0D0E11]/58 to-[#0D0E11] lg:hidden" />
          {/* Desktop art-directed directional vignette keeping squeegee hands rich & vibrant */}
          <div className="absolute inset-0 hidden bg-[linear-gradient(96deg,rgba(13,14,17,0.96)_0%,rgba(13,14,17,0.88)_36%,rgba(13,14,17,0.52)_56%,rgba(13,14,17,0.14)_82%,rgba(13,14,17,0.22)_100%)] lg:block" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0D0E11]/82 via-[#0D0E11]/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0D0E11] via-[#0D0E11]/60 to-transparent" />
          <div className="surface-grain absolute inset-0 opacity-[0.045]" />
        </div>

        {/* Main monumental copy area */}
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-end px-4 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-36 lg:items-center lg:py-28">
          <div className="max-w-2xl">
            <div className="hero-enter flex flex-wrap items-center gap-2.5">
              <a
                href="#testimoni"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#0D0E11]/65 px-3.5 py-1.5 text-xs font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-[#FFAE1B]/70 sm:text-[13px]"
              >
                <GoogleMark className="h-3.5 w-3.5 shrink-0" />
                <span className="font-display font-bold tabular-nums text-white">
                  {BUSINESS.rating}
                </span>
                <span
                  className="flex items-center gap-0.5 text-[#FFAE1B]"
                  aria-label="5 dari 5 bintang"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <span className="text-zinc-300">
                  {BUSINESS.reviewCount} ulasan asli
                </span>
              </a>

              {isOpen !== null && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#0D0E11]/55 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isOpen ? "bg-emerald-400" : "bg-zinc-400"
                    }`}
                    aria-hidden="true"
                  />
                  {isOpen ? "Buka s/d 21.00 WIB" : "Buka Sen–Sab 09.00 WIB"}
                </span>
              )}
            </div>

            <h1 className="font-display hero-enter hero-enter-delay-1 mt-6 text-[2.5rem] leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.65rem]">
              Jasa Konveksi &amp; Sablon Kaos{" "}
              <span className="relative inline-block text-[#FFAE1B]">
                Berkualitas
                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:-bottom-2 sm:h-3"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 10.5C68 3.5 198 1.5 277 8.5"
                    stroke="#FFAE1B"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              di Bekasi.
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-[15px] leading-relaxed text-zinc-200/92 sm:text-lg sm:leading-relaxed">
              Kaos komunitas, seragam PDH kampus, jaket varsity, hingga seragam
              senam &amp; jersey. Sablon tajam tidak lengket saat dicuci, bahan
              adem nyaman dipakai, harga langsung dari workshop Tambun Selatan.
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={HERO_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FFAE1B] px-6 py-3.5 text-sm font-bold text-[#0D0E11] shadow-[0_14px_38px_rgba(255,174,27,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC048] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFAE1B] sm:w-auto sm:px-7 sm:text-[15px]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>Konsultasi &amp; Kirim Desain via WA</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#layanan"
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-[#0D0E11]/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:border-white/55 hover:bg-[#0D0E11]/80 sm:w-auto sm:text-[15px]"
              >
                <span>Jelajahi Katalog</span>
                <ArrowDown
                  className="h-4 w-4 text-[#FFAE1B] transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Seamless full-width architectural info dock anchored to hero base */}
        <div className="hero-enter hero-enter-delay-4 relative border-t border-white/12 bg-[#0D0E11]/76 backdrop-blur-xl">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 sm:pr-36">
            <div className="flex items-center gap-3.5 py-3.5 sm:py-4 sm:pr-6">
              <span className="font-display text-2xl font-extrabold tabular-nums text-[#FFAE1B]">
                5,0
              </span>
              <div className="text-xs leading-snug">
                <p className="font-semibold text-white">
                  {BUSINESS.reviewCount}/42 Ulasan Bintang 5
                </p>
                <p className="text-zinc-400">Terverifikasi di Google Maps</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3.5 sm:px-6 sm:py-4">
              <MapPin
                className="h-5 w-5 shrink-0 text-[#FFAE1B]"
                aria-hidden="true"
              />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-white">
                  Setiamekar, Tambun Selatan
                </p>
                <p className="text-zinc-400">Meja sablon &amp; jahit internal</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 py-3.5 sm:py-4 sm:pl-6">
              <Truck
                className="h-5 w-5 shrink-0 text-[#FFAE1B]"
                aria-hidden="true"
              />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-white">Kirim Se-Indonesia</p>
                <p className="text-zinc-400">Ambil workshop atau ekspedisi</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic amber studio ticker ribbon */}
      <div
        className="overflow-hidden bg-[#FFAE1B] py-3 text-[#0D0E11]"
        aria-label="Ringkasan layanan Dimooy Sablon"
      >
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-7 pr-7"
            >
              {MARQUEE_ITEMS.map((label) => (
                <span
                  key={`${dup}-${label}`}
                  className="font-display inline-flex items-center gap-7 text-xs font-extrabold tracking-[0.16em] uppercase sm:text-[13px]"
                >
                  <span>{label}</span>
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#0D0E11]"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
