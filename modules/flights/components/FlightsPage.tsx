"use client";

import { Container } from "@/shared/components/Container";
import { Footer } from "@/shared/components/Footer";
import { Navbar } from "@/shared/components/Navbar";
import PopularDestinations from "./sections/PopularDestinations";
import { FlightsSearchSection } from "./sections/FlightsSearchSection";
import { PopularRoutes } from "./sections/PopularRoutes";
import PartnerMaskapai from "./sections/PartnerMaskapai";
import PartnerPembayaranSection from "./sections/PartnerPembayaran";
import PromoFlightsSection from "./sections/PromoFlightsSection";
import HolidayArticle from "./sections/HolidayArticle";
import CheapFlights from "./sections/CheapFlights";
import FAQSection from "./sections/FaqSection";
import { CallToActionSections } from "@/modules/home/components/sections/CallToActionSections";
import { WhyTraveloka } from "@/modules/home/components/sections/WhyTraveloka";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import CouponSection from "./sections/CouponSection";
import TiketPromoSection from "./sections/TiketPromoSection";
import MiniDocument from "@/shared/components/MiniDocument";
import { miniDoc } from "../models/miniDocumentsData";

export function FlightsPage() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar />
      <main>
        <FlightsSearchSection />
        <div className="bg-white py-10 md:py-3">
          <div className="grid gap-2 md:gap-2">
            <ErrorBoundary>
              <PromoFlightsSection />
            </ErrorBoundary>

            <ErrorBoundary>
              <CouponSection />
            </ErrorBoundary>

            <ErrorBoundary>
              <PopularDestinations />
            </ErrorBoundary>

            <ErrorBoundary>
              <TiketPromoSection />
            </ErrorBoundary>

            <ErrorBoundary>
              <HolidayArticle />
            </ErrorBoundary>

            <ErrorBoundary>
              <WhyTraveloka />
            </ErrorBoundary>

            <ErrorBoundary>
              <CheapFlights />
            </ErrorBoundary>

            <ErrorBoundary>
              <PartnerMaskapai />
            </ErrorBoundary>

            <ErrorBoundary>
              <PartnerPembayaranSection />
            </ErrorBoundary>

            <ErrorBoundary>
              <FAQSection />
            </ErrorBoundary>

            <ErrorBoundary>
              <Container variant="flight-page">
                <MiniDocument miniDoc={miniDoc} />
              </Container>
            </ErrorBoundary>

            <ErrorBoundary>
              <PopularRoutes />
            </ErrorBoundary>
          </div>
        </div>
      </main>

      <CallToActionSections />

      <Footer />
    </div>
  );
}

//https://bolt.new/~/sb1-mgyisx1f
