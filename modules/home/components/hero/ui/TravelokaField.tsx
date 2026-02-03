import { Icon } from "@/shared/components/Icon";

type IconName = "calendar" | "calendarCheck";

export function TravelokaField({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: IconName;
}) {
  return (
    <div>
      <div className="mb-1 text-xs font-semibold text-white">{label}</div>
      <div className="flex h-12 items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-900 hover:border-[#0194F3] transition">
        <Icon name={icon} className="h-4 w-4 text-[#0194F3]" />
        <span className="truncate">{value}</span>
      </div>
    </div>
  );
}
