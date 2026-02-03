import { Icon } from "@/shared/components/Icon";
import React, { useEffect, useRef, useState } from "react";

interface Props {
  viewMode: "list" | "grid";
  setViewMode: (mode: "list" | "grid") => void;
  totalProperties?: string;
}

type SortOption = "highest_price" | "lowest_price" | "review_score" | "highest_popularity";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "highest_price", label: "Highest Price" },
  { value: "lowest_price", label: "Lowest Price" },
  { value: "review_score", label: "Review Score" },
  { value: "highest_popularity", label: "Highest popularity" },
];

type PriceDisplayOption = "per_room_incl" | "per_room_excl" | "total_incl" | "total_excl";

const PRICE_DISPLAY_OPTIONS: { value: PriceDisplayOption; label: string }[] = [
  { value: "per_room_incl", label: "Per room per night (incl. taxes & fees)" },
  { value: "per_room_excl", label: "Per room per night (excl. taxes & fees)" },
  { value: "total_incl", label: "Total price (incl. taxes & fees)" },
  { value: "total_excl", label: "Total price (excl. taxes & fees)" },
];

export default function CardDisplaySetting({
  viewMode,
  setViewMode,
  totalProperties = "4607",
}: Props) {
  const [isSticky, setIsSticky] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState<SortOption>("highest_popularity");
  const [isPriceDropdownOpen, setIsPriceDropdownOpen] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState<PriceDisplayOption>("per_room_excl");
  const ref = useRef<HTMLDivElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  const priceDropdownRef = useRef<HTMLDivElement>(null);

  // untuk mendeteksi apakah komponen sudah dalam posisi sticky saat user scroll halaman.
  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        // Sticky offset is 82px. If top is <= 83 (82px + 1px tolerance), changed to sticky.
        setIsSticky(rect.top <= 83);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortDropdownOpen(false);
      }
      if (priceDropdownRef.current && !priceDropdownRef.current.contains(event.target as Node)) {
        setIsPriceDropdownOpen(false);
      }
    };

    if (isSortDropdownOpen || isPriceDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSortDropdownOpen, isPriceDropdownOpen]);

  const handleSortSelect = (option: SortOption) => {
    setSelectedSort(option);
    setIsSortDropdownOpen(false);
    // TODO: Implement actual sorting logic here
  };

  const handlePriceSelect = (option: PriceDisplayOption) => {
    setSelectedPrice(option);
    setIsPriceDropdownOpen(false);
    // TODO: Implement actual price display logic here
  };

  const getSelectedLabel = () => {
    return SORT_OPTIONS.find(opt => opt.value === selectedSort)?.label || "Highest popularity";
  };

  const getSelectedPriceLabel = () => {
    return PRICE_DISPLAY_OPTIONS.find(opt => opt.value === selectedPrice)?.label || "Per room per night (excl. taxes & fees)";
  };

  return (
    <div
      ref={ref}
      className={`sticky top-[82px] z-[50] flex items-center justify-between gap-1 h-[60px] p-3 -mx-2 bg-[#f7f9fa] shrink-0 transition-colors duration-200 ${isSticky
        ? "border-b border-b-[#C1C4C6]"
        : "border-b border-b-transparent"
        }`}
    >
      <div className="flex flex-col flex-1 relative min-w-0 min-h-0">
        <div className="truncate max-w-full text-sm leading-5 font-bold text-[#03121a] font-[Godwit,NotoSansJP,-apple-system,BlinkMacSystemFont,Segoe_UI,Roboto,Arial,sans-serif]">
          Bandung
        </div>
        <div className="truncate max-w-full text-sm leading-5 font-medium text-[#03121a]">
          {totalProperties} properties found
        </div>
      </div>

      <div className="flex gap-3 shrink-0 relative">
        {/* sort by */}
        <div className="flex items-center gap-2 shrink-0 relative">
          <div className="whitespace-pre-wrap break-words tabular-nums text-xs leading-4 font-semibold text-[#242628]">
            Sort by:
          </div>
          <div
            ref={sortDropdownRef}
            className="flex flex-col shrink-0 relative rounded-full px-3 py-2 select-none cursor-pointer transition-opacity bg-[#d1f0ff] min-w-[155px] touch-manipulation"
            onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="truncate max-w-full text-xs leading-4 font-semibold text-[#024590] tabular-nums">
                {getSelectedLabel()}
              </div>
              <Icon
                name="chevronDown"
                className={`w-4 h-4 fill-none transition-transform duration-200 ${isSortDropdownOpen ? 'rotate-180' : ''}`}
              />
            </div>

            {/* Dropdown Menu */}
            {isSortDropdownOpen && (
              <div className="absolute top-full right-0 flex flex-col z-[999]">
                <div className="flex flex-col w-[206px] max-h-[217px] border border-[#f0f1f2] shadow-[0_2px_24px_rgba(11,11,11,0.1)] bg-white overflow-hidden">
                  <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
                    {SORT_OPTIONS.map((option, index) => (
                      <React.Fragment key={option.value}>
                        <div
                          tabIndex={0}
                          className="relative flex flex-col h-[44px] touch-manipulation outline-none group"
                          onClick={() => handleSortSelect(option.value)}
                        >
                          <div className="flex items-center px-6 h-full bg-white group-hover:bg-[#f7f9fa] transition-colors">
                            <div className="flex flex-col flex-1">
                              <div className={`text-sm leading-5 ${selectedSort === option.value ? 'font-black' : 'font-semibold'} text-[#242628]`}>
                                {option.label}
                              </div>
                            </div>
                          </div>
                          {/* Hover border effect */}
                          <div className="absolute top-0 left-0 w-full h-full hover:bg-[#FAFCFF] opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                        </div>
                        {/* item divider */}
                        {index < SORT_OPTIONS.length - 1 && (
                          <div className="h-px w-full bg-[#f0f1f2]" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* divider */}
        <div className="flex flex-col shrink-0 my-2 self-stretch border-r border-r-[#cdcfd1]"></div>

        {/* price display */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="whitespace-pre-wrap break-words text-xs leading-4 font-semibold text-[#242628] tabular-nums">
            Price Display
          </div>
          <div
            ref={priceDropdownRef}
            className="flex flex-col shrink-0 relative px-3 py-2 rounded-full select-none cursor-pointer bg-[#d1f0ff] w-[200px] transition-opacity touch-manipulation"
            onClick={() => setIsPriceDropdownOpen(!isPriceDropdownOpen)}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="truncate whitespace-nowrap break-words text-xs leading-4 font-semibold text-[#024590] tabular-nums">
                {getSelectedPriceLabel()}
              </div>
              <Icon
                name="chevronDown"
                className={`w-5 h-5 fill-none transition-transform duration-200 ${isPriceDropdownOpen ? 'rotate-180' : ''}`}
              />
            </div>

            {/* Dropdown Menu */}
            {isPriceDropdownOpen && (
              <div className="absolute top-full right-0 flex flex-col z-[999]">
                <div className="flex flex-col w-[268px] max-h-[217px] border border-[#f0f1f2] shadow-[0_2px_24px_rgba(11,11,11,0.1)] bg-white overflow-hidden">
                  <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
                    {PRICE_DISPLAY_OPTIONS.map((option, index) => (
                      <React.Fragment key={option.value}>
                        <div
                          tabIndex={0}
                          className="relative flex flex-col h-[64px] touch-manipulation outline-none group"
                          onClick={() => handlePriceSelect(option.value)}
                        >
                          <div className="flex items-center px-6 h-full bg-white group-hover:bg-[#f7f9fa] transition-colors">
                            <div className="flex flex-col flex-1">
                              <div className={`text-sm leading-5 ${selectedPrice === option.value ? 'font-black' : 'font-semibold'} text-[#242628]`}>
                                {option.label}
                              </div>
                            </div>
                          </div>
                          {/* Hover border effect */}
                          <div className="absolute top-0 left-0 w-full h-full hover:bg-[#FAFCFF] opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                        </div>
                        {/* item divider */}
                        {index < PRICE_DISPLAY_OPTIONS.length - 1 && (
                          <div className="h-px w-full bg-[#f0f1f2]" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* divider */}
        <div className="flex flex-col shrink-0 relative my-2 border-r border-r-gray-300"></div>

        {/* view */}
        <div className="flex items-center shrink-0 relative gap-2">
          <div className="inline text-xs font-semibold leading-4 text-gray-900 break-words whitespace-pre-wrap">
            View:
          </div>
          <div className="flex items-center shrink-0 relative h-full">
            {/* Grid Toggle */}
            <div
              className={`flex flex-col items-stretch px-3 py-2 border rounded-l-full cursor-pointer select-none relative transition-opacity duration-200 ${viewMode === "grid"
                ? "border-[#d1f0ff] bg-[#d1f0ff]"
                : "border-gray-200 bg-[#fafcff]"
                }`}
              onClick={() => setViewMode("grid")}
            >
              <Icon
                name="menuViewGrid"
                className={`w-4 h-4 select-none cursor-pointer ${viewMode === "grid" ? "text-[#024590]" : ""
                  }`}
              />
            </div>
            {/* List Toggle */}
            <div
              className={`flex flex-col items-stretch px-3 py-2 border rounded-r-full cursor-pointer select-none relative transition-opacity duration-200 ${viewMode === "list"
                ? "border-[#d1f0ff] bg-[#d1f0ff]"
                : "border-gray-200 bg-[#fafcff]"
                }`}
              onClick={() => setViewMode("list")}
            >
              <Icon
                name="menuViewList"
                className={`w-4 h-4 select-none cursor-pointer ${viewMode === "list" ? "text-[#024590]" : ""
                  }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
