import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";
import Image from "next/image";

export default function TravelokaPicks() {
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
      id: "preferred-partner",
      label: (
        <div className="flex flex-row items-center gap-1 ">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Preferred Partner
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/30/1717083661432-f5fd56ad963496aeb0e996c60c0a2c63.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("preferred-partner"),
      onChange: (checked) => handleChange("preferred-partner", checked),
    },
    {
      id: "budget-hotels",
      label: "Budget Hotels",
      checked: selectedIds.has("budget-hotels"),
      onChange: (checked) => handleChange("budget-hotels", checked),
    },
  ];
  return (
    <FilterCard
      title="Traveloka's Picks"
      items={filterItems}
      defaultOpen={true}
      isWhiteBg={true}
    />
  );
}
