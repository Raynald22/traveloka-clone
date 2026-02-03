"use client";

import { useState } from "react";
import { cn } from "@/shared/utils";

interface FilterSection {
  id: string;
  title: string;
  options: FilterOption[];
}

interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

interface FilterSidebarProps {
  boardingPoints?: FilterOption[];
  arrivalPoints?: FilterOption[];
  poNames?: FilterOption[];
  onFilterChange?: (filters: FilterState) => void;
  className?: string;
}

interface FilterState {
  boardingPoints: string[];
  arrivalPoints: string[];
  departureTime: string[];
  arrivalTime: string[];
  poNames: string[];
}

const DEPARTURE_TIME_OPTIONS: FilterOption[] = [
  { id: "morning", label: "Morning (00:00 - 06:00)" },
  { id: "day", label: "Day (06:00 - 12:00)" },
  { id: "afternoon", label: "Afternoon (12:00 - 18:00)" },
  { id: "night", label: "Night (18:00 - 24:00)" },
];

const ARRIVAL_TIME_OPTIONS: FilterOption[] = [
  { id: "morning", label: "Morning (00:00 - 06:00)" },
  { id: "day", label: "Day (06:00 - 12:00)" },
  { id: "afternoon", label: "Afternoon (12:00 - 18:00)" },
  { id: "night", label: "Night (18:00 - 24:00)" },
];

export function FilterSidebar({
  boardingPoints = [],
  arrivalPoints = [],
  poNames = [],
  onFilterChange,
  className,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    boardingPoint: true,
    arrivalPoint: true,
    departureTime: true,
    arrivalTime: true,
    poName: true,
  });

  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    boardingPoints: [],
    arrivalPoints: [],
    departureTime: [],
    arrivalTime: [],
    poNames: [],
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const handleCheckboxChange = (
    category: keyof FilterState,
    optionId: string,
    checked: boolean
  ) => {
    const newFilters = { ...selectedFilters };
    if (checked) {
      newFilters[category] = [...newFilters[category], optionId];
    } else {
      newFilters[category] = newFilters[category].filter((id) => id !== optionId);
    }
    setSelectedFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handleResetFilters = () => {
    const resetFilters: FilterState = {
      boardingPoints: [],
      arrivalPoints: [],
      departureTime: [],
      arrivalTime: [],
      poNames: [],
    };
    setSelectedFilters(resetFilters);
    onFilterChange?.(resetFilters);
  };

  return (
    <div className={cn("w-[252px] shrink-0 bg-white rounded-lg", className)}>
      {/* Header */}
      <div className="px-4 py-3.75 bg-[#F7F9FA]">
        <div className="flex items-center justify-between gap-3 mt-[0.5px]">
          <h3 className="text-base font-bold text-[#03121a]">Filter Results</h3>
          <button
            onClick={handleResetFilters}
            className="text-sm font-bold -mt-1 text-[#0194f3] hover:underline cursor-pointer"
          >
            Reset filter
          </button>
        </div>
        <p className="text-sm font-medium text-[#687176] mt-0.5">
          Showing results based on your categories
        </p>
      </div>

      {/* Filter Sections */}
      <div className="divide-y divide-[#f2f3f3]">
        {/* Select Boarding Point */}
        <FilterAccordion
          title="Select boarding point"
          isExpanded={expandedSections.boardingPoint}
          onToggle={() => toggleSection("boardingPoint")}
        >
          {boardingPoints.length > 0 ? (
            boardingPoints.map((option) => (
              <FilterCheckbox
                key={option.id}
                label={option.label}
                count={option.count}
                checked={selectedFilters.boardingPoints.includes(option.id)}
                onChange={(checked) =>
                  handleCheckboxChange("boardingPoints", option.id, checked)
                }
              />
            ))
          ) : (
            <p className="text-base text-[#687176] py-2">No boarding points available</p>
          )}
        </FilterAccordion>

        {/* Select Arrival Point */}
        <FilterAccordion
          title="Select arrival point"
          isExpanded={expandedSections.arrivalPoint}
          onToggle={() => toggleSection("arrivalPoint")}
        >
          {arrivalPoints.length > 0 ? (
            arrivalPoints.map((option) => (
              <FilterCheckbox
                key={option.id}
                label={option.label}
                count={option.count}
                checked={selectedFilters.arrivalPoints.includes(option.id)}
                onChange={(checked) =>
                  handleCheckboxChange("arrivalPoints", option.id, checked)
                }
              />
            ))
          ) : (
            <p className="text-base text-[#687176] py-2">No arrival points available</p>
          )}
        </FilterAccordion>

        {/* Departure Time */}
        <FilterAccordion
          title="Departure Time"
          isExpanded={expandedSections.departureTime}
          onToggle={() => toggleSection("departureTime")}
        >
          {DEPARTURE_TIME_OPTIONS.map((option) => (
            <FilterCheckbox
              key={option.id}
              label={option.label}
              checked={selectedFilters.departureTime.includes(option.id)}
              onChange={(checked) =>
                handleCheckboxChange("departureTime", option.id, checked)
              }
            />
          ))}
        </FilterAccordion>

        {/* Arrival Time */}
        <FilterAccordion
          title="Arrival Time"
          isExpanded={expandedSections.arrivalTime}
          onToggle={() => toggleSection("arrivalTime")}
        >
          {ARRIVAL_TIME_OPTIONS.map((option) => (
            <FilterCheckbox
              key={option.id}
              label={option.label}
              checked={selectedFilters.arrivalTime.includes(option.id)}
              onChange={(checked) =>
                handleCheckboxChange("arrivalTime", option.id, checked)
              }
            />
          ))}
        </FilterAccordion>

        {/* PO Name */}
        <FilterAccordion
          title="PO Name"
          isExpanded={expandedSections.poName}
          onToggle={() => toggleSection("poName")}
        >
          {poNames.length > 0 ? (
            poNames.map((option) => (
              <FilterCheckbox
                key={option.id}
                label={option.label}
                count={option.count}
                checked={selectedFilters.poNames.includes(option.id)}
                onChange={(checked) =>
                  handleCheckboxChange("poNames", option.id, checked)
                }
              />
            ))
          ) : (
            <p className="text-base text-[#687176] py-2">No operators available</p>
          )}
        </FilterAccordion>
      </div>
    </div>
  );
}

