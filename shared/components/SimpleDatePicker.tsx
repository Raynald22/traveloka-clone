"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { cn } from "@/shared/utils/cn";
import { DAYS, MONTHS, isSameDay, isDateBefore } from "@/shared/utils/calendar";
import { getCalendarDays } from "@/shared/hooks/useDatePicker";

interface SimpleDatePickerProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  minDate?: Date;
}

/**
 * Simple date picker dengan calendar
 * Refactored menggunakan calendar.ts utilities
 */
export function SimpleDatePicker({
  selectedDate,
  onDateSelect,
  minDate,
}: SimpleDatePickerProps) {
  const [currentMonth, setCurrentMonth] = useState(
    selectedDate || minDate || new Date()
  );

  const handleDateClick = (date: Date) => {
    if (minDate && isDateBefore(date, minDate)) return;
    onDateSelect(date);
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const renderCalendar = () => {
    const calendarDays = getCalendarDays(currentMonth);

    return calendarDays.map((date, index) => {
      if (!date) {
        return <div key={`empty-${index}`} className="aspect-square" />;
      }

      const isPast = minDate ? isDateBefore(date, minDate) : false;
      const isSelected = selectedDate ? isSameDay(date, selectedDate) : false;

      return (
        <button
          key={index}
          type="button"
          onClick={() => handleDateClick(date)}
          disabled={isPast}
          className={cn(
            "aspect-square flex items-center justify-center text-sm font-medium transition rounded-md",
            isPast && "text-zinc-300 cursor-not-allowed",
            !isPast && !isSelected && "text-zinc-900 hover:bg-zinc-100",
            isSelected && "bg-[#0194F3] text-white font-bold"
          )}
        >
          {date.getDate()}
        </button>
      );
    });
  };

  return (
    <div className="w-80">
      {/* Header dengan navigasi bulan */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="p-2 hover:bg-zinc-100 rounded-md transition"
        >
          <Icon name="chevronDown" className="h-5 w-5 rotate-90" />
        </button>
        <h3 className="font-bold text-base">
          {MONTHS[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <button
          type="button"
          onClick={handleNextMonth}
          className="p-2 hover:bg-zinc-100 rounded-md transition"
        >
          <Icon name="chevronDown" className="h-5 w-5 -rotate-90" />
        </button>
      </div>

      {/* Header hari */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-zinc-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid tanggal */}
      <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
    </div>
  );
}
