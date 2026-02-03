import type { Metadata } from "next";
import { TrainsPage } from "@/modules/trains/components/TrainsPage";

export const metadata: Metadata = {
  title: "Book Official KAI Train Tickets Promo Online - Traveloka",
  description:
    "Book Train Tickets promo online KAI tickets, complete schedules, and official partner of PT KAI. Easy and secure transaction with various payment options. Book your ticket now in Traveloka.",
  keywords: ["train tickets", "KAI", "Whoosh", "high-speed rail", "kereta api", "traveloka trains"],
};

export default function Page() {
  return <TrainsPage />;
}
