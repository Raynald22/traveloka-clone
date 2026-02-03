"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import CheapFlightsCard from "../panels/CheapFlightsCard";
import { useCheapFlightData } from "../../controllers/useCheapFlightData";
import { Container } from "@/shared/components/Container";

export default function CheapFlights() {
  const { data } = useCheapFlightData();

  return (
    <section className="bg-white pb-10">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            title="Tiket Pesawat Murah ke Destinasi Populer"
            subtitle="Temukan tiket pesawat internasional ke destinasi populer dunia."
          />

          <div className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
            {data.map((destination, idx) => (
              <CheapFlightsCard
                key={idx}
                country={destination.country}
                imageUrl={destination.imageUrl}
                flights={destination.flights}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
