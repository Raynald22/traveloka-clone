import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { getTodayJakarta } from "@/shared/utils/date";

export type HotelsSearchFormData = {
  id: string;
  destination: string;
  checkInDate: Date | null;
  checkOutDate: Date | null;
  guests: number;     // total guests
  adults: number;     // adults count
  children: number;   // children count
  rooms: number;
  nights: number;
};

export function useHotelsSearchController() {
  const router = useRouter();
  const today = getTodayJakarta();
  
  // Default: check-in hari ini, 1 night -> check-out besok
  const defaultCheckInDate = today;
  const defaultCheckOutDate = new Date(defaultCheckInDate);
  defaultCheckOutDate.setDate(defaultCheckOutDate.getDate() + 1);

  const [searchData, setSearchData] = useState<HotelsSearchFormData>({
    id: "",
    destination: "",
    checkInDate: defaultCheckInDate,
    checkOutDate: defaultCheckOutDate,
    guests: 1,      // total = 1 adult + 0 children
    adults: 1,      // default 1 adult
    children: 0,    // default 0 children
    rooms: 1,       // default 1 room
    nights: 1,
  });

  // Tanggal check-in
  const [checkInDate, setCheckInDate] = useState<Date | null>(today);

  // State untuk kontrol dropdown date picker
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showGuestRoomPicker, setShowGuestRoomPicker] = useState(false);

  const updateSearchData = useCallback(
    <K extends keyof HotelsSearchFormData>(
      field: K,
      value: HotelsSearchFormData[K]
    ) => {
      setSearchData((prev) => ({
        ...prev,
        [field]: value,
      }));
    },
    []
  );

  // Fungsi untuk sync GuestRoom data
  const handleGuestRoomChange = useCallback((guestRoom: { adults: number; children: number; rooms: number }) => {
    setSearchData(prev => ({
      ...prev,
      adults: guestRoom.adults,
      children: guestRoom.children,
      rooms: guestRoom.rooms,
      guests: guestRoom.adults + guestRoom.children, // total guests
    }));
  }, []);

  const generateSearchURL = useCallback((data: {
    id: string;
    destination: string;
    checkInDate: Date | null;
    checkOutDate: Date | null;
    adults: number;
    children: number;
    rooms: number;
    nights: number;
  }) => {
    if (!data.checkInDate || !data.checkOutDate) return '/hotels/search';

    // Format tanggal: DD-MM-YYYY
    const formatDate = (date: Date) => {
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${day}-${month}-${year}`;
    };

    // TODO: Ganti dengan ID dari location object
    const destinationId = data.id; 
    const destinationName = data.destination.replace(/\s+/g, '');
    
    const checkInStr = formatDate(data.checkInDate);
    const checkOutStr = formatDate(data.checkOutDate);
    
    // Format: checkIn-checkOut.adults.children.rooms.DESTINATION_TYPE.DESTINATION_ID.DESTINATION_NAME.rooms
    const spec = `${checkInStr}.${checkOutStr}.${data.adults}.${data.children}.${data.rooms}.HOTEL_GEO.${destinationId}.${destinationName}.${data.rooms}`;
    
    return `/hotels/search?spec=${spec}`;
  }, []);

  const handleSearch = useCallback(() => {
    console.log("Search with:", searchData);
    
    const searchURL = generateSearchURL({
      id: searchData.id,
      destination: searchData.destination,
      checkInDate: searchData.checkInDate,
      checkOutDate: searchData.checkOutDate,
      adults: searchData.adults,
      children: searchData.children,
      rooms: searchData.rooms,
      nights: searchData.nights,
    });
    
    router.push(searchURL);
  }, [searchData, generateSearchURL, router]);

  // Saat check-in berubah -> checkout ikut berubah
  const handleCheckInDateSelect = (date: Date) => {
    setCheckInDate(date);
    const checkOut = new Date(date);
    checkOut.setDate(checkOut.getDate() + searchData.nights);

    setSearchData((prev) => ({
      ...prev,
      checkInDate: date,
      checkOutDate: checkOut,
    }));

    setShowCheckInPicker(false);
  };

  // Saat nights berubah -> check-out ikut berubah
  const handleNightSelect = (nights: number) => {
    if (!checkInDate) return;
    const checkOut = new Date(checkInDate);
    checkOut.setDate(checkOut.getDate() + nights);

    setSearchData((prev) => ({
      ...prev,
      nights,
      checkOutDate: checkOut,
    }));
  };

  return {
    // State
    today,
    searchData,
    checkInDate,
    showCheckInPicker,
    showGuestRoomPicker,

    // Setter
    setShowCheckInPicker,
    setShowGuestRoomPicker,

    // Action
    updateSearchData,
    handleGuestRoomChange,
    handleSearch,
    handleCheckInDateSelect,
    handleNightSelect,
  };
}