"use client";

import { useRef, useEffect, useState } from "react";
import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";
import { useHotelsSearchController } from "@/modules/hotels/controllers/useHotelsSearchController";
import { LocationPicker } from "@/shared/components/LocationPicker";
import { useHotelsPanelController } from "@/modules/home/controllers/useHotelsPanelController";
import { useClickOutside } from "@/shared/hooks";
import { SimpleDatePicker } from "@/shared/components/SimpleDatePicker";
import { NightPicker } from "@/shared/components/NightPicker";
import { GuestRoomPicker } from "@/shared/components/GuestRoomPicker";
import { Tooltip } from "@/shared/components/Tooltip";

export function HotelsSearchForm() {
  const [isFocused, setIsFocused] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const { location, setLocation, guestRoom, setGuestRoom } =
    useHotelsPanelController(null);
  const {
    today,
    searchData,
    checkInDate,
    showCheckInPicker,
    updateSearchData,
    handleSearch,
    setShowCheckInPicker,
    handleCheckInDateSelect,
    handleNightSelect,
    handleGuestRoomChange,
  } = useHotelsSearchController();
  const checkInRef = useRef<HTMLDivElement>(null);
  const locationWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (location?.name) {
      updateSearchData("id", location.id);
      updateSearchData("destination", location.name);
    }
  }, [location, updateSearchData]);

  useEffect(() => {
    if (guestRoom) {
      if (handleGuestRoomChange) {
        handleGuestRoomChange(guestRoom);
      } else {
        // Fallback jika handleGuestRoomChange belum ada
        updateSearchData("adults", guestRoom.adults || 1);
        updateSearchData("children", guestRoom.children || 0);
        updateSearchData("rooms", guestRoom.rooms || 1);
        updateSearchData(
          "guests",
          (guestRoom.adults || 1) + (guestRoom.children || 0),
        );
      }
    }
  }, [guestRoom, handleGuestRoomChange, updateSearchData]);

  // Close date picker when clicking outside
  useClickOutside(
    checkInRef,
    () => setShowCheckInPicker(false),
    showCheckInPicker,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchData.destination || searchData.destination.trim() === "") {
      const input = locationWrapperRef.current?.querySelector("input");
      if (input) {
        input.focus();
        return;
      }
    }

    handleSearch();
  };

  return (
    <div className="relative flex flex-col items-stretch z-0">
      {/* Overlay backdrop - positioned behind the form */}
      {isFocused && (
        <div
          className="fixed inset-0 bg-[#232a31] opacity-90 z-30 transition-opacity duration-200"
          onClick={() => setIsFocused(false)}
        />
      )}

      <div
        tabIndex={0}
        className="relative flex flex-col items-stretch max-w-[960px] w-full mx-auto -mt-12 z-50"
      >
        <div className="relative flex flex-col items-stretch overflow-visible rounded-[6px] bg-white shadow-[0_4px_10px_rgba(3,18,26,0.15)]">
          <div className="relative flex flex-row items-stretch">
            <div className="relative flex flex-col w-full">
              {/* Recently Viewed Hotels Label */}
              <div className="flex items-center min-h-[48px] gap-2 pl-4 py-3 rounded-t-md bg-[#f7f9fa]">
                <Icon name="recently" className="h-6 w-6 text-[#0194f3]" />
                <span className="text-sm font-bold text-[#0194f3]">
                  Recently Viewed Hotels
                </span>
              </div>
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-b-md shadow-lg p-4"
              >
                {/* Destination */}
                <div className="pb-4">
                  <label className="block text-sm font-medium text-[#687176] py-1">
                    City, destination, or hotel name
                  </label>
                  <div
                    ref={locationWrapperRef}
                    className="h-10 rounded-md border border-[#CDD0D1] transition-colors duration-200 hover:border-[#687176]"
                    onFocus={() => {
                      setIsFocused(true);
                    }}
                    onBlur={() => setIsFocused(false)}
                  >
                    <LocationPicker
                      value={location?.name || ""}
                      onChange={setLocation}
                      className="h-10 bg-transparent border-0 rounded-none"
                    />
                  </div>
                </div>

                {/* Check-in, Duration, Check-out */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                  {/* Check-in */}
                  <div>
                    <label className="block text-sm font-medium text-[#687176] py-1">
                      Check-in
                    </label>
                    <div
                      ref={checkInRef}
                      className="h-10 rounded-md border border-[#CDD0D1] transition-colors duration-200 hover:border-[#687176]"
                    >
                      <button
                        type="button"
                        onClick={() => setShowCheckInPicker(!showCheckInPicker)}
                        className="flex h-10 w-full items-center gap-2 px-3 font-medium text-[#03121a]"
                      >
                        <Icon
                          name="calendar"
                          className="h-5 w-5 text-[#242628] shrink-0"
                        />
                        <span className="truncate">
                          {checkInDate
                            ? checkInDate.toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : "Select date"}
                        </span>
                      </button>
                      {showCheckInPicker && (
                        <div
                          className="absolute z-50 bg-white rounded-md shadow-md border border-zinc-200 p-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SimpleDatePicker
                            selectedDate={checkInDate}
                            onDateSelect={handleCheckInDateSelect}
                            minDate={today}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Duration (Night Picker) */}
                  <div>
                    <label className="block text-sm font-medium text-[#687176] py-1">
                      Duration
                    </label>
                    <NightPicker
                      checkInDate={checkInDate}
                      nightsCount={searchData.nights}
                      onNightsChange={handleNightSelect}
                      minNights={1}
                      maxNights={30}
                    />
                  </div>

                  {/* Check-out (Read-only) */}
                  <div>
                    <label className="block text-sm font-bold text-black py-1">
                      Check-out
                    </label>
                    <div className="flex h-10 items-center text-[#03121a] font-medium">
                      <span>
                        {searchData.checkOutDate
                          ? searchData.checkOutDate.toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )
                          : "Select date"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Guests & Rooms */}
                <div className="flex flex-col md:flex-row gap-6 items-end pb-4">
                  <div className="relative flex-1 w-full md:w-auto">
                    <label className="block text-sm font-medium text-[#687176] py-1">
                      Guests and Rooms
                    </label>
                    <GuestRoomPicker
                      value={guestRoom}
                      onLimitReached={() => {
                        setShowTooltip(true);
                        setTimeout(() => setShowTooltip(false), 3000);
                      }}
                      onChange={(newGuestRoom) => {
                        // Update panel controller
                        setGuestRoom(newGuestRoom);

                        // Update search controller secara langsung
                        if (handleGuestRoomChange) {
                          handleGuestRoomChange(newGuestRoom);
                        } else {
                          updateSearchData("adults", newGuestRoom.adults);
                          updateSearchData("children", newGuestRoom.children);
                          updateSearchData("rooms", newGuestRoom.rooms);
                          updateSearchData(
                            "guests",
                            newGuestRoom.adults + newGuestRoom.children,
                          );
                        }
                      }}
                      variant="inline"
                      className="w-full max-w-[610px] h-10 px-3 rounded-md border border-[#CDD0D1] 
                      hover:border-[#687176] focus-within:border-[#B0DEFB] focus-within:border-2 transition-all duration-200"
                    />
                    <Tooltip
                      variant="validation"
                      isVisible={
                        showTooltip || guestRoom.rooms > guestRoom.adults
                      }
                      text="Number of room(s) can't be more than number of adult guest(s)"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="orange"
                    size="lg"
                    className="h-10 flex w-full md:w-[290px] rounded-md items-center justify-center font-bold cursor-pointer"
                  >
                    <Icon name="search" className="h-5 w-5 text-white" />
                    Search
                  </Button>
                </div>

                {/* Pay at Hotel */}
                <div className="flex items-center gap-2">
                  <Icon name="wallet" className="w-5 h-5 text-[#0194f3]" />
                  <span className="text-sm font-bold text-[#0194f3]">
                    Pay at Hotel
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
