export function DoorIllustration() {
  return (
    <svg
      viewBox="0 0 420 320"
      className="h-[240px] w-full max-w-[320px]"
      role="img"
      aria-label="404 illustration"
    >
      {/* soft oval */}
      <path
        d="M80 270c0-78 58-140 130-140s130 62 130 140v18H80v-18z"
        fill="rgba(0,124,232,0.10)"
      />

      {/* sparkles */}
      <g fill="none" stroke="rgba(0,124,232,0.35)" strokeWidth="2" strokeLinecap="round">
        <path d="M78 90l10 10M88 90L78 100" />
        <circle cx="125" cy="78" r="3.5" />
        <path d="M318 94l10 10M328 94l-10 10" />
        <circle cx="288" cy="70" r="3" />
      </g>

      {/* door */}
      <g fill="none" stroke="#0194F3" strokeWidth="2.6" strokeLinejoin="round">
        {/* frame */}
        <path d="M150 66h124v218H150z" />
        {/* inner */}
        <path d="M162 78h100v194H162z" />
        {/* depth lines */}
        <path d="M158 72h108v202H158z" opacity="0.35" />
        <path d="M166 84h92v182H166z" opacity="0.25" />

        {/* hinges */}
        <path d="M268 98h10M268 142h10M268 186h10" opacity="0.55" />

        {/* handle base */}
        <path d="M172 172h26" />
        <path d="M188 160h18v26h-18z" />
        <circle cx="203" cy="173" r="2.8" fill="#0194F3" />

        {/* latch */}
        <path d="M206 170h12" opacity="0.6" />
      </g>

      {/* 404 text */}
      <text
        x="212"
        y="136"
        textAnchor="middle"
        fontSize="34"
        fontWeight="800"
        fill="#0194F3"
        fontFamily='Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif'
      >
        404
      </text>
    </svg>
  );
}
