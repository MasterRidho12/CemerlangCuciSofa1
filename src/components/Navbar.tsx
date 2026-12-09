"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { buildWhatsAppUrl, NAV_LINKS } from "@/data/business";
import { BrandMark } from "./BrandMark";
import { WhatsAppIcon } from "./Icons";

const NAVBAR_WA_URL = buildWhatsAppUrl(
  "Halo Dimooy Sablon, saya ingin kirim desain dan konsultasi harga sablon/konveksi."
);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (window.scrollY < 240) {
        setActiveId("");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out ${
        scrolled ? "px-3 pt-3 sm:px-6" : "px-0 pt-0"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ease-out ${
          scrolled || menuOpen
            ? "max-w-5xl rounded-2xl border border-white/12 bg-[#0D0E11]/86 shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "max-w-7xl border border-transparent bg-gradient-to-b from-[#0D0E11]/80 via-[#0D0E11]/35 to-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "h-14 px-3.5 sm:h-[62px] sm:px-5"
              : "h-16 px-4 sm:h-20 sm:px-8"
          }`}
        >
          <a
            href="#beranda"
            aria-label="Kembali ke beranda Dimooy Sablon"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFAE1B]"
          >
            <BrandMark compact={scrolled} />
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 rounded-full border border-white/14 bg-[#0D0E11]/55 p-1 backdrop-blur-md md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFAE1B] ${
                    isActive
                      ? "bg-[#FFAE1B] font-semibold text-[#0D0E11]"
                      : "text-zinc-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={NAVBAR_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden min-h-[40px] items-center gap-2 rounded-full bg-[#FFAE1B] px-4 py-2 text-[13px] font-bold text-[#0D0E11] transition-all duration-200 hover:bg-[#FFC048] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFAE1B] md:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>Kirim Desain via WA</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={NAVBAR_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#FFAE1B] px-3.5 py-1.5 text-xs font-bold text-[#0D0E11] transition-colors hover:bg-[#FFC048] md:hidden"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Chat WA</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.06] text-white transition-colors hover:border-[#FFAE1B] hover:text-[#FFAE1B] md:hidden"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Smooth CSS grid-row accordion drawer */}
        <div
          id="mobile-nav"
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
            menuOpen
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Navigasi seluler"
              className="border-t border-white/10 px-4 pb-5 pt-3"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 font-display text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-[#FFAE1B]/15 text-[#FFAE1B]"
                            : "text-zinc-100 hover:bg-white/[0.06] hover:text-[#FFAE1B]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href={NAVBAR_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3.5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FFAE1B] px-5 text-sm font-bold text-[#0D0E11] transition-colors hover:bg-[#FFC048]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Kirim Desain via WA</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
