"use client";

import { useMemo, ReactNode } from "react";
import Image from "next/image";
import type { GuestRoom } from "@/shared/types/guest";
import { BaseCounterPicker, CounterField } from "./BaseCounterPicker";

interface GuestRoomPickerProps {
  value: GuestRoom;
  onChange: (value: GuestRoom) => void;
  variant?: "pill" | "inline" | "modal";
  className?: string;
  renderTrigger?: (value: GuestRoom, isOpen: boolean, onClick: () => void) => ReactNode;
  onLimitReached?: () => void;
}

/**
 * Guest and room picker component for hotels
 * Refactored menggunakan BaseCounterPicker
 */
export function GuestRoomPicker({
  value,
  onChange,
  variant = "modal",
  className,
  renderTrigger,
  onLimitReached,
}: GuestRoomPickerProps) {
  // Define counter fields configuration
  const counterFields: CounterField<GuestRoom>[] = useMemo(() => [
    {
      key: "adults",
      label: "Adult",
      icon: <Image
        src={"https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/0/0c0f5fd3a0eb9a52043c8660a744ce80.svg"}
        alt="Adult Icon"
        className="h-10 w-6"
        width={24}
        height={40}
        unoptimized
            />,
      min: value.rooms, // Adults can't be less than rooms
      max: 30,
    },
    {
      key: "children",
      label: "Children",
      icon: <Image
        src={"https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/f/fa28f412dbf8a058b071fee1f4ba9685.svg"}
        alt="Adult Icon"
        className="h-10 w-6"
        width={24}
        height={40}
        unoptimized
            />,
      min: 0,
      max: 6,
    },
    {
      key: "rooms",
      label: "Room",
      icon: <Image
        src={"https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/1/1ce029c2efa3b5b1e393eb54c5dae3d9.svg"}
        alt="Adult Icon"
        className="h-10 w-6"
        width={24}
        height={40}
        unoptimized
            />,
      min: 1,
      max: Math.min(8, value.adults), // Rooms can't exceed adults (max 8)
    },
  ], [value.adults, value.rooms]);

  // Format value for display
  const formatValue = (val: GuestRoom) =>
    `${val.adults} Adult(s), ${val.children} Child, ${val.rooms} Room`;

  return (
    <BaseCounterPicker<GuestRoom>
      value={value}
      onChange={onChange}
      fields={counterFields}
      variant={variant}
      className={className}
      formatValue={formatValue}
      doneButtonText="Done"
      renderTrigger={renderTrigger}
      showChildWarning={false}
      onLimitReached={onLimitReached}
    />
  );
}
