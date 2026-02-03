import type { Metadata } from "next";
import { FlightsPage } from "@/modules/flights/components/FlightsPage";

export const metadata: Metadata = {
  title: "Cheap Flights & Airline Tickets | Traveloka Flight Promo, Schedule, & Booking Status",
  description:
    "Travel the world with our official airline partners. Don't Worry No Rugi, find best flight deals with easy reschedule, 100% refund guarantee, & complete payment options.",
  keywords: ["flight tickets", "cheap flights", "airline promos", "book flights", "traveloka flights"],
};

export default function Page() {
  return <FlightsPage />;
}
