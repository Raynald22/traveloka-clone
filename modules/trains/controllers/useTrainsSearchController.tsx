import { useState } from "react";
import type { Passenger } from "@/shared/types/passenger";
import type { TrainCountry } from "@/shared/constant/trainCountries";
import { getTodayJakarta } from "@/shared/utils/date";
import { SectionItem, StationKAI } from "../models/train.types";

/**
 * Controller buat TrainsSearch - handle logic booking tiket kereta.
 * Pilih operator kereta (KAI/MRT/dll), stasiun, tanggal, penumpang.
 */


export function useTrainsSearchController() {
  const today = getTodayJakarta();
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

  // Pilihan negara/operator kereta
  const [selectedCountry, setSelectedCountry] = useState<TrainCountry>("ID_KAI");

  // Stasiun keberangkatan dan tujuan
  const [originStation, setOriginStation] = useState<SectionItem | null>(null);
  const [destinationStation, setDestinationStation] = useState<SectionItem | null>(null);

  // Tanggal keberangkatan dan pulang
  const [departureDate, setDepartureDate] = useState<Date | null>(today);
  const [returnDate, setReturnDate] = useState<Date | null>(tomorrow);
  const [isRoundTrip, setIsRoundTrip] = useState(false);

  // State untuk kontrol dropdown date picker
  const [showDeparturePicker, setShowDeparturePicker] = useState(false);
  const [showReturnPicker, setShowReturnPicker] = useState(false);

  // Jumlah penumpang
  const [passengers, setPassengers] = useState<Passenger>({
    adults: 1,
    children: 0,
    infants: 0,
  });

  // Tukar stasiun origin dengan destination
  const handleSwap = () => {
    const temp = originStation;
    setOriginStation(destinationStation);
    setDestinationStation(temp);
  };

  // Pilih tanggal keberangkatan dan tutup picker
  const handleDepartureDateSelect = (date: Date) => {
    setDepartureDate(date);
    setShowDeparturePicker(false);
  };

  // Pilih tanggal pulang dan tutup picker
  const handleReturnDateSelect = (date: Date) => {
    setReturnDate(date);
    setShowReturnPicker(false);
  };

  return {
    // State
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
    tomorrow,

    // Setters
    setSelectedCountry,
    setOriginStation,
    setDestinationStation,
    setIsRoundTrip,
    setShowDeparturePicker,
    setShowReturnPicker,
    setPassengers,
    setDepartureDate,
    setReturnDate,

    // Actions
    handleSwap,
    handleDepartureDateSelect,
    handleReturnDateSelect,
  };
}
