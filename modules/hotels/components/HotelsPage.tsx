"use client";

import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";
import { FeaturedDomesticHotels } from "./sections/FeaturedDomesticHotels";
import { Container } from "@/shared/components/Container";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import { useHotelsData } from "../controllers/useHotelsData";
import { FeaturedInternationalHotels } from "./sections/FeaturedInternationalHotels";
import { RecommendedHotels } from "./sections/RecommendedHotels";
import PopularHotelsDestination from "./sections/PopularHotelsDestination";
import HotelPartners from "./sections/HotelPartners";
import PaymentPartners from "./sections/PaymentPartners";
import WhyTraveloka from "./sections/WhyTraveloka";
import Article from "./sections/Article";
import RegisterAccommodation from "./sections/RegisterAccommodation";
import { PromoBannerSlider } from "./hero/PromoBannerSlider";
import { HotelsSearchForm } from "./hero/HotelsSearchForm";
import { BusPromoSection } from "@/modules/bus-and-shuttle/components/sections/BusPromoSection";

export function HotelsPage() {
  const { domestic, international, recommendation, isLoading, error } =
    useHotelsData();
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar />

      <main className="relative">
        <PromoBannerSlider />
        <HotelsSearchForm />

        <Container>
          <div className="space-y-14 py-6 max-w-[960px] mx-auto">
            <BusPromoSection />
            {/* <ErrorBoundary>
              <FeaturedDomesticHotels
                domestic={domestic}
                isLoading={isLoading}
              />
            </ErrorBoundary>

            <ErrorBoundary>
              <FeaturedInternationalHotels
                international={international}
                isLoading={isLoading}
              />
            </ErrorBoundary> */}

            <ErrorBoundary>
              <HotelPartners />
            </ErrorBoundary>

            <ErrorBoundary>
              <PaymentPartners />
            </ErrorBoundary>

            <ErrorBoundary>
              <WhyTraveloka />
            </ErrorBoundary>

            <ErrorBoundary>
              <RecommendedHotels
                recommendation={recommendation}
                isLoading={isLoading}
              />
            </ErrorBoundary>

            <ErrorBoundary>
              <RegisterAccommodation />
            </ErrorBoundary>

            <ErrorBoundary>
              <PopularHotelsDestination />
            </ErrorBoundary>

            <ErrorBoundary>
              <Article />
            </ErrorBoundary>

            {/* Global error banner */}
            {error && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-sm text-amber-800">
                  Some sections may not load. Please try again.
                </p>
              </div>
            )}
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
