import { cn } from "@/shared/utils";
import { FlightBadge } from "../../models/flightMainCardBadge.types";
import { Icon } from "@/shared/components/Icon";

export function BadgesRow({ badges = [] }: { badges?: FlightBadge[] }) {
  if (!badges.length) return null;

  return (
    <div className="border-t border-slate-200 rounded-b-[6px] bg-[#f2f3f3] h-[20px] px-[12px]">
      <div className="flex items-center gap-2">
        {badges.map((b, i) => (
          <div
            key={`${b.label}-${i}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full text-[12px] font-semibold text-slate-800",
            )}
          >
            {b.icon ? (
              <Icon name="tag" size={12} className="text-[rgb(11,193,117)]" />
            ) : null}
            <span>{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}