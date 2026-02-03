"use client";

import { BaseDatePicker } from "./BaseDatePicker";

interface FlightDatePickerProps {
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  onDepartureDateChange: (date: Date | null) => void;
  onReturnDateChange: (date: Date | null) => void;
  onRoundTripChange: (isRoundTrip: boolean) => void;
  className?: string;
  textColor?: string;
  hideLabels?: boolean;
}

/**
 * Flight-specific date picker dengan round trip support
 * Refactored menggunakan BaseDatePicker
 */
export function FlightDatePicker({
  departureDate,
  returnDate,
  isRoundTrip,
  onDepartureDateChange,
  onReturnDateChange,
  onRoundTripChange,
  className,
  textColor,
  hideLabels,
}: FlightDatePickerProps) {
  return (
    <BaseDatePicker
      mode="roundtrip"
      startDate={departureDate}
      endDate={returnDate}
      onStartDateChange={onDepartureDateChange}
      onEndDateChange={onReturnDateChange}
      isRoundTrip={isRoundTrip}
      onRoundTripChange={onRoundTripChange}
      labels={{ start: "Departure Date", end: "Return Date" }}
      className={className}
      hideLabels={hideLabels}
    />
  );
}
