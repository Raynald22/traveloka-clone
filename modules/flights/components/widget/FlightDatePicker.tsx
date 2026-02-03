"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";

interface FlightDatePickerProps {
  departureDate: Date | null;
  returnDate: Date | null;
  isRoundTrip: boolean;
  onDepartureDateChange: (date: Date | null) => void;
  onReturnDateChange: (date: Date | null) => void;
  // onRoundTripChange: (isRoundTrip: boolean) => void;
  className?: string;
  textColor?: string;
  onDisableRoundTrip: () => void;
  onEnableRoundTrip: () => void;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function FlightDatePicker({
  departureDate,
  returnDate,
  isRoundTrip,
  onDepartureDateChange,
  onReturnDateChange,
  // onRoundTripChange,
  className,
  textColor,
  onDisableRoundTrip,
  onEnableRoundTrip
}: FlightDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingDeparture, setSelectingDeparture] = useState(true);
  const pickerRef = useRef<HTMLDivElement>(null);
  const disabled = !isRoundTrip && !departureDate;

  // Get today in Jakarta timezone
  const getTodayJakarta = () => {
    const now = new Date();
    const jakartaOffset = 7 * 60;
    const localOffset = now.getTimezoneOffset();
    const jakartaTime = new Date(
      now.getTime() + (jakartaOffset + localOffset) * 60 * 1000
    );
    jakartaTime.setHours(0, 0, 0, 0);
    return jakartaTime;
  };

