"use client";

import { useState, useRef, useMemo } from "react";
import { Icon } from "./Icon";
import { useClickOutside } from "@/shared/hooks";
import { cn } from "@/shared/utils/cn";

interface NightPickerProps {
  checkInDate: Date | null;
  nightsCount: number;
  onNightsChange: (nights: number) => void;
  minNights?: number;
  maxNights?: number;
}

export function NightPicker({
  checkInDate,
  nightsCount,
  onNightsChange,
  minNights = 1,
  maxNights = 30,
}: NightPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useClickOutside(pickerRef, () => setIsOpen(false), isOpen);

  // Generate list of night options dengan tanggal checkout
  const nightOptions = useMemo(() => {
    if (!checkInDate) return [];

    const options = [];
    for (let i = minNights; i <= maxNights; i++) {
      const checkOutDate = new Date(checkInDate);
      checkOutDate.setDate(checkOutDate.getDate() + i);

      options.push({
        nights: i,
        checkOutDate: checkOutDate.toLocaleDateString("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        checkOutDateISO: checkOutDate.toISOString().split("T")[0],
      });
    }
    return options;
  }, [checkInDate, minNights, maxNights]);

  const currentOption = nightOptions.find((opt) => opt.nights === nightsCount);
  const displayText = currentOption
    ? `${currentOption.nights} night${currentOption.nights > 1 ? "s" : ""}`
    : "Select nights";

  const handleSelectNight = (nights: number) => {
    onNightsChange(nights);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex h-10 items-center gap-3 rounded-md 
        border border-[#CDD0D1] px-3 font-medium text-[#03121a] 
        hover:border-[#687176] transition focus-within:border-[#B0DEFB] 
        focus-within:border-2 transition-all duration-200 cursor-pointer"
      >
        <Icon name="night" className="h-5 w-5 text-[#687176]" />
        <span>{displayText}</span>
        <Icon name="chevronDown" className="h-4 w-4 text-zinc-500 ml-auto" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          <div
            className="absolute top-full right-0 w-full z-50 bg-white 
            border border-[#e5e7eb] rounded-md shadow-md"
          >
            <div className="max-h-80 overflow-y-auto">
              {nightOptions.map((option) => {
                const isSelected = nightsCount === option.nights;
                return (
                  <button
                    key={option.nights}
                    type="button"
                    onClick={() => handleSelectNight(option.nights)}
                    className={cn(
                      "w-full flex items-center px-3 py-2 transition-all duration-200 group cursor-pointer",
                      isSelected
                        ? "bg-[#f2f3f3]"
                        : "hover:bg-[#f2f3f3] active:bg-[#e8eaeb]"
                    )}
                  >
                    {/* Indikator Bulat */}
                    <div className="flex items-center justify-center mr-3">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full transition-all duration-200",
                          isSelected
                            ? "bg-[#0194f3]"
                            : "bg-transparent group-hover:bg-[#CDD0D1]"
                        )}
                      />
                    </div>

                    {/* Konten */}
                    <div className="flex flex-col items-start flex-1 min-w-0">
                      <div
                        className={cn(
                          "font-medium text-left leading-tight",
                          isSelected ? "text-[#0194f3]" : "text-[#03121a]"
                        )}
                      >
                        {option.nights} night{option.nights > 1 ? "s" : ""}
                      </div>
                      <div
                        className={cn(
                          "text-xs font-medium mt-0.5 leading-tight",
                          isSelected ? "text-[#0194f3]" : "text-[#687176]"
                        )}
                      >
                        {option.checkOutDate}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
