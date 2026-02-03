"use client";

import { Container } from "@/shared/components/Container";
import { FlightsSearchForm } from "../panels/FlightsSearchForm";
import { SearchFormBackground } from "../widget/SearchFormBackground";

export function FlightsSearchSection() {

  return (
    <section className="relative pt-25 pb-15">
      <SearchFormBackground />

      <Container variant="flight-page">
        <div className="relative z-10 pb-10 md:pt-30 md:pb-2">
          <div className="bg-gradient-to-br from-black/50 to-70% to-transparent rounded-[20px]">
            <h1 className="text-white text-xl md:text-2xl font-semibold pt-[16px] px-[24px]">
              Find Cheap Flight Here Now!
            </h1>

            <FlightsSearchForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
