"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/shared/utils/cn";
import { getTodayJakarta } from "@/shared/utils/date";
import {
  MONTHS,
  MONTHS_SHORT,
  DAYS,
  isSameDay,
  isDateBefore,
  isDateInRange,
} from "@/shared/utils/calendar";
import { getCalendarDays } from "@/shared/hooks/useDatePicker";

/**
 * BusDatePicker Component
 *
 * Inline date picker with dropdown calendar for bus & train booking.
 * Supports single date and roundtrip (departure + return) modes.
 *
 * @example
 * // Departure picker
 * <BusDatePicker
 *   value={departureDate}
 *   onChange={setDepartureDate}
 *   returnDate={returnDate}
 *   onReturnDateChange={setReturnDate}
 *   isRoundTrip={isRoundTrip}
 *   triggerType="departure"
 * />
 *
 * // Return picker
 * <BusDatePicker
 *   value={departureDate}
 *   onChange={setDepartureDate}
 *   returnDate={returnDate}
 *   onReturnDateChange={setReturnDate}
 *   isRoundTrip={isRoundTrip}
 *   triggerType="return"
 * />
 */

// ============================================================================
// Types
// ============================================================================

interface BusDatePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  returnDate?: Date | null;
  onReturnDateChange?: (date: Date | null) => void;
  isRoundTrip?: boolean;
  minDate?: Date;
  className?: string;
  triggerType?: "departure" | "return";
}

// ============================================================================
// Helper Functions
// ============================================================================

