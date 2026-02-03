import type { Metadata } from "next";
import { BusAndShuttlePage } from "@/modules/bus-and-shuttle/components/BusAndShuttlePage";

export const metadata: Metadata = {
  title: "Book Bus Tickets Online & Travel Booking at Traveloka",
  description:
    "Easy booking bus or travel tickets online via Traveloka. From finding bus routes, bus promo, schedules, boarding points, facilities all in one platform.",
  keywords: ["bus tickets", "shuttle tickets", "bus booking", "travel bus", "traveloka bus"],
};

export default function Page() {
  return <BusAndShuttlePage />;
}