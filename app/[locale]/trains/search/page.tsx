import type { Metadata } from "next";
import TrainSearchPage from "@/modules/trains/components/TrainSearchPage";

export const metadata: Metadata = {
  title: "Train Search Results | Traveloka",
  description:
    "Compare train schedules and prices. Find the best train tickets for your journey.",
};

export default function Page() {
  return <TrainSearchPage />;
}
