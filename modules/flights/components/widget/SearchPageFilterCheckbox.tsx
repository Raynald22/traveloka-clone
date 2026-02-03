import { Icon } from "@/shared/components/Icon";
import { CheckRow } from "../../models/checkRow";
import { cn } from "@/shared/utils";

export function CheckboxRow({
  item,
  checked,
  onChange,
  pricePosition,
}: {
  item: CheckRow;
  checked: boolean;
  onChange: (v: boolean) => void;
  pricePosition?: "right" | "bottom";
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 py-2">
      <span className="flex items-center gap-3">
        <span className="relative inline-flex h-5 w-5 items-center justify-center mr-1">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="peer h-5 w-5 appearance-none rounded-md border border-slate-300 bg-white outline-none transition"
          />
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute h-4 w-4 scale-90 text-white opacity-0 transition
                       peer-checked:opacity-100"
          >
            <path
              fill="currentColor"
              d="M9.2 16.6 4.9 12.3l1.4-1.4 2.9 2.9 8-8 1.4 1.4-9.4 9.4Z"
            />
          </svg>
          <span className="pointer-events-none absolute inset-0 rounded-md bg-sky-600 opacity-0 transition peer-checked:opacity-100" />
        </span>

        <span className="flex items-center gap-2 text-[14px] text-slate-900">
          {item.leftIcon ? <Icon name={item.leftIcon} size={20} className={cn(checked && "text-[#0194f3]")} /> : null}
          <div className="grid">
            <span className="leading-tight">{item.label}</span>
            <span className="shrink-0 text-[12px] text-slate-500">
              {item.price}
            </span>
          </div>
        </span>
      </span>

      {pricePosition === "right" ? (
        <span className="shrink-0 text-[12px] text-slate-500">
          {item.price}
        </span>
      ) : null}
      {item.rightIcon ? <Icon name={item.rightIcon} size={20} className={cn(checked && "text-[#0194f3]")}/> : null}
    </label>
  );
}
