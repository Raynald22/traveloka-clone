"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";
interface SeatsPickerProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
  showDivider?: boolean;
}

export function SeatsPicker({
  value,
  onChange,
  className,
  showDivider = false,
}: SeatsPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={cn("relative", className?.includes("h-") && "h-full")}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center cursor-pointer hover:bg-zinc-50 transition w-full",
          showDivider ? "pl-[5px] pr-4 gap-[10px]" : "px-4 gap-3",
          className?.includes("h-") ? "h-full" : "h-14",
          className
        )}
      >
        <Image 
        src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/7/7aed3f35574ccf01453db8ef2015badf.svg"
        width={23.2}
        height={23.2}
        alt="seats icon"
        />
        {showDivider && <div className="w-px h-8 bg-zinc-300 shrink-0" />}
        <div className="text-sm font-semibold text-zinc-900">{value}</div>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 w-[217px] bg-white rounded-lg shadow-2xl border border-zinc-200 z-[9999]">
          {[1, 2, 3, 4].map((seatOption) => (
            <button
              key={seatOption}
              type="button"
              onClick={() => {
                onChange(seatOption);
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-1 py-2 hover:bg-zinc-50 transition cursor-pointer"
            >
              {/* Radio indicator */}
              <div
                className={cn(
                  "w-5 h-5 rounded-full flex items-center justify-center",
                )}
              >
                {value === seatOption && (
                  <div className="w-2 h-2 rounded-full bg-[#0194F3]" />
                )}
              </div>
              <div className="text-base font-medium text-[#03121a]">{seatOption}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
