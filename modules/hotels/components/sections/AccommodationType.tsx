import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function AccommodationType() {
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
      id: "villa",
      label: "Villa",
      checked: selectedIds.has("villa"),
      onChange: (checked) => handleChange("villa", checked),
    },
    {
      id: "hotel",
      label: "Hotel",
      checked: selectedIds.has("hotel"),
      onChange: (checked) => handleChange("hotel", checked),
    },
    {
      id: "ryokan",
      label: "Ryokan",
      checked: selectedIds.has("ryokan"),
      onChange: (checked) => handleChange("ryokan", checked),
    },
    {
      id: "apartments",
      label: "Apartments",
      checked: selectedIds.has("apartments"),
      onChange: (checked) => handleChange("apartments", checked),
    },
    {
      id: "guesthouse",
      label: "Guesthouse",
      checked: selectedIds.has("guesthouse"),
      onChange: (checked) => handleChange("guesthouse", checked),
    },
    {
      id: "homestay",
      label: "Homestay",
      checked: selectedIds.has("homestay"),
      onChange: (checked) => handleChange("homestay", checked),
    },
    {
      id: "resort",
      label: "Resort",
      checked: selectedIds.has("resort"),
      onChange: (checked) => handleChange("resort", checked),
    },
    {
      id: "hostel",
      label: "Hostel",
      checked: selectedIds.has("hostel"),
      onChange: (checked) => handleChange("hostel", checked),
    },
    {
      id: "private-vacation-home",
      label: "Private Vacation Home",
      checked: selectedIds.has("private-vacation-home"),
      onChange: (checked) => handleChange("private-vacation-home", checked),
    },
    {
      id: "camping",
      label: "Camping",
      checked: selectedIds.has("camping"),
      onChange: (checked) => handleChange("camping", checked),
    },
  ];
  return (
    <FilterCard
      title="Accommodation Type"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
      isWhiteBg={true}
    />
  );
}
