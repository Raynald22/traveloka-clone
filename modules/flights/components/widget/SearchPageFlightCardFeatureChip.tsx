import { Icon } from "@/shared/components/Icon";
import { FlightFeature } from "../../models/flightMainCardFeature.types";

export function FeatureChip({ items = [] }: { items?: FlightFeature[] }) {
  if (!items.length) return null;

  const iconFor = (t: FlightFeature["type"]) => {
    if (t === "logo")
      return <Icon name="plane" size={14} className="font-medium" />;
    if (t === "baggage")
      return <Icon name="baggage" size={14} className="font-medium" />;
    if (t === "meal")
      return <Icon name="utensils" size={14} className="font-medium" />;
    if (t === "entertainment")
      return <Icon name="tvPlay" size={14} className="font-medium" />;
    return "";
  };

  return (
    <div className="inline-flex items-center gap-[4px] rounded-full border border-[rgba(104,113,118,0.4)] bg-white px-3 py-2 text-[13px] text-slate-700">
      {items.map((it, idx) => (
        <span key={`${it.type}-${idx}`} className="inline-flex items-center">
          <span className="text-slate-600">{iconFor(it.type)}</span>
          {(it.type === "extra" || it.type === "baggage") && (
            <span className="font-medium text-[12px]">{it.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}