"use client";

import { AirportSelector } from "@/shared/components/AirportSelector";
import { BaseDatePicker } from "@/shared/components/BaseDatePicker";
import { Icon } from "@/shared/components/Icon";
import type { Airport } from "@/shared/types/airport";

interface MultiCitySegmentProps {
  from: Airport | null;
  to: Airport | null;
  date: Date | null;
  onFromChange: (airport: Airport | null) => void;
  onToChange: (airport: Airport | null) => void;
  onDateChange: (date: Date | null) => void;
  canRemove?: boolean;
  onRemove?: () => void;
}

export function MultiCitySegment({
  from,
  to,
  date,
  onFromChange,
  onToChange,
  onDateChange,
  canRemove = false,
  onRemove,
}: MultiCitySegmentProps) {
  const handleSwap = () => {
    const tempFrom = from;
    onFromChange(to);
    onToChange(tempFrom);
  };

  return (
    <div className="relative">
      {/* Labels - hidden on mobile */}
      <div className="hidden sm:grid gap-3 lg:grid-cols-[2fr_1fr_auto] mb-2">
        <div className="grid grid-cols-2">
          <div className="text-sm font-medium leading-5 text-white">From</div>
          <div className="text-sm font-medium leading-5 text-white pl-6">To</div>
        </div>
        <div className="text-sm font-medium leading-5 text-white">Departure date</div>
        {/* Spacer for remove button column */}
        {canRemove && <div className="w-10" />}
      </div>

      <div className="flex flex-col sm:grid gap-3 lg:grid-cols-[2fr_1fr_auto]">
        {/* From + To combined card with swap button */}
        <div className="relative flex bg-white shadow-sm rounded-xl sm:rounded-[20px] h-12 sm:h-14">
          {/* From Field */}
          <div className="flex-1 border-[3px] border-r rounded-l-xl sm:rounded-l-[20px] rounded-r-none border-[#747F94]">
            <AirportSelector
              value={from}
              onChange={onFromChange}
              placeholder="Search city or airport"
              icon="planeTakeoff"
              className="rounded-l-xl pb-1"
            />
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={handleSwap}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-white border border-[#cfcfcf] text-[#0194F3] shadow-md transition z-10"
            aria-label="Swap"
            title="Swap"
          >
            <Icon name="swap" className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          {/* To Field */}
          <div className="flex-1 border-[3px] border-l-0 rounded-r-xl sm:rounded-r-[20px] rounded-l-none border-[#747F94] pl-2 sm:pl-3">
            <AirportSelector
              value={to}
              onChange={onToChange}
              placeholder="Search city or airport"
              icon="planeLanding"
              className="rounded-r-xl pb-1"
            />
          </div>
        </div>

        {/* Date Picker */}
        <BaseDatePicker
          mode="single"
          value={date}
          onChange={onDateChange}
          className="w-full h-12 sm:h-14 bg-white border-[3px] rounded-xl sm:rounded-[20px] border-[#747F94]"
          hideLabels
        />

        {/* Remove button */}
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="flex items-center justify-center h-12 sm:h-14 w-full sm:w-10 rounded-xl text-white transition hover:bg-white/10 border border-white/30 sm:border-0"
            aria-label="Remove flight"
          >
            <Icon name="close" className="h-5 w-5" />
            <span className="sm:hidden ml-2">Remove</span>
          </button>
        )}
      </div>
    </div>
  );
}
