import { useState } from "react";
import type { Location } from "@/shared/types/location";
import type { GuestRoom } from "@/shared/types/guest";
import { getTodayJakarta } from "@/shared/utils/date";

export type AccommodationType = "all" | "hotels" | "villa" | "apartment";

const DEFAULT_LOCATION: Location = {
  id: "bandung",
  name: "Bandung",
  description: "Jawa Barat, Indonesia",
  type: "city",
  country: "Indonesia",
};

/**
 * Controller buat HotelsPanel - handle logic booking hotel/villa/apartment.
 * Atur lokasi, tanggal check-in/out, jumlah tamu, dll.
 */
export function useHotelsPanelController(
  initialLocation: Location | null = DEFAULT_LOCATION, // tambahkan props initialLocation karena di hotel page defaultnya null
) {
  const today = getTodayJakarta();

  // Tipe akomodasi yang dipilih
  const [activeType, setActiveType] = useState<AccommodationType>("all");

  // Lokasi default
  const [location, setLocation] = useState<Location | null>(initialLocation);

  // Tanggal check-in dan check-out (default: hari ini dan 3 hari kemudian)
  const [checkIn, setCheckIn] = useState<Date | null>(today);
  const [checkOut, setCheckOut] = useState<Date | null>(
    new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
  );

  // Jumlah tamu dan kamar
  const [guestRoom, setGuestRoom] = useState<GuestRoom>({
    adults: 1,
    children: 0,
    rooms: 1,
  });

  // Update kedua tanggal sekaligus
  const handleDateChange = (
    newCheckIn: Date | null,
    newCheckOut: Date | null
  ) => {
    setCheckIn(newCheckIn);
    setCheckOut(newCheckOut);
  };

  // Placeholder text yang berubah sesuai tipe akomodasi
  const getLocationLabel = (): string => {
    switch (activeType) {
      case "villa":
        return "City, destination, or villa name";
      case "apartment":
        return "City, destination, or apartment name";
      case "all":
      case "hotels":
      default:
        return "City, destination, or hotel name";
    }
  };

  return {
    // State
    activeType,
    location,
    checkIn,
    checkOut,
    guestRoom,

    // Setters
    setActiveType,
    setLocation,
    setGuestRoom,

    // Actions
    handleDateChange,
    getLocationLabel,
  };
}
