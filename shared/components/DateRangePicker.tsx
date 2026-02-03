"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import { getTodayJakarta } from "@/shared/utils/date";
import { DAYS, MONTHS, formatShortDate, formatLongDate } from "@/shared/utils/calendar";
import { useDatePicker, getCalendarDays } from "@/shared/hooks/useDatePicker";

interface DateRangePickerProps {
  checkIn: Date | null;
  checkOut: Date | null;
  onDateChange: (checkIn: Date | null, checkOut: Date | null) => void;
  className?: string;
  renderTrigger?: (
    checkIn: Date | null,
    checkOut: Date | null,
    isOpen: boolean,
    onClick: () => void
  ) => ReactNode;
}

/**
 * Date range picker untuk hotel check-in/check-out
 * Dropdown muncul di bawah input field
 */
export function DateRangePicker({
  checkIn,
  checkOut,
  onDateChange,
  className,
  renderTrigger,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const today = getTodayJakarta();

  const datePicker = useDatePicker({
    mode: "range",
    initialRange: { start: checkIn, end: checkOut },
    minDate: today,
    onRangeSelect: ({ start, end }) => {
      onDateChange(start, end);
      if (end) {
        setIsOpen(false);
      }
    },
  });

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleEscKey);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [isOpen]);

  // Check if can go to previous month (not before current month)
  const canGoPrevious = () => {
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const displayYear = datePicker.currentMonth.getFullYear();
    const displayMonth = datePicker.currentMonth.getMonth();

    // Can go back if display month is after current month
    return displayYear > currentYear ||
           (displayYear === currentYear && displayMonth > currentMonth);
  };

  const handlePrevMonth = () => {
    if (canGoPrevious()) {
      datePicker.goToPreviousMonth();
    }
  };

  const renderCalendar = (monthOffset: number) => {
    const displayDate = new Date(
      datePicker.currentMonth.getFullYear(),
      datePicker.currentMonth.getMonth() + monthOffset,
      1
    );
    const calendarDays = getCalendarDays(displayDate);
    const dateRange = { start: checkIn, end: checkOut };

    return (
      <div className="flex-1 min-w-[280px] max-w-640px]">
        {/* Month Header */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-base text-[#03121a]">
            {MONTHS[displayDate.getMonth()]} {displayDate.getFullYear()}
          </h3>
          {monthOffset === 0 || monthOffset === 1 && (
            <div className="flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrevious()}
                className={cn(
                  "p-1 rounded transition",
                  canGoPrevious() ? "hover:bg-zinc-100 cursor-pointer" : "cursor-not-allowed"
                )}
              >
                <Icon
                  name="chevronDown"
                  className={cn(
                    "h-5 w-5 rotate-90",
                    canGoPrevious() ? "text-[#0194F3]" : "text-zinc-300"
                  )}
                />
              </button>
              <button
                type="button"
                onClick={datePicker.goToNextMonth}
                className="p-1 hover:bg-zinc-100 rounded transition cursor-pointer"
              >
                <Icon name="chevronDown" className="h-5 w-5 -rotate-90 text-[#0194F3]" />
              </button>
            </div>
          )}
        </div>

        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-5 px-1 py-1">
          {DAYS.map((day, idx) => (
            <div
              key={day}
              className={cn(
                "text-center text-xs font-medium",
                idx === 6 ? "text-[#f86a6a]" : "text-zinc-500"
              )}
            >
              {day}
            </div>
          ))}
        </div>
        <hr className="mb-2" />

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-y-10">
          {calendarDays.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="h-9" />;
            }

            const dayState = datePicker.getDayState(date, today, null, dateRange);
            const isSunday = date.getDay() === 0;

            // Check if only single date selected (start without end)
            const isSingleSelection = dayState.isStartDate && !checkOut;
            // Check if this is part of a range selection
            const isRangeSelection = checkIn && checkOut;

            return (
              <div key={index} className="relative flex items-center justify-center">
                {/* Background layer for range */}
                {isRangeSelection && (dayState.isStartDate || dayState.isEndDate || dayState.isInRange) && (
                  <div
                    className={cn(
                      "absolute inset-y-0 bg-[#0194F3]",
                      dayState.isStartDate && !dayState.isEndDate && "left-1/2 right-0",
                      dayState.isEndDate && !dayState.isStartDate && "left-0 right-1/2",
                      dayState.isStartDate && dayState.isEndDate && "hidden",
                      !dayState.isStartDate && !dayState.isEndDate && "left-0 right-0"
                    )}
                  />
                )}
                {/* Date button */}
                <button
                  type="button"
                  onClick={() => datePicker.handleDateClick(date)}
                  disabled={dayState.isDisabled}
                  className={cn(
                    "h-5 w-9 flex items-center justify-center text-sm font-medium transition relative z-10",
                    dayState.isDisabled && "text-zinc-300",
                    !dayState.isDisabled && !dayState.isSelected && !dayState.isInRange && !isSunday && "text-zinc-700 hover:bg-zinc-100 rounded-full",
                    !dayState.isDisabled && !dayState.isSelected && !dayState.isInRange && isSunday && "text-[#f86a6a] hover:bg-zinc-100 rounded-full",
                    // Single date selection - circular border outline
                    isSingleSelection && "border-2 border-[#0194F3] rounded-full",
                    // Range selection - circular border outline for start and end dates
                    isRangeSelection && dayState.isStartDate && "border-2 border-[#0194F3] rounded-full bg-[#ECF8FF]",
                    isRangeSelection && dayState.isEndDate && "border-2 border-[#0194F3] rounded-full bg-[#ECF8FF]",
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

  return (
    <div className={cn("relative", className)} ref={pickerRef}>
      {/* Trigger */}
      {renderTrigger ? (
        renderTrigger(checkIn, checkOut, isOpen, () => setIsOpen(!isOpen))
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-[49.2px] w-full items-center gap-3 px-3 transition"
        >
          <Icon name="calendar" className="h-5 w-5 text-[#0194F3] shrink-0" />
          <div className="flex items-center gap-2 text-base font-medium text-zinc-900">
            <span className="truncate">
              {checkIn ? formatShortDate(checkIn) : "Select date"}
            </span>
            <span className="text-zinc-400">-</span>
            <span className="truncate">
              {checkOut ? formatShortDate(checkOut) : "Select date"}
            </span>
          </div>
        </button>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-0.5 z-5 bg-white rounded-md shadow-2xl border border-zinc-200 p-4 w-auto max-h-[600px]">
          {/* Title */}
          <div className="border-b border-black/5 mb-3">
            <h2 className="text-xl font-bold text-[#03121a] mb-3">Stay Date</h2>
          </div>

          {/* Check-In & Check-Out Display */}
          <div className="flex gap-48 mr-2 mb-6 pb-4 border-b border-black/5">
            <div className="">
              <div className="text-xs text-zinc-500 mb-1">Check-In</div>
              <div className="text-sm font-bold text-[#03121a]">
                {checkIn ? formatLongDate(checkIn) : "Select date"}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 mb-1">Check-Out</div>
              <div className="text-sm font-bold text-[#03121a]">
                {checkOut ? formatLongDate(checkOut) : "Select date"}
              </div>
            </div>
          </div>

          {/* Two Month Calendars */}
          <div className="flex gap-8">
            {renderCalendar(0)}
            {renderCalendar(1)}
          </div>
        </div>
      )}
    </div>
  );
}
