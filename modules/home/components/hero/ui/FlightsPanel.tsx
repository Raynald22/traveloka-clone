"use client";

import { useEffect } from "react";
import { Button } from "@/shared/components/Button";
import type { TripType } from "@/modules/home/models/hero.types";
import { Segmented } from "./Segmented";
import { GhostPill } from "./GhostPill";
import { Icon } from "@/shared/components/Icon";
import { FromToGroup } from "./FromToGroup";
import { FlightDatePicker } from "@/shared/components/FlightDatePicker";
import { MultiCitySegment } from "./MultiCitySegment";
import { PassengerPicker } from "@/shared/components/PassengerPicker";
import { ClassPicker } from "@/shared/components/ClassPicker";
import { useFlightsPanelController } from "@/modules/home/controllers/useFlightsPanelController";

export function FlightsPanel({
  tripType,
  onTripTypeChange,
  onMultiCityModeChange,
}: {
  tripType: TripType;
  onTripTypeChange: (t: TripType) => void;
  onMultiCityModeChange?: (isMultiCity: boolean) => void;
}) {
  const {
    departureDate,
    returnDate,
    isRoundTrip,
    passengers,
    seatClass,
    multiCityFlights,
    setDepartureDate,
    setReturnDate,
    setIsRoundTrip,
    setPassengers,
    setSeatClass,
    handleAddFlight,
    handleRemoveFlight,
    handleUpdateFlight,
  } = useFlightsPanelController();

  const isMultiCity = tripType === "MULTICITY";

  useEffect(() => {
    onMultiCityModeChange?.(isMultiCity);
  }, [isMultiCity, onMultiCityModeChange]);

  return (
    <div className="space-y-7 lg:px-[12px] py-1">
      {/* Trip type selector + Passenger/Class pickers (conditional layout) */}
      <div className="flex items-center gap-2">
        <Segmented
          value={tripType}
          onChange={onTripTypeChange}
          leftLabel="One-way / Round-trip"
          rightLabel="Multi-city"
          leftValue="ONEWAY_ROUNDTRIP"
          rightValue="MULTICITY"
          className="px-0.5"
        />
        {/* Pickers: hidden on mobile, visible on desktop when not multi-city */}
        <div className={`hidden lg:flex gap-3 ml-auto ${isMultiCity ? "lg:invisible" : ""}`}>
          <PassengerPicker value={passengers} onChange={setPassengers} className="w-77.5 h-8.5 border border-white rounded-md bg-white/25" variant="inline" />
          <ClassPicker value={seatClass} onChange={setSeatClass} className="w-62.5 h-8.5 border border-white rounded-md bg-white/25" variant="inline" />
        </div>
      </div>

      {/* Multi-city mode: pickers visible di bawah */}
      {isMultiCity && (
        <div className="flex flex-wrap gap-3">
          <PassengerPicker value={passengers} onChange={setPassengers} className="w-full sm:w-77.5 h-8.5 border border-white rounded-md bg-white/25" variant="inline" />
          <ClassPicker value={seatClass} onChange={setSeatClass} className="w-full sm:w-62.5 h-8.5 border border-white rounded-md bg-white/25" variant="inline" />
        </div>
      )}

      {tripType === "MULTICITY" ? (
        <>
          {/* Multi-city flights */}
          <div className="space-y-4">
            {multiCityFlights.map((flight) => (
              <MultiCitySegment
                key={flight.id}
                from={flight.from}
                to={flight.to}
                date={flight.date}
                onFromChange={(airport) => handleUpdateFlight(flight.id, "from", airport)}
                onToChange={(airport) => handleUpdateFlight(flight.id, "to", airport)}
                onDateChange={(date) => handleUpdateFlight(flight.id, "date", date)}
                canRemove={multiCityFlights.length > 2}
                onRemove={() => handleRemoveFlight(flight.id)}
              />
            ))}
          </div>

          {/* Add flight button + Search button row */}
          <div className="flex items-center gap-4">
            {/* Tombol tambah penerbangan */}
            {multiCityFlights.length < 6 && (
              <button
                type="button"
                onClick={handleAddFlight}
                className="flex-1 text-base max-w-130 border-2 border-dashed border-white/40 rounded-xl py-4 px-6 text-white hover:border-white hover:bg-white/5 transition flex items-center justify-center gap-2 font-semibold leading-6"
              >
                <span className="text-base">⊕</span>
                ADD ANOTHER FLIGHT
              </button>
            )}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Tombol cari untuk multi-city */}
            <Button variant="orange" size="lg" className="rounded-full px-8">
              <Icon name="search" className="h-5 w-5 text-white mr-2" />
              Search Flights
            </Button>
          </div>
        </>
      ) : (
        <>
          {/* Labels Row - Desktop only */}
          <div className="hidden lg:flex items-end gap-2 mb-3 px-2.5">
            {/* From/To Labels */}
            <div className="flex-1 flex">
              <div className="flex-1 text-sm font-medium leading-5 text-white">From</div>
              <div className="flex-1 text-sm font-medium leading-5 text-white">To</div>
            </div>

            {/* Date Labels */}
            <div className="flex-1 flex">
              <div className="flex-1 text-sm font-medium leading-5 text-white pl-1">Departure date</div>
              <label className="flex-1 flex items-center gap-2 text-sm font-medium leading-5 text-white cursor-pointer pl-1">
                <input
                  type="checkbox"
                  checked={isRoundTrip}
                  onChange={(e) => {
                    setIsRoundTrip(e.target.checked);
                    if (!e.target.checked) {
                      setReturnDate(null);
                    }
                  }}
                  className="w-4 h-4 rounded-2xl cursor-pointer accent-white"
                />
                Return Date
              </label>
            </div>

            {/* Spacer for search button */}
            <div className="w-13.5 shrink-0" />
          </div>

          {/* Mobile Labels */}
          {/* <div className="flex lg:hidden flex-col gap-1 mb-2">
            <div className="flex gap-4">
              <span className="flex-1 text-sm font-medium text-white">From</span>
              <span className="flex-1 text-sm font-medium text-white">To</span>
            </div>
          </div> */}

          {/* Main input row */}
          <div className="flex flex-col lg:flex-row lg:items-stretch gap-3 lg:gap-2 px-2.5">
            {/* From/To Group */}
            <div className="lg:flex-1">
              <FromToGroup hideLabels />
            </div>

            {/* Mobile Date Labels */}
            {/* <div className="flex lg:hidden justify-between">
              <span className="text-sm font-medium text-white">Departure date</span>
              <label className="flex items-center gap-2 text-sm font-medium text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRoundTrip}
                  onChange={(e) => {
                    setIsRoundTrip(e.target.checked);
                    if (!e.target.checked) {
                      setReturnDate(null);
                    }
                  }}
                  className="w-4 h-4 lg:w-6 lg:h-6 rounded-xl cursor-pointer accent-white"
                />
                Return Date
              </label>
            </div> */}

            {/* Date Pickers */}
            <div className="lg:flex-1">
              <FlightDatePicker
                departureDate={departureDate}
                returnDate={returnDate}
                isRoundTrip={isRoundTrip}
                onDepartureDateChange={setDepartureDate}
                onReturnDateChange={setReturnDate}
                onRoundTripChange={setIsRoundTrip}
                hideLabels
                className="lg:h-13.5"
              />
            </div>

            {/* Search Button */}
            <div className="flex shrink-0 ml-4">
              <Button
                variant="orange"
                size="icon"
                className="w-full lg:w-13 h-13.5 border-3 border-[#cdd0d180] rounded-xl lg:rounded-2xl cursor-pointer"
                aria-label="Search"
                title="Search"
              >
                <Icon name="search" className="h-5 w-5 text-white" />
              </Button>
            </div>
          </div>
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white -mt-3">
        <div className="flex flex-wrap items-center gap-3 font-extrabold">
          <span className="font-extrabold">Looking for</span>
          <GhostPill><Icon name="globe" className="h-4 w-4 rotate-20" /> Discover Flight Ideas</GhostPill>
          <GhostPill><Icon name="bell" className="h-4 w-4" /> Price Alert</GhostPill>
        </div>

        {isMultiCity && (
          <a href="#" className="text-white/70 hover:text-white hover:underline flex items-center gap-1">
            <span className="text-white/50">ⓘ</span>
            What are Multi-city Flights? <span className="underline">Find out here.</span>
          </a>
        )}
      </div>
    </div>
  );
}
