"use client";

import { useState, useRef, useEffect, ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import { getTodayJakarta } from "@/shared/utils/date";
import {
  DAYS,
  MONTHS,
  formatShortDate,
  formatLongDate,
} from "@/shared/utils/calendar";
import { useDatePicker, getCalendarDays, type DatePickerMode, type DayState } from "@/shared/hooks/useDatePicker";

/**
 * Props untuk BaseDatePicker component
 */
export interface BaseDatePickerProps {
  mode: DatePickerMode;
  // Single mode props
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  // Range/roundtrip mode props
  startDate?: Date | null;
  endDate?: Date | null;
  onStartDateChange?: (date: Date | null) => void;
  onEndDateChange?: (date: Date | null) => void;
  // Roundtrip specific
  isRoundTrip?: boolean;
  onRoundTripChange?: (isRoundTrip: boolean) => void;
  // Common props
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  labels?: { start?: string; end?: string };
  // Hide the labels row above inputs
  hideLabels?: boolean;
  // Show divider after icon
  showDivider?: boolean;
  // Custom title for modal
  title?: string;
  // Custom rendering
  renderDay?: (date: Date, dayState: DayState) => ReactNode;
}

/**
 * Generic date picker component untuk semua mode (single/range/roundtrip)
 * Uses useDatePicker hook dan calendar.ts utilities
 *
 * @example
 * ```tsx
 * // Roundtrip mode
 * <BaseDatePicker
 *   mode="roundtrip"
 *   startDate={departureDate}
 *   endDate={returnDate}
 *   onStartDateChange={setDepartureDate}
 *   onEndDateChange={setReturnDate}
 *   isRoundTrip={isRoundTrip}
 *   onRoundTripChange={setIsRoundTrip}
 *   labels={{ start: "Departure", end: "Return" }}
 * />
 * ```
 */
export function BaseDatePicker({
  mode,
  value,
  onChange,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  isRoundTrip = false,
  onRoundTripChange,
  minDate,
  maxDate,
  className,
  labels = { start: "Start Date", end: "End Date" },
  hideLabels = false,
  showDivider = false,
  title,
  renderDay,
}: BaseDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const today = getTodayJakarta();

  // Determine effective mode (roundtrip checkbox can disable return)
  const effectiveMode = mode === "roundtrip" && !isRoundTrip ? "single" : mode;

  // Use date picker hook
  const datePicker = useDatePicker({
    mode: effectiveMode,
    initialDate: value,
    initialRange: { start: startDate || null, end: endDate || null },
    minDate: minDate || today,
    maxDate,
    onDateSelect: (date) => {
      if (mode === "single") {
        onChange?.(date);
        setIsOpen(false);
      }
    },
    onRangeSelect: ({ start, end }) => {
      onStartDateChange?.(start);
      onEndDateChange?.(end);
      if (end) {
        setIsOpen(false);
      }
    },
  });

  // Click outside & Escape key handlers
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

  /**
   * Render calendar month
   */
  const renderCalendar = (monthOffset: number) => {
    const displayDate = new Date(
      datePicker.currentMonth.getFullYear(),
      datePicker.currentMonth.getMonth() + monthOffset,
      1
    );
    const calendarDays = getCalendarDays(displayDate);
    const dateRange = { start: startDate || null, end: endDate || null };

    return (
      <div className="flex-1 rounded-xl w-full">
        {/* Month Header */}
        <div className="flex items-center justify-between mb-4">
          {monthOffset === 0 && (
            <button
              type="button"
              onClick={datePicker.goToPreviousMonth}
              className="p-1 hover:bg-zinc-100 rounded transition"
            >
              <Icon name="chevronDown" className="h-5 w-5 rotate-90" />
            </button>
          )}
          {monthOffset === 0 && <div className="w-6" />}
          <h3 className="font-bold text-lg">
            {MONTHS[displayDate.getMonth()]} {displayDate.getFullYear()}
          </h3>
          {monthOffset === 1 && <div className="w-6" />}
          {monthOffset === 1 && (
            <button
              type="button"
              onClick={datePicker.goToNextMonth}
              className="p-1 hover:bg-zinc-100 rounded transition"
            >
              <Icon name="chevronDown" className="h-5 w-5 -rotate-90" />
            </button>
          )}
        </div>

        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day, idx) => (
            <div
              key={day}
              className={cn(
                "text-center text-xs font-semibold",
                idx === 6 ? "text-[#f86a6a]" : "text-zinc-500"
              )}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => {
            if (!date) {
              return <div key={`empty-${index}`} className="aspect-square" />;
            }

            const dayState = datePicker.getDayState(date, today, value || null, dateRange);

            if (renderDay) {
              return <div key={index}>{renderDay(date, dayState)}</div>;
            }

            const isSunday = date.getDay() === 0;

            return (
              <button
                key={index}
                type="button"
                onClick={() => datePicker.handleDateClick(date)}
                disabled={dayState.isDisabled}
                className={cn(
                  "aspect-square flex items-center justify-center text-sm font-medium transition relative",
                  dayState.isDisabled && "text-zinc-300 cursor-not-allowed",
                  !dayState.isDisabled && !dayState.isSelected && !dayState.isInRange && !isSunday && "text-zinc-900 hover:bg-zinc-100",
                  !dayState.isDisabled && !dayState.isSelected && !dayState.isInRange && isSunday && "text-[#f86a6a] hover:bg-zinc-100",
                  dayState.isInRange && !dayState.isSelected && "bg-[#e6f4ff]",
                  dayState.isStartDate && "bg-[#0194F3] text-white rounded-l-full font-bold",
                  dayState.isEndDate && "bg-[#0194F3] text-white rounded-r-full font-bold",
                  dayState.isSelected && effectiveMode === "single" && "bg-[#0194F3] text-white rounded-full font-bold",
                  dayState.isToday && !dayState.isSelected && "border border-[#0194F3] rounded-full"
                )}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // Get display value
  const getDisplayValue = (dateValue: Date | null, placeholder: string) => {
    return dateValue ? formatShortDate(dateValue) : placeholder;
  };

  return (
    <div className={cn("relative", className?.includes("h-") && "h-full")} ref={pickerRef}>
      {/* Labels Row (untuk roundtrip mode) */}
      {mode === "roundtrip" && !hideLabels && (
        <div className="flex mb-3">
          <div className="flex-1 text-sm font-medium leading-5 text-white">{labels.start}</div>
          <div className="flex-1 flex items-center gap-2 text-sm font-medium leading-5 text-white">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isRoundTrip}
                onChange={(e) => {
                  onRoundTripChange?.(e.target.checked);
                  if (!e.target.checked) {
                    onEndDateChange?.(null);
                  }
                }}
                className="w-4 h-4 rounded border-zinc-300 text-[#0194F3] focus:ring-[#0194F3]"
              />
              {labels.end}
            </label>
          </div>
        </div>
      )}

      {/* Input Container */}
      <div className={cn(
        "flex overflow-hidden w-full h-12 sm:h-14",
        className?.includes("h-") && "h-full",
        !className?.includes("bg-") && !className?.includes("border-") && !className?.includes("rounded-") && !className?.includes("shadow-") && "bg-white rounded-xl sm:rounded-[20px] shadow-sm border-[3px] border-[#747F94]",
        className
      )}>
        {/* Start Date / Single Date */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className={cn(
            "flex flex-1 items-center text-sm font-semibold text-zinc-900 transition",
            className?.includes("h-") ? "h-full" : "h-12 sm:h-14",
            !className?.includes("p-") && !className?.includes("px-") && (showDivider ? "pl-1 pr-2 sm:pr-3" : "px-2 sm:px-3"),
            showDivider ? "gap-1 sm:gap-2" : "gap-2",
            !className?.includes("hover:") && "hover:bg-zinc-50",
            (mode === "range" || mode === "roundtrip") && !className?.includes("border-") && "border-r border-zinc-200"
          )}
        >
          <Icon name="calendar" className="h-5 w-5 text-[#0194F3] shrink-0" />
          {showDivider && <div className="w-px h-8 bg-zinc-300 shrink-0" />}
          <span className="truncate">
            {mode === "single"
              ? getDisplayValue(value || null, "Select date")
              : getDisplayValue(startDate || null, "Select date")}
          </span>
        </button>

        {/* End Date (range/roundtrip only) */}
        {(mode === "range" || mode === "roundtrip") && (
          <button
            type="button"
            onClick={() => {
              if (mode === "roundtrip" && !isRoundTrip) {
                onRoundTripChange?.(true);
              }
              setIsOpen(true);
            }}
            disabled={mode === "roundtrip" && !isRoundTrip}
            className={cn(
              "flex flex-1 items-center gap-2 text-sm font-semibold transition",
              className?.includes("h-") ? "h-full" : "h-12 sm:h-14",
              !className?.includes("p-") && !className?.includes("px-") && "px-2 sm:px-3",
              mode === "range" || isRoundTrip
                ? cn("bg-white text-zinc-900", !className?.includes("hover:") && "hover:bg-zinc-50")
                : "bg-zinc-50 text-zinc-500 cursor-not-allowed"
            )}
          >
            <Icon
              name="calendar"
              className={cn(
                "h-5 w-5 shrink-0",
                mode === "range" || isRoundTrip ? "text-[#0194F3]" : "text-zinc-400"
              )}
            />
            <span className="truncate">
              {(mode === "range" || isRoundTrip) && endDate
                ? formatShortDate(endDate)
                : "Select date"}
            </span>
          </button>
        )}
      </div>

      {/* Calendar Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/30 z-9998" />

          {/* Modal */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl border border-zinc-200 z-9999 p-4 sm:p-6 w-[95vw] sm:w-[90vw] max-w-200 max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg sm:text-xl font-bold mb-4">
              {title || (mode === "roundtrip"
                ? "Select Travel Dates"
                : mode === "range"
                ? "Select Date Range"
                : "Select Date")}
            </h2>

            {/* Selected dates display (untuk range/roundtrip) */}
            {(mode === "range" || mode === "roundtrip") && (
              <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-zinc-200">
                <div>
                  <div className="text-xs sm:text-sm text-zinc-600 mb-1">{labels.start}</div>
                  <div className="text-sm sm:text-base font-bold">
                    {startDate ? formatLongDate(startDate) : "Select date"}
                  </div>
                </div>
                {(mode === "range" || isRoundTrip) && (
                  <div>
                    <div className="text-xs sm:text-sm text-zinc-600 mb-1">{labels.end}</div>
                    <div className="text-sm sm:text-base font-bold">
                      {endDate ? formatLongDate(endDate) : "Select date"}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Calendar Grids - Stack on mobile, side by side on desktop */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
              {renderCalendar(0)}
              {renderCalendar(1)}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
