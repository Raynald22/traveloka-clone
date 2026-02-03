"use client";

import type { Airport } from "@/shared/types/airport";
import { POPULAR_AIRPORTS } from "@/shared/data/airports";
import { BaseSelector, SelectableItem } from "./BaseSelector";
import { Icon } from "./Icon";

interface AirportSelectorProps {
  value: Airport | null;
  onChange: (airport: Airport) => void;
  placeholder?: string;
  icon?: "planeTakeoff" | "planeLanding";
  airports?: Airport[];
  className?: string;
}

/**
 * Component buat pilih bandara atau kota penerbangan
 * Refactored menggunakan BaseSelector untuk reusability
 */
export function AirportSelector({
  value,
  onChange,
  placeholder = "Search city or airport",
  icon = "planeTakeoff",
  airports = POPULAR_AIRPORTS,
  className,
}: AirportSelectorProps) {
  // Custom filter untuk airport (search by name, city, code, country)
  const filterAirport = (airport: Airport, query: string): boolean => {
    const q = query.toLowerCase();
    return (
      airport.name.toLowerCase().includes(q) ||
      airport.city.toLowerCase().includes(q) ||
      airport.code.toLowerCase().includes(q) ||
      airport.country.toLowerCase().includes(q)
    );
  };

  // Custom render untuk selected airport
  const renderSelectedValue = (airport: Airport) => (
    <div className="text-base font-medium text-zinc-900 truncate">
      {airport.city} ({airport.code})
    </div>
  );

  // Custom render untuk airport item di dropdown
  const renderItem = (airport: Airport) => (
    <div className="flex items-start gap-3">
      <div className="flex items-center justify-center w-6 h-6 shrink-0 mt-0.5">
        {airport.type === "airport" ? (
          // <Icon name="flight" className="h-4 w-4 text-zinc-400" />
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcFlightTakeOff"><path d="M3 21H21" stroke="#0194f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path fillRule="evenodd" clipRule="evenodd" d="M12 9L15.1924 7.93585C17.317 7.22767 19.6563 7.95843 21 9.75L7.44513 14.0629C5.86627 14.5653 4.1791 13.6926 3.67674 12.1137C3.66772 12.0854 3.65912 12.0569 3.65094 12.0283L3 9.75L5.25 10.875L9 9.75L4.5 3H5.25L12 9Z" stroke="#0194f3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
        ) : (
          <Icon name="location" className="h-4 w-4 text-zinc-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-zinc-900">
          {airport.city} ({airport.code})
        </div>
        <div className="text-xs text-zinc-500 truncate">
          {airport.name}
          {airport.country && ` • ${airport.country}`}
        </div>
      </div>
    </div>
  );

  return (
    <BaseSelector<Airport>
      value={value}
      onChange={onChange}
      items={airports}
      placeholder={placeholder}
      icon={icon}
      className={className}
      searchPlaceholder="Search city or airport"
      filterFunction={filterAirport}
      renderSelectedValue={renderSelectedValue}
      renderItem={renderItem}
    />
  );
}
