"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { Segmented } from "../widget/Segmented";

import { useEffect } from "react";
import PromoFlightCard from "../panels/PromoFlightsCard";
import { useFlightPromoData } from "../../controllers/useFlightPromoData";
import { FlightPromo } from "../../models/flightPromo.types";
import { useFlightsPromoController } from "../../controllers/useFlightsPromoController";
import { Container } from "@/shared/components/Container";

export default function PromoFlightsSection() {
  const {
    data,
    tripType,
    setTripType,
    routeType,
    setRouteType,
    selectRouteType,
  } = useFlightsPromoController();

  return (
    <section className="pt-[32px] pb-10 bg-[#f5fbff] mb-10">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl grid gap-5">
          <SectionHeader title="Find Cheap Flight Deals from Everywhere" />

          <Segmented
            value={tripType}
            onChange={setTripType}
            labels={["DOMESTIC", "INTERNATIONAL"]}
            onChangeSelect={selectRouteType}
            selectLabels={["Sekali Jalan", "Pulang Pergi"]}
            selectValue={routeType}
            variant="promo-flight"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
            {data.map((flight: FlightPromo) => (
              <PromoFlightCard
                key={flight.id}
                airline={flight.airline}
                route={flight.route}
                dateText={flight.date}
                price={flight.price}
                tripType={flight.routeType}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
