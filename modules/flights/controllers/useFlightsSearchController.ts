"use client";

import { useCallback, useState } from "react";
import type { TripType } from "../models/trip.types";
import { Passenger } from "@/shared/types/passenger";
import { SeatClass, SeatClassObject } from "@/shared/types/seatClass";
import { MultiCityFlight } from "@/modules/home/controllers/useFlightsPanelController";
import { getTodayJakarta } from "@/shared/utils/date";
import { Airport } from "@/shared/types/airport";
import { useRouter } from "next/navigation";
import { cn } from "@/shared/utils";

export function useFlightsSearchController() {
  const today = getTodayJakarta();
  const router = useRouter();

  const [tripType, setTripType] = useState<TripType>("ONEWAY");

  const selectTripType = useCallback((t: TripType) => setTripType(t), []);
  const [passengers, setPassengers] = useState<Passenger>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [seatClass, setSeatClass] = useState<SeatClass>("Economy");
  const [returnDate, setReturnDate] = useState<Date | null>(null);
  const [departureDate, setDepartureDate] = useState<Date | null>(
    new Date(today.getTime() + 38 * 24 * 60 * 60 * 1000),
  );

  const [multiCityFlights, setMultiCityFlights] = useState<MultiCityFlight[]>([
    {
      id: "1",
      from: {
        id: "cgk",
        code: "JKTA",
        name: "Jakarta",
        city: "Jakarta",
        country: "Indonesia",
        type: "city",
      },
      to: {
        id: "sin",
        code: "SIN",
        name: "Singapore",
        city: "Singapore",
        country: "Singapore",
        type: "city",
      },
      date: new Date(today.getTime() + 38 * 24 * 60 * 60 * 1000),
    },
    {
      id: "2",
      from: null,
      to: null,
      date: new Date(today.getTime() + 40 * 24 * 60 * 60 * 1000),
    },
  ]);

  // Tambah penerbangan baru (max 6 total)
  const handleAddFlight = () => {
    if (multiCityFlights.length >= 6) return;

    const lastFlight = multiCityFlights[multiCityFlights.length - 1];
    // Tanggal default untuk penerbangan baru: 2 hari setelah penerbangan terakhir
    const nextDate = lastFlight.date
      ? new Date(lastFlight.date.getTime() + 2 * 24 * 60 * 60 * 1000)
      : new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000);

    setMultiCityFlights([
      ...multiCityFlights,
      {
        id: Date.now().toString(),
        from: null,
        to: null,
        date: nextDate,
      },
    ]);
  };

  // Hapus penerbangan (min 2 harus tetap ada)
  const handleRemoveFlight = (id: string) => {
    if (multiCityFlights.length <= 2) return;
    setMultiCityFlights(multiCityFlights.filter((flight) => flight.id !== id));
  };

  // Update data penerbangan tertentu
  const handleUpdateFlight = (
    id: string,
    field: keyof MultiCityFlight,
    value: Airport | Date | null,
  ) => {
    setMultiCityFlights(
      multiCityFlights.map((flight) =>
        flight.id === id ? { ...flight, [field]: value } : flight,
      ),
    );
  };

  const handleSwapMultiCity = (idx: number) => {
    setMultiCityFlights((prev) =>
      prev.map((seg, i) => {
        if (i !== idx) return seg;
        return { ...seg, from: seg.to, to: seg.from };
      }),
    );
  };

  const enableRoundTrip = () => {
    selectTripType("ROUNDTRIP");
  };

  const disableRoundTrip = () => {
    setReturnDate(null);
    selectTripType("ONEWAY");
  };

  const handleReturnDateChange = (d: Date | null) => {
    setReturnDate(d);
    if (d) {
      selectTripType("ROUNDTRIP");
    }
  };

  function formatDateToUrl(d: Date) {
    console.log(d);

    if (d) {
      return [d.getDate(), "-", d.getMonth() + 1, "-", d.getFullYear()].join(
        "",
      );
    } else {
      return "NA";
    }
  }

  function getPassangerNumber(p: Passenger) {
    return [p.adults, ".", p.children, ".", p.infants].join("");
  }

  function getSeatClassCode(sc: SeatClass) {
    return SeatClassObject.find((s) => s.label === sc)?.code;
  }

  const handleSearch = () => {
    formatDateToUrl(departureDate!);

    const params = new URLSearchParams({
      ap: `${multiCityFlights[0]!.from!.code}.${multiCityFlights[0]!.to!.code}`,
      dt: `${formatDateToUrl(departureDate!)}.${formatDateToUrl(returnDate!)}`,
      ps: `${getPassangerNumber(passengers)}`,
      sc: `${getSeatClassCode(seatClass)}`,
    });

    router.push(`/flights/fullsearch?${params.toString()}`);
  };

  const isRoundTrip = tripType === "ROUNDTRIP";

  return {
    //data

    //state
    tripType,
    departureDate,
    returnDate,
    passengers,
    seatClass,
    multiCityFlights,

    //setState
    setTripType,
    setDepartureDate,
    setReturnDate,
    setPassengers,
    setSeatClass,
    setMultiCityFlights,

    //function
    selectTripType,
    handleAddFlight,
    handleRemoveFlight,
    handleUpdateFlight,
    handleSwapMultiCity,
    enableRoundTrip,
    disableRoundTrip,
    handleReturnDateChange,
    handleSearch,

    //variables
    isRoundTrip,
  };
}
