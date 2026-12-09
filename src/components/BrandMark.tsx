interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="group/brand inline-flex items-center gap-2.5">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="h-9 w-9 shrink-0 transition-transform duration-300 ease-out group-hover/brand:-rotate-3"
      >
        <rect width="36" height="36" rx="10" fill="#FFAE1B" />
        <path
          d="M10.5 9.8H18.2C23.1 9.8 26.2 12.8 26.2 17.3C26.2 21.8 23.1 24.8 18.2 24.8H10.5V9.8ZM14.6 13.3V21.3H18C20.4 21.3 22 19.7 22 17.3C22 14.9 20.4 13.3 18 13.3H14.6Z"
          fill="#0D0E11"
        />
        <rect x="9.5" y="27" width="17" height="2.6" rx="1.3" fill="#0D0E11" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[-0.025em] text-white sm:text-lg">
          Dimooy<span className="text-[#FFAE1B]">.</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
            Sablon Bekasi
          </span>
        )}
      </span>
    </span>
  );
}
