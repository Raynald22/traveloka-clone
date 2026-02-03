import type { Metadata } from "next";
import { HomePage } from "@/modules/home/components/HomePage";

export const metadata: Metadata = {
  title: "Traveloka - Discounts up to 50% Flights, Hotels & Activities",
  description:
    "Save big with Traveloka promo up to 50% off for flight tickets, hotel, buses, trains & attractions. Book now and travel smart!",
  keywords: ["traveloka", "flights", "hotels", "trains", "bus", "travel", "booking", "discount"],
};

export default function Page() {
  return <HomePage />;
}
