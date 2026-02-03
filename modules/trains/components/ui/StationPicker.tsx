import React, { useState } from "react";
import { SectionItem, StationKAI } from "../../models/train.types";
import { BaseSelector } from "@/shared/components/BaseSelector";
import { useMswReady } from "@/shared/providers/MswProvider";
import { useGetStationsQuery } from "../../services/trains.services";

interface StationPickerProps {
  value: SectionItem | null;
  onChange: (station: SectionItem) => void;
  placeholder?: string;
  className?: string;
  iconSize?: number;
  showDivider?: boolean;
}

export default function StationPicker({
  value,
  onChange,
  placeholder = "Enter ",
  className,
  iconSize,
  showDivider = false,
}: StationPickerProps) {
  const mswReady = useMswReady();
  const { data } = useGetStationsQuery(undefined, { skip: !mswReady });
  const stations = data?.data ?? [];

  const iconStyle = iconSize
    ? { width: iconSize, height: iconSize }
    : undefined;

  const flattenStations: SectionItem[] = stations.flatMap((section, idx) => [
    {
      __type: "header",
      label: section.label,
      id: idx.toString(),
      code: "__header__",
      name: "__header__",
      searchFormLabel: "__header__"
    },
    ...section.items.map((item) => ({
      ...item,
      __type: "item" as const,
    })),
  ]);

const handleOriginChange = (item: SectionItem | null) => {
  if (!item || item.__type === "header") return;
  onChange(item);
};

  return (
      <BaseSelector<SectionItem>
        value={value}
        onChange={handleOriginChange}
        items={flattenStations}
        placeholder={placeholder}
        icon="train"
        iconClassName={iconSize ? "text-[#687176] shrink-0" : undefined}
        iconStyle={iconStyle}
        className={className}
        showDivider={showDivider}
        searchPlaceholder="Type a city or station name"
        // sectionHeader="Type a city or station name"
        renderSelectedValue={(station) => (
          <div className="text-sm font-semibold text-zinc-900 truncate">
            {station.searchFormLabel}
          </div>
        )}
        renderItem={(item) => {
          if (item.__type === "header") {
            return (
              <div className="text-sm font-medium text-[#03121A] bg-[#f6f6f6]">
                {item.label}
              </div>
            );
          }

          return (
            <div className="flex items-center justify-between w-full">
              <div>
                <div className="text-sm font-medium text-[#03121A]">{item.label}</div>
                <div className="text-xs font-medium text-[#03121A]">
                  {item.name ||
                    `All terminals / boarding points in ${item.searchFormLabel}`}
                </div>
              </div>
            </div>
          );
        }}
        filterFunction={(station, query) => {
          if (station.__type === "header") return false;
          const q = query.toLowerCase();
          return (
            station.name.toLowerCase().includes(q) ||
            station.label.toLowerCase().includes(q) ||
            station.code.toLowerCase().includes(q) ||
            station.searchFormLabel.toLowerCase().includes(q)
          );
        }}
      />
  );
}
