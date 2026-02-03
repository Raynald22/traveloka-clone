import { Icon } from "@/shared/components/Icon";
import { useState } from "react";

export function DatePicker({
  label,
  value,
  dateType,
}: {
  label: string;
  value: string;
  dateType: "departure" | "return";
}) {
  const [isActive, setIsActive] = useState(false);
  const toggleClass = () => {
    setIsActive(!isActive);
  };

  return (
    <div>
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold">
        {label}
      </div>

      <div
        className={`flex h-12 items-center gap-3 rounded-xl border ${
          isActive || dateType === "departure"
            ? "flex h-12 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 hover:border-[#0194F3] transition"
            : "bg-zinc-50 px-4 text-sm font-semibold text-zinc-500"
        }`}
        onClick={toggleClass}
      >
        <Icon name="calendar" className="h-4 w-4 text-zinc-400" />
        <span>{value}</span>
      </div>
    </div>
  );
}
