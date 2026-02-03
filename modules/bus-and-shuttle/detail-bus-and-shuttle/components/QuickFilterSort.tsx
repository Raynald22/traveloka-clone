"use client";

import { useState } from "react";
import { cn } from "@/shared/utils";
import Image from "next/image";

export interface QuickFilterOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
  iconUrl?: string;
}

interface SortOption {
  id: string;
  label: string;
}

interface QuickFilterSortProps {
  onFilterChange?: (selectedFilter: string | null) => void;
  onSortChange?: (sortId: string) => void;
  className?: string;
  children?: React.ReactNode;
}

export const QUICK_FILTERS: QuickFilterOption[] = [
  // {
  //   id: "eid-ready",
  //   label: "Eid Ready",
  //   iconUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2025/02/12/1739359898400-9c85a5377dff0eac591a33e755670c69.png?tr=q-75",
  //   icon: (
  //     <Image
  //       src="https://ik.imagekit.io/tvlk/image/imageResource/2025/02/12/1739359898400-9c85a5377dff0eac591a33e755670c69.png?tr=q-75"
  //       width={12}
  //       height={12}
  //       alt="Eid Ready Icon"
  //     />
  //   ),
  // },
  {
    id: "raya-promo",
    label: "Raya Promo",
    iconUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/18/1768721318693-51657761018e63383b1169655787e907.png?tr=q-75",
    icon: (
      <Image
        src="https://ik.imagekit.io/tvlk/image/imageResource/2026/01/18/1768721318693-51657761018e63383b1169655787e907.png?tr=q-75"
        width={12}
        height={12}
        alt="Raya Promo Icon"
      />
    ),
  },
  {
    id: "transfer-shuttle",
    label: "Transfer Shuttle",
    iconUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2025/02/12/1739359898400-9c85a5377dff0eac591a33e755670c69.png?tr=q-75",
    icon: (
      <Image
        src="https://ik.imagekit.io/tvlk/image/imageResource/2025/02/12/1739359898400-9c85a5377dff0eac591a33e755670c69.png?tr=q-75"
        width={12}
        height={12}
        alt="Transfer Shuttle Icon"
      />
    ),
  },
  {
    id: "easy-reschedule",
    label: "Easy Reschedule",
  },
  {
    id: "reschedule-available",
    label: "Reschedule Available",
  },
];

const SORT_OPTIONS: SortOption[] = [
  { id: "recommended", label: "Recommended" },
  { id: "departure-earliest", label: "Departure (Earliest)" },
  { id: "departure-latest", label: "Departure (Latest)" },
  { id: "price-lowest", label: "Price (Lowest)" },
  { id: "price-highest", label: "Price (Highest)" },
  { id: "duration-shortest", label: "Duration (Shortest)" },
];

export function QuickFilterSort({
  onFilterChange,
  onSortChange,
  className,
  children,
}: QuickFilterSortProps) {
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedSort, setSelectedSort] = useState<string>("recommended");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  const handleFilterToggle = (filterId: string) => {
    // Toggle: if same filter clicked, deselect it; otherwise select the new one
    const newFilter = selectedFilter === filterId ? null : filterId;
    setSelectedFilter(newFilter);
    onFilterChange?.(newFilter);
  };

  const handleSortChange = (sortId: string) => {
    setSelectedSort(sortId);
    setShowSortDropdown(false);
    onSortChange?.(sortId);
  };

  return (
    <div className={cn("bg-white", className)} style={{boxShadow: "1px 1px 1px rgba(3,18,26,0.20)"}}>
      {/* Header Row with Sort Button */}
      <div className="flex items-center justify-between p-4 border-b border-b-[#cdd0d1] bg-[#F2F3F3]">
        <h3 className="text-base font-bold text-[#03121a]">Quick Filter & Sort</h3>

        {/* Sort Button */}
        <div className="relative">
          <button
            onClick={() => setShowSortDropdown(!showSortDropdown)}
            className="flex items-center gap-2 px-4 py-2 mb-4 rounded-full text-[#0194f3] text-sm font-bold bg-[#f7f9fa] hover:bg-[#e6f4fd] transition-colors cursor-pointer"
          >
            <span>Sort</span>
            <div className="w-4.5 h-5 rounded-full  flex items-center justify-center">
              <svg width="24" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcSystemStatusOkDoneFill"><g clipPath="url(#clip0_36638_85291)"><path d="M12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0ZM18.9541 6.40332C18.6452 6.1682 18.2128 6.20968 17.9531 6.4873L17.9033 6.5459L10.4736 16.2969L6.07617 11.0195L6.02441 10.9639C5.75282 10.6976 5.31799 10.6751 5.01953 10.9238C4.72131 11.1725 4.66518 11.6039 4.87793 11.9189L4.92383 11.9805L9.92383 17.9805C10.07 18.1558 10.2884 18.255 10.5166 18.25C10.7448 18.2449 10.9584 18.1357 11.0967 17.9541L19.0967 7.4541L19.1396 7.3916C19.3386 7.06745 19.2631 6.63877 18.9541 6.40332Z" fill="#0194f3"></path></g><defs><clipPath id="clip0_36638_85291"><rect width="24" height="24" fill="white"></rect></clipPath></defs></svg>
            </div>
          </button>

          {/* Sort Dropdown Menu */}
          {showSortDropdown && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-[#e5e7eb] z-50">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleSortChange(option.id)}
                  className={cn(
                    "w-full px-4 py-2.5 text-left text-sm transition-colors cursor-pointer first:rounded-t-lg last:rounded-b-lg",
                    selectedSort === option.id
                      ? "bg-[#e6f4fd] text-[#0194f3] font-medium"
                      : "text-[#03121a] hover:bg-[#f7f9fa]"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 flex-wrap p-5">
        {QUICK_FILTERS.map((filter) => (
          <button
            key={filter.id}
            onClick={() => handleFilterToggle(filter.id)}
            className={cn(
              "flex items-center gap-1 text-sm font-bold transition-colors cursor-pointer px-3 py-0.5 rounded-full",
              selectedFilter === filter.id
                ? "text-white bg-[#0194f3]"
                : "text-[#0194f3] bg-white"
            )}
          >
            {filter.icon && <span className="flex-shrink-0">{filter.icon}</span>}
            <span>{filter.label}</span>
          </button>
        ))}
      </div>

      {/* Children (Bus Operator Carousel) */}
      {children && (
        <div className="px-6 pb-6">
          {children}
        </div>
      )}
    </div>
  );
}
