import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function PromoAndDiscount() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set([""])); //defaultnya unchecked semua makanya ""

  const handleChange = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setSelectedIds(next);
  };

  const filterItems: FilterItem[] = [
    {
      id: "promo-for-you",
      label: "Promo for You",
      checked: selectedIds.has("promo-for-you"),
      onChange: (checked) => handleChange("promo-for-you", checked),
    },
    {
      id: "promo-domestik",
      label: "Promo Domestik",
      checked: selectedIds.has("promo-domestik"),
      onChange: (checked) => handleChange("promo-domestik", checked),
    },
    {
      id: "extra-benefit",
      label: "Extra Benefit",
      checked: selectedIds.has("extra-benefit"),
      onChange: (checked) => handleChange("extra-benefit", checked),
    },
    {
      id: "best-price",
      label: "Best Price",
      checked: selectedIds.has("best-price"),
      onChange: (checked) => handleChange("best-price", checked),
    },
  ];
  return (
    <FilterCard
      title="Promo & Discount"
      items={filterItems}
      defaultOpen={true}
      isWhiteBg={true}
    />
  );
}
