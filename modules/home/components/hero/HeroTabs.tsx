"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/shared/utils/cn";
import type { HeroTab } from "@/modules/home/models/hero.types";
import { Icon, type IconName } from "@/shared/components/Icon";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import Image from "next/image";

const HERO_TABS: { key: HeroTab; label: string; icon: IconName; badge?: string; hasDropdown?: boolean; activeColor: string }[] = [
  { key: "Hotels", label: "Hotels", icon: "hotel", activeColor: "text-[#235D9F]" },
  { key: "Flights", label: "Flights", icon: "flight", hasDropdown: true, activeColor: "text-[#30C5F7]" },
  { key: "Trains", label: "Trains", icon: "train", badge: "New! Whoosh", activeColor: "text-[#FCA000]" },
  { key: "Bus & Travel", label: "Bus & Travel", icon: "bus", activeColor: "text-[#20BF55]" },
  { key: "Airport Transfer", label: "Airport Transfer", icon: "airport", activeColor: "text-[#6DD3CE]" },
  { key: "Car Rental", label: "Car Rental", icon: "car", activeColor: "text-[#087E8B]" },
  { key: "Things to Do", label: "Things to Do", icon: "ticket", activeColor: "text-[#FF6D6A]" },
  { key: "More", label: "More", icon: "more", activeColor: "text-[#0194F3]" },
];

const FLIGHTS_DROPDOWN_ITEMS: { key: string; label: string; icon: IconName }[] = [
  { key: "flights", label: "Flights", icon: "flight" },
  { key: "online-checkin", label: "Online Check-in", icon: "onlineCheckIn" },
  { key: "extra-baggage", label: "Extra Baggage", icon: "suitcase" },
];

const MORE_PRODUCTS = [
  {
    key: "travel-insurance",
    label: "Travel Insurance",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/1/1d57180080f1bfd502b67b0085df1752.svg",
    href: "/insurance"
  },
  {
    key: "international-data",
    label: "International Data Plans",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/7/7d3a2276b08d9c6242e83d519e66ab59.svg",
    href: "/data-plans"
  },
];

const ACTIVITIES_TO_TRY = [
  {
    key: "attractions",
    label: "Attractions",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/d/d85425bbcb972428a8d82c57693b4c1f.svg",
    href: "/attractions"
  },
  {
    key: "beauty-spa",
    label: "Beauty & Spa",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/3/317d575beca04a8237016ad30a35125c.svg",
    href: "/beauty-spa"
  },
  {
    key: "playground",
    label: "Playground",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/b/b14bbb68201c27031edf3ec595ed0219.svg",
    href: "/playground"
  },
  {
    key: "playground",
    label: "Playground",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/b/b14bbb68201c27031edf3ec595ed0219.svg",
    href: "/playground"
  },
  {
    key: "playground",
    label: "Playground",
    icon: "https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/b/b14bbb68201c27031edf3ec595ed0219.svg",
    href: "/playground"
  },
];

export type FlightSubTab = "flights" | "online-checkin" | "extra-baggage";

