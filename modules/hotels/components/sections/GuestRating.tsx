import Image from "next/image";
import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function GuestRating() {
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
      id: "convenient",
      label: (
        <div className="flex flex-row items-center gap-1">
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575537757-bd1da2ee301db8484323683cd53fb78b.png?tr=h-16,q-75,w-16"
            alt="mini logo"
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
          <span className="font-bold leading-6 text-[#0194F3]">7+</span>
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Convenient
          </span>
        </div>
      ),
      checked: selectedIds.has("convenient"),
      onChange: (checked) => handleChange("convenient", checked),
    },
    {
      id: "impressive",
      label: (
        <div className="flex flex-row items-center gap-1">
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575537757-bd1da2ee301db8484323683cd53fb78b.png?tr=h-16,q-75,w-16"
            alt="mini logo"
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
          <span className="font-bold leading-6 text-[#0194F3]">8+</span>
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Impressive
          </span>
        </div>
      ),
      checked: selectedIds.has("impressive"),
      onChange: (checked) => handleChange("impressive", checked),
    },
    {
      id: "superb",
      label: (
        <div className="flex flex-row items-center gap-1">
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575537757-bd1da2ee301db8484323683cd53fb78b.png?tr=h-16,q-75,w-16"
            alt="mini logo"
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
          <span className="font-bold leading-6 text-[#0194F3]">9+</span>
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            Superb
          </span>
        </div>
      ),
      checked: selectedIds.has("superb"),
      onChange: (checked) => handleChange("superb", checked),
    },
  ];
  return (
    <FilterCard
      title="Guest Rating"
      items={filterItems}
      defaultOpen={true}
      isWhiteBg={true}
    />
  );
}
