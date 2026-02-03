import type { Metadata } from "next";
import HotelsSearchPage from "@/modules/hotels/components/HotelsSearchPage";

export const metadata: Metadata = {
  title: "Hotel Search Results | Traveloka",
  description:
    "Compare hotel prices and amenities. Find the perfect accommodation for your stay.",
};

export default function Page() {
  return <HotelsSearchPage />;
}
