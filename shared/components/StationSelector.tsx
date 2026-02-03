"use client";

import type { Station } from "@/shared/types/station";
import { POPULAR_STATIONS } from "@/shared/data/stations";
import { BaseSelector } from "./BaseSelector";
import type { IconName } from "./Icon";

interface StationSelectorProps {
  value: Station | null;
  onChange: (station: Station) => void;
  placeholder?: string;
  icon?: IconName;
  stations?: Station[];
  className?: string;
}

/**
 * Component buat pilih stasiun kereta
 * Refactored menggunakan BaseSelector untuk reusability
 */
export function StationSelector({
  value,
  onChange,
  placeholder = "Select station",
  icon = "train",
  stations = POPULAR_STATIONS,
  className,
}: StationSelectorProps) {
  // Custom filter untuk station (search by name, city, code)
  const filterStation = (station: Station, query: string): boolean => {
    const q = query.toLowerCase();
    return (
      station.name.toLowerCase().includes(q) ||
      station.city.toLowerCase().includes(q) ||
      station.code.toLowerCase().includes(q)
    );
  };

  // Custom render untuk selected station
  const renderSelectedValue = (station: Station) => (
    <div className="text-sm font-semibold text-zinc-900 truncate">
      {station.code} - {station.name}
    </div>
  );

  // Custom render untuk station item di dropdown
  const renderItem = (station: Station) => (
    <div className="flex-1 min-w-0">
      <div className="font-semibold text-zinc-900">{station.name}</div>
      <div className="text-xs text-zinc-500 truncate">
        {station.code}
        {station.city && ` • ${station.city}`}
      </div>
    </div>
  );

  return (
    <BaseSelector<Station>
      value={value}
      onChange={onChange}
      items={stations}
      placeholder={placeholder}
      icon={icon}
      className={className}
      searchPlaceholder="Search station"
      filterFunction={filterStation}
      renderSelectedValue={renderSelectedValue}
      renderItem={renderItem}
    />
  );
}
