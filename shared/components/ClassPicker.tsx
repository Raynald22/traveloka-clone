"use client";

import { useState, useRef } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import type { SeatClass } from "@/shared/types/seatClass";
import { SEAT_CLASSES } from "@/shared/types/seatClass";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

interface ClassPickerProps {
  value: SeatClass;
  onChange: (value: SeatClass) => void;
  className?: string;
  variant?: "pill" | "inline" | "flight-inline";
}

export function ClassPicker({
  value,
  onChange,
  className,
  variant = "pill",
}: ClassPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Tutup picker kalo klik diluar
  useClickOutside(pickerRef, () => setIsOpen(false), isOpen);

  const handleSelect = (seatClass: SeatClass) => {
    onChange(seatClass);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-4 py-2 transition backdrop-blur-sm",
          variant === "pill"
            ? "rounded-full bg-white/10 border border-white/20 hover:bg-white/20 h-11"
            : "rounded bg-white/10 border border-white/20 hover:bg-white/20 h-[35px]",
          variant === "flight-inline" && "px-0",
          className
        )}
      >
        <Icon
          name="seat"
          className={cn(
            "h-4 w-4 shrink-0",
            variant === "pill" ? "text-white" : "text-white",
            variant === "flight-inline" && "text-[#0071ce]"
          )}
        />
        <span
          className={cn(
            "text-sm font-medium whitespace-nowrap",
            variant === "pill" ? "text-white" : "text-white",
            variant === "flight-inline" && "text-[#0071ce] text-xs"
          )}
        >
          {value}
        </span>
        <Icon
          name="chevronDown"
          className={cn(
            "h-4 w-4 transition-transform text-white",
            isOpen && "rotate-180",
            variant === "flight-inline" && "text-[#0071ce]"
          )}
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute top-full mt-2 bg-white rounded-xl shadow-2xl border border-zinc-200 py-2 z-50",
            variant === "flight-inline" ? "overflow-hidden flex flex-col w-[216px] right-0" : "left-0 w-full"
          )}
        >
          {SEAT_CLASSES.map((seatClass) => {
            const isSelected = seatClass === value;

            return (
              <button
                key={seatClass}
                type="button"
                onClick={() => handleSelect(seatClass)}
                className={cn(
                  "w-full px-4 py-3 text-left text-sm transition-colors flex items-center gap-3",
                  isSelected
                    ? "text-[#0194F3] bg-[#F7F9FA] font-semibold"
                    : "text-zinc-900 hover:bg-zinc-50",
                  variant === "flight-inline" && "text-black font-semibold",
                  variant === "flight-inline" && isSelected && "font-bold"
                )}
              >
                {/* Dot icon */}
                {variant !== "flight-inline" && (
                  <div
                    className={cn(
                      "w-1.5 h-1.5 rounded-full shrink-0",
                      isSelected ? "bg-[#0194F3]" : ""
                    )}
                  ></div>
                )}

                <span className="flex-1">{seatClass}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
