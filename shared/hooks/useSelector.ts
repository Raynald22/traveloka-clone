import { useState, useMemo, useCallback } from "react";

// Item yang bisa dipilih harus punya id, code, sama name
export interface SelectableItem {
  id: string;
  code: string;
  name: string;
  [key: string]: any;
}

interface UseSelectorOptions<T extends SelectableItem> {
  items: T[];
  filterFunction?: (item: T, query: string) => boolean;
  onSelect?: (item: T) => void;
}

interface UseSelectorReturn<T extends SelectableItem> {
  showDropdown: boolean;
  setShowDropdown: (show: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredItems: T[];
  handleSelect: (item: T) => void;
}

/**
 * Hook buat handle logic selector dropdown - search, filter, pilih item, dll.
 * Jadi komponen UI-nya tinggal fokus ke tampilan aja, logic ada di sini semua.
 *
 * Contoh pake:
 * const { filteredItems, handleSelect } = useSelector({
 *   items: airports,
 *   filterFunction: (item, query) => item.name.includes(query),
 *   onSelect: setSelectedAirport,
 * });
 */
export function useSelector<T extends SelectableItem>({
  items,
  filterFunction,
  onSelect,
}: UseSelectorOptions<T>): UseSelectorReturn<T> {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Kalo gak ada custom filter function, pake yang default aja
  const defaultFilter = useCallback((item: T, query: string): boolean => {
    const q = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
    );
  }, []);

  // Filter items berdasarkan apa yang diketik user - pake useMemo biar efisien
  const filteredItems = useMemo(() => {
    if (searchQuery === "") return items;

    const filter = filterFunction || defaultFilter;
    return items.filter((item) => filter(item, searchQuery));
  }, [searchQuery, items, filterFunction, defaultFilter]);

  // Pas user pilih item, panggil callback terus tutup dropdown
  const handleSelect = useCallback(
    (item: T) => {
      onSelect?.(item);
      setShowDropdown(false);
      setSearchQuery("");
    },
    [onSelect]
  );

  return {
    showDropdown,
    setShowDropdown,
    searchQuery,
    setSearchQuery,
    filteredItems,
    handleSelect,
  };
}
