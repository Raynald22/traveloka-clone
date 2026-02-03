import Image from "next/image";
import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function StarRating() {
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
      id: "1-stars",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            5
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575526353-f84706e8ff60eebdb59c3e338fe33e4b.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("1-stars"),
      onChange: (checked) => handleChange("1-stars", checked),
    },
    {
      id: "2-stars",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            2
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575526353-f84706e8ff60eebdb59c3e338fe33e4b.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("2-stars"),
      onChange: (checked) => handleChange("2-stars", checked),
    },
    {
      id: "3-stars",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            3
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575526353-f84706e8ff60eebdb59c3e338fe33e4b.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("3-stars"),
      onChange: (checked) => handleChange("3-stars", checked),
    },
    {
      id: "4-stars",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            4
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575526353-f84706e8ff60eebdb59c3e338fe33e4b.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("4-stars"),
      onChange: (checked) => handleChange("4-stars", checked),
    },
    {
      id: "5-stars",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] hover:text-[#0194F3] transition-colors">
            5
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/13/1715575526353-f84706e8ff60eebdb59c3e338fe33e4b.png?tr=h-16,q-75,w-16"
            alt=""
            width={16}
            height={16}
            className="w-4 h-4 object-contain"
          />
        </div>
      ),
      checked: selectedIds.has("5-stars"),
      onChange: (checked) => handleChange("5-stars", checked),
    },
  ];
  return (
    <FilterCard
      title="Star Rating"
      items={filterItems}
      defaultOpen={true}
      isWhiteBg={true}
    />
  );
}
