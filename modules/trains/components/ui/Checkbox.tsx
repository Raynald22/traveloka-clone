"use client";
import { Check } from "lucide-react";

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
}

export default function Checkbox({ label, checked, onChange }: CheckboxProps) {
  return (
    <label className="flex items-center cursor-pointer select-none pb-1">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => {onChange()}}
        className="sr-only"
      />

      <span
        className={`
          flex items-center justify-center w-5 h-5 rounded-[6px] transition
          ${checked ? "bg-[#0194f3]" : "border border-[1px] border-[#687176] bg-white"}
        `}
      >
        <Check size={11} strokeWidth={2} className={`${checked ? 'text-white' : 'text-[#CDD0D1]'}`}/>
      </span>

      <span className="text-md font-medium text-[#03121a] ml-3">{label}</span>
    </label>
  );
}