export function HeroTabs({
  active,
  onChange,
  activeFlightItem = "flights",
  onFlightItemChange,
  showSeparator = true
}: {
  active: HeroTab;
  onChange: (tab: HeroTab) => void;
  activeFlightItem?: FlightSubTab;
  showSeparator?: boolean;
  onFlightItemChange?: (item: FlightSubTab) => void;
}) {
  const [localFlightItem, setLocalFlightItem] = useState<FlightSubTab>(activeFlightItem);
  const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);

  const currentFlightItem = onFlightItemChange ? activeFlightItem : localFlightItem;
  const setCurrentFlightItem = (item: FlightSubTab) => {
    if (onFlightItemChange) {
      onFlightItemChange(item);
    } else {
      setLocalFlightItem(item);
    }
  };
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, () => setIsDropdownOpen(false), isDropdownOpen);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isMoreModalOpen) {
      document.body.style.overflow = "";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMoreModalOpen]);

  const handleFlightsClick = () => {
    if (active === "Flights") {
      setIsDropdownOpen(!isDropdownOpen);
    } else {
      onChange("Flights");
      setIsDropdownOpen(true);
    }
  };

  const handleMoreClick = () => {
    setIsMoreModalOpen(true);
  };

  return (
    <>
      <div className="relative px-[11px]">
        {/* background separator line - hanya visible saat showSeparator */}
        <div className={cn("absolute left-4.5 right-4.5 mt-2 px-5 h-[42px] border-b border-white transition-opacity", !showSeparator && "opacity-0")} />

        <div className="relative flex flex-wrap items-center justify-start gap-0">
          {HERO_TABS.map((t) => {
            const isActive = active === t.key;
            const isFlights = t.key === "Flights";
            const isMore = t.key === "More";

            // Get current flight item for display
            const displayFlightItem = isFlights && isActive
              ? FLIGHTS_DROPDOWN_ITEMS.find(item => item.key === currentFlightItem)
              : null;

            return (
              <div key={t.key} className="relative flex items-center" ref={isFlights ? dropdownRef : undefined}>
                <button
                  type="button"
                  onClick={isMore ? handleMoreClick : isFlights ? handleFlightsClick : () => onChange(t.key)}
                  className={cn(
                    "group relative inline-flex items-center gap-1 rounded-full px-[18px] text-base font-bold h-[41px] cursor-pointer",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                    isActive
                      ? "bg-white text-zinc-900 shadow-[0_10px_24px_rgba(0,0,0,0.18)]"
                      : "bg-transparent text-[#CDD0C9] border-1 hover:border-white border-transparent hover:text-white"
                  )}
                >
                  <Icon
                    name={displayFlightItem?.icon ?? t.icon}
                    className={cn(
                      "h-6 w-6 transition",
                      isActive ? t.activeColor : "text-[#CDD0C9] group-hover:text-white"
                    )}
                  />

                  <div className="whitespace-nowrap ml-1 text-base text-center font-bold">
                    {displayFlightItem?.label ?? t.label}
                  </div>

                  {t.hasDropdown && (
                    <Icon
                      name={isActive && isDropdownOpen ? "chevronUp" : "chevronDown"}
                      className={cn(
                        "h-5 w-5 transition-transform",
                        isActive ? "text-zinc-500" : "text-[#CDD0C9] group-hover:text-white"
                      )}
                    />
                  )}

                  {t.badge && (
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 rounded-full bg-yellow-300 px-2 py-1 text-xs font-medium leading-4 text-zinc-900 whitespace-nowrap">
                      {t.badge}
                    </span>
                  )}
                </button>

                {/* Flights Dropdown - Horizontal below */}
                {isFlights && isActive && isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-3 flex items-center bg-white rounded-lg shadow-lg px-2 h-[58px] gap-1 z-50">
                    {FLIGHTS_DROPDOWN_ITEMS.map((item) => {
                      const isItemActive = currentFlightItem === item.key;

                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            setCurrentFlightItem(item.key as FlightSubTab);
                            setIsDropdownOpen(false);
                          }}
                          className={cn(
                            "flex items-center gap-2 px-4 py-2 text-sm font-medium transition h-full cursor-pointer",
                            isItemActive
                              ? "bg-white hover:bg-zinc-100"
                              : "text-zinc-600 hover:bg-zinc-100"
                          )}
                        >
                          <Icon
                            name={item.icon}
                            className={cn(
                              "h-6 w-6",
                              isItemActive ? "text-[#0194F3]" : "text-zinc-400"
                            )}
                          />
                          <span className="whitespace-nowrap text-base font-medium">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* More Products Modal */}
      {isMoreModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center rounded-sm"
          onClick={() => setIsMoreModalOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 animate-fadeIn" />

          {/* Modal */}
          <div
            className="relative bg-white shadow-2xl w-full max-w-[1080px] max-h-[70vh] flex flex-col rounded-sm animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 bg-white flex items-center justify-between px-6 py-6 border-b border-zinc-100">
              <h2 className="text-2xl font-bold text-[#687176]">More Products</h2>
              <button
                type="button"
                onClick={() => setIsMoreModalOpen(false)}
                className="p-2 hover:bg-zinc-100 rounded-full transition cursor-pointer"
                aria-label="Close modal"
              >
                <Icon name="close" className="h-6 w-6 text-zinc-500" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* More Products Section */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {MORE_PRODUCTS.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    className="flex items-center gap-4 p-4 border border-zinc-200 rounded-lg"
                  >
                    <Image
                      src={item.icon}
                      alt={item.label}
                      width={28}
                      height={28}
                      className="shrink-0"
                    />
                    <span className="text-base font-medium text-[#1A1A1A]">{item.label}</span>
                  </a>
                ))}
              </div>

              {/* Activities to Try Section */}
              <div>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-4">Activities to Try</h3>
                <div className="grid grid-cols-3 gap-4">
                  {ACTIVITIES_TO_TRY.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      className="flex items-center gap-4 p-4 border border-zinc-200 rounded-lg"
                    >
                      <Image
                        src={item.icon}
                        alt={item.label}
                        width={28}
                        height={28}
                        className="shrink-0"
                      />
                      <span className="text-base font-medium text-[#1A1A1A]">{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
