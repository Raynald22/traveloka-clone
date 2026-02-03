import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function RoomFacilities() {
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
      id: "air-conditioning",
      label: "Air Conditioning",
      checked: selectedIds.has("air-conditioning"),
      onChange: (checked) => handleChange("air-conditioning", checked),
    },
    {
      id: "non-smoking-room",
      label: "Non Smoking Room",
      checked: selectedIds.has("non-smoking-room"),
      onChange: (checked) => handleChange("non-smoking-room", checked),
    },
    {
      id: "refrigerator",
      label: "Refrigerator",
      checked: selectedIds.has("refrigerator"),
      onChange: (checked) => handleChange("refrigerator", checked),
    },
    {
      id: "kitchenette",
      label: "Kitchenette",
      checked: selectedIds.has("kitchenette"),
      onChange: (checked) => handleChange("kitchenette", checked),
    },
    {
      id: "family-room",
      label: "Family Room",
      checked: selectedIds.has("family-room"),
      onChange: (checked) => handleChange("family-room", checked),
    },
    {
      id: "heater",
      label: "Heater",
      checked: selectedIds.has("heater"),
      onChange: (checked) => handleChange("heater", checked),
    },
    {
      id: "hair-dryer",
      label: "Hair Dryer",
      checked: selectedIds.has("hair-dryer"),
      onChange: (checked) => handleChange("hair-dryer", checked),
    },
    {
      id: "connecting-room",
      label: "Connecting Room",
      checked: selectedIds.has("connecting-room"),
      onChange: (checked) => handleChange("connecting-room", checked),
    },
    {
      id: "bathub",
      label: "Bathub",
      checked: selectedIds.has("bathub"),
      onChange: (checked) => handleChange("bathub", checked),
    },
    {
      id: "baby-cribs",
      label: "Baby Cribs",
      checked: selectedIds.has("baby-cribs"),
      onChange: (checked) => handleChange("baby-cribs", checked),
    },
  ];
  return (
    <FilterCard
      title="Room Facilities"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
      isWhiteBg={true}
    />
  );
}
