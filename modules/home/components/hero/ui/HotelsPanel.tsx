"use client";

import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";
import { Pills } from "@/shared/components/Pills";
import { LocationPicker } from "@/shared/components/LocationPicker";
import { GuestRoomPicker } from "@/shared/components/GuestRoomPicker";
import type { GuestRoom } from "@/shared/types/guest";
import { DateRangePicker } from "@/shared/components/DateRangePicker";
import { useHotelsPanelController } from "@/modules/home/controllers/useHotelsPanelController";

// Tipe-tipe akomodasi yang tersedia
const ACCOMMODATION_TYPES = [
  { id: "all", label: "All" },
  { id: "hotels", label: "Hotels", icon: <Icon name="hotel" className="h-4 w-4" /> },
  { id: "villa", label: "Villa", icon: <Icon name="villa" className="h-4 w-4" /> },
  { id: "apartment", label: "Apartment", icon: <Icon name="apartment" className="h-4 w-4" /> },
];

export function HotelsPanel() {
  const {
    activeType,
    location,
    checkIn,
    checkOut,
    guestRoom,
    setActiveType,
    setLocation,
    setGuestRoom,
    handleDateChange,
    getLocationLabel,
  } = useHotelsPanelController();

  return (
    <div className="space-y-4.5 lg:px-2.5 py-2">
      {/* Pills buat pilih tipe akomodasi */}
      <div className="flex justify-start">
        <Pills
          items={ACCOMMODATION_TYPES}
          activeId={activeType}
          onChange={(id) => setActiveType(id as "all" | "hotels" | "villa" | "apartment")}
        />
      </div>

      {/* Labels Row */}
      <div className="hidden lg:grid lg:grid-cols-[2fr_2fr_2fr_54px] px-[1px] leading-0">
        <div className="text-sm font-medium text-white">
          {getLocationLabel()}
        </div>
        <div className="text-sm font-medium text-white">
          Check-in & Check-out Dates
        </div>
        <div className="text-sm font-medium text-white">
          Guests and Rooms
        </div>
        <div></div>
      </div>

      {/* Form pencarian - connected layout */}
      <div className="bg-white rounded-2xl border-3 border-black/50 shadow-lg overflow-visible -mt-2">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_2fr_2fr_auto] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
          {/* Field Kota/Destinasi */}
          <LocationPicker
            value={location?.name || ""}
            onChange={setLocation}
            className="bg-transparent border-0 rounded-none h-full"
            fullWidthDropdown
            renderTrigger={(_value: string, _isOpen: boolean, onClick: () => void) => (
              <button
                type="button"
                onClick={onClick}
                className="flex h-[49.2px] w-full items-center pl-2 transition leading-none"
              >
                <div className="flex items-center gap-2">
                <Icon name="mapPin" className="h-6 w-6 text-[#0194F3] shrink-0" />
                <span className={`text-base font-medium truncate text-left ${location?.name ? "text-zinc-900" : "text-[#CDD0D1]"}`}>
                  {location?.name || "City, hotel, place to go"}
                </span>
                </div>
              </button>
            )}
          />

          {/* Check-in & Check-out Dates */}
          <DateRangePicker
            checkIn={checkIn}
            checkOut={checkOut}
            onDateChange={handleDateChange}
            className="bg-transparent border-0 rounded-md h-full shadow-none"
          />

          {/* Jumlah Tamu dan Kamar */}
          <GuestRoomPicker
            value={guestRoom}
            onChange={setGuestRoom}
            variant="inline"
            className="bg-transparent border-0 rounded-none p-0 h-full"
            renderTrigger={(val: GuestRoom, _isOpen: boolean, onClick: () => void) => (
              <button
                type="button"
                onClick={onClick}
                className="flex h-[49.2px] w-full items-center gap-3 pl-3 transition cursor-pointer"
              >
                <Icon name="user" className="h-5 w-5 text-[#0194F3] shrink-0 cursor-pointer" />
                <span className="text-base w-full font-medium text-zinc-900 truncate text-left cursor-text">
                  {val.adults} Adult(s), {val.children} Child, {val.rooms} Room
                </span>
              </button>
            )}
          />

          {/* Tombol Cari */}
          <div className="">
            <Button variant="orange" size="lg" className="h-12.5 w-[48px] rounded-none lg:rounded-r-xl cursor-pointer">
              <Icon name="search" className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
