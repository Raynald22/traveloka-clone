"use client";

import { useState } from "react";
import { Icon } from "@/shared/components/Icon";
import type { Airport } from "@/shared/types/airport";
import { getTodayJakarta } from "@/shared/utils/date";
import { DestinationsPicker } from "./DestinationsPicker";

interface MultiCitySegmentProps {
  from: Airport | null;
  to: Airport | null;
  date: Date | null;
  onFromChange: (airport: Airport | null) => void;
  onToChange: (airport: Airport | null) => void;
  onDateChange: (date: Date | null) => void;
  canRemove?: boolean;
  onRemove?: () => void;
  onSwap: () => void;
}

const formatShortDate = (date: Date | null) => {
  if (!date) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

export function MultiCitySegment({
  from,
  to,
  date,
  onFromChange,
  onToChange,
  onDateChange,
  canRemove = false,
  onRemove,
  onSwap
}: MultiCitySegmentProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const today = getTodayJakarta();

  const getDaysInMonth = (monthDate: Date) => {
    return new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (monthDate: Date) => {
    const firstDay = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const handleDateClick = (selectedDate: Date) => {
    if (selectedDate < today) return;
    onDateChange(selectedDate);
    setIsDatePickerOpen(false);
  };

  const renderCalendar = (monthOffset: number) => {
    const displayDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + monthOffset, 1);
    const daysInMonth = getDaysInMonth(displayDate);
    const firstDay = getFirstDayOfMonth(displayDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(displayDate.getFullYear(), displayDate.getMonth(), day);
      cellDate.setHours(0, 0, 0, 0);
      const isPast = cellDate < today;
      const isSelected = date && cellDate.getTime() === date.getTime();
      const isToday = cellDate.getTime() === today.getTime();

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateClick(cellDate)}
          disabled={isPast}
          className={`aspect-square flex items-center justify-center text-sm font-medium transition rounded-full ${
            isPast ? "text-zinc-300 cursor-not-allowed" : ""
          } ${
            isSelected ? "bg-[#0194F3] text-white font-bold" : "text-zinc-900 hover:bg-zinc-100"
          } ${isToday && !isSelected ? "border border-[#0194F3]" : ""}`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const handleSwap = () => {
    if (onSwap) return onSwap();
  };

  return (
    <div className="relative">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_auto]">
        <DestinationsPicker
          from={from}
          to={to}
          onFromChange={onFromChange}
          onToChange={onToChange}
          backdrop={false}
          onSwap={handleSwap}
        />

        <div>
          <div className="px-1 text-sm font-semibold text-zinc-900">Tanggal pergi</div>

          <div className="relative mt-2">
            <button
              type="button"
              onClick={() => setIsDatePickerOpen(true)}
              className="flex h-12 w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              <Icon name="calendar" className="h-4 w-4 text-black" />
              <span className="truncate">{date ? formatShortDate(date) : "Pilih tanggal"}</span>
            </button>

            {isDatePickerOpen && (
              <>
                <div
                  className="fixed inset-0 bg-black/30 z-[9998]"
                  onClick={() => setIsDatePickerOpen(false)}
                />
                <div className="fixed top-1/2 left-1/2 z-[9999] w-[92vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl">
                  <h2 className="text-lg font-bold mb-4">Pilih Tanggal Pergi</h2>

                  <div className="flex gap-8">
                    {[0, 1].map((offset) => (
                      <div key={offset} className="flex-1">
                        <div className="mb-4 flex items-center justify-between">
                          {offset === 0 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setCurrentMonth(
                                  new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
                                )
                              }
                              className="rounded-lg p-2 hover:bg-zinc-100"
                            >
                              <Icon name="chevronDown" className="h-5 w-5 rotate-90" />
                            </button>
                          ) : (
                            <div className="w-9" />
                          )}

                          <h3 className="text-base font-bold">
                            {new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1).toLocaleDateString(
                              "id-ID",
                              { month: "long", year: "numeric" }
                            )}
                          </h3>

                          {offset === 1 ? (
                            <button
                              type="button"
                              onClick={() =>
                                setCurrentMonth(
                                  new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
                                )
                              }
                              className="rounded-lg p-2 hover:bg-zinc-100"
                            >
                              <Icon name="chevronDown" className="h-5 w-5 -rotate-90" />
                            </button>
                          ) : (
                            <div className="w-9" />
                          )}
                        </div>

                        <div className="mb-2 grid grid-cols-7 gap-1">
                          {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d) => (
                            <div key={d} className="text-center text-xs font-semibold text-zinc-500">
                              {d}
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">{renderCalendar(offset)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {canRemove ? (
          <div className="flex items-end">
            <button
              type="button"
              onClick={onRemove}
              className="grid h-12 w-12 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              aria-label="Remove flight"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <div className="hidden lg:block" />
        )}
      </div>
    </div>
  );
}
