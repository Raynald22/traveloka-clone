import { cn } from "@/shared/utils";

export function TimeRangeCard({
  active,
  label,
  range,
  onClick,
}: {
  active: boolean;
  label: string;
  range: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 rounded-lg border px-3 py-3 text-center transition h-[57px] cursor-pointer",
        active ? "border-sky-600 bg-[#0194f3]" : "border-slate-300 bg-[#f7f9fa]",
      )}
    >
      <div className="py-[8px] px-[12px] grid">
        <span
          className={cn(
            "text-[12px] font-medium mb-[4px]",
            active ? "text-white" : "text-[#687176]",
          )}
        >
          {label}
        </span>
        <span
          className={cn(
            "text-[14px] font-bold",
            active ? "text-white" : "text-[#0194f3]",
          )}
        >
          {range}
        </span>
      </div>
    </button>
  );
}
