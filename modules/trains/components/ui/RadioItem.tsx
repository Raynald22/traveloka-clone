import { Check } from "lucide-react";
import React from "react";

interface RadioItemProps {
  label: string;
  value: string;
  selected: string | null;
  onChange: (value: string) => void;
  name: string; // wajib untuk radio group
}

export default function RadioItem({
  label,
  value,
  selected,
  onChange,
  name,
}: RadioItemProps) {
  const active = value === selected;

  return (
    <label className="flex items-center cursor-pointer pb-4">
      {/* native radio */}
      <input
        type="radio"
        name="sort"
        checked={active}
        onChange={() => onChange(value)}
        className="sr-only"
      />

      {/* custom radio */}
      <span className={`w-6 h-6 rounded-full border-1 flex items-center justify-center transition 
        ${active ? "border-[#0194f3] bg-[#0194f3]" : "border-[#cdd0d1]"}`} >
        <span className={`w-3 h-3 rounded-full border-2 ${active ? "border-white" : "border-[#f2f3f3]"}`}/>
      </span>

      {/* label */}
      <span className="text-base font-medium text-[#03121A] ml-4">
        {value}
      </span>
    </label>
  );
}
