import { useState, useCallback, useEffect } from "react";
import { Passenger } from "../types/passenger";

// Tiap counter field punya min/max constraints
export interface CounterConstraint {
  min: number;
  max?: number;
}

interface UseCounterOptions<T extends Record<string, number>> {
  initialValue: T;
  constraints: Record<keyof T, CounterConstraint>;
  onChange?: (value: T) => void;
}

interface UseCounterReturn<T extends Record<string, number>> {
  value: T;
  increment: (field: keyof T) => void;
  decrement: (field: keyof T) => void;
  commit: () => void;
  reset: () => void;
}

function isPassenger<T>(obj: T) {
  return (
    (obj as Passenger).adults !== undefined &&
    (obj as Passenger).children !== undefined &&
    (obj as Passenger).infants !== undefined
  );
}

function countPassenger<T>(obj: T) {
  let count = (obj as Passenger).adults + (obj as Passenger).children + (obj as Passenger).infants
  return count;
}

/**
 * Hook buat counter logic - increment/decrement dengan validasi min/max.
 * Berguna buat passenger picker, room picker, dll yang butuh counter.
 *
 * Contoh pake:
 * const counter = useCounter({
 *   initialValue: { adults: 1, children: 0 },
 *   constraints: { adults: { min: 1, max: 10 }, children: { min: 0, max: 10 } },
 *   onChange: handlePassengerChange
 * });
 */
export function useCounter<T extends Record<string, number>>({
  initialValue,
  constraints,
  onChange,
}: UseCounterOptions<T> & { emitImmediately?: boolean }): UseCounterReturn<T> {
  const [localValue, setLocalValue] = useState<T>(initialValue);
  const [updatePending, setUpdatePending] = useState(false);

  // Sync value kalo initialValue berubah dari luar
  useEffect(() => {
    setLocalValue(initialValue);
  }, [initialValue]);

  useEffect(() => {
    if (updatePending) {
      onChange?.(localValue); // Commit change to parent
      setUpdatePending(false); // Reset flag after commit
    }
  }, [localValue, onChange, updatePending]);

  // Tambah counter, tapi cek dulu jangan sampe lewat max
  const increment = useCallback(
    (field: keyof T) => {
      setLocalValue((prev) => {
        const currentValue = prev[field];
        const constraint = constraints[field];

        if (isPassenger(prev)) {
          const count = countPassenger(prev);
          if(count > 6){
            return prev
          }
        }

        if (constraint.max !== undefined && currentValue >= constraint.max) {
          return prev; // udah mentok max, gak bisa tambah lagi
        }

        const updatedValue = {
          ...prev,
          [field]: currentValue + 1,
        };
        setUpdatePending(true);
        return updatedValue;
      });
    },
    [constraints, onChange]
  );

  // Kurangi counter, tapi jangan sampe kurang dari min
  const decrement = useCallback(
    (field: keyof T) => {
      setLocalValue((prev) => {
        const currentValue = prev[field];
        const constraint = constraints[field];

        if (currentValue <= constraint.min) {
          return prev; // udah min, gak bisa kurang lagi
        }

        const updatedValue = {
          ...prev,
          [field]: currentValue - 1,
        };

        setUpdatePending(true);

        return updatedValue;
      });
    },
    [constraints, onChange]
  );

  // Commit value ke parent component lewat onChange
  const commit = useCallback(() => {
    onChange?.(localValue);
  }, [localValue, onChange]);

  // Reset ke nilai awal
  const reset = useCallback(() => {
    setLocalValue(initialValue);
  }, [initialValue]);

  return {
    value: localValue,
    increment,
    decrement,
    commit,
    reset,
  };
}
