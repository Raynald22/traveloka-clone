import Image from "next/image";
import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function PopularFilter() {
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
      id: "promo-domestik",
      label: "Promo Domestik",
      checked: selectedIds.has("promo-domestik"),
      onChange: (checked) => handleChange("promo-domestik", checked),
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
      id: "villa",
      label: "Villa",
      checked: selectedIds.has("villa"),
      onChange: (checked) => handleChange("villa", checked),
    },
    {
      id: "apartments",
      label: "Apartments",
      checked: selectedIds.has("apartments"),
      onChange: (checked) => handleChange("apartments", checked),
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
      title="Popular Filter"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
    />
  );
}
