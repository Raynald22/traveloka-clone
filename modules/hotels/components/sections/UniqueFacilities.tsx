import { useState } from "react";
import {
  FilterCard,
  FilterItem,
} from "@/modules/hotels/components/sections/ui/FilterCard";

export default function UniqueFacilities() {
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
      id: "shopping-area",
      label: "Shopping Area",
      checked: selectedIds.has("shopping-area"),
      onChange: (checked) => handleChange("shopping-area", checked),
    },
    {
      id: "entertainment-area",
      label: "Entertainment Area",
      checked: selectedIds.has("entertainment-area"),
      onChange: (checked) => handleChange("entertainment-area", checked),
    },
    {
      id: "bars-and-club",
      label: "Bars & Club",
      checked: selectedIds.has("bars-and-club"),
      onChange: (checked) => handleChange("bars-and-club", checked),
    },
    {
      id: "indoor-sports",
      label: "Indoor Sports",
      checked: selectedIds.has("indoor-sports"),
      onChange: (checked) => handleChange("indoor-sports", checked),
    },
    {
      id: "sports-court",
      label: "Sports Court",
      checked: selectedIds.has("sports-court"),
      onChange: (checked) => handleChange("sports-court", checked),
    },
    {
      id: "horse-riding",
      label: "Horse Riding",
      checked: selectedIds.has("horse-riding"),
      onChange: (checked) => handleChange("horse-riding", checked),
    },
    {
      id: "tennis",
      label: "Tennis",
      checked: selectedIds.has("tennis"),
      onChange: (checked) => handleChange("tennis", checked),
    },
    {
      id: "cycling",
      label: "Cycling",
      checked: selectedIds.has("cycling"),
      onChange: (checked) => handleChange("cycling", checked),
    },
    {
      id: "culinary-experience",
      label: "Culinary Experience",
      checked: selectedIds.has("culinary-experience"),
      onChange: (checked) => handleChange("culinary-experience", checked),
    },
    {
      id: "golf",
      label: "Golf",
      checked: selectedIds.has("golf"),
      onChange: (checked) => handleChange("golf", checked),
    },
    {
      id: "wellness-class",
      label: "Wellness Class",
      checked: selectedIds.has("wellness-class"),
      onChange: (checked) => handleChange("wellness-class", checked),
    },
    {
      id: "water-park-access",
      label: "Water Park Access",
      checked: selectedIds.has("water-park-access"),
      onChange: (checked) => handleChange("water-park-access", checked),
    },
    {
      id: "theme-park-access",
      label: "Theme Park Access",
      checked: selectedIds.has("theme-park-access"),
      onChange: (checked) => handleChange("theme-park-access", checked),
    },
    {
      id: "safari",
      label: "Safari",
      checked: selectedIds.has("safari"),
      onChange: (checked) => handleChange("safari", checked),
    },
    {
      id: "winery",
      label: "Winery",
      checked: selectedIds.has("winery"),
      onChange: (checked) => handleChange("winery", checked),
    },
    {
      id: "romantic-package",
      label: "Romantic Package",
      checked: selectedIds.has("romantic-package"),
      onChange: (checked) => handleChange("romantic-package", checked),
    },
    {
      id: "cruise-service",
      label: "Cruise Service",
      checked: selectedIds.has("cruise-service"),
      onChange: (checked) => handleChange("cruise-service", checked),
    },
  ];
  return (
    <FilterCard
      title="Unique Facilities"
      items={filterItems}
      defaultOpen={true}
      initialLimit={5}
      isWhiteBg={true}
    />
  );
}
