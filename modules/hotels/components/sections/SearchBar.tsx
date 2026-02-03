"use client";

import { useSearchParams } from "next/navigation";
import { Icon } from "@/shared/components/Icon";
import { useMemo, useEffect, useState, useRef } from "react";
import { LocationPicker } from "@/shared/components/LocationPicker";
import { useHotelsPanelController } from "@/modules/home/controllers/useHotelsPanelController";
import { useHotelsSearchController } from "@/modules/hotels/controllers/useHotelsSearchController";
import { SimpleDatePicker } from "@/shared/components/SimpleDatePicker";
import { formatShortDate } from "@/shared/utils/calendar";
import { cn } from "@/shared/utils/cn";

import { GuestRoomPicker } from "@/shared/components/GuestRoomPicker";

export function SearchBar() {
  const searchParams = useSearchParams();
  const spec = searchParams.get("spec");
  const { location, setLocation, guestRoom, setGuestRoom } =
    useHotelsPanelController();
  const {
    searchData: controllerSearchData,
    updateSearchData,
    handleSearch,
    handleGuestRoomChange,
  } = useHotelsSearchController();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [activeField, setActiveField] = useState<"checkIn" | "checkOut">(
    "checkIn",
  );
  const datePickerRef = useRef<HTMLDivElement>(null);
  const locationWrapperRef = useRef<HTMLDivElement>(null);

  // Parse spec once for initialization
  const initialData = useMemo(() => {
    if (!spec) return null;

    try {
      const parts = spec.split(".");
      if (parts.length < 8) return null;

      const parseDate = (dateStr: string) => {
        const [day, month, year] = dateStr.split("-").map(Number);
        return new Date(year, month - 1, day);
      };

      return {
        checkInDate: parseDate(parts[0]),
        checkOutDate: parseDate(parts[1]),
        adults: Number(parts[2]) || 1,
        children: Number(parts[3]) || 0,
        rooms: Number(parts[4]) || 1,
        type: parts[5],
        destinationId: parts[6],
        destinationName: parts[7] || "",
      };
    } catch (error) {
      console.error("Error parsing search spec:", error);
      return null;
    }
  }, [spec]);

  // Sync URL data to controller state
  useEffect(() => {
    if (initialData) {
      updateSearchData("checkInDate", initialData.checkInDate);
      updateSearchData("checkOutDate", initialData.checkOutDate);
      updateSearchData("destination", initialData.destinationName);
      updateSearchData("id", initialData.destinationId);
      updateSearchData("adults", initialData.adults);
      updateSearchData("children", initialData.children);
      updateSearchData("rooms", initialData.rooms);

      const nights = Math.round(
        (initialData.checkOutDate.getTime() -
          initialData.checkInDate.getTime()) /
          (1000 * 60 * 60 * 24),
      );
      updateSearchData("nights", nights);
    }
  }, [initialData, updateSearchData]);

  useEffect(() => {
    if (location?.name) {
      updateSearchData("id", location.id);
      updateSearchData("destination", location.name);
    }
  }, [location, updateSearchData]);

  // Handle click outside to close date picker
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        setShowDatePicker(false);
      }
    };

    if (showDatePicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDatePicker]);

  if (!controllerSearchData) {
    return null;
  }

  const onSearchClick = () => {
    if (
      !controllerSearchData.destination ||
      controllerSearchData.destination.trim() === ""
    ) {
      const input = locationWrapperRef.current?.querySelector("input");
      if (input) {
        input.focus();
        return;
      }
    }
    handleSearch();
  };

  const duration =
    controllerSearchData.checkInDate && controllerSearchData.checkOutDate
      ? Math.round(
          (controllerSearchData.checkOutDate.getTime() -
            controllerSearchData.checkInDate.getTime()) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
  };

  return (
    <div
      className="sticky top-0 w-full flex flex-row items-stretch px-0 py-3 bg-white
      shadow-md z-[102] transition-all duration-300 ease-in-out overflow-visible"
    >
      <div className="relative flex flex-row items-stretch mx-auto w-full max-w-[1280px] px-6">
        <div className="flex flex-row items-start justify-start flex-1 gap-3 relative">
          {/* location */}
          <div className="flex flex-col flex-1 items-stretch relative z-10">
            {/* <div
              ref={locationWrapperRef}
              className="flex flex-col items-stretch relative h-[42px] border border-gray-300 rounded-[10px] overflow-visible"
            > */}
              <LocationPicker
                value={decodeURIComponent(
                  controllerSearchData.destination,
                ).replace(/\+/g, " ")}
                onChange={setLocation}
                className="h-[42px] bg-transparent px-3 text-[15px] border border-gray-300 rounded-[10px]
                focus-within:border-[#8BE200] focus-within:border-2 transition-all duration-200"
              />
            {/* </div> */}
          </div>

          {/* duration */}
          <div className="flex flex-col items-stretch m-0 p-0 min-w-0 min-h-0 relative flex-1 z-0">
            <div className="flex flex-col items-stretch m-0 p-0 min-w-0 min-h-0 relative z-0 flex-shrink-0">
              <div
                ref={datePickerRef}
                className="flex flex-col items-stretch min-w-0 min-h-0 relative"
              >
                <div
                  className="flex flex-col items-stretch min-w-0 min-h-0 relative overflow-visible"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                >
                  <div className="flex flex-col items-stretch relative w-full cursor-pointer touch-manipulation">
                    <div
                      className={cn(
                        "flex flex-row items-center justify-start w-full h-[42px] px-3 py-2 bg-white border rounded-[10px] cursor-pointer transition-all",
                        showDatePicker
                          ? "border-[#8BE200] border-2"
                          : "border-gray-300",
                      )}
                    >
                      <div className="flex flex-col items-center justify-center h-6 mr-1">
                        <Icon
                          name="calendar"
                          className="w-6 h-6 cursor-pointer text-gray-600"
                        />
                      </div>
                      <div className="flex flex-col flex-1 relative cursor-pointer h-[26px]">
                        <input
                          type="text"
                          readOnly
                          value={`${formatDate(controllerSearchData.checkInDate)} - ${formatDate(controllerSearchData.checkOutDate)}, ${duration} night(s)`}
                          className="flex-1 w-full bg-transparent outline-none text-[#242628] text-[15px] h-[26px] leading-[24px] m-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Date Picker Dropdown (HotelsPanel style) */}
                {showDatePicker && (
                  <div className="absolute top-full left-0 mt-2 z-50 bg-white rounded-2xl shadow-2xl border border-zinc-200 p-6 w-auto min-w-[320px]">
                    <h2 className="text-xl font-bold mb-4 text-[#03121a]">
                      Select Dates
                    </h2>

                    {/* Date Selection Info (Tabs) */}
                    <div className="grid grid-cols-2 gap-2 mb-3 pb-3 border-b border-zinc-200">
                      <button
                        type="button"
                        onClick={() => setActiveField("checkIn")}
                        className={cn(
                          "text-left p-1.5 rounded-lg transition",
                          activeField === "checkIn"
                            ? "bg-blue-50 border-2 border-[#0194F3]"
                            : "border-2 border-transparent",
                        )}
                      >
                        <div className="text-xs text-zinc-600 mb-1">
                          Check-in
                        </div>
                        <div className="text-sm font-bold text-[#03121a]">
                          {controllerSearchData.checkInDate
                            ? formatShortDate(controllerSearchData.checkInDate)
                            : "Select date"}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveField("checkOut")}
                        className={cn(
                          "text-left p-1.5 rounded-lg transition",
                          activeField === "checkOut"
                            ? "bg-blue-50 border-2 border-[#0194F3]"
                            : "border-2 border-transparent",
                        )}
                      >
                        <div className="text-xs text-zinc-600 mb-1">
                          Check-out
                        </div>
                        <div className="text-sm font-bold text-[#03121a]">
                          {controllerSearchData.checkOutDate
                            ? formatShortDate(controllerSearchData.checkOutDate)
                            : "Select date"}
                        </div>
                      </button>
                    </div>

                    {/* Single Calendar */}
                    <SimpleDatePicker
                      selectedDate={
                        activeField === "checkIn"
                          ? controllerSearchData.checkInDate
                          : controllerSearchData.checkOutDate
                      }
                      onDateSelect={(date) => {
                        if (activeField === "checkIn") {
                          updateSearchData("checkInDate", date);
                          // Auto switch to checkout
                          setActiveField("checkOut");
                        } else {
                          updateSearchData("checkOutDate", date);
                          // Close after checkout selected
                          setShowDatePicker(false);

                          // Sync nights if checkIn exists
                          if (controllerSearchData.checkInDate) {
                            const nights = Math.round(
                              (date.getTime() -
                                controllerSearchData.checkInDate.getTime()) /
                                (1000 * 60 * 60 * 24),
                            );
                            updateSearchData("nights", nights > 0 ? nights : 1);
                          }
                        }
                      }}
                      minDate={
                        activeField === "checkIn"
                          ? new Date()
                          : controllerSearchData.checkInDate || new Date()
                      }
                    />
                  </div>
                )}
              </div>
              <span className="ml-1 mt-1 text-[10px] leading-[12px] font-semibold text-[#707577] whitespace-pre-wrap tabular-nums">
                Duration: {duration} Night(s)
              </span>
            </div>
          </div>

          {/* guest and room */}
          <div className="flex flex-col flex-1 relative">
            <GuestRoomPicker
              value={guestRoom}
              onChange={(newGuestRoom) => {
                setGuestRoom(newGuestRoom);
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
              className="w-full bg-transparent px-3 text-[15px] relative h-[42px] border border-gray-300 
              rounded-[10px] focus-within:border-[#8BE200] focus-within:border-2 transition-all duration-200"
            />
          </div>

          {/* search button */}
          <div className="relative z-0 flex flex-col">
            <div
              className="relative cursor-pointer outline-none w-fit flex flex-col touch-manipulation"
              onClick={onSearchClick}
            >
              <div className="flex items-center justify-center flex-row cursor-pointer relative z-0 rounded-full px-3 h-8 bg-[#0a9af2] hover:bg-[#0071CE] border-0">
                <span className="inline-block cursor-pointer select-none text-left text-white font-semibold text-[12px] leading-4 truncate">
                  Search Hotels
                </span>
                <div className="flex flex-col flex-shrink-0 items-stretch relative ml-1 cursor-pointer">
                  <Icon
                    name="search"
                    className="w-3 h-3 cursor-pointer text-white"
                  />
                </div>
              </div>
              <div className="absolute flex flex-col items-stretch cursor-pointer h-9 min-w-[133px] left-[-2px] top-[-2px] z-[-10] border-2 border-transparent rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
