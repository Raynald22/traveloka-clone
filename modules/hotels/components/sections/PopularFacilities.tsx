import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function PopularFacilities() {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set([""])); //defaultnya unchecked semua makanya ""

  const handleChange = (id: string, checked: boolean) => {
    const next = new Set(selectedIds);
    if (checked) {
      next.add(id);
    } else {
      next.delete(id);
    }
    setSelectedIds(next);
  };

  const filterItems: FilterItem[] = [
    {
      id: "restaurant",
      label: "Restaurant",
      checked: selectedIds.has("restaurant"),
      onChange: (checked) => handleChange("restaurant", checked),
    },
    {
      id: "breakfast",
      label: "Breakfast Available",
      checked: selectedIds.has("breakfast"),
      onChange: (checked) => handleChange("breakfast", checked),
    },
    {
      id: "early-check-in",
      label: "Early Check-In",
      checked: selectedIds.has("early-check-in"),
      onChange: (checked) => handleChange("early-check-in", checked),
    },
    {
      id: "airport-transfer",
      label: "Airport Transfer",
      checked: selectedIds.has("airport-transfer"),
      onChange: (checked) => handleChange("airport-transfer", checked),
    },
    {
      id: "late-check-out",
      label: "Late Check-Out",
      checked: selectedIds.has("late-check-out"),
      onChange: (checked) => handleChange("late-check-out", checked),
    },
    {
      id: "pools",
      label: "Pools",
      checked: selectedIds.has("pools"),
      onChange: (checked) => handleChange("pools", checked),
    },
    {
      id: "24-hour-front-desk",
      label: "24 Hour Front Desk",
      checked: selectedIds.has("24-hour-front-desk"),
      onChange: (checked) => handleChange("24-hour-front-desk", checked),
    },
    {
      id: "parking",
      label: "Parking",
      checked: selectedIds.has("parking"),
      onChange: (checked) => handleChange("parking", checked),
    },
    {
      id: "smoking-area",
      label: "Smoking Area",
      checked: selectedIds.has("smoking-area"),
      onChange: (checked) => handleChange("smoking-area", checked),
    },
    {
      id: "front-desk",
      label: "Front Desk",
      checked: selectedIds.has("front-desk"),
      onChange: (checked) => handleChange("front-desk", checked),
    },
    {
      id: "accessibility",
      label: "Accessibility",
      checked: selectedIds.has("accessibility"),
      onChange: (checked) => handleChange("accessibility", checked),
    },
    {
      id: "elevator",
      label: "Elevator",
      checked: selectedIds.has("elevator"),
      onChange: (checked) => handleChange("elevator", checked),
    },
    {
      id: "laundry",
      label: "Laundry",
      checked: selectedIds.has("laundry"),
      onChange: (checked) => handleChange("laundry", checked),
    },
    {
      id: "fitness-center",
      label: "Fitness Center",
      checked: selectedIds.has("fitness-center"),
      onChange: (checked) => handleChange("fitness-center", checked),
    },
    {
      id: "luggage-storage",
      label: "Luggage Storage",
      checked: selectedIds.has("luggage-storage"),
      onChange: (checked) => handleChange("luggage-storage", checked),
    },
    {
      id: "room-service",
      label: "Room Service",
      checked: selectedIds.has("room-service"),
      onChange: (checked) => handleChange("room-service", checked),
    },
    {
      id: "multilingual-staff",
      label: "Multilingual Staff",
      checked: selectedIds.has("multilingual-staff"),
      onChange: (checked) => handleChange("multilingual-staff", checked),
    },
    {
      id: "meeting-facilities",
      label: "Meeting Facilities",
      checked: selectedIds.has("meeting-facilities"),
      onChange: (checked) => handleChange("meeting-facilities", checked),
    },
    {
      id: "spa-and-wellness",
      label: "Spa & Wellness",
      checked: selectedIds.has("spa-and-wellness"),
      onChange: (checked) => handleChange("spa-and-wellness", checked),
    },
    {
      id: "children-facility",
      label: "Children Facility",
      checked: selectedIds.has("children-facility"),
      onChange: (checked) => handleChange("children-facility", checked),
    },
    {
      id: "children-pool",
      label: "Children Pool",
      checked: selectedIds.has("children-pool"),
      onChange: (checked) => handleChange("children-pool", checked),
    },
    {
      id: "smoke-free",
      label: "Smoke Free",
      checked: selectedIds.has("smoke-free"),
      onChange: (checked) => handleChange("smoke-free", checked),
    },
    {
      id: "conference-room",
      label: "Conference Room",
      checked: selectedIds.has("conference-room"),
      onChange: (checked) => handleChange("conference-room", checked),
    },
    {
      id: "pets-allowed",
      label: "Pets Allowed",
      checked: selectedIds.has("pets-allowed"),
      onChange: (checked) => handleChange("pets-allowed", checked),
    },
    {
      id: "watersports",
      label: "Watersports",
      checked: selectedIds.has("watersports"),
      onChange: (checked) => handleChange("watersports", checked),
    },
    {
      id: "warm-water-pool",
      label: "Warm Water Pool",
      checked: selectedIds.has("warm-water-pool"),
      onChange: (checked) => handleChange("warm-water-pool", checked),
    },
    {
      id: "large-vehicle-parking",
      label: "Large Vehicle Parking",
      checked: selectedIds.has("large-vehicle-parking"),
      onChange: (checked) => handleChange("large-vehicle-parking", checked),
    },
    {
      id: "beach-access",
      label: "Beach Access",
      checked: selectedIds.has("beach-access"),
      onChange: (checked) => handleChange("beach-access", checked),
    },
    {
      id: "lockers",
      label: "Lockers",
      checked: selectedIds.has("lockers"),
      onChange: (checked) => handleChange("lockers", checked),
    },
  ];
  return (
    <FilterCard
      title="Popular Facilities"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
      isWhiteBg={true}
    />
  );
}
