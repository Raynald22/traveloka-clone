export function NotFoundBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-[#0B74C6]" />

      {/* Grid */}
      <svg className="absolute inset-0 h-full w-full opacity-25" aria-hidden="true">
        <defs>
          <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path
              d="M56 0H0V56"
              fill="none"
              stroke="rgba(255,255,255,0.26)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Geometric subtle overlays (like screenshot) */}
      <div className="absolute inset-0 opacity-[0.10]">
        <svg className="absolute -right-40 top-0 h-[520px] w-[520px]" viewBox="0 0 520 520" aria-hidden="true">
          <path d="M520 0v520L140 0h380z" fill="white" />
        </svg>

        <svg className="absolute -left-52 bottom-0 h-[520px] w-[520px]" viewBox="0 0 520 520" aria-hidden="true">
          <path d="M0 520V0l380 520H0z" fill="white" />
        </svg>
      </div>

      {/* Waves bottom-left (key visual) */}
      <svg
        className="absolute -left-40 bottom-[-140px] h-[520px] w-[980px] opacity-25"
        viewBox="0 0 980 520"
        aria-hidden="true"
      >
        <path
          d="M0 340c160-120 320 80 520-10s270-170 460-40v270H0V340z"
          fill="rgba(255,255,255,0.40)"
        />
        <path
          d="M0 360c190-120 340 90 540-10s260-160 440-30v240H0V360z"
          fill="rgba(255,255,255,0.22)"
        />
      </svg>
    </div>
  );
}
