"use client";

import { useState, useRef, useMemo, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import { cn } from "@/shared/utils/cn";

/**
 * Base interface untuk selectable items
 */
export interface SelectableItem {
  id: string;
  code: string;
  name: string;
  [key: string]: any; // Allow additional properties
}

/**
 * Props untuk BaseSelector component
 */
interface BaseSelectorProps<T extends SelectableItem> {
  value: T | null;
  onChange: (item: T) => void;
  items: T[];
  placeholder?: string;
  icon?: IconName;
  iconUrl?: string; // Custom image URL for icon
  iconClassName?: string;
  iconStyle?: React.CSSProperties;
  flipIcon?: boolean; // Flip icon horizontally
  className?: string;
  searchPlaceholder?: string;
  showDivider?: boolean;
  sectionHeader?: string;
  // Custom render functions
  renderItem?: (item: T) => ReactNode;
  renderSelectedValue?: (item: T) => ReactNode;
  // Custom filter function
  filterFunction?: (item: T, query: string) => boolean;
}

/**
 * Generic selector component dengan search functionality
 * Reusable untuk Airport, Station, Location, dll
 */
export function BaseSelector<T extends SelectableItem>({
  value,
  onChange,
  items,
  placeholder = "Select item",
  icon = "search",
  iconUrl,
  iconClassName,
  iconStyle,
  flipIcon = false,
  className,
  searchPlaceholder = "Search...",
  showDivider = false,
  sectionHeader,
  renderItem,
  renderSelectedValue,
  filterFunction,
}: BaseSelectorProps<T>) {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Tutup dropdown kalo klik diluar
  useClickOutside(containerRef, () => {
    setShowDropdown(false);
    setSearchQuery("");
  }, showDropdown);

  const handleSelect = (item: T) => {
    onChange(item);
    setShowDropdown(false);
    setSearchQuery("");
  };

  // Default filter function
  const defaultFilter = (item: T, query: string): boolean => {
    const q = query.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
    );
  };

  // Filter items berdasarkan search query - optimized dengan useMemo
  const filteredItems = useMemo(() => {
    if (searchQuery === "") return items;

    const filter = filterFunction || defaultFilter;
    return items.filter((item) => filter(item, searchQuery));
  }, [searchQuery, items]);

  // Default render selected value
  const defaultRenderSelectedValue = (item: T) => (
    <div className="text-sm font-semibold text-zinc-900 truncate">
      {item.code} - {item.name}
    </div>
  );

  // Default render item in dropdown
  const defaultRenderItem = (item: T) => (
    <>
      <div className="font-semibold text-zinc-900">{item.name}</div>
      <div className="text-xs text-zinc-500">{item.code}</div>
    </>
  );

  return (
    <div ref={containerRef} className={cn("relative flex-1 min-w-0", className?.includes("h-") && "h-full")}>
      {/* Input Field */}
      <div
        className={cn(
          "flex items-center cursor-pointer hover:bg-zinc-50 transition",
          className?.includes("h-") ? "h-full" : "h-14",
          showDivider ? "pl-1 pr-3 gap-1" : "px-3 gap-2",
          className
        )}
        onClick={() => setShowDropdown(true)}
      >
        {iconUrl ? (
          <img
            src={iconUrl}
            alt=""
            className={iconClassName || "h-5 w-5 shrink-0"}
            style={{ ...iconStyle, ...(flipIcon && { transform: "scaleX(-1)" }) }}
          />
        ) : (
          <Icon name={icon} className={iconClassName || "h-5 w-5 text-[#0194F3] shrink-0"} style={{ ...iconStyle, ...(flipIcon && { transform: "scaleX(-1)" }) }} />
        )}
        {showDivider && <div className="w-px h-8 bg-[#b4b4b4] shrink-0 mr-0.5" />}
        <div className="flex-1 min-w-0 flex items-center">
          {value ? (
            renderSelectedValue
              ? renderSelectedValue(value)
              : defaultRenderSelectedValue(value)
          ) : (
            <div className="text-sm font-medium text-zinc-400 truncate">
              {placeholder}
            </div>
          )}
        </div>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          className="absolute top-full left-0 w-full mt-1 bg-white rounded-lg shadow-2xl border border-zinc-200 z-[9999]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="p-3 border-b border-zinc-100">
            <div className="relative">
              <Icon
                name="search"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-10 pr-4 py-2 text-sm border border-zinc-200 rounded-lg focus:outline-none focus:border-[#0194F3]"
                autoFocus
              />
            </div>
          </div>

          {/* Items List */}
          <div className="max-h-80 overflow-y-auto">
            {/* Section Header */}
            {sectionHeader && filteredItems.length > 0 && (
              <div className="px-4 py-2 text-sm font-bold text-zinc-900 border-b border-zinc-100">
                {sectionHeader}
              </div>
            )}
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="w-full px-4 py-3 text-left hover:bg-zinc-50 transition border-b border-zinc-50 last:border-0"
                >
                  {renderItem ? renderItem(item) : defaultRenderItem(item)}
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-sm text-zinc-500">
                No results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
