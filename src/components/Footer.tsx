import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS, NAV_LINKS } from "@/data/business";
import { BrandMark } from "./BrandMark";
import { WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-white">
      <footer className="relative overflow-hidden rounded-t-[32px] bg-[#0D0E11] text-zinc-300 sm:rounded-t-[44px]">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 lg:pt-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#FFAE1B] p-6 text-[#0D0E11] sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-[#0D0E11]/[0.07]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-[#0D0E11]/[0.06]"
            />

            <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-display text-xs font-extrabold tracking-[0.2em] text-[#0D0E11]/70 uppercase">
                  Siap Naik Produksi?
                </p>
                <h2 className="font-display mt-2 text-2xl leading-[1.06] font-extrabold tracking-[-0.03em] sm:text-4xl lg:text-[2.65rem]">
                  Kirim desain Anda hari ini, konsultasi gratis langsung dengan
                  workshop.
                </h2>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0D0E11] px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E2027] sm:px-7"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#FFAE1B]" />
                  <span>Chat Admin via WA</span>
                </a>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-full border border-[#0D0E11]/30 px-5 py-3 text-sm font-bold text-[#0D0E11] transition-colors hover:bg-[#0D0E11]/10"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <BrandMark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Workshop jasa konveksi &amp; sablon kaos custom, seragam
              PDH/kerja, jaket varsity, hoodie, seragam senam, dan jersey di
              Tambun Selatan, Bekasi.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-white uppercase">
              Navigasi
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-zinc-400 transition-colors hover:text-[#FFAE1B]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-white uppercase">
              Jam Buka &amp; Area
            </h3>
            <div className="mt-4 space-y-2 text-sm text-zinc-400">
              <p className="font-medium text-zinc-100">
                {BUSINESS.hoursSummary}
              </p>
              <p>{BUSINESS.closedDay}</p>
              <p className="pt-1 leading-relaxed">
                Bekasi, Jabodetabek &amp; pengiriman ke seluruh Indonesia.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.18em] text-white uppercase">
              Kontak Workshop
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFAE1B]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-white"
                >
                  {BUSINESS.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#FFAE1B]"
                  aria-hidden="true"
                />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold tabular-nums text-zinc-100 transition-colors hover:text-[#FFAE1B]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-start justify-between gap-2 pb-24 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:pb-10 sm:pr-36">
          <p>
            &copy; {year} {BUSINESS.brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Rating {BUSINESS.rating}★ · {BUSINESS.reviewCount} ulasan asli
            Google Maps
          </p>
        </div>
      </div>

      {/* Subtle architectural edge watermark */}
      <p
        aria-hidden="true"
        className="font-display pointer-events-none select-none overflow-hidden whitespace-nowrap text-center text-[20vw] leading-[0.78] font-extrabold tracking-[-0.06em] text-white/[0.03] lg:text-[15vw]"
      >
        DIMOOY
      </p>
      </footer>
    </div>
  );
}
