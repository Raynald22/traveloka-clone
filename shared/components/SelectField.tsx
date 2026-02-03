import { cn } from "@/shared/utils/cn";

type Props = {
  label: string;
  value: string;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  onClick?: () => void;
  className?: string;
};

export function SelectField({
  label,
  value,
  leftSlot,
  rightSlot = <span className="text-zinc-400">▾</span>,
  onClick,
  className,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("block text-left w-full", className)}
    >
      <div className="text-xs font-semibold text-zinc-700">{label}</div>

      <div className="mt-1 flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-50">
        {leftSlot ? <span className="shrink-0">{leftSlot}</span> : null}
        <span className="truncate">{value}</span>
        <span className="ml-auto shrink-0">{rightSlot}</span>
      </div>
    </button>
  );
}
