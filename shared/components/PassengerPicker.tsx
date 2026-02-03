"use client";

import { useMemo } from "react";
import { Icon } from "./Icon";
import type { Passenger } from "@/shared/types/passenger";
import { BaseCounterPicker, CounterField } from "./BaseCounterPicker";

interface PassengerPickerProps {
  value: Passenger;
  onChange: (value: Passenger) => void;
  className?: string;
  variant?: "pill" | "inline" | "flight-inline";
  hideChildren?: boolean;
}

/**
 * Passenger picker component
 * Refactored menggunakan BaseCounterPicker
 */
export function PassengerPicker({
  value,
  onChange,
  className,
  variant = "pill",
  hideChildren = false
}: PassengerPickerProps) {
  // Define counter fields configuration
  const counterFields: CounterField<Passenger>[] = useMemo(() => {
    const fields: CounterField<Passenger>[] = [
      {
        key: "adults",
        label: "Adult",
        description: "Age 12 and over",
        icon: <Icon name="user" className="h-5 w-5" />,
        min: 1,
      },
      {
        key: "children",
        label: "Child",
        description: "Age 2 - 11",
        icon: (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 7a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z" stroke="currentColor" strokeWidth="2" />
            <path d="M18 21a6 6 0 1 0-12 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
        min: 0,
      },
      {
        key: "infants",
        label: "Infant (on lap)",
        description: "Below age 2",
        icon: (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="7" r="2" stroke="currentColor" strokeWidth="2" />
            <path d="M16 19a4 4 0 1 0-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ),
        min: 0,
      },
    ];

    return fields;
  }, []);

  // Format value for display
  const formatValue = (val: Passenger): string => {
    const parts = [];
    parts.push(`${val.adults} Adult`);
    if (!hideChildren) parts.push(`${val.children} Child`);
    parts.push(`${val.infants} Infant (on lap)`);
    return parts.join(", ");
  };

  return (
    <BaseCounterPicker<Passenger>
      value={value}
      onChange={onChange}
      fields={counterFields}
      variant={variant}
      hideFields={hideChildren ? ["children"] : []}
      className={className}
      formatValue={formatValue}
      title="No. of Passengers"
      doneButtonText="Done"
    />
  );
}
