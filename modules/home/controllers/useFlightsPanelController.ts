import { useState } from "react";
import type { Airport } from "@/shared/types/airport";
import type { Passenger } from "@/shared/types/passenger";
import type { SeatClass } from "@/shared/types/seatClass";
import { getTodayJakarta } from "@/shared/utils/date";

export interface MultiCityFlight {
  id: string;
  from: Airport | null;
  to: Airport | null;
  date: Date | null;
}

/**
 * Controller buat FlightsPanel - handle semua logic booking tiket pesawat.
 * Support one-way, round-trip, sama multi-city flights.
 */
export function useFlightsPanelController() {
  const today = getTodayJakarta();

  // Tanggal keberangkatan dan pulang (default: 38 hari dan 40 hari dari sekarang)
  const [departureDate, setDepartureDate] = useState<Date | null>(
    new Date(today.getTime() + 38 * 24 * 60 * 60 * 1000)
  );
  const [returnDate, setReturnDate] = useState<Date | null>(
    new Date(today.getTime() + 40 * 24 * 60 * 60 * 1000)
  );
  const [isRoundTrip, setIsRoundTrip] = useState(false);

  // Penumpang dan kelas kursi
  const [passengers, setPassengers] = useState<Passenger>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [seatClass, setSeatClass] = useState<SeatClass>("Economy");

  // Multi-city flights setup (2 penerbangan awal sebagai default)
  const [multiCityFlights, setMultiCityFlights] = useState<MultiCityFlight[]>([
    {
      id: "1",
      from: {
        id: "cgk",
        code: "JKTA",
        name: "Jakarta",
        city: "Jakarta",
        country: "Indonesia",
        type: "city"
      },
      to: {
        id: "sin",
        code: "SIN",
        name: "Singapore",
        city: "Singapore",
        country: "Singapore",
        type: "city"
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
    value: Airport | Date | null
  ) => {
    setMultiCityFlights(
      multiCityFlights.map((flight) =>
        flight.id === id ? { ...flight, [field]: value } : flight
      )
    );
  };

  return {
    // State
    departureDate,
    returnDate,
    isRoundTrip,
    passengers,
    seatClass,
    multiCityFlights,

    // Setters
    setDepartureDate,
    setReturnDate,
    setIsRoundTrip,
    setPassengers,
    setSeatClass,

    // Actions
    handleAddFlight,
    handleRemoveFlight,
    handleUpdateFlight,
  };
}
