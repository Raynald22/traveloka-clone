"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { BusSearchForm } from "../components/panels/BusSearchForm";
import { FilterSidebar } from "./components/FilterSidebar";
import { QuickFilterSort, QUICK_FILTERS } from "./components/QuickFilterSort";
import { BusOperatorCarousel } from "./components/BusOperatorCard";
import { PromoSection } from "./components/PromoSection";
import type { BusTerminal } from "../models/bus.types";
import type { BusSearchInitialValues } from "../controllers/useBusSearchController";
import { cn } from "@/shared/utils";

// Sample bus operator data for carousel
const SAMPLE_BUS_OPERATORS = [
  {
    id: "1",
    operatorName: "Jackal Holidays",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
    priceFrom: 94000,
    rating: 4.6,
  },
  {
    id: "2",
    operatorName: "TRAVL",
    imageUrl: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=300&fit=crop",
    priceFrom: 127160,
  },
  {
    id: "3",
    operatorName: "Z TRANS",
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    priceFrom: 105840,
    rating: 4.6,
  },
  {
    id: "4",
    operatorName: "Sinar Jaya",
    imageUrl: "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=400&h=300&fit=crop",
    priceFrom: 85000,
    rating: 4.3,
  },
  {
    id: "5",
    operatorName: "Pahala Kencana",
    imageUrl: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?w=400&h=300&fit=crop",
    priceFrom: 120000,
    rating: 4.5,
  },
];

const HERO_BANNER_URL =
  "https://ik.imagekit.io/tvlk/image/imageResource/2018/09/25/1537873645537-0f791efbe79851056308f431860ea4db.png?tr=dpr-2,h-200,q-75";

/**
 * Parse date string from DD-MM-YYYY to Date object
 */
