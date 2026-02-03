"use client";

import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { Container } from "@/shared/components/Container";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";

import { FeaturedHotels } from "./sections/FeaturedHotels";
import { FeaturedDestinations } from "./sections/FeaturedDestinations";
import { WhyTraveloka } from "./sections/WhyTraveloka";
import { Interests } from "./sections/Interests";
import { HeroSearch } from "./hero/HeroSearch";
import { BetterDealsInApp } from "./sections/BetterDealsInApp";
import { NewUserCoupons } from "./sections/NewUserCoupons";
import { PromoBanner } from "./sections/PromoBanner";
import { Promotions } from "./sections/Promotions";
import { CallToActionSections } from "./sections/CallToActionSections";
import { EnhanceTrip } from "./sections/EnhanceTrip";
import { GiftVoucherBanner } from "./sections/GiftVoucherBanner";
import { DomesticFlightDeals } from "./sections/DomesticFlightDeals";
import { InternationalFlightDeals } from "./sections/InternationalFlightDeals";
import { TrendingActivity } from "./sections/TrendingActivity";
import { InternationalEscapes } from "./sections/InternationalEscapes";
import { TravelArticles } from "./sections/TravelArticles";

import { useHomeData } from "../controllers/useHomeData";
import { RewardZoneWidget } from "@/shared/components/RewardZoneWidget";
import rewardBadge from "@/assets/images/reward-zone.gif";

export function HomePage() {
  const { hotels, destinations, isLoading, error } = useHomeData();

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar sticky={true} />

      <main>
        <HeroSearch />

        {/* Main content */}
        <div className="bg-white">
          <Container>
            <div className="space-y-14">
              <ErrorBoundary>
                <PromoBanner />
              </ErrorBoundary>

              <ErrorBoundary>
                <NewUserCoupons isLoading={isLoading} />
              </ErrorBoundary>

              <ErrorBoundary>
                <BetterDealsInApp />
              </ErrorBoundary>

              <ErrorBoundary>
                <EnhanceTrip />
              </ErrorBoundary>

              <ErrorBoundary>
                <GiftVoucherBanner />
              </ErrorBoundary>

              <ErrorBoundary>
                <Promotions isLoading={isLoading} />
              </ErrorBoundary>

              <ErrorBoundary>
                <FeaturedDestinations destinations={destinations} isLoading={isLoading} />
              </ErrorBoundary>

              <ErrorBoundary>
                <DomesticFlightDeals />
              </ErrorBoundary>

              <ErrorBoundary>
                <InternationalFlightDeals />
              </ErrorBoundary>

              <ErrorBoundary>
                <TrendingActivity />
              </ErrorBoundary>

              <ErrorBoundary>
                <InternationalEscapes />
              </ErrorBoundary>

              <ErrorBoundary>
                <TravelArticles />
              </ErrorBoundary>

              {/* <ErrorBoundary>
                <FeaturedHotels hotels={hotels} isLoading={isLoading} />
              </ErrorBoundary> */}
              <ErrorBoundary>
                <WhyTraveloka />
              </ErrorBoundary>
              
              <ErrorBoundary>
                <Interests />
              </ErrorBoundary>

              {error && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                  <p className="text-sm text-amber-800">
                    Some sections may not load. Please try again.
                  </p>
                </div>
              )}
            </div>

            <RewardZoneWidget
              badgeSrc={rewardBadge}
              onClick={() => console.log("Open Reward Zone")}
            />
          </Container>
        </div>

        <div className="bg-white">
          <div className="h-1 md:h-1" />
          <CallToActionSections />
        </div>
      </main>

      <Footer />
    </div>
  );
}
