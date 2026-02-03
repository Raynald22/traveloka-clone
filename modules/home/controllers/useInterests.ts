import { useState, useMemo } from 'react';
import { INTEREST_GROUPS, DEFAULT_INTEREST_TAB } from '../models/interests.data';
import { InterestGroup } from '../models/interests.types';

/**
 * Hook buat manage interests section
 * Handle tab switching dan return data group yang aktif
 */
export function useInterests() {
  // State buat tab yang lagi aktif
  const [activeTab, setActiveTab] = useState(DEFAULT_INTEREST_TAB);

  // Cari group yang sesuai dengan tab aktif
  const activeGroup = useMemo(
    () => INTEREST_GROUPS.find((group) => group.id === activeTab),
    [activeTab]
  );

  // Transform group data jadi format tabs
  const tabs = useMemo(
    () =>
      INTEREST_GROUPS.map((group) => ({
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
