import { Icon } from "@/shared/components/Icon";
import { FlightFeatureItem } from "../../models/flightFeatures.types";



function FeatureRow({ item }: { item: FlightFeatureItem }) {
  return (
    <div className="flex mb-[12px]">
      <Icon
        name={item.icon as any}
        size={16}
        className="text-[rgb(104,113,118)]"
      />
      <div className="grid gap-0.5">
        {item.lines.map((t, i) => (
          <div
            key={i}
            className="ml-[8px] text-[rgb(36,38,40)] font-normal text-[12px]"
          >
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SearchPageMainCardDetailGridRows({
  items,
  perCol = 4,
  colGapPx = 32,
}: {
  items: FlightFeatureItem[];
  perCol?: number;
  colGapPx?: number;
}) {
  const left = items.slice(0, perCol);
  const right = items.slice(perCol, perCol * 2);

  return (
    <div className="flex text-[rgb(36,38,40)] font-normal text-[12px]">
      <div className="grid" style={{ marginRight: colGapPx }}>
        {left.map((it, idx) => (
          <FeatureRow key={`l-${idx}`} item={it} />
        ))}
      </div>

      <div className="grid">
        {right.map((it, idx) => (
          <FeatureRow key={`r-${idx}`} item={it} />
        ))}
      </div>
    </div>
  );
}
