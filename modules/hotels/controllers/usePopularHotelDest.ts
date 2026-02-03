import { useState, useMemo } from "react";
import { POPULAR_GROUPS, DEFAULT_POPULAR_TAB } from "../models/popular.data";

export default function usePopularHotelDest() {
  const [activeTab, setActiveTab] = useState(DEFAULT_POPULAR_TAB);

  const activeGroup = useMemo(
    () => POPULAR_GROUPS.find((group) => group.id === activeTab),
    [activeTab]
  );

  const tabs = useMemo(
    () =>
      POPULAR_GROUPS.map((group) => ({
        id: group.id,
        label: group.title,
      })),
    []
  );

  return {
    activeTab,
    setActiveTab,
    activeGroup,
    tabs,
  };
}
