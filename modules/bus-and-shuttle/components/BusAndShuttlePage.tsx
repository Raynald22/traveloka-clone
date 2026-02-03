"use client";

import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { Container } from "@/shared/components/Container";
import { ErrorBoundary } from "@/shared/components/ErrorBoundary";
import { BusHeroBanner } from "./sections/BusHeroBanner";
import { BusSearchForm } from "./panels/BusSearchForm";
import { BusPromoSection } from "./sections/BusPromoSection";
import { ClaimCouponsSection } from "./sections/ClaimCouponsSection";
import { BusInfoSection } from "./sections/BusInfoSection";

export function BusAndShuttlePage() {
  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar />

      <main>
        <BusHeroBanner />

        <Container>
          <ErrorBoundary>
            <div className="-mt-10">
              <BusSearchForm />
            </div>
          </ErrorBoundary>

          <ErrorBoundary>
            <BusPromoSection />
          </ErrorBoundary>

          <ErrorBoundary>
            <ClaimCouponsSection />
          </ErrorBoundary>
        </Container>

        <ErrorBoundary>
          <BusInfoSection />
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}