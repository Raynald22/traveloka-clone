"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils";
import { BusResultCard, type BusResultCardData } from "./BusResultCard";

// Sample data for bus results - includes various tags for different filters
const SAMPLE_BUS_RESULTS: BusResultCardData[] = [
  {
    id: "1",
    operatorName: "Baraya Travel",
    fleetType: "Hiace",
    imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/10/11/1728621281544-7245967d269f21d43c02f9f7a535d774.jpeg?tr=dpr-2,h-100,q-75",
    rating: 4.6,
    originalPrice: 113000,
    promoPrice: 79999,
    promoLabel: "Raya Promo",
    departureTime: "20:00",
    arrivalTime: "00:00",
    departureLocation: "Baraya Kelapa Gading",
    arrivalLocation: "Baraya Surapati 1",
    duration: "4h",
    nextDay: true,
    tags: [
      { id: "raya-promo", label: "Raya Promo", color: "blue" },
    ],
  },
  {
    id: "2",
    operatorName: "Jackal Holidays",
    fleetType: "Luxury Shuttle",
    imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=500&h=300&fit=crop",
    rating: 4.6,
    originalPrice: 109000,
    promoPrice: 94000,
    promoLabel: "Raya Promo",
    departureTime: "17:45",
    arrivalTime: "20:10",
    departureLocation: "Jackal Holidays Dewi Sartika (Cawang)",
    arrivalLocation: "Jackal Holidays Dipatiukur 89",
    duration: "2h 25m",
    tags: [
      { id: "raya-promo", label: "Raya Promo", color: "blue" },
      { id: "reschedule-available", label: "Reschedule Available", color: "green" },
    ],
  },
  {
    id: "3",
    operatorName: "Z TRANS",
    fleetType: "PREMIUM",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop",
    rating: 4.6,
    originalPrice: 151200,
    promoPrice: 120960,
    promoLabel: "Raya Promo",
    departureTime: "21:00",
    arrivalTime: "23:40",
    departureLocation: "Sobat Trans Menteng",
    arrivalLocation: "Sobat Z-Trans - Pasteur 89",
    duration: "2h 40m",
    tags: [
      { id: "raya-promo", label: "Raya Promo", color: "blue" },
      { id: "easy-reschedule", label: "Easy Reschedule", color: "green" },
    ],
  },
  {
    id: "4",
    operatorName: "Go Shuttle",
    fleetType: "Executive",
    imageUrl: "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=500&h=300&fit=crop",
    rating: 4.5,
    originalPrice: 95000,
    promoPrice: 85000,
    departureTime: "08:00",
    arrivalTime: "11:30",
    departureLocation: "Go Shuttle Jatiwaringin",
    arrivalLocation: "Go Shuttle Pasteur",
    duration: "3h 30m",
    tags: [
      { id: "transfer-shuttle", label: "Transfer Shuttle", color: "blue" },
    ],
  },
  {
    id: "5",
    operatorName: "Cititrans",
    fleetType: "Shuttle",
    imageUrl: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?w=500&h=300&fit=crop",
    rating: 4.4,
    originalPrice: 80000,
    promoPrice: 72000,
    departureTime: "10:00",
    arrivalTime: "13:00",
    departureLocation: "Cititrans Kuningan",
    arrivalLocation: "Cititrans Dago",
    duration: "3h",
    tags: [
      { id: "transfer-shuttle", label: "Transfer Shuttle", color: "blue" },
      { id: "easy-reschedule", label: "Easy Reschedule", color: "green" },
    ],
  },
  {
    id: "6",
    operatorName: "Daytrans",
    fleetType: "VIP",
    imageUrl: "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=500&h=300&fit=crop",
    rating: 4.7,
    originalPrice: 120000,
    promoPrice: 110000,
    departureTime: "14:00",
    arrivalTime: "17:30",
    departureLocation: "Daytrans Kemang",
    arrivalLocation: "Daytrans Setiabudi",
    duration: "3h 30m",
    tags: [
      { id: "easy-reschedule", label: "Easy Reschedule", color: "green" },
    ],
  },
  {
    id: "7",
    operatorName: "X-Trans",
    fleetType: "Business",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=500&h=300&fit=crop",
    rating: 4.3,
    originalPrice: 85000,
    promoPrice: 78000,
    departureTime: "16:00",
    arrivalTime: "19:00",
    departureLocation: "X-Trans Sudirman",
    arrivalLocation: "X-Trans Braga",
    duration: "3h",
    tags: [
      { id: "reschedule-available", label: "Reschedule Available", color: "green" },
    ],
  },
];

interface PromoSectionProps {
  filterId: string;
  filterLabel: string;
  filterIcon?: string;
  className?: string;
}

export function PromoSection({
  filterId,
  filterLabel,
  filterIcon,
  className,
}: PromoSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filter results based on selected filter - show only cards that have matching tag
  const filteredResults = SAMPLE_BUS_RESULTS.filter((result) =>
    result.tags.some((tag) => tag.id === filterId)
  );

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });

      setTimeout(checkScrollButtons, 300);
    }
  };

  return (
    <div className={cn("bg-[#c6e1ff] rounded-md px-4 mt-4 border border-[#0082ea]", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 mt-4">
        <div className="flex items-center">
          {filterIcon && (
            <Image
              src={filterIcon}
              width={20}
              height={20}
              alt={filterLabel}
            />
          )}
          <h3 className="text-xl font-bold text-[#0194f3] ml-3">{filterLabel}</h3>
        </div>

        {/* Navigation Arrows */}
        <div className="flex items-center gap-6 pr-3">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={cn(
              "w-12 h-12 rounded-full bg-white flex items-center justify-center transition-colors cursor-pointer",
              canScrollLeft
                ? "hover:bg-zinc-50 shadow-md"
                : "opacity-50 cursor-not-allowed"
            )}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="#0194f3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={cn(
              "w-12 h-12 rounded-full bg-white flex items-center justify-center transition-colors cursor-pointer",
              canScrollRight
                ? "hover:bg-zinc-50 shadow-md"
                : "opacity-50 cursor-not-allowed"
            )}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="#0194f3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollButtons}
        className="flex pl-3 pr-4 pb-4 gap-4 overflow-x-auto scrollbar-hide mt-6"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {filteredResults.map((result) => (
          <BusResultCard
            key={result.id}
            data={result}
            onClick={() => console.log("Book:", result.id)}
          />
        ))}
      </div>
    </div>
  );
}