  const today = getTodayJakarta();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    return firstDay === 0 ? 6 : firstDay - 1;
  };

  const handleDateClick = (date: Date) => {
    if (date < today) return;

    if (!isRoundTrip) {
      // Single date mode
      onDepartureDateChange(date);
      setIsOpen(false);
    } else {
      // Round trip mode
      if (selectingDeparture || !departureDate) {
        onDepartureDateChange(date);
        onReturnDateChange(null);
        setSelectingDeparture(false);
      } else {
        if (date < departureDate) {
          onDepartureDateChange(date);
          onReturnDateChange(null);
        } else {
          onReturnDateChange(date);
          setSelectingDeparture(true);
          setIsOpen(false);
        }
      }
    }
  };

  const isDateInRange = (date: Date) => {
    if (!isRoundTrip || !departureDate || !returnDate) return false;
    return date >= departureDate && date <= returnDate;
  };

  const isDateSelected = (date: Date) => {
    if (departureDate && date.getTime() === departureDate.getTime())
      return "departure";
    if (isRoundTrip && returnDate && date.getTime() === returnDate.getTime())
      return "return";
    return false;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "";
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${days[date.getDay()]}, ${date.getDate()} ${
      months[date.getMonth()]
    } ${date.getFullYear()}`;
  };

  const formatShortDate = (date: Date | null) => {
    if (!date) return "";
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const renderCalendar = (monthOffset: number) => {
    const displayDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + monthOffset,
      1
    );
    const daysInMonth = getDaysInMonth(displayDate);
    const firstDay = getFirstDayOfMonth(displayDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        displayDate.getFullYear(),
        displayDate.getMonth(),
        day
      );
      date.setHours(0, 0, 0, 0);
      const isPast = date < today;
      const inRange = isDateInRange(date);
      const selected = isDateSelected(date);
      const isToday = date.getTime() === today.getTime();

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateClick(date)}
          disabled={isPast}
          className={cn(
            "aspect-square flex items-center justify-center text-sm font-medium transition relative",
            isPast && "text-zinc-300 cursor-not-allowed",
            !isPast &&
              !selected &&
              !inRange &&
              "text-zinc-900 hover:bg-zinc-100",
            inRange && !selected && "bg-blue-50",
            selected === "departure" &&
              "bg-[#0194F3] text-white rounded-l-full font-bold",
            selected === "return" &&
              "bg-[#0194F3] text-white rounded-r-full font-bold",
            isToday && !selected && "border border-[#0194F3] rounded-full"
          )}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          {monthOffset === 0 && (
            <button
              type="button"
              onClick={() =>
                setCurrentMonth(
                  new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() - 1,
                    1
                  )
                )
              }
              className="p-1 hover:bg-zinc-100 rounded"
            >
              <Icon name="chevronDown" className="h-5 w-5 rotate-90" />
            </button>
          )}
          <h3 className="font-bold text-lg">
            {MONTHS[displayDate.getMonth()]} {displayDate.getFullYear()}
          </h3>
          {monthOffset === 1 && (
            <button
              type="button"
              onClick={() =>
                setCurrentMonth(
                  new Date(
                    currentMonth.getFullYear(),
                    currentMonth.getMonth() + 1,
                    1
                  )
                )
              }
              className="p-1 hover:bg-zinc-100 rounded"
            >
              <Icon name="chevronDown" className="h-5 w-5 -rotate-90" />
            </button>
          )}
        </div>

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

        <div className="grid grid-cols-7 gap-1">{days}</div>
      </div>
    );
  };

  return (
    <div className="relative" ref={pickerRef}>
      <div className="grid gap-3 grid-cols-2">
        {/* Departure Date */}
        <div>
          <div
            className={`mb-1 text-xs font-semibold ${
              textColor || "text-white"
            }`}
          >
            Departure date
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
              setSelectingDeparture(true);
            }}
            className={cn(
              "flex h-12 w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 transition hover:border-[#0194F3]",
              className
            )}
          >
            <Icon name="calendar" className={`h-4 w-4 ${textColor || "text-[#0194F3]"}`} />
            <span className="truncate">
              {departureDate ? formatShortDate(departureDate) : "Select date"}
            </span>
          </button>
        </div>

        {/* Return Date */}
        <div>
          <div
            className={`mb-1 flex items-center gap-2 text-xs font-semibold ${
              textColor || "text-white"
            }`}
          >
            <label className={cn("flex items-center gap-2 cursor-pointer", !isRoundTrip && "text-zinc-500")}>
              Return Date
            </label>
          </div>
          <div
            className={cn(
              "flex h-12 w-full items-center gap-3 rounded-xl border px-4 text-sm font-semibold transition",
              isRoundTrip
                ? "border-zinc-200 bg-white text-zinc-900 hover:border-[#0194F3]"
                : "border-zinc-200 bg-zinc-50 text-zinc-500 cursor-not-allowed",
              className
            )}
            aria-disabled={disabled}
          >
            <Icon
              name="calendar"
              className={cn(
                "h-4 w-4",
                isRoundTrip ? textColor || "text-[#0194F3]" : "text-zinc-400"
              )}
            />

            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                if (!isRoundTrip) onEnableRoundTrip();
                setIsOpen(true);
                setSelectingDeparture(false);
              }}
              className={cn(
                "flex-1 truncate text-left",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {isRoundTrip && returnDate
                ? formatShortDate(returnDate)
                : "Select date"}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onReturnDateChange(null);
                onDisableRoundTrip();
              }}
              disabled={!isRoundTrip || !returnDate}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full transition",
                isRoundTrip && returnDate
                  ? "bg-sky-100 text-[#0194F3] hover:bg-sky-200"
                  : "opacity-0 pointer-events-none"
              )}
              aria-label="Clear return date"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black/30 z-9998" />

          {/* Calendar Modal */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl border border-zinc-200 z-9999 p-6 w-[90vw] max-w-200">
            <h2 className="text-xl font-bold mb-4">
              {isRoundTrip ? "Select Travel Dates" : "Select Departure Date"}
            </h2>

            {/* Selected dates display */}
            <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-zinc-200">
              <div>
                <div className="text-sm text-zinc-600 mb-1">Departure</div>
                <div className="text-base font-bold">
                  {formatDate(departureDate) || "Select date"}
                </div>
              </div>
              {isRoundTrip && (
                <div>
                  <div className="text-sm text-zinc-600 mb-1">Return</div>
                  <div className="text-base font-bold">
                    {formatDate(returnDate) || "Select date"}
                  </div>
                </div>
              )}
            </div>

            {/* Calendar grids */}
            <div className="flex gap-8">
              {renderCalendar(0)}
              {renderCalendar(1)}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
