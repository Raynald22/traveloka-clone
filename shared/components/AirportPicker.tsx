"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import type { Airport } from "@/shared/types/airport";
import { POPULAR_AIRPORTS } from "../data/airports";

interface AirportPickerProps {
  value: Airport | null;
  onChange: (airport: Airport | null) => void;
  label: string;
  icon: "planeTakeoff" | "planeLanding";
  className?: string;
  popularAirports?: Airport[];
  textColor?: string;
  backdrop?: boolean;
}

export function AirportPicker({
  value,
  onChange,
  label,
  icon,
  className,
  popularAirports = POPULAR_AIRPORTS,
  textColor,
  backdrop = true
}: AirportPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(value?.city || "");
  const [filteredAirports, setFilteredAirports] = useState(popularAirports);
  const pickerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update search term when value changes
  useEffect(() => {
    if (value) {
      setSearchTerm(`${value.city} (${value.code})`);
    }
  }, [value]);

  // Filter airports based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredAirports(popularAirports);
    } else {
      const filtered = popularAirports.filter(
        (airport) =>
          airport.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          airport.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          airport.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          airport.country.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredAirports(filtered);
    }
  }, [searchTerm, popularAirports]);

  // Close picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        if (value) {
          setSearchTerm(`${value.city} (${value.code})`);
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, value]);

  const handleAirportSelect = (airport: Airport) => {
    setSearchTerm(`${airport.city} (${airport.code})`);
    onChange(airport);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <div className={`mb-1 text-xs font-semibold ${textColor || "text-white"}`}>{label}</div>
      <button
        type="button"
        onClick={() => {
          setFilteredAirports(popularAirports);
          setIsOpen(true);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className={cn(
          "flex h-12 w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 transition hover:border-[#0194F3]",
          className
        )}
      >
        <Icon name={icon} className={`h-4 w-4 ${textColor || "text-[#0194F3]"} shrink-0`} />
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder="Search city or airport"
          className="flex-1 bg-transparent outline-none truncate"
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          {backdrop && (<div className="fixed inset-0 bg-black/30 z-9998" />)}
          

          {/* Dropdown */}
          <div className="absolute top-full left-0 right-0 bg-white rounded-[10px] shadow-2xl border border-zinc-200 z-9999 max-h-[400px] overflow-hidden flex flex-col w-[520px]">
            {/* Header */}
            <div className="px-4 py-3 border-b border-zinc-100">
              <h3 className="text-sm font-bold text-zinc-900">Popular Cities or Airports</h3>
            </div>

            {/* Airport List */}
            <div className="overflow-y-auto flex-1">
              {filteredAirports.length === 0 ? (
                <div className="px-4 py-8 text-center text-zinc-500">
                  <p className="text-sm">No airports found</p>
                  <p className="text-xs mt-1">Try searching for a different city or airport</p>
                </div>
              ) : (
                filteredAirports.map((airport) => (
                  <button
                    key={airport.id}
                    type="button"
                    onClick={() => handleAirportSelect(airport)}
                    className="w-full flex items-start gap-3 px-4 py-3 hover:bg-zinc-50 transition border-b border-zinc-50 last:border-0"
                  >
                    <div className="flex items-center justify-center w-6 h-6 shrink-0 mt-0.5">
                      {airport.type === "airport" ? (
                        <Icon name="flight" className="h-4 w-4 text-zinc-400" />
                      ) : (
                        <Icon name="location" className="h-4 w-4 text-zinc-400" />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-zinc-900">{airport.name}</span>
                        <span className="text-xs font-bold text-zinc-500">{airport.code}</span>
                      </div>
                      <div className="text-xs text-zinc-500 mt-0.5">{airport.city}, {airport.country}</div>
                    </div>
                    {airport.type === "city" && (
                      <span className="text-xs text-zinc-500">(All Airports)</span>
                    )}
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
