"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { getTodayJakarta } from "@/shared/utils/date";
import type { BusTerminal } from "../models/busTerminals.data";

/**
 * Format date to DD-MM-YYYY for URL params
 */
function formatDateForUrl(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

export interface BusSearchInitialValues {
  fromTerminal?: BusTerminal | null;
  toTerminal?: BusTerminal | null;
  departureDate?: Date | null;
  returnDate?: Date | null;
  seats?: number;
}

export function useBusSearchController(initialValues?: BusSearchInitialValues) {
  const router = useRouter();
  const today = getTodayJakarta();

  const [fromTerminal, setFromTerminal] = useState<BusTerminal | null>(
    initialValues?.fromTerminal ?? null
  );
  const [toTerminal, setToTerminal] = useState<BusTerminal | null>(
    initialValues?.toTerminal ?? null
  );
  const [departureDate, setDepartureDate] = useState<Date | null>(
    initialValues?.departureDate ?? today
  );
  const [isRoundTrip, setIsRoundTrip] = useState(
    initialValues?.returnDate != null
  );
  const [returnDate, setReturnDate] = useState<Date | null>(
    initialValues?.returnDate ?? null
  );
  const [seats, setSeats] = useState(initialValues?.seats ?? 1);

  const handleSwapTerminals = useCallback(() => {
    const temp = fromTerminal;
    setFromTerminal(toTerminal);
    setToTerminal(temp);
  }, [fromTerminal, toTerminal]);

  const handleRoundTripChange = useCallback((checked: boolean) => {
    setIsRoundTrip(checked);
    if (!checked) {
      setReturnDate(null);
    }
  }, []);

  const handleSearch = useCallback(() => {
    if (!fromTerminal || !toTerminal || !departureDate) {
      return;
    }

    // Build URL params following Traveloka format:
    // st=code1.code2 (station codes)
    // stt=TYPE1.TYPE2 (station types)
    // stn=Name1.Name2 (station names)
    // dt=DD-MM-YYYY.null or DD-MM-YYYY.DD-MM-YYYY (dates)
    // ps=seats (passenger/seats count)
    const stationCodes = `${fromTerminal.code}.${toTerminal.code}`;
    const stationTypes = `${fromTerminal.type}.${toTerminal.type}`;
    const stationNames = `${fromTerminal.city}.${toTerminal.city}`;
    const departureDateStr = formatDateForUrl(departureDate);
    const returnDateStr = isRoundTrip && returnDate ? formatDateForUrl(returnDate) : "null";
    const dates = `${departureDateStr}.${returnDateStr}`;

    const searchUrl = `/bus-and-shuttle/search?st=${stationCodes}&stt=${stationTypes}&stn=${stationNames}&dt=${dates}&ps=${seats}`;

    router.push(searchUrl);
  }, [fromTerminal, toTerminal, departureDate, seats, isRoundTrip, returnDate, router]);

  return {
    fromTerminal,
    setFromTerminal,
    toTerminal,
    setToTerminal,
    departureDate,
    setDepartureDate,
    isRoundTrip,
    setIsRoundTrip: handleRoundTripChange,
    returnDate,
    setReturnDate,
    seats,
    setSeats,
    handleSwapTerminals,
    handleSearch,
  };
}
