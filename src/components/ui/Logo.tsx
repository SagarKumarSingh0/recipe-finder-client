export function Logo({ size = 44 }: { size?: number }) {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="rounded-2xl bg-forestGreen flex items-center justify-center shadow-md group-hover:bg-brandOrange transition-colors relative overflow-hidden"
        style={{ width: size, height: size }}>
        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" className="opacity-85" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" fill="#FF6B35" stroke="white" strokeWidth="1.5" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2" className="opacity-70" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-extrabold tracking-tight text-forestGreen leading-none">
          Recipe<span className="text-brandOrange">Finder</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mutedText mt-0.5">
          Global Food & Kitchen
        </span>
      </div>
    </div>
  );
}