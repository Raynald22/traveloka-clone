"use client";

import usePopularHotelDest from "../../controllers/usePopularHotelDest";
import { Tabs } from "@/shared/components/Tabs";
import PopularLinks from "./ui/PopularLinks";

export default function PopularHotelsDestination() {
  const { activeTab, setActiveTab, activeGroup, tabs } = usePopularHotelDest();
  return (
    <section className="space-y-6">
      <h2 className="text-center text-2xl font-bold">
        Other Popular Hotels & Destinations
      </h2>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab}>
        {activeGroup && <PopularLinks items={activeGroup.items} />}
      </Tabs>
    </section>
  );
}
