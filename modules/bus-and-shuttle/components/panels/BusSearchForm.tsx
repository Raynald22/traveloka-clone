"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";
import { BusDatePicker } from "@/shared/components/BusDatePicker";
import { TerminalPicker } from "../widget/TerminalPicker";
import { SeatsPicker } from "../widget/SeatsPicker";
import { ValidationModal } from "../widget/ValidationModal";
import {
  useBusSearchController,
  type BusSearchInitialValues,
} from "../../controllers/useBusSearchController";
import SwapButton from "@/shared/components/SwapButton";
import { cn } from "@/shared/utils/cn";

interface BusSearchFormProps {
  variant?: "default" | "compact";
  initialValues?: BusSearchInitialValues;
}

export function BusSearchForm({
  variant = "default",
  initialValues,
}: BusSearchFormProps) {
  const isCompact = variant === "compact";
  const [isFocused, setIsFocused] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Handle click outside to unfocus card
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const {
    fromTerminal,
    setFromTerminal,
    toTerminal,
    setToTerminal,
    departureDate,
    setDepartureDate,
    isRoundTrip,
    setIsRoundTrip,
    returnDate,
    setReturnDate,
    seats,
    setSeats,
    handleSwapTerminals,
    handleSearch,
  } = useBusSearchController(initialValues);

  const swapStation = () => {
  }

  const onSearchClick = () => {
    // Validate: from and to must be filled
    if (!fromTerminal || !toTerminal) {
      setShowValidation(true);
      return;
    }
    handleSearch();
  };

  return (
    <>
      {/* Dark overlay when card is focused - only for default variant */}
      {!isCompact && isFocused && (
        <div
          className="fixed inset-0 bg-[#03121A]/95 z-30 transition-opacity duration-200"
          style={{ top: "100px" }} // Below navbar
        />
      )}

      <div
        ref={cardRef}
        onClick={() => !isCompact && setIsFocused(true)}
        className={cn(
          "bg-white rounded-md px-4 pt-3 relative",
          isCompact
            ? "w-full pb-4"
            : "w-[960px] h-[228px] mx-auto transition-shadow duration-500 ",
          !isCompact && (isFocused ? "shadow-2xl z-40" : "shadow-lg")
        )}
      >
      {/* Header */}
      <h2 className="text-base font-bold text-[#03121a] mb-2">
        Bus & Shuttle Ticket
      </h2>

      {/* Row 1: Labels */}
      <div className="flex mb-1.5 leading-4 items-center">
        <label className="text-sm font-bold text-[#03121a]">From</label>
        <div className={isCompact ? "w-[480px]" : "w-[450px]"}></div>
        <label className="text-sm font-bold text-[#03121a]">To</label>
      </div>

      {/* Row 1: From / Swap / To */}
      <div className="flex mb-4.5 items-center">
        <div className={cn(
          "flex border border-[#b4b4b4] rounded h-[34px]",
          isCompact ? "w-[calc(50%-16px)]" : "w-[450px]"
        )}>
          <TerminalPicker
            value={fromTerminal}
            onChange={setFromTerminal}
            placeholder="Enter city, terminal, or other points"
            className="h-full"
            iconSize={23.3}
            showDivider
          />
        </div>

        {/* Swap Button */}
        <SwapButton
          size={32}
          onClick={() => {
            swapStation();
          }}
        />

        <div className={cn(
          "flex border border-[#b4b4b4] rounded h-[34px]",
          isCompact ? "flex-1" : "w-[450px]"
        )}>
          <TerminalPicker
            value={toTerminal}
            onChange={setToTerminal}
            placeholder="Enter city, terminal, or other points"
            className="h-full"
            iconSize={23.3}
            showDivider
            flipIcon
          />
        </div>
      </div>

      {/* Row 2: Labels */}
      <div className="flex items-center mb-1.5">
        <label className={cn(
          "text-sm font-bold text-[#03121a]",
          isCompact ? "w-[250px]" : ""
        )}>Departure Date</label>
        {/* <div className={isCompact ? "w-8" : "w-[130px]"}></div> */}
        <label className="flex items-center gap-1.5 cursor-pointer">
          <div className="relative">
            <input
              type="checkbox"
              checked={isRoundTrip}
              onChange={(e) => setIsRoundTrip(e.target.checked)}
              className="peer sr-only"
            />
            <div className={cn(
              "w-5 h-5 rounded-md border flex items-center justify-center transition-colors",
              isRoundTrip
                ? "bg-[#0194F3] border-[#0194F3]"
                : "bg-white border-[#687176]"
            )}>
              {isRoundTrip && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 12L10.5 16L18 8.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
              )}
            </div>
          </div>
          <span className="text-sm font-bold text-[#03121a]">Roundtrip?</span>
        </label>
        <div className={isCompact ? "w-[160px]" : "w-[50px]"}></div>
        <label className={cn(
          "text-sm font-bold text-[#03121a]",
          isCompact ? "w-[200px]" : "w-[217px] ml-[30px] text-center"
        )}>No. of Seats</label>
      </div>

      {/* Row 2: Date / Seats / Search */}
      <div className="flex items-center gap-4">
        {/* Departure Date */}
        <div className={cn(
          "border border-zinc-300 rounded-sm",
          isCompact ? "w-[232px] h-[33.6px] border-[#b4b4b4]" : "w-[217px] h-[34px]"
        )}>
          <BusDatePicker
            value={departureDate}
            onChange={setDepartureDate}
            returnDate={returnDate}
            onReturnDateChange={setReturnDate}
            isRoundTrip={isRoundTrip}
            triggerType="departure"
            className="h-full"
          />
        </div>

        {/* Return Date - only show when roundtrip is checked */}
        <div className={cn(isCompact ? "w-[232px] h-[33.6px] border border-[#b4b4b4] rounded-sm" : "w-[217px] h-[34px]")}>
          {isRoundTrip && (
            <BusDatePicker
              value={departureDate}
              onChange={setDepartureDate}
              returnDate={returnDate}
              onReturnDateChange={setReturnDate}
              isRoundTrip={isRoundTrip}
              triggerType="return"
              className="h-full"
            />
          )}
        </div>

        {/* Spacer for compact */}
        {/* {isCompact && <div className="flex" />} */}

        {/* No. of Seats */}
        <div className={cn(
          "border border-zinc-300 rounded-sm h-[34px]",
          isCompact ? "w-[232px] ml-[14px]" : "w-[217px] ml-[14px]"
        )}>
          <SeatsPicker
            value={seats}
            onChange={setSeats}
            className="h-full"
            showDivider
          />
        </div>

        {/* Search Button */}
        <Button
          onClick={onSearchClick}
          className={cn(
            "h-[32px] rounded-md whitespace-nowrap bg-[#FF5E1F]",
            isCompact ? "w-[232px]" : "w-[218px]"
          )}
        >
          <Icon name="search" className="h-3 w-3" />
          <span>Search</span>
        </Button>
      </div>
    </div>

    {/* Validation Modal */}
    <ValidationModal
      isOpen={showValidation}
      onClose={() => setShowValidation(false)}
      title="Choose departure city/terminal"
      description="Select your departure location and destination"
    />
    </>
  );
}
