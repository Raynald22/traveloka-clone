import Image from "next/image";
import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function Neighborhoods() {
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
      id: "dago",
      label: (
        <div className="flex flex-col text-left">
          <div className="flex flex-row items-center gap-1">
            <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
              Dago
            </span>
            <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
              (563)
            </span>
          </div>
          <span className="font-medium text-xs leading-4 text-[#687176] transition-colors group-hover/item:text-[#0194F3] truncate block max-w-full">
            Nature, Wellness, Family-friendly
          </span>
        </div>
      ),
      checked: selectedIds.has("dago"),
      onChange: (checked) => handleChange("dago", checked),
    },
    {
      id: "padjajaran",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
            Padjajaran
          </span>
          <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            (428)
          </span>
        </div>
      ),
      checked: selectedIds.has("padjajaran"),
      onChange: (checked) => handleChange("padjajaran", checked),
    },
    {
      id: "ciumbuleuit",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
            Ciumbuleuit
          </span>
          <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            (422)
          </span>
        </div>
      ),
      checked: selectedIds.has("ciumbuleuit"),
      onChange: (checked) => handleChange("ciumbuleuit", checked),
    },
    {
      id: "cicendo",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
            Cicendo
          </span>
          <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            (414)
          </span>
        </div>
      ),
      checked: selectedIds.has("cicendo"),
      onChange: (checked) => handleChange("cicendo", checked),
    },
    {
      id: "lembang",
      label: (
        <div className="flex flex-col text-left">
          <div className="flex flex-row items-center gap-1">
            <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
              Lembang
            </span>
            <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
              (345)
            </span>
          </div>
          <span className="font-medium text-xs leading-4 text-[#687176] transition-colors group-hover/item:text-[#0194F3] whitespace-pre-wrap">
            Nature, Mountains, Family-friendly
          </span>
        </div>
      ),
      checked: selectedIds.has("lembang"),
      onChange: (checked) => handleChange("lembang", checked),
    },
    {
      id: "dago-atas",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors hover:text-[#0194F3]">
            Dago Atas
          </span>
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2025/11/10/1762757370860-3933b80c16e120887dc951bd58694499.png?tr=h-16,q-75,w-16"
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
      id: "jatinangor",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
            Jatinangor
          </span>
          <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            (257)
          </span>
        </div>
      ),
      checked: selectedIds.has("jatinangor"),
      onChange: (checked) => handleChange("jatinangor", checked),
    },
    {
      id: "asia-afrika",
      label: (
        <div className="flex flex-col text-left">
          <div className="flex flex-row items-center gap-1">
            <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
              Asia Afrika
            </span>
            <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
              (255)
            </span>
          </div>
          <span className="font-medium text-xs leading-4 text-[#687176] transition-colors group-hover/item:text-[#0194F3] whitespace-pre-wrap">
            Family-friendly, Culinary, Arts &amp; Culture
          </span>
        </div>
      ),
      checked: selectedIds.has("asia-afrika"),
      onChange: (checked) => handleChange("asia-afrika", checked),
    },
    {
      id: "cihampelas",
      label: (
        <div className="flex flex-col text-left">
          <div className="flex flex-row items-center gap-1">
            <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
              Cihampelas
            </span>
            <Image
              src="https://ik.imagekit.io/tvlk/image/imageResource/2025/11/10/1762757320132-c0fd6f9019ecb48e10ee5d7decfb01b6.png?tr=h-16,q-75,w-16"
              alt=""
              width={16}
              height={16}
              className="w-4 h-4 object-contain"
            />
            <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
              (251)
            </span>
          </div>
          <span className="font-medium text-xs leading-4 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            Shopping, Culinary, Family-friendly
          </span>
        </div>
      ),
      checked: selectedIds.has("cihampelas"),
      onChange: (checked) => handleChange("cihampelas", checked),
    },
    {
      id: "batununggal",
      label: (
        <div className="flex flex-row items-center gap-1">
          <span className="font-medium text-sm leading-5 text-[#03121A] transition-colors group-hover/item:text-[#0194F3]">
            Batununggal
          </span>
          <span className="font-medium text-sm leading-5 text-[#687176] transition-colors group-hover/item:text-[#0194F3]">
            (226)
          </span>
        </div>
      ),
      checked: selectedIds.has("batununggal"),
      onChange: (checked) => handleChange("batununggal", checked),
    },
  ];
  return (
    <FilterCard
      title="Neighborhoods"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
      isWhiteBg={true}
    />
  );
}
