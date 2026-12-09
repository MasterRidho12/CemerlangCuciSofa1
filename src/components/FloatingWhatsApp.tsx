import { buildWhatsAppUrl, BUSINESS } from "@/data/business";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(BUSINESS.defaultWaMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Dimooy Sablon"
      className="group fixed bottom-4 right-4 z-50 inline-flex h-13 w-13 items-center justify-center gap-2.5 rounded-full bg-[#16A34A] text-sm font-bold text-white shadow-[0_12px_34px_rgba(0,0,0,0.34)] ring-2 ring-white/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFAE1B] sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5"
    >
      <span
        aria-hidden="true"
        className="animate-wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#22C55E]"
      />
      <WhatsAppIcon className="relative h-6 w-6 shrink-0 sm:h-5 sm:w-5" />
      <span className="relative hidden sm:inline">Chat WA</span>
    </a>
  );
}
