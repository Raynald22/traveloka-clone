"use client";

import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";
import SearchPageFilter from "./sections/SearchPageFilter";
import SearchPageTopBar from "./sections/SearchPageTopBar";
import { SearchPageSortingSection } from "./sections/SearchPageSortingSection";
import { SearchPageMainCard } from "./sections/SearchPageMainCard";

export function FlightsSearchPage() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar sticky={false} />
      <main>
        <div className="flex flex-col bg-white pb-14">
          <ErrorBoundary>
            {/* <SearchBar /> */}
            <></>
          </ErrorBoundary>
          <div className="flex flex-col items-stretch relative w-[1121px] mx-[192px] mt-[32px]">
            <div className="flex flex-row items-stretch w-full my-auto flex-1 relative place-items-start">
              {/* left side */}
              <div className="flex flex-col items-stretch flex-1 gap-3 w-[385px] max-w-[385px]">
                {/* <ExploreOnMap /> */}
                <div className="flex flex-col items-stretch flex-1 gap-y-3 relative">
                  {/* <RecentFilter /> */}
                  <div className="flex flex-col items-stretch gap-y-3 relative z-0 sticky top-0">
                    {/* <PriceRange /> */}
                    <SearchPageFilter />
                  </div>
                </div>
              </div>

              {/* page content */}
              <div className="flex flex-col w-3/4 shrink-0 relative w-[735px]">
                {/* <CardDisplaySetting /> */}
                <SearchPageTopBar />
                <SearchPageSortingSection />
                <SearchPageMainCard />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
