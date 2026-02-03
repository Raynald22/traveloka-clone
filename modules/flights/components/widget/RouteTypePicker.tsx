"use client";

import { useState, useRef } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";
import { useClickOutside } from "@/shared/hooks/useClickOutside";

interface ClassPickerProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  labels: string[];
}

export function RouteTypePicker({
  value,
  onChange,
  className,
  labels,
}: ClassPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useClickOutside(pickerRef, () => setIsOpen(false), isOpen);

  const handleSelect = (label: string) => {
    onChange(label);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-[24px] items-center gap-2 rounded-full bg-[#D1F0FF] text-[#024590] shadow-sm px-4 py-2 transition cursor-pointer hover:bg-[#91d5fd]",
          className
        )}
      >
        <span className="text-[10px] font-medium text-[#024590] whitespace-nowrap font-semibold">
          {value}
        </span>
        <Icon
          name="chevronDown"
          className={cn(
            "h-4 w-4 text-[#024590] transition-transform font-semibold",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl border border-zinc-200 py-2 z-50">
          {labels.map((label) => {
            const isSelected = label === value;

            return (
              <button
                key={label}
                type="button"
                onClick={() => handleSelect(label)}
                className={cn(
                  "w-full px-4 py-3 text-left text-[10px] transition-colors flex items-center justify-between hover:bg-[#fafcff] font-semibold cursor-pointer"
                )}
              >
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
