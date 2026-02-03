"use client";

import { useState } from "react";
import { Icon } from "@/shared/components/Icon";
import type { Airport } from "@/shared/types/airport";
import { AirportSelector } from "@/shared/components/AirportSelector";

export function FromToGroup({ hideLabels = false }: { hideLabels?: boolean }) {
  // State untuk bandara keberangkatan dan tujuan
  const [from, setFrom] = useState<Airport | null>({
    id: "cgk",
    code: "JKTA",
    name: "Jakarta",
    city: "Jakarta",
    country: "Indonesia",
    type: "city",
  });

  const [to, setTo] = useState<Airport | null>({
    id: "sin",
    code: "SIN",
    name: "Singapore",
    city: "Singapore",
    country: "Singapore",
    type: "city",
  });

  // Fungsi buat tuker from sama to
  const handleSwap = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  return (
    <div>
      {/* Labels Row */}
      {!hideLabels && (
        <div className="flex">
          <div className="flex-1 text-sm font-medium leading-5 text-white">From</div>
          <div className="flex-1 text-sm font-medium leading-5 text-white">To</div>
        </div>
      )}

      {/* Unified Container */}
      <div className="relative flex bg-white shadow-sm sm:rounded-[20px] w-full h-12 lg:h-13.5 sm:h-14">
        {/* From Field */}
        <div className="flex-1 h-full border-3 border border-r-1 rounded-l-xl lg:rounded-l-[20px] sm:rounded-l-[20px] rounded-r-none border-[#858B9B]">
          <AirportSelector
            value={from}
            onChange={setFrom}
            placeholder="Search city or airport"
            icon="planeTakeoff"
            className="rounded-l-xl h-full"
          />
        </div>

        {/* Swap Button */}
        <button
          type="button"
          onClick={handleSwap}
          className="absolute lg:-ml-1.5 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 lg:h-10 lg:w-10 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-white border border-[#cfcfcf] text-[#0194F3] shadow-md transition z-10"
          aria-label="Swap"
          title="Swap"
        >
          <Icon name="swap" className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* To Field */}
        <div className="flex-1 h-full border-3 border-l-0 rounded-r-xl sm:rounded-r-[20px] rounded-l-none border-[#858B9B] pl-2 sm:pl-3">
          <AirportSelector
            value={to}
            onChange={setTo}
            placeholder="Search city or airport"
            icon="planeLanding"
            className="rounded-r-xl h-full"
          />
        </div>
      </div>
    </div>
  );
}
