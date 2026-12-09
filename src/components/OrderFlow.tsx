"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import {
  BRIEF_DESIGN_STATES,
  BRIEF_PRODUCTS,
  BRIEF_QUANTITIES,
  buildWhatsAppUrl,
  ORDER_STEPS,
} from "@/data/business";
import { WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function OrderFlow() {
  const [product, setProduct] = useState<string>(BRIEF_PRODUCTS[0]);
  const [quantity, setQuantity] = useState<string>(BRIEF_QUANTITIES[1]);
  const [designState, setDesignState] = useState<string>(BRIEF_DESIGN_STATES[0]);
  const [note, setNote] = useState("");

  const trimmedNote = note.trim();
  const composedMessage = [
    "Halo Dimooy Sablon, saya ingin konsultasi & tanya harga dengan detail berikut:",
    `• Produk: ${product}`,
    `• Estimasi jumlah: ${quantity}`,
    `• Status desain: ${designState}`,
    ...(trimmedNote ? [`• Catatan: ${trimmedNote}`] : []),
    "Mohon info rekomendasi bahan, minimal order, dan estimasi pengerjaannya. Terima kasih!",
  ].join("\n");

  return (
    <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_50%,#FAF8F3_50%,#FAF8F3_100%)]">
      <section
        id="cara-order"
        className="relative overflow-hidden rounded-[32px] bg-[#0D0E11] py-20 text-white sm:rounded-[44px] sm:py-24 lg:mx-4 lg:py-32"
      >
        <div
          className="bg-mesh-dots pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-10 h-[420px] w-[420px] rounded-full bg-[#FFAE1B]/12 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#FFAE1B]/7 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left: vertical fluid progression timeline */}
            <div className="lg:col-span-6">
              <Reveal>
                <p className="font-display text-xs font-bold tracking-[0.2em] text-[#FFAE1B] uppercase">
                  Alur Pemesanan Singkat
                </p>
                <h2 className="font-display mt-3 text-3xl leading-[1.04] font-extrabold tracking-[-0.035em] text-white sm:text-5xl">
                  Empat langkah rapi sampai paket di tangan.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Alurnya ringkas tanpa ribet. Belum punya file desain final?
                  Kirim dulu sketsa atau contoh foto—tim kami siap arahkan.
                </p>
              </Reveal>

              <ol className="relative mt-10 space-y-8 before:absolute before:bottom-4 before:left-[15px] before:top-4 before:w-px before:bg-gradient-to-b before:from-[#FFAE1B] before:via-[#FFAE1B]/40 before:to-white/10">
                {ORDER_STEPS.map((step, index) => (
                  <li key={step.number} className="relative">
                    <Reveal delayMs={index * 80} className="relative pl-14">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFAE1B]/80 bg-[#0D0E11]"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFAE1B]" />
                      </span>

                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-bold tracking-[0.16em] text-[#FFAE1B] uppercase">
                            Langkah {step.number} · {step.caption}
                          </p>
                          <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                            {step.title}
                          </h3>
                        </div>
                        <span
                          aria-hidden="true"
                          className="font-display num-outline hidden shrink-0 text-4xl leading-none font-extrabold tabular-nums sm:block"
                        >
                          {step.number}
                        </span>
                      </div>

                      <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300/90">
                        {step.description}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right: interactive instant WhatsApp brief builder */}
            <Reveal delayMs={120} className="lg:col-span-6 lg:sticky lg:top-24">
              <div className="rounded-[28px] border border-white/12 bg-white/[0.045] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#FFAE1B] uppercase">
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      Brief Cepat 30 Detik
                    </span>
                    <h3 className="font-display mt-1.5 text-2xl font-extrabold tracking-tight text-white">
                      Susun pesan &amp; tanya harga
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FFAE1B]/15 px-3 py-1 text-[11px] font-bold text-[#FFAE1B]">
                    Gratis konsultasi
                  </span>
                </div>

                <div className="mt-6 space-y-5">
                  <fieldset>
                    <legend className="text-xs font-bold tracking-wider text-zinc-300 uppercase">
                      1. Pilih jenis produk
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {BRIEF_PRODUCTS.map((item) => {
                        const selected = product === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setProduct(item)}
                            aria-pressed={selected}
                            className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 sm:text-[13px] ${
                              selected
                                ? "bg-[#FFAE1B] font-bold text-[#0D0E11] shadow-sm"
                                : "border border-white/14 bg-white/[0.04] text-zinc-200 hover:border-white/35 hover:text-white"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-xs font-bold tracking-wider text-zinc-300 uppercase">
                      2. Estimasi jumlah
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {BRIEF_QUANTITIES.map((item) => {
                        const selected = quantity === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setQuantity(item)}
                            aria-pressed={selected}
                            className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tabular-nums transition-all duration-150 sm:text-[13px] ${
                              selected
                                ? "bg-white font-bold text-[#0D0E11]"
                                : "border border-white/14 bg-white/[0.04] text-zinc-200 hover:border-white/35 hover:text-white"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-xs font-bold tracking-wider text-zinc-300 uppercase">
                      3. Kondisi desain saat ini
                    </legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {BRIEF_DESIGN_STATES.map((item) => {
                        const selected = designState === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setDesignState(item)}
                            aria-pressed={selected}
                            className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 sm:text-[13px] ${
                              selected
                                ? "bg-white font-bold text-[#0D0E11]"
                                : "border border-white/14 bg-white/[0.04] text-zinc-200 hover:border-white/35 hover:text-white"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="brief-note"
                      className="block text-xs font-bold tracking-wider text-zinc-300 uppercase"
                    >
                      4. Target deadline / catatan{" "}
                      <span className="font-normal text-zinc-400 normal-case">
                        (opsional)
                      </span>
                    </label>
                    <input
                      id="brief-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      maxLength={140}
                      placeholder="Contoh: warna hitam, dipakai acara 2 minggu lagi"
                      className="mt-2 min-h-[46px] w-full rounded-2xl border border-white/14 bg-[#0D0E11]/70 px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FFAE1B] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Compact chat preview */}
                <div className="mt-5 rounded-2xl border border-white/8 bg-[#0D0E11]/75 p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                    Pratinjau pesan WhatsApp
                  </p>
                  <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-zinc-200 sm:text-[13px]">
                    {composedMessage}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(composedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FFAE1B] px-6 py-3.5 text-sm font-bold text-[#0D0E11] shadow-[0_14px_38px_rgba(255,174,27,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFC048] sm:text-[15px]"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Kirim Brief ke WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="mt-3 text-center text-xs text-zinc-400">
                  File gambar/logo bisa langsung dilampirkan di chat WhatsApp.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
