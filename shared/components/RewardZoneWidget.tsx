"use client";

import Image, { StaticImageData } from "next/image";
import { useState } from "react";

type RewardZoneWidgetProps = {
  badgeSrc: string | StaticImageData; // png/svg kamu
  onClick?: () => void;
  initialCollapsed?: boolean;
};

export function RewardZoneWidget({
  badgeSrc,
  onClick,
  initialCollapsed = false,
}: RewardZoneWidgetProps) {
  const [collapsed, setCollapsed] = useState(initialCollapsed);

  return (
    <div className="fixed bottom-6 right-4 z-[60] flex items-center gap-2">
      {/* Collapse / Expand knob */}
      <button
        type="button"
        aria-label={collapsed ? "Expand Reward Zone" : "Collapse Reward Zone"}
        onClick={() => setCollapsed((v) => !v)}
        className="grid h-8 w-8 place-items-center rounded-full text-neutral-700 shadow-[0_6px_18px_rgba(0,0,0,0.22)] backdrop-blur-sm transition hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      >
        <span className={`inline-block transition ${collapsed ? "rotate-180" : ""}`}>›</span>
      </button>

      {/* Badge */}
      <button
        type="button"
        onClick={onClick}
        aria-label="Open Reward Zone"
        className={[
          "relative grid place-items-center",
          "rounded-2xl",
          "transition-all duration-200",
          "focus:outline-none focus-visible:ring-2",
          "reward-float", // animation
          collapsed ? "w-0 opacity-0 pointer-events-none" : "w-[92px] opacity-100",
        ].join(" ")}
      >
        <div className="relative h-[100px] w-[100px]">
          <Image
            src={badgeSrc}
            alt="Reward Zone"
            fill
            sizes="100px"
            className="object-contain"
            priority={false}
          />
        </div>
      </button>
    </div>
  );
}