function parseDateFromUrl(dateStr: string | null): Date | null {
  if (!dateStr || dateStr === "null") return null;
  const [day, month, year] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Format date to display string (Thursday, 29 January 2026)
 */
function formatDateToDisplay(dateStr: string | null): string {
  const date = parseDateFromUrl(dateStr);
  if (!date) return "-";
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Create BusTerminal object from URL params
 */
function createTerminalFromParams(
  code: string | undefined,
  type: string | undefined,
  city: string | undefined
): BusTerminal | null {
  if (!code || !type || !city) return null;
  return {
    id: `url-${city.toLowerCase()}`,
    code,
    name: city,
    city,
    province: "",
    type: type as "CITY_GENERAL" | "TERMINAL",
  };
}

export function BusSearchResultsPage() {
  const [isSearchFormVisible, setIsSearchFormVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const searchParams = useSearchParams();

  // Parse URL params and create initial values for BusSearchForm
  const initialValues = useMemo<BusSearchInitialValues>(() => {
    const stationCodes = searchParams.get("st")?.split(".") ?? [];
    const stationTypes = searchParams.get("stt")?.split(".") ?? [];
    const stationNames = searchParams.get("stn")?.split(".") ?? [];
    const dates = searchParams.get("dt")?.split(".") ?? [];
    const seatsParam = searchParams.get("ps") ?? "1";

    const fromTerminal = createTerminalFromParams(
      stationCodes[0],
      stationTypes[0],
      stationNames[0]
    );
    const toTerminal = createTerminalFromParams(
      stationCodes[1],
      stationTypes[1],
      stationNames[1]
    );

    const departureDateStr = dates[0] ?? null;
    const returnDateStr = dates[1] !== "null" ? dates[1] : null;

    return {
      fromTerminal,
      toTerminal,
      departureDate: parseDateFromUrl(departureDateStr),
      returnDate: parseDateFromUrl(returnDateStr),
      seats: parseInt(seatsParam, 10) || 1,
    };
  }, [searchParams]);

  // For display purposes
  const stationNames = searchParams.get("stn")?.split(".") ?? [];
  const dates = searchParams.get("dt")?.split(".") ?? [];
  const seats = searchParams.get("ps") ?? "1";
  const fromName = stationNames[0] ?? "Unknown";
  const toName = stationNames[1] ?? "Unknown";
  const departureDate = dates[0] ?? null;
  const returnDate = dates[1] !== "null" ? dates[1] : null;

  const toggleSearchForm = () => {
    setIsSearchFormVisible((prev) => !prev);
  };

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar sticky={false} />

      <main className="pb-10 overflow-hidden bg-[#f2f3f3]">
        {/* Hero Banner */}
        <div className="relative w-full -mt-14 h-[200px] overflow-hidden">
          <Image
            src={HERO_BANNER_URL}
            alt="Bus & Travel Search"
            fill
            className="object-cover object-center"
            unoptimized
          />
        </div>

        {/* Main Content */}
        <div className="w-[1024px] mx-auto pt-4">
          {/* Search Summary - From/To Section */}
          <div
            className="py-4 flex items-center justify-between"
          >
            <div>
              {/* From - To */}
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-[#03121a]">{fromName}</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcTripOneWay"><path d="M7 12H21M21 12L17 16M21 12L17 8" stroke="#687176" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path><circle cx="5" cy="12" r="2" stroke="#0194F3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></circle></svg>
                <span className="text-base font-bold text-[#03121a]">{toName}</span>
              </div>

              {/* Date and Seats */}
              <p className="mt-0.5 text-sm text-[#687176] font-bold">
                {formatDateToDisplay(departureDate)}
                {returnDate && (
                  <>
                    <span className="mx-2">-</span>
                    {formatDateToDisplay(returnDate)}
                  </>
                )}
                <span className="mx-3"></span>
                {seats} seats
              </p>
            </div>

            {/* Change Search Button */}
            <button
              onClick={toggleSearchForm}
              className="rounded-md bg-[#0194f3] px-3 py-2.5 text-base font-bold text-white transition hover:bg-[#007ce8] cursor-pointer"
            >
              Change Search
            </button>
          </div>

          {/* Collapsible Search Form */}
          {isSearchFormVisible && (
            <div className="mb-4">
              <div className="rounded-md overflow-hidden shadow-[0_0_4px_rgba(3,18,26,0.2)]">
                <BusSearchForm variant="compact" initialValues={initialValues} />
              </div>
            </div>
          )}
          
          <div
          className={cn(
                    isSearchFormVisible
                      ? "mt-4 mb-4"
                      : "-mt-0.5 mb-5",
                  )} style={{ borderBottom: "2px solid #cdd0d1" }}></div>

          {/* Search Results Section - Two Column Layout */}
          <div className="flex gap-4">
            {/* Left Sidebar - Filters */}
            <FilterSidebar
              boardingPoints={[
                { id: "terminal-a", label: "Go Shutlle Jatiwaringin", count: 5 },
                { id: "terminal-b", label: "MRTrans Kebon Jeruk Pasteur Trans Virtual ", count: 3 },
              ]}
              arrivalPoints={[
                { id: "terminal-x", label: "Terminal X", count: 4 },
                { id: "terminal-y", label: "Terminal Y", count: 2 },
              ]}
              poNames={[
                { id: "jackal", label: "Jackal Holidays", count: 8 },
                { id: "travl", label: "TRAVL", count: 5 },
                { id: "ztrans", label: "Z TRANS", count: 3 },
              ]}
              className="shadow-[0_1px_4px_rgba(3,18,26,0.16)]"
            />

            {/* Right Content - Results */}
            <div className="flex-1 min-w-0">
              {/* Quick Filter & Sort with Bus Operator Cards */}
              <QuickFilterSort
                onFilterChange={(filter) => setSelectedFilter(filter)}
                onSortChange={(sort) => console.log("Sort:", sort)}
              >
                {/* Bus Operator Cards Carousel */}
                <BusOperatorCarousel
                  operators={SAMPLE_BUS_OPERATORS}
                  onSelectOperator={(id) => console.log("Selected:", id)}
                />
              </QuickFilterSort>

              {/* Promo Section - always visible, defaults to Raya Promo */}
              {(() => {
                // Default to Raya Promo if no filter selected
                const activeFilterId = selectedFilter || "raya-promo";
                const filter = QUICK_FILTERS.find((f) => f.id === activeFilterId);
                if (!filter) return null;
                return (
                  <PromoSection
                    filterId={activeFilterId}
                    filterLabel={filter.label}
                    filterIcon={filter.iconUrl}
                  />
                );
              })()}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
