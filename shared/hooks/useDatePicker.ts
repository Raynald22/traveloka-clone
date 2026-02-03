import { useState, useCallback } from "react";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  isSameDay,
  isDateInRange,
  isDateBefore,
} from "@/shared/utils/calendar";

// Ada 3 mode: pilih 1 tanggal, pilih range, atau roundtrip (PP)
export type DatePickerMode = "single" | "range" | "roundtrip";

interface DateRange {
  start: Date | null;
  end: Date | null;
}

interface UseDatePickerOptions {
  mode: DatePickerMode;
  initialDate?: Date | null;
  initialRange?: DateRange;
  minDate?: Date;
  maxDate?: Date;
  onDateSelect?: (date: Date) => void;
  onRangeSelect?: (range: DateRange) => void;
}

// State buat tiap tanggal - buat styling di UI
export interface DayState {
  date: Date;
  isPast: boolean;
  isToday: boolean;
  isSelected: boolean;
  isInRange: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  isDisabled: boolean;
}

interface UseDatePickerReturn {
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  handleDateClick: (date: Date) => void;
  getDayState: (date: Date, today: Date, selectedDate: Date | null, dateRange: DateRange) => DayState;
  goToPreviousMonth: () => void;
  goToNextMonth: () => void;
}

/**
 * Hook buat date picker logic - support single date, range, sama roundtrip.
 * Pake utility dari calendar.ts buat manipulasi tanggal.
 *
 * Contoh pake:
 * const datePicker = useDatePicker({
 *   mode: "roundtrip",
 *   initialRange: { start: departureDate, end: returnDate },
 *   minDate: today,
 *   onRangeSelect: ({ start, end }) => { ... }
 * });
 */
export function useDatePicker({
  mode,
  initialDate,
  initialRange,
  minDate,
  maxDate,
  onDateSelect,
  onRangeSelect,
}: UseDatePickerOptions): UseDatePickerReturn {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingStart, setSelectingStart] = useState(true);

  // Handle klik tanggal - berbeda tergantung mode
  const handleDateClick = useCallback(
    (date: Date) => {
      // Cek tanggal disabled atau ngga
      if (minDate && isDateBefore(date, minDate)) {
        return; // tanggal kelewat lama, gak bisa dipilih
      }
      if (maxDate && isDateBefore(maxDate, date)) {
        return; // tanggal kejauhan, gak bisa dipilih
      }

      if (mode === "single") {
        // Mode single: langsung pilih aja
        onDateSelect?.(date);
      } else if (mode === "range" || mode === "roundtrip") {
        // Mode range/roundtrip: pilih start dulu, baru end
        const currentRange = initialRange || { start: null, end: null };

        if (selectingStart || !currentRange.start) {
          // Pilih tanggal mulai
          onRangeSelect?.({ start: date, end: null });
          setSelectingStart(false);
        } else {
          // Pilih tanggal akhir
          if (isDateBefore(date, currentRange.start)) {
            // Kalo tanggal akhir malah lebih awal dari start, reset aja
            onRangeSelect?.({ start: date, end: null });
          } else {
            // Tanggal akhir valid, oke
            onRangeSelect?.({ start: currentRange.start, end: date });
            setSelectingStart(true);
          }
        }
      }
    },
    [mode, minDate, maxDate, initialRange, selectingStart, onDateSelect, onRangeSelect]
  );

  // Dapetin state tanggal buat styling (selected, in range, disabled, dll)
  const getDayState = useCallback(
    (date: Date, today: Date, selectedDate: Date | null, dateRange: DateRange): DayState => {
      const isPast = minDate ? isDateBefore(date, minDate) : false;
      const isFuture = maxDate ? isDateBefore(maxDate, date) : false;
      const isToday = isSameDay(date, today);

      let isSelected = false;
      let isInRange = false;
      let isStartDate = false;
      let isEndDate = false;

      if (mode === "single") {
        isSelected = selectedDate ? isSameDay(date, selectedDate) : false;
      } else if (mode === "range" || mode === "roundtrip") {
        isStartDate = dateRange.start ? isSameDay(date, dateRange.start) : false;
        isEndDate = dateRange.end ? isSameDay(date, dateRange.end) : false;
        isSelected = isStartDate || isEndDate;
        isInRange = isDateInRange(date, dateRange.start, dateRange.end);
      }

      return {
        date,
        isPast,
        isToday,
        isSelected,
        isInRange,
        isStartDate,
        isEndDate,
        isDisabled: isPast || isFuture,
      };
    },
    [mode, minDate, maxDate]
  );

  // Ke bulan sebelumnya
  const goToPreviousMonth = useCallback(() => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev.getFullYear(), prev.getMonth() - 1, 1);
      return newMonth;
    });
  }, []);

  // Ke bulan selanjutnya
  const goToNextMonth = useCallback(() => {
    setCurrentMonth((prev) => {
      const newMonth = new Date(prev.getFullYear(), prev.getMonth() + 1, 1);
      return newMonth;
    });
  }, []);

  return {
    currentMonth,
    setCurrentMonth,
    handleDateClick,
    getDayState,
    goToPreviousMonth,
    goToNextMonth,
  };
}

/**
 * Helper buat bikin grid calendar - ada slot kosong di awal kalo bulannya
 * gak mulai dari Minggu.
 *
 * Contoh pake: const calendarDays = getCalendarDays(currentMonth);
 */
export function getCalendarDays(monthDate: Date): (Date | null)[] {
  const daysInMonth = getDaysInMonth(monthDate);
  const firstDay = getFirstDayOfMonth(monthDate);
  const days: (Date | null)[] = [];

  // Tambahin slot kosong buat hari sebelum tanggal 1
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Tambahin semua tanggal di bulan ini
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
    date.setHours(0, 0, 0, 0);
    days.push(date);
  }

  return days;
}
