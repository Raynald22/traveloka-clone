import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils";
import { useState } from "react";

type FilterSectionProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export function FilterSection({
  title,
  children,
  defaultOpen = false,
}: FilterSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-200">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 py-[16px] cursor-pointer"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="text-[15px] text-slate-900">{title}</span>

        {open ? (
          <Icon name="chevronUp" size={23} />
        ) : (
          <Icon name="chevronDown" size={23} />
        )}

      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className={cn("overflow-hidden", open && "pb-[16px]")}>
          {children}
        </div>
      </div>
    </div>
  );
}