function formatDisplayDate(date: Date | null): string {
  if (!date) return "Select date";
  const day = date.getDate();
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

// ============================================================================
// Icons
// ============================================================================

function CalendarIcon({ className }: { className?: string }) {
  return (
    <img src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/0/03da6c45ef02c8a39c188eae060a1c59.svg"/>
  );
}

function ChevronLeft({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "p-1 transition-colors",
        disabled
          ? "text-zinc-300 cursor-not-allowed"
          : "text-zinc-500 hover:text-zinc-700 cursor-pointer"
      )}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

function ChevronRight({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="p-1 text-[#0194F3] hover:text-[#0170c0] transition-colors cursor-pointer"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.59 16.59L10 18L16 12L10 6L8.59 7.41L13.17 12L8.59 16.59Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export function BusDatePicker({
  value,
  onChange,
  returnDate,
  onReturnDateChange,
  isRoundTrip = false,
  minDate,
  className,
  triggerType = "departure",
}: BusDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = getTodayJakarta();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });
  const [selectingReturn, setSelectingReturn] = useState(
    triggerType === "return"
  );
  const pickerRef = useRef<HTMLDivElement>(null);
  const today = getTodayJakarta();
  const effectiveMinDate = minDate || today;

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSelectingReturn(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const goToPreviousMonth = useCallback(() => {
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  }, []);

  const handleDateClick = useCallback(
    (date: Date) => {
      if (isDateBefore(date, effectiveMinDate)) return;

      if (isRoundTrip && selectingReturn) {
        if (value && isDateBefore(date, value)) {
          onChange(date);
          onReturnDateChange?.(null);
        } else {
          onReturnDateChange?.(date);
          setIsOpen(false);
          setSelectingReturn(false);
        }
      } else {
        onChange(date);
        if (returnDate && isDateBefore(returnDate, date)) {
          onReturnDateChange?.(null);
        }
        if (isRoundTrip) {
          setSelectingReturn(true);
        } else {
          setIsOpen(false);
        }
      }
    },
    [
      isRoundTrip,
      selectingReturn,
      value,
      returnDate,
      effectiveMinDate,
      onChange,
      onReturnDateChange,
    ]
  );

  const isPrevMonthDisabled = useCallback(() => {
    const prevMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1,
      1
    );
    const lastDayOfPrevMonth = new Date(
      prevMonth.getFullYear(),
      prevMonth.getMonth() + 1,
      0
    );
    return isDateBefore(lastDayOfPrevMonth, effectiveMinDate);
  }, [currentMonth, effectiveMinDate]);

  const renderCalendar = (monthOffset: number) => {
    const displayDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + monthOffset,
      1
    );
    const calendarDays = getCalendarDays(displayDate);

    return (
      <div className="flex-1 duration-300 h-[355px] max-h-[380px] transition-[max-height]">
        {/* Month Header */}
        <div className="text-center mb-4">
          <h3 className="text-base font-bold leading-5 text-[#03121a]">
            {MONTHS[displayDate.getMonth()]} {displayDate.getFullYear()}
          </h3>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 w-full">
          {DAYS.map((day, idx) => (
            <div
              key={day}
              className={cn(
                "text-center text-xs font-medium leading-4",
                idx === 6 ? "text-[#e7090e]" : "text-[#687176]"
              )}
            >
              {day}
            </div>
          ))}
        </div>
        <hr className="opacity-20 mt-0.5 mb-2" />

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 space-y-2">
          {calendarDays.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="h-10" />;
            }

            const isPast = isDateBefore(date, effectiveMinDate);
            const isCurrentToday = isSameDay(date, today);
            const isDeparture = isSameDay(date, value);
            const isReturn = isSameDay(date, returnDate ?? null);
            const isSelected = isDeparture || isReturn;
            const isInRange =
              isRoundTrip &&
              value &&
              returnDate &&
              isDateInRange(date, value, returnDate ?? null) &&
              !isDeparture &&
              !isReturn;
            const isSunday = date.getDay() === 0;

            return (
              <div
                key={index}
                className="relative flex flex-col items-center justify-center h-10"
              >
                {/* "Today" label */}
                {isCurrentToday && (
                  <span className="absolute -top-1 text-[11px] text-[#0194F3] font-medium whitespace-nowrap leading-2.75">
                    Today
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => handleDateClick(date)}
                  disabled={isPast}
                  className={cn(
                    "w-9 h-6 flex items-center justify-center text-sm transition-all cursor-pointer font-medium leading-5 text-center",
                    // Disabled/past dates
                    isPast && "text-zinc-300 cursor-not-allowed",
                    // Normal dates (not past, not selected, not in range)
                    !isPast &&
                      !isSelected &&
                      !isInRange &&
                      !isCurrentToday &&
                      (isSunday ? "text-[#e7090e]" : "text-[#03121a]"),
                    !isPast &&
                      !isSelected &&
                      !isInRange &&
                      !isCurrentToday &&
                      "hover:bg-[#ECF8FF]",
                    // Today (not selected) - underline
                    isCurrentToday && !isSelected && "underline text-[#03121a] decoration-2 decoration-[#007CE8]",
                    // In range background
                    isInRange && "rounded-none",
                    // Selected dates (departure/return)
                    isDeparture &&
                      isRoundTrip &&
                      returnDate &&
                      "bg-[#D6F0FF] rounded-l-full rounded-r-none",
                    isReturn &&
                      isRoundTrip &&
                      "bg-[#D6F0FF] rounded-r-full rounded-l-none",
                    isDeparture &&
                      (!isRoundTrip || !returnDate) &&
                      "bg-[#ECF8FF] border-2 border-[#0194F3] rounded-full",
                    isSelected && "text-[#03121a] border-2 border-[#0194F3] rounded-full"
                  )}
                >
                  {date.getDate()}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Determine display date based on trigger type
  const displayDate = triggerType === "return" ? returnDate : value;

  return (
    <div className={cn("relative", className)} ref={pickerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
          if (triggerType === "return") {
            setSelectingReturn(true);
          }
        }}
        className="flex items-center gap-1 h-full w-full px-1"
      >
        <CalendarIcon />
        <div className="w-px h-8 bg-zinc-300" />
        <span className="text-sm font-medium text-[#03121a]">
          {formatDisplayDate(displayDate)}
        </span>
      </button>

      {/* Dropdown Calendar */}
      {isOpen && (
        <div className="absolute top-full left-0 bg-white rounded-md rounded-t-none shadow-xl border border-zinc-200 z-50 w-[672px] py-3">
          <div className="flex items-start relative pt-1">
            {/* Left Arrow */}
            <div className="absolute block left-0 top-0 cursor-pointer">
              <ChevronLeft
                onClick={goToPreviousMonth}
                disabled={isPrevMonthDisabled()}
              />
            </div>

            {/* Two Month Calendars */}
            <div className="flex-1 flex gap-2 px-2 transition-all duration-300">
              {renderCalendar(0)}
              {renderCalendar(1)}
            </div>

            {/* Right Arrow */}
            <div className="absolute block right-0 top-0">
              <ChevronRight onClick={goToNextMonth} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
