import type { Metadata } from "next";
import { HotelsPage } from "@/modules/hotels/components/HotelsPage";

export const metadata: Metadata = {
  title: "Book Cheap & Nearby Hotel with Exclusive Deals | Traveloka",
  description:
    "Discover budget-friendly hotel options with flexible payment methods and free cancellation. Book now stay now.",
  keywords: ["hotel booking", "cheap hotels", "hotel deals", "accommodation", "traveloka hotels"],
};

export default function Page() {
  return <HotelsPage />;
}