"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import type { Location } from "@/shared/types/location";

interface LocationPickerProps {
  value: string;
  onChange: (location: Location | null) => void;
  className?: string;
  popularDestinations?: Location[];
  renderTrigger?: (value: string, isOpen: boolean, onClick: () => void) => ReactNode;
  fullWidthDropdown?: boolean;
}

const DEFAULT_POPULAR_DESTINATIONS: Location[] = [
  {
    id: "bandung",
    name: "Bandung",
    description: "West Java, Indonesia",
    type: "city",
    country: "Indonesia",
    hotelCount: 4713,
  },
  {
    id: "yogyakarta",
    name: "Yogyakarta",
    description: "Special Region of Yogyakarta, Indonesia",
    type: "city",
    country: "Indonesia",
    hotelCount: 3203,
  },
  {
    id: "kuala-lumpur",
    name: "Kuala Lumpur",
    description: "Malaysia",
    type: "city",
    country: "Malaysia",
    hotelCount: 5911,
  },
  {
    id: "tokyo",
    name: "Tokyo",
    description: "Kanto, Japan",
    type: "city",
    country: "Japan",
    hotelCount: 5924,
  },
  {
    id: "jakarta",
    name: "Jakarta",
    description: "Indonesia",
    type: "region",
    country: "Indonesia",
    hotelCount: 9457,
  },
  {
    id: "bali",
    name: "Bali",
    description: "Indonesia",
    type: "region",
    country: "Indonesia",
    hotelCount: 8234,
  },
  {
    id: "singapore",
    name: "Singapore",
    description: "Singapore",
    type: "city",
    country: "Singapore",
    hotelCount: 4521,
  },
  {
    id: "bangkok",
    name: "Bangkok",
    description: "Thailand",
    type: "city",
    country: "Thailand",
    hotelCount: 7832,
  },
];

export function LocationPicker({
  value,
  onChange,
  className,
  popularDestinations = DEFAULT_POPULAR_DESTINATIONS,
  renderTrigger,
  fullWidthDropdown = false,
}: LocationPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value);
  const pickerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter locations based on search term (derived state)
  const filteredLocations = searchTerm.trim() === ""
    ? popularDestinations
    : popularDestinations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loc.country.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Sync searchTerm with value prop when it changes.
  // Keep the last value if the user clicks/un-clicks without making a selection
  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  // Close picker when clicking outside or pressing ESC
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm(value);
      }
    };

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setSearchTerm(value);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen, value]);

  const handleLocationSelect = (location: Location) => {
    setSearchTerm(location.name);
    onChange(location);
    setIsOpen(false);
  };

  const handleNearMe = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          const nearMeLocation: Location = {
            id: "near-me",
            name: "Near Me",
            description: "Current Location",
            type: "city",
            country: "Indonesia",
          };
          handleLocationSelect(nearMeLocation);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert("Unable to get your location. Please enable location services.");
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const formatHotelCount = (count?: number) => {
    if (!count) return "";
    return count.toLocaleString("id-ID");
  };

  const handleTriggerClick = () => {
    setIsOpen(true);
    setSearchTerm("");
  };

  return (
    <div className="relative" ref={pickerRef}>
      {renderTrigger ? (
        renderTrigger(value, isOpen, handleTriggerClick)
      ) : (
        <div
          className={cn(
            "flex w-full items-center gap-3 transition",
            !className?.includes("h-") && "h-14",
            !className?.includes("bg-") && "bg-white",
            !className?.includes("rounded-") && "rounded-lg",
            !className?.includes("border-") && "border border-zinc-200",
            !className?.includes("p-") && !className?.includes("px-") && "px-3",
            !className?.includes("hover:") && "hover:border-[#007CE8]",
            className
          )}
        >
          <Icon name="location" className="h-6 w-6 text-[#0194F3] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => {
              setIsOpen(true);
              // Clear search term to show all destinations
              setSearchTerm("");
            }}
            placeholder="City, hotel, place to go"
            className="flex-1 bg-transparent outline-none font-medium text-[#03121a] placeholder:text-zinc-300 cursor-text"
          />
        </div>
      )}

      {isOpen && (
        <>
          {/* Dropdown */}
          <div
            className={cn(
              "absolute top-full mt-0.5 bg-white rounded-[20px] shadow-2xl border border-[#4343432b] z-9999 max-h-[483px] flex flex-col",
              fullWidthDropdown
                ? "left-0 w-[580px] min-w-[373px]"
                : "left-0 right-0 w-full"
            )}
            style={fullWidthDropdown ? { width: 'calc(100% + 200px)', minWidth: '373px' } : undefined}
          >

            {/* Near Me Button */}
            <button
              type="button"
              onClick={handleNearMe}
              className="flex items-center gap-2 mx-4 transition border-b border-zinc-100 py-4"
            >
              <div className="bg-white rounded-[10px] border border-[#f0f1f2] cursor-pointer w-full text-left">
                <div className="px-4 py-3 flex items-center gap-2">
                  <Icon name="locateFixed" className="w-6 h-6 text-[#0071CE] shrink-0" />
                  <span className="text-base font-semibold text-[#0071CE]">Near me</span>
                </div>
              </div>
            </button>

            {/* Popular Destination Header */}
            <div className="px-4 py-2">
              <h3 className="text-xl font-bold text-[#03121a]">Popular Destination</h3>
            </div>

            {/* Location List */}
            <div className="overflow-y-auto flex-1">
              {filteredLocations.length === 0 ? (
                <div className="px-4 py-8 text-center text-zinc-500">
                  <p className="text-sm">No locations found</p>
                  <p className="text-xs mt-1">Try searching for a different city or destination</p>
                </div>
              ) : (
                filteredLocations.map((location) => (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => handleLocationSelect(location)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-50 transition border-b border-zinc-50 last:border-0"
                  >
                    <div className="flex-1 text-left">
                      <div className="text-base font-semibold text-[#03121a]">{location.name}</div>
                      <div className="text-sm text-[#687176]">{location.description}</div>
                    </div>
                    <div className="text-right">
                      <span
                        className={cn(
                          "text-xs font-medium rounded-full px-2 py-1 inline-block capitalize",
                          location.type
                            ? "text-[#0264c8] bg-[#ecf8ff]"
                            : "text-[#1ba345] bg-[#e6f9ec]"
                        )}
                      >
                        {location.type}
                      </span>
                      {location.hotelCount && (
                        <div className="text-xs text-[#687176]">
                          {formatHotelCount(location.hotelCount)} hotels
                        </div>
                      )}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
