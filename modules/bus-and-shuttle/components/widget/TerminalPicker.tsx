"use client";

import { BaseSelector } from "@/shared/components/BaseSelector";
import { useGetBusTerminalsQuery } from "../../services/bus.service";
import { useMswReady } from "@/shared/providers/MswProvider";
import type { BusTerminal } from "../../models/bus.types";

const BUS_TERMINAL_ICON_URL =
  "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/4/4e737abaa4b6fd7bfe65da4586231b0e.svg";

interface TerminalPickerProps {
  value: BusTerminal | null;
  onChange: (terminal: BusTerminal) => void;
  placeholder?: string;
  className?: string;
  iconSize?: number;
  showDivider?: boolean;
  flipIcon?: boolean;
}

export function TerminalPicker({
  value,
  onChange,
  placeholder = "Enter city, terminal, or other points",
  className,
  iconSize,
  showDivider = false,
  flipIcon = false,
}: TerminalPickerProps) {
  const mswReady = useMswReady();
  const { data } = useGetBusTerminalsQuery(undefined, { skip: !mswReady });
  const terminals = data?.data ?? [];

  const iconStyle = iconSize
    ? { width: iconSize, height: iconSize }
    : undefined;

  return (
    <BaseSelector<BusTerminal>
      value={value}
      onChange={onChange}
      items={terminals}
      placeholder={placeholder}
      iconUrl={BUS_TERMINAL_ICON_URL}
      iconClassName={iconSize ? "shrink-0" : undefined}
      iconStyle={iconStyle}
      flipIcon={flipIcon}
      className={className}
      showDivider={showDivider}
      searchPlaceholder="Search city or terminal..."
      sectionHeader="Popular Cities"
      renderSelectedValue={(terminal) => (
        <div className="text-sm font-medium text-zinc-900 truncate">
          {terminal.city}
        </div>
      )}
      renderItem={(terminal) => (
        <div className="flex items-center justify-between w-full">
          <div>
            <div className="font-semibold text-zinc-900">{terminal.city}</div>
            <div className="text-xs text-zinc-500">
              {terminal.description || `All terminals / boarding points in ${terminal.city}`}
            </div>
          </div>
          <span className="text-xs text-[#0194F3] border border-[#0194F3] rounded px-2 py-0.5 shrink-0 ml-3">
            CITY_GE...
          </span>
        </div>
      )}
      filterFunction={(terminal, query) => {
        const q = query.toLowerCase();
        return (
          terminal.name.toLowerCase().includes(q) ||
          terminal.city.toLowerCase().includes(q) ||
          terminal.code.toLowerCase().includes(q) ||
          terminal.province.toLowerCase().includes(q)
        );
      }}
    />
  );
}
