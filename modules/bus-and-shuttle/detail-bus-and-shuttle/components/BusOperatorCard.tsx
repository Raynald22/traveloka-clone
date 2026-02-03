"use client";

import { useState, useRef } from "react";
import { cn } from "@/shared/utils";
import Image from "next/image";
interface BusOperatorCardData {
  id: string;
  operatorName: string;
  imageUrl: string;
  priceFrom: number;
  rating?: number;
  reviewCount?: number;
}

interface BusOperatorCardProps {
  operator: BusOperatorCardData;
  onClick?: () => void;
  className?: string;
  isActive?: boolean;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function BusOperatorCard({
  operator,
  onClick,
  className,
  isActive = false,
}: BusOperatorCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "w-[220px] h-[100px] shrink-0 cursor-pointer group rounded-md",
        isActive && "ring-2 ring-[#0194F3]",
        className
      )}
    >
      {/* Image Section - 80px height */}
      <div className={cn(
        "relative h-[80px] overflow-hidden",
        operator.rating ? "rounded-t-md" : "rounded-md"
      )}>
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${operator.imageUrl})` }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-[#00000099]" />

        {/* Content on Image */}
        <div className="absolute inset-0 p-2 flex flex-col justify-between">
          {/* Top - Operator Name */}
          <h4 className="text-base font-bold text-white drop-shadow-md">
            {operator.operatorName}
          </h4>

          {/* Bottom - Price */}
          <p className="text-[11px] font-medium text-white">
            From <span className="font-medium">Rp {formatPrice(operator.priceFrom)}</span>/pax
          </p>
        </div>
      </div>

      {/* Rating Section - 20px height */}
      {operator.rating && (
        <div className="h-[20px] rounded-b-md p-1 flex items-center justify-between border border-t-0 border-[#e5e7eb]"
        style={{backgroundImage: "linear-gradient(136.29deg, rgb(245, 251, 255) 0%, rgb(209, 240, 255) 53.33%, rgb(245, 251, 255) 112.02%)"}}>
          <div className="flex items-center gap-1">
            <Image
              src='https://ik.imagekit.io/tvlk/image/imageResource/2024/05/15/1715766038135-fac45f7f34fa60416004be216ee5c386.png?tr=dpr-2,h-12,q-75,w-12'
              alt=""
              width={12}
              height={12}
            />
            <span className="text-[10px] font-[800] text-[#0194F3]">
              {operator.rating}/5
            </span>
          </div>

          <button className="text-[10px] font-medium text-[#0a9af2] flex items-center gap-1">
            See reviews
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcSystemChevronRight"><path fillRule="evenodd" clipRule="evenodd" d="M9.49439 4.4364C9.2089 4.18543 8.77406 4.18584 8.48951 4.45007C8.20507 4.7143 8.17251 5.14782 8.40162 5.45105L8.45045 5.51062L14.4758 11.9999L8.45045 18.4891C8.16863 18.7926 8.18608 19.2678 8.48951 19.5497C8.793 19.8315 9.26819 19.814 9.55006 19.5106L16.0501 12.5106C16.3173 12.2229 16.3173 11.7769 16.0501 11.4891L9.55006 4.48913L9.49439 4.4364Z" fill="#0071ce"></path></svg>
          </button>
        </div>
      )}
    </div>
  );
}

// Carousel wrapper for multiple cards
interface BusOperatorCarouselProps {
  operators: BusOperatorCardData[];
  onSelectOperator?: (id: string) => void;
  className?: string;
}

export function BusOperatorCarousel({
  operators,
  onSelectOperator,
  className,
}: BusOperatorCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240; // card width + gap
      const newScrollLeft =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });

      // Check buttons after scroll animation
      setTimeout(checkScrollButtons, 300);
    }
  };

  if (operators.length === 0) {
    return (
      <div className={cn("bg-white rounded-lg p-8 text-center", className)}>
        <div className="text-zinc-400 mb-2">
          <svg
            className="w-16 h-16 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-zinc-700">No Results Found</h3>
        <p className="text-sm text-zinc-500 mt-1">
          Try adjusting your filters or search criteria
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {/* Scroll Container */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollButtons}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {operators.map((operator) => (
          <BusOperatorCard
            key={operator.id}
            operator={operator}
            onClick={() => onSelectOperator?.(operator.id)}
          />
        ))}
      </div>

      {/* Left Arrow */}
      {canScrollLeft && (
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-[50px] -translate-x-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-zinc-50 transition-colors cursor-pointer z-10"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 18L9 12L15 6"
              stroke="#03121a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {/* Right Arrow */}
      {canScrollRight && operators.length > 3 && (
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-[50px] translate-x-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-zinc-50 transition-colors cursor-pointer z-10"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 18L15 12L9 6"
              stroke="#03121a"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
