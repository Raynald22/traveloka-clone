import { useState, useMemo } from 'react';
import { POPULAR_ROUTES } from '../models/popularRoutes.data'; 

export function usePopularRoutes() {
  const [activeTab, setActiveTab] = useState('popularRoutes');

  const activeGroup = useMemo(
    () => POPULAR_ROUTES.find((group) => group.id === activeTab),
    [activeTab]
  );

  const tabs = useMemo(
    () =>
      POPULAR_ROUTES.map((group) => ({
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
