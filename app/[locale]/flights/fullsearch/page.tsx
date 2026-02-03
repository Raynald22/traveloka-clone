import type { Metadata } from "next";
import { FlightsSearchPage } from "@/modules/flights/components/FlightSearchPage";

export const metadata: Metadata = {
  title: "Flight Search Results | Traveloka",
  description:
    "Compare flight prices and schedules. Find the best deals from top airlines for your journey.",
};

export default function Page() {
  return <FlightsSearchPage />;
}
