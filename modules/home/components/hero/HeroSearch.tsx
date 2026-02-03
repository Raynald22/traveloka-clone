"use client";

import { Container } from "@/shared/components/Container";
import { HeroBackground } from "./HeroBackground";
import { HeroTabs } from "./HeroTabs";
import { useHeroSearchController } from "@/modules/home/controllers/useHeroSearchController";
import { FlightsPanel } from "./ui/FlightsPanel";
import { HotelsPanel } from "./ui/HotelsPanel";
import { TrainsPanel } from "./ui/TrainsPanel";
import { OnlineCheckInPanel } from "./ui/OnlineCheckInPanel";
import { ExtraBaggagePanel } from "./ui/ExtraBaggagePanel";
import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import type { HeroTab } from "@/modules/home/models/hero.types";
import { cn } from "@/shared/utils/cn";

export function HeroSearch() {
  const { activeTab, tripType, flightSubTab, selectTab, selectTripType, selectFlightSubTab } =
    useHeroSearchController();
  const t = useTranslations();

  const [isJRPassMode, setIsJRPassMode] = useState(false);
  const [isMultiCityMode, setIsMultiCityMode] = useState(false);

  // Dark card mode untuk JR Pass atau Multi-city
  const isDarkCardMode = isJRPassMode || isMultiCityMode;

  const handleTabChange = useCallback(
    (tab: HeroTab) => {
      if (tab !== "Trains") setIsJRPassMode(false);
      if (tab !== "Flights") setIsMultiCityMode(false);
      selectTab(tab);
    },
    [selectTab]
  );

  return (
    <>
      {/* Dark overlay untuk dark card mode - fullscreen cover everything */}
      <div
        className={cn(
          "fixed inset-0 z-100 bg-black/50 pointer-events-none",
          isDarkCardMode ? "opacity-100" : "opacity-0"
        )}
      />

      <section className="relative h-full">
        <HeroBackground />

        <Container variant="hero">
          <div className="relative pt-[44px]">
            {/* Title - tidak terpengaruh dark mode */}
            <h1 className="mb-[30px] text-center text-[32px] font-bold leading-14 text-white">
              {t("hero.title")}
            </h1>

            {/* Card wrapper - hanya ini yang dapat z-index tinggi saat dark mode */}
            <div
              className={cn(
                "transition-all duration-300 w-full pb-9",
                isDarkCardMode &&
                  "relative z-100 -mt-4 rounded-md border-2 border-[#cdd0d1] bg-[#14181B] shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
              )}
            >
              {/* Tabs - posisi konsisten */}
              <HeroTabs
                active={activeTab}
                onChange={handleTabChange}
                activeFlightItem={flightSubTab}
                onFlightItemChange={selectFlightSubTab}
                showSeparator={!isDarkCardMode}
              />

              {/* Divider untuk dark card mode */}
              {isDarkCardMode && <div className="mt-4 h-px w-full bg-white/15" />}

              {/* Panels */}
              <div className={cn("mt-7.5 lg:px-3", isDarkCardMode && "px-5 pb-5 pt-4 mt-0 ml-0")}>
                {activeTab === "Flights" && flightSubTab === "flights" && (
                  <FlightsPanel
                    tripType={tripType}
                    onTripTypeChange={selectTripType}
                    onMultiCityModeChange={setIsMultiCityMode}
                  />
                )}
                {activeTab === "Flights" && flightSubTab === "online-checkin" && <OnlineCheckInPanel />}
                {activeTab === "Flights" && flightSubTab === "extra-baggage" && <ExtraBaggagePanel />}
                {activeTab === "Hotels" && <HotelsPanel />}

                {activeTab === "Trains" && <TrainsPanel onJRPassModeChange={setIsJRPassMode} />}

                {activeTab !== "Flights" && activeTab !== "Hotels" && activeTab !== "Trains" && (
                  <div className="p-6 text-center text-white/70">
                    <div className="text-sm">{activeTab} - {t("common.comingSoon")}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

