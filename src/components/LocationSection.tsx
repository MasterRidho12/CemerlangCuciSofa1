"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Navigation,
  Phone,
  Truck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS,
  getJakartaOpenStatus,
  OPENING_HOURS,
} from "@/data/business";
import { Reveal } from "./Reveal";

export function LocationSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    isOpen: boolean;
    dayIndex: number;
  } | null>(null);

  useEffect(() => {
    setStatus(getJakartaOpenStatus());
  }, []);

  async function handleCopyAddress() {
    try {
      await navigator.clipboard.writeText(BUSINESS.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="lokasi" className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-xs font-bold tracking-[0.2em] text-[#8C5100] uppercase">
                Workshop &amp; Jam Buka
              </p>
              <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-[#101114] sm:text-5xl">
                Mampir langsung ke Tambun Selatan, Bekasi.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600 sm:text-base">
              Bebas cek sampel, diskusi desain, atau ambil pesanan langsung. Di
              luar Bekasi? Siap kirim ke seluruh Indonesia.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12 lg:gap-7">
            <div className="flex flex-col justify-between rounded-[28px] bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#8C5100] uppercase">
                    Dimooy Sablon
                  </span>
                  {status && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        status.isOpen
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-zinc-200 text-zinc-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          status.isOpen ? "bg-emerald-600" : "bg-zinc-500"
                        }`}
                        aria-hidden="true"
                      />
                      {status.isOpen ? "Buka sekarang" : "Sedang tutup"}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-lg leading-snug font-extrabold text-[#101114]">
                    {BUSINESS.fullName}
                  </h3>
                  <div className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-zinc-700">
                    <MapPin
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#8C5100]"
                      aria-hidden="true"
                    />
                    <div>
                      <p>{BUSINESS.address}</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Plus Code: {BUSINESS.plusCode}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="mt-2.5 inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#101114] shadow-xs transition-colors hover:bg-[#0D0E11] hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-emerald-600"
                              aria-hidden="true"
                            />
                            <span>Alamat tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin alamat</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#101114]/10 pt-5">
                  <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-zinc-500 uppercase">
                    <Clock
                      className="h-4 w-4 text-[#8C5100]"
                      aria-hidden="true"
                    />
                    Jam Operasional (WIB)
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-1.5 text-xs sm:text-[13px]">
                    {OPENING_HOURS.map((entry) => {
                      const isToday = status?.dayIndex === entry.dayIndex;
                      return (
                        <div
                          key={entry.day}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 ${
                            isToday
                              ? "bg-[#0D0E11] font-bold text-white"
                              : "bg-white text-zinc-700"
                          } ${entry.isClosed ? "col-span-2" : ""}`}
                        >
                          <dt className="flex items-center gap-1.5">
                            <span>{entry.day}</span>
                            {isToday && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#FFAE1B]" />
                            )}
                          </dt>
                          <dd
                            className={`tabular-nums ${
                              entry.isClosed && !isToday
                                ? "font-semibold text-zinc-500"
                                : isToday
                                  ? "text-[#FFAE1B]"
                                  : "font-medium"
                            }`}
                          >
                            {entry.hours}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="space-y-2.5 border-t border-[#101114]/10 pt-5 text-sm text-zinc-700">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-bold tabular-nums text-[#101114] transition-colors hover:text-[#8C5100]"
                  >
                    <Phone
                      className="h-4.5 w-4.5 shrink-0 text-[#8C5100]"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS.phoneDisplay} (WhatsApp / Telepon)</span>
                  </a>
                  <p className="flex items-start gap-3">
                    <Truck
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#8C5100]"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS.serviceArea}</span>
                  </p>
                </div>
              </div>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FFAE1B] px-6 py-3 text-sm font-bold text-[#0D0E11] shadow-[0_12px_30px_rgba(255,174,27,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC048]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Buka Rute di Google Maps</span>
              </a>
            </div>

            <div className="relative overflow-hidden rounded-[28px] bg-[#EFECE3] shadow-[0_16px_48px_rgba(13,14,17,0.08)] lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-xs font-semibold text-zinc-500"
              >
                <MapPin className="h-4 w-4 text-[#8C5100]" />
                <span>Memuat peta interaktif Google Maps…</span>
              </div>
              <iframe
                title="Peta lokasi KONVEKSI SABLON BEKASI MURAH BERKUALITAS (DIMOOY SABLON) di Tambun Selatan, Bekasi"
                src={BUSINESS.mapsEmbedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="relative z-10 h-[360px] w-full border-0 sm:h-[440px] lg:h-full lg:min-h-[540px]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
