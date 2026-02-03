"use client";

import { cn } from "@/shared/utils/cn";

type Props<T extends string> = {
  value: T;
  onChange: (v: T) => void;
  leftLabel: string;
  rightLabel: string;
  leftValue: T;
  rightValue: T;
  className?: string;
};

export function Segmented<T extends string>({
  value,
  onChange,
  leftLabel,
  rightLabel,
  leftValue,
  rightValue,
  className,
}: Props<T>) {
  const isLeft = value === leftValue;

  return (
    <div className={cn("flex items-center gap-[10px]", className)}>
      <button
        type="button"
        onClick={() => onChange(leftValue)}
        className={cn(
          "rounded-full pb-1.5 pt-1.5 pl-3 pr-3 text-sm font-bold transition",
          "backdrop-blur-md",
          isLeft
            ? "bg-[#0194F3] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
            : "bg-black/20 text-white hover:bg-black/30 hover:text-white ring-1 ring-white/10"
        )}
      >
        {leftLabel}
      </button>

      <button
        type="button"
        onClick={() => onChange(rightValue)}
        className={cn(
          "rounded-full pb-1.5 pt-1.5 pl-3 pr-3 text-sm font-bold transition",
          "backdrop-blur-md",
          !isLeft
            ? "bg-[#0194F3] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
            : "bg-black/20 text-white hover:bg-black/30 hover:text-white ring-1 ring-white/10"
        )}
      >
        {rightLabel}
      </button>
    </div>
  );
}
