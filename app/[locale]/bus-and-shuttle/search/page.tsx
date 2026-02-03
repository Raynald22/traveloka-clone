import type { Metadata } from "next";
import { BusSearchResultsPage } from "@/modules/bus-and-shuttle/detail-bus-and-shuttle/BusSearchResultsPage";

export const metadata: Metadata = {
  title: "Bus & Travel Search Results | Traveloka",
  description:
    "Compare bus and travel schedules and prices. Find the best tickets for your journey.",
};

export default function Page() {
  return <BusSearchResultsPage />;
}
