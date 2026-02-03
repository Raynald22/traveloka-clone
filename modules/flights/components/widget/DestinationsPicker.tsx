"use client";

import { useMemo, useState } from "react";
import { AirportPicker } from "@/shared/components/AirportPicker";
import { Icon } from "@/shared/components/Icon";
import type { Airport } from "@/shared/types/airport";
import { cn } from "@/shared/utils/cn";

type Props = {
  // optional (kalau parent mau kontrol)
  from?: Airport | null;
  to?: Airport | null;
  onFromChange?: (a: Airport | null) => void;
  onToChange?: (a: Airport | null) => void;
  onSwap?: () => void;

  className?: string;
  backdrop?: boolean;
  defaultFrom?: Airport | null; // optional buat uncontrolled
  defaultTo?: Airport | null;
};

export function DestinationsPicker({
  from: fromProp,
  to: toProp,
  onFromChange,
  onToChange,
  onSwap,
  className,
  backdrop = false,
  defaultFrom = null,
  defaultTo = null,
}: Props) {
  // internal state untuk mode uncontrolled
  const [fromState, setFromState] = useState<Airport | null>(defaultFrom);
  const [toState, setToState] = useState<Airport | null>(defaultTo);

  // nilai final yang dipakai render
  const from = fromProp !== undefined ? fromProp : fromState;
  const to = toProp !== undefined ? toProp : toState;

  // setter final: kalau ada handler dari parent pakai itu, kalau tidak pakai state internal
  const setFrom = useMemo(
    () => onFromChange ?? setFromState,
    [onFromChange]
  );
  const setTo = useMemo(
    () => onToChange ?? setToState,
    [onToChange]
  );

  const handleSwap = () => {
    if(onSwap){
      return onSwap();
    }
    
    setFrom(to);
    setTo(from);
  };

  return (
    <div className={cn("relative grid gap-3 md:grid-cols-2", className)}>
      <AirportPicker
        value={from ?? null}
        onChange={setFrom}
        label="From"
        icon="planeTakeoff"
        textColor="text-black"
        backdrop={backdrop}
      />

      <AirportPicker
        value={to ?? null}
        onChange={setTo}
        label="To"
        icon="planeLanding"
        textColor="text-black"
        backdrop={backdrop}
      />

      <button
        type="button"
        aria-label="Swap"
        onClick={handleSwap}
        title="Swap"
        className="absolute left-1/2 top-[30px] -translate-x-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-[#D1F0FF] text-zinc-500 shadow-sm hover:bg-zinc-50"
      >
        <Icon name="swap" className="h-5 w-5 text-[#0071ce]" />
      </button>
    </div>
  );
}
