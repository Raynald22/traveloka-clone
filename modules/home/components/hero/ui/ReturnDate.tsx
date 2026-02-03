import { Icon } from "@/shared/components/Icon";

export function ReturnDate({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-white">
        <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#0194F3]/10 text-[10px] text-[#0194F3]">
          ✓
        </span>
        {label}
      </div>

      <div className="flex h-12 items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-semibold text-zinc-500">
        <Icon name="calendar" className="h-4 w-4 text-zinc-400" />
        <span>{value}</span>
      </div>
    </div>
  );
}
