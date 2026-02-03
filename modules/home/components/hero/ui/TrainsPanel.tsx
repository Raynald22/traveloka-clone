"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";
import { PassengerPicker } from "@/shared/components/PassengerPicker";
import { StationSelector } from "@/shared/components/StationSelector";
import { SimpleDatePicker } from "@/shared/components/SimpleDatePicker";
import { TRAIN_COUNTRIES, type TrainCountry } from "@/shared/constant/trainCountries";
import { CountryFlag } from "@/shared/components/CountryFlag";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { useTrainsPanelController } from "@/modules/home/controllers/useTrainsPanelController";
import { JRPassSection } from "./trains/JRPassSection";

type PillsVariant = "dark" | "light";

function TrainCountryPills({
  selectedCountry,
  onSelect,
  variant,
}: {
  selectedCountry: TrainCountry;
  onSelect: (key: TrainCountry) => void;
  variant: PillsVariant;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {TRAIN_COUNTRIES.map((country) => {
        const active = selectedCountry === country.key;

        return (
          <button
            key={country.key}
            type="button"
            onClick={() => onSelect(country.key)}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition",
              "border",
              variant === "dark"
                ? active
                  ? "border-transparent bg-[#0194F3] text-white"
                  : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                : active
                  ? "border-transparent bg-white text-zinc-900 shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
                  : "border-white/15 bg-white/10 text-white/85 hover:bg-white/15"
            )}
          >
            <CountryFlag countryCode={country.countryCode} className="h-4 w-4 rounded-sm" />
            <span>{country.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function TrainsPanel({
  onJRPassModeChange,
}: {
  onJRPassModeChange?: (isJRPass: boolean) => void;
}) {
  const {
    selectedCountry,
    originStation,
    destinationStation,
    departureDate,
    returnDate,
    isRoundTrip,
    showDeparturePicker,
    showReturnPicker,
    passengers,
    today,
    setSelectedCountry,
    setOriginStation,
    setDestinationStation,
    setIsRoundTrip,
    setShowDeparturePicker,
    setShowReturnPicker,
    setPassengers,
    handleSwap,
    handleDepartureDateSelect,
    handleReturnDateSelect,
  } = useTrainsPanelController();

  const isJRPass = selectedCountry === "JP_JR";

  useEffect(() => {
    onJRPassModeChange?.(isJRPass);
  }, [isJRPass, onJRPassModeChange]);

  const departureRef = useRef<HTMLDivElement>(null);
  const returnRef = useRef<HTMLDivElement>(null);

  useClickOutside(departureRef, () => setShowDeparturePicker(false), showDeparturePicker);
  useClickOutside(returnRef, () => setShowReturnPicker(false), showReturnPicker);

  if (isJRPass) {
    return (
      <div>
        <TrainCountryPills
          selectedCountry={selectedCountry}
          onSelect={setSelectedCountry}
          variant="dark"
        />
        <div className="mt-6">
          <JRPassSection />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <TrainCountryPills
        selectedCountry={selectedCountry}
        onSelect={setSelectedCountry}
        variant="light"
      />

      {/* Label di atas form (desktop only) */}
      <div className="hidden lg:grid grid-cols-[1fr_1fr_1fr_1fr_280px_auto] gap-0 mb-2">
        <div className="px-4">
          <label className="block text-xs font-medium text-white">Origin</label>
        </div>
        <div className="px-4">
          <label className="block text-xs font-medium text-white">Destination</label>
        </div>
        <div className="px-4">
          <label className="block text-xs font-medium text-white">Departure</label>
        </div>
        <div className="px-4">
          <label className="flex items-center gap-2 text-xs font-medium text-white">
            <input
              type="checkbox"
              checked={isRoundTrip}
              onChange={(e) => setIsRoundTrip(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-gray-300 text-[#0194F3] focus:ring-[#0194F3] cursor-pointer shrink-0"
            />
            Return
          </label>
        </div>
        <div className="px-4">
          <label className="block text-xs font-medium text-white">No. of Passengers</label>
        </div>
        <div className="shrink-0 opacity-0">
          <label className="block text-xs px-4">Search</label>
        </div>
      </div>

      {/* Form pencarian */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1fr_280px_auto] bg-white rounded-xl shadow-sm overflow-visible">
        {/* Origin */}
        <div className="border-r border-zinc-200">
          <StationSelector
            value={originStation}
            onChange={setOriginStation}
            placeholder="Origin station"
            icon="train"
          />
        </div>

        {/* Destination + Swap */}
        <div className="relative border-r border-zinc-200">
          <button
            type="button"
            onClick={handleSwap}
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 flex items-center justify-center rounded-full bg-white border border-[#cfcfcf] text-[#0194F3] transition shadow-sm"
            aria-label="Swap stations"
          >
            <Icon name="swap" className="h-3 w-3" />
          </button>

          <StationSelector
            value={destinationStation}
            onChange={setDestinationStation}
            placeholder="Destination station"
            icon="train"
          />
        </div>

        {/* Departure */}
        <div ref={departureRef} className="relative border-r border-zinc-200">
          <button
            type="button"
            onClick={() => setShowDeparturePicker(!showDeparturePicker)}
            className="flex h-14 w-full items-center gap-3 px-4 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
          >
            <Icon name="calendar" className="h-5 w-5 text-[#0194F3] shrink-0" />
            <span className="truncate">
              {departureDate
                ? departureDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
                : "Select date"}
            </span>
          </button>

          {showDeparturePicker && (
            <div
              className="absolute top-full left-0 mt-2 z-50 bg-white rounded-lg shadow-2xl border border-zinc-200 p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <SimpleDatePicker
                selectedDate={departureDate}
                onDateSelect={handleDepartureDateSelect}
                minDate={today}
              />
            </div>
          )}
        </div>

        {/* Return */}
        <div ref={returnRef} className="relative border-r border-zinc-200">
          <button
            type="button"
            onClick={() => {
              if (!isRoundTrip) setIsRoundTrip(true);
              else setShowReturnPicker(!showReturnPicker);
            }}
            className={cn(
              "flex h-14 w-full items-center gap-3 px-4 text-sm font-semibold transition",
              isRoundTrip
                ? "bg-white text-zinc-900 hover:bg-zinc-50 cursor-pointer"
                : "bg-zinc-50 text-zinc-400 cursor-not-allowed"
            )}
          >
            <Icon
              name="calendar"
              className={cn("h-5 w-5 shrink-0", isRoundTrip ? "text-[#0194F3]" : "text-zinc-400")}
            />
            <span className="truncate">
              {isRoundTrip && returnDate
                ? returnDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
                : "Select date"}
            </span>
          </button>

          {showReturnPicker && isRoundTrip && (
            <div
              className="absolute top-full left-0 mt-2 z-50 bg-white rounded-lg shadow-2xl border border-zinc-200 p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <SimpleDatePicker
                selectedDate={returnDate}
                onDateSelect={handleReturnDateSelect}
                minDate={departureDate || today}
              />
            </div>
          )}
        </div>

        {/* Passengers */}
        <div className="border-r border-zinc-200">
          <PassengerPicker
            value={passengers}
            onChange={setPassengers}
            variant="inline"
            hideChildren={true}
            className="h-14 border-0 rounded-none hover:bg-zinc-50"
          />
        </div>

        {/* Search */}
        <div className="shrink-0">
          <Button variant="orange" size="lg" className="w-full lg:w-auto h-14 rounded-none lg:rounded-r-xl px-3">
            <Icon name="search" className="h-5 w-5 text-white mr-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
