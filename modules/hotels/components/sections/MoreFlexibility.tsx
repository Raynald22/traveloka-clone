import Image from "next/image";
import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function MoreFlexibility() {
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
      id: "free-cancellation",
      label: (
        <div className="flex flex-row items-center gap-1 ">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Free Cancellation
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715583408071-39c0ff3a4f8ddf3fbdaf1c78c37475c7.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("free-cancellation"),
      onChange: (checked) => handleChange("free-cancellation", checked),
    },
    {
      id: "pay-at-hotel",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Pay at Hotel
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715583423695-3d112ca8a9574c9b9c280f2139ce156a.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("pay-at-hotel"),
      onChange: (checked) => handleChange("pay-at-hotel", checked),
    },
  ];
  return (
    <FilterCard
      title="More Flexibility"
      items={filterItems}
      defaultOpen={true}
      isWhiteBg={true}
    />
  );
}