// Accordion component for filter sections
interface FilterAccordionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function FilterAccordion({
  title,
  isExpanded,
  onToggle,
  children,
}: FilterAccordionProps) {
  return (
    <div className="px-4 py-4">
      <div className="border-b border-[#f2f3f3] pb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between cursor-pointer"
      >
        <span className="text-base font-bold text-[#03121a]">{title}</span>
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn("transition-transform duration-200", isExpanded && "rotate-180")}
        >
          <path d="M5.49141 9.44856C5.77671 9.1852 6.21155 9.1851 6.49629 9.43684L6.55098 9.49055L12.0002 15.3939L17.4494 9.49055C17.7304 9.18638 18.2047 9.16767 18.509 9.44856C18.8132 9.72953 18.8319 10.2038 18.551 10.5081L12.551 17.0081C12.409 17.1618 12.2094 17.2493 12.0002 17.2493C11.791 17.2493 11.5914 17.1618 11.4494 17.0081L5.44942 10.5081L5.39962 10.4495C5.17126 10.1457 5.20621 9.71201 5.49141 9.44856Z" fill="#0194f3"></path>
        </svg>
      </button>
      </div>
      
      {isExpanded && <div className="mt-4">{children}</div>}
    </div>
  );
}

// Checkbox component for filter options
interface FilterCheckboxProps {
  label: string;
  count?: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function FilterCheckbox({ label, count, checked, onChange }: FilterCheckboxProps) {
  return (
    <label className="flex items-start cursor-pointer group mb-1 px-0.5">
      <div className="relative mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div
          className={cn(
            "w-5 h-5 rounded-md border flex items-center justify-center transition-colors pl-1.5",
            checked
              ? "bg-[#0194F3] border-[#0194F3]"
              : "bg-white border-[#687176]"
          )}
        >
          {checked && (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.5 12L10.5 16L18 8.5"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      </div>
      <span className="text-base font-medium text-[#03121a] flex-1 pl-3 leading-6">{label}</span>
    </label>
  );
}
