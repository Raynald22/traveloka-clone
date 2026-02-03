"use client";

import Image from "next/image";
import { cn } from "@/shared/utils";

interface BusResultTag {
  id: string;
  label: string;
  color: "blue" | "green";
}

export interface BusResultCardData {
  id: string;
  operatorName: string;
  fleetType: string;
  imageUrl: string;
  rating: number;
  originalPrice: number;
  promoPrice: number;
  promoLabel?: string;
  departureTime: string;
  arrivalTime: string;
  departureLocation: string;
  arrivalLocation: string;
  duration: string;
  nextDay?: boolean;
  tags: BusResultTag[];
  amenities?: string[];
}

interface BusResultCardProps {
  data: BusResultCardData;
  onClick?: () => void;
  className?: string;
}

function formatPrice(value: number): string {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function BusResultCard({ data, onClick, className }: BusResultCardProps) {
  return (
    <div
      className={cn(
        "w-[320px] h-[350px] shrink-0 bg-white rounded-md overflow-hidden shadow-sm border border-[#e5e7eb]",
        className
      )}
    >
      {/* Image Section with Tags */}
      <div className="relative w-[320px] h-[100px] overflow-hidden">
        <Image
          src={data.imageUrl}
          alt={data.operatorName}
          fill
          className="object-cover"
          unoptimized
        />

        {/* Tags */}
        <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
          {data.tags.map((tag) => (
            <span
              key={tag.id}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1",
                tag.color === "blue" ? "bg-[#0194f3]" : "bg-[#01b272]"
              )}
            >
              {tag.color === "blue" && (
                <Image
                  src="https://ik.imagekit.io/tvlk/image/imageResource/2025/02/12/1739359898400-9c85a5377dff0eac591a33e755670c69.png?tr=q-75"
                  width={14}
                  height={14}
                  alt=""
                />
              )}
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Header Row: Operator Name, Promo Label, Price */}
        <div className="flex items-start justify-between mb-2 m-1">
          <div>
            <h3 className="text-base font-medium text-[#03121a] -mt-1">{data.operatorName}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-[#687176] font-medium">{data.fleetType}</span>
              <button className="flex items-center gap-1 text-[10px] font-semibold text-[#0194f3] bg-[#0194f3]" style={{backgroundImage: 'linear-gradient(136deg, rgb(245, 251, 255) 0%, rgb(209, 240, 255) 53.33%, rgb(245, 251, 255) 112.02%)'}}>
                <Image
                  src="https://ik.imagekit.io/tvlk/image/imageResource/2024/05/15/1715766038135-fac45f7f34fa60416004be216ee5c386.png?tr=dpr-2,h-12,q-75,w-12"
                  width={12}
                  height={12} 
                  alt=""
                />
                {data.rating}/5
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="#0194f3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="text-right">
            {data.promoLabel && (
              <span className="text-xs font-bold text-[#ff5e1f]">{data.promoLabel}</span>
            )}
            <div className="flex items-center gap-1">
              <span className="text-xs text-[#687176] line-through">
                Rp {formatPrice(data.originalPrice)}
              </span>
              <span className="text-xs text-[#687176]">/Seat(s)</span>
            </div>
            <p className="text-lg font-bold text-[#ff5e1f]">
              Rp {formatPrice(data.promoPrice)} <span className="text-xs font-normal text-[#687176]">/Seat(s)</span>
            </p>
          </div>
        </div>

        {/* Schedule Section */}
        <div className="flex items-start gap-3 mt-4">
          {/* Times */}
          <div className="flex flex-col items-end">
            <span className="text-base font-bold text-[#03121a]">{data.departureTime}</span>
            <span className="text-xs text-[#687176] my-1">{data.duration}</span>
            <span className="text-base font-bold text-[#03121a]">{data.arrivalTime}</span>
            {data.nextDay && (
              <span className="text-xs text-[#ff5e1f]">+1 day(s)</span>
            )}
          </div>

          {/* Timeline */}
          <div className="flex flex-col items-center pt-1">
            <div className="w-2.5 h-2.5 rounded-full border-2 border-[#0194f3] bg-white" />
            <div className="w-0.5 h-8 bg-[#cdd0d1]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#0194f3]" />
          </div>

          {/* Locations */}
          <div className="flex-1">
            <p className="text-sm text-[#03121a]">{data.departureLocation}</p>
            <div className="h-8" />
            <p className="text-sm text-[#03121a]">{data.arrivalLocation}</p>
          </div>
        </div>

        {/* Footer: Amenities and Actions */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#f2f3f3]">
          {/* Amenities */}
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="6" width="18" height="12" rx="2" stroke="#687176" strokeWidth="1.5"/>
              <path d="M7 10V14M17 10V14M12 6V18" stroke="#687176" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L14.5 8.5L21 9.5L16.5 14L17.5 21L12 18L6.5 21L7.5 14L3 9.5L9.5 8.5L12 3Z" stroke="#687176" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="4" width="16" height="16" rx="2" stroke="#687176" strokeWidth="1.5"/>
              <path d="M9 9H15M9 12H15M9 15H12" stroke="#687176" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#687176" strokeWidth="1.5"/>
              <path d="M12 6V12L16 14" stroke="#687176" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* See details */}
          <button className="text-sm font-bold text-[#0194f3] hover:underline">
            See details
          </button>
        </div>

        {/* Book Now Button */}
        <button
          onClick={onClick}
          className="w-full mt-3 py-3 bg-[#ff5e1f] text-white font-bold rounded-lg hover:bg-[#e5541b] transition-colors cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
