import { cn } from "@/shared/utils/cn";
import type { TripType } from "../../models/trip.types";
import { Route } from "lucide-react";
import { RouteTypePicker } from "./RouteTypePicker";

export function Segmented({
  value,
  onChange,
  onChangeSelect,
  labels,
  selectLabels,
  selectValue,
  variant,
}: {
  value: TripType;
  onChange: (v: TripType) => void;
  onChangeSelect?: (v: string) => void;
  labels: TripType[];
  selectLabels?: string[];
  selectValue?: string;
  variant?: "promo-flight" | ""
}) {
  return (
    <div className={cn("inline-flex rounded-full p-1 gap-3", variant === "promo-flight" && "p-0")}>
      {selectValue && selectLabels && onChangeSelect && (
        <RouteTypePicker
          value={selectValue}
          onChange={(v) => onChangeSelect(v)}
          labels={selectLabels}
        />
      )}

      {labels.map((label) => (
        <button
          key={label}
          id={label}
          type="button"
          onClick={() => {
            console.log("clicked", label);
            onChange(label);
          }}
          className={cn(
            "rounded-full px-2 py-2 text-xs font-semibold transition text-[#024590]",
            value === label
              ? "bg-[#D1F0FF] shadow-sm"
              : "bg-[#F5FBFF]",
            variant === "promo-flight" && "hover:bg-[#D1F0FF] h-[24px] py-0 text-[10px]"
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
