import { Check, ChevronDown } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react'
import TimeFilterDropdown from '../ui/TimeFilterDropdown';
import CheckboxFilterDropdown from '../ui/CheckboxFilterDropdown';
import { CLASSES, ORIGIN_STATIONS, SORT_OPTIONS, TRAINS } from '../../models/filter.data';
import RadioItem from '../ui/RadioItem';

type FilterButtonProps = {
  label: string;
  onClick: () => void;
  isActive: boolean;
  items?: string[];
  selectedItems: string[];
  onChange: (value: string[]) => void
};

const FilterButton = ({ label, onClick, isActive, items, selectedItems, onChange }: FilterButtonProps) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
  <div ref={ref} className="relative inline-block">
    <button
      onClick={onClick}
      className={`flex items-center gap-1 px-3 py-2 rounded-full bg-white text-[#0194F3] font-bold text-sm leading-4 cursor-pointer
        shadow-[0px_2px_5px_rgba(3,18,26,0.15)] ${isActive ? 'ring-4 ring-[rgba(1,148,243,0.5)]  shadow-[0px_2px_5px_rgba(3,18,26,0.15)]' : ''}
      `}
    >
      {label}
      <ChevronDown className="ml-1" size={16} />
    </button>

    {isActive && ( label.toLowerCase() === 'time' ? <TimeFilterDropdown /> : <CheckboxFilterDropdown items={items!} value={selectedItems} onChange={onChange} />)}
    </div>
  );
};


export default function FilterBar() {
  type FilterType = 'time' | 'class' | 'train' | 'station' | 'sort' | null;
  const [openFilter, setOpenFilter] = useState<FilterType>(null);
  const [selectedTime, setSelectedTime] = useState<string[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [selectedTrains, setSelectedTrains] = useState<string[]>([]);
  const [selectedStations, setSelectedStations] = useState<string[]>([]);
  const [selectedSort, setSelectedSort] = useState<string>('');

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current) return;

      if (!containerRef.current.contains(e.target as Node)) {
        setOpenFilter(null);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  return (
    <div ref={containerRef} className="w-full bg-white flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className="text-[#03121A] font-medium">Filter:</span>

        <FilterButton
          label="Time"
          onClick={() => setOpenFilter(openFilter === "time" ? null : "time")}
          isActive={openFilter === "time"}
          selectedItems={selectedTime}
          onChange={setSelectedTime}
        />
        <FilterButton
          label="Class"
          onClick={() => setOpenFilter(openFilter === "class" ? null : "class")}
          isActive={openFilter === "class"}
          items={CLASSES}
          selectedItems={selectedClasses}
          onChange={setSelectedClasses}
        />
        <FilterButton
          label="Train"
          onClick={() => setOpenFilter(openFilter === "train" ? null : "train")}
          isActive={openFilter === "train"}
          items={TRAINS}
          selectedItems={selectedTrains}
          onChange={setSelectedTrains}
        />
        <FilterButton
          label="Station"
          onClick={() =>
            setOpenFilter(openFilter === "station" ? null : "station")
          }
          isActive={openFilter === "station"}
          items={ORIGIN_STATIONS}
          selectedItems={selectedStations}
          onChange={setSelectedStations}
        />
      </div>

       <div ref={containerRef} className="relative inline-block">
      <button
        className={`flex items-center gap-1 px-4 py-2 rounded-full bg-white text-[#0194F3] font-bold text-sm leading-4 cursor-pointer
        shadow-[0px_2px_5px_rgba(3,18,26,0.15)] ${openFilter === "sort" ? "ring-4 ring-[rgba(1,148,243,0.5)]  shadow-[0px_2px_5px_rgba(3,18,26,0.15)]" : ""}`}
        onClick={() => setOpenFilter(openFilter === "sort" ? null : "sort")}
      >
        SORT
        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[#0194F3] text-white ml-1">
          <Check size={16} />
        </span>
      </button>

      {openFilter === "sort" && (
        <div className="absolute right-0 mt-2 min-w-[260px] min-h-[188px] rounded-md bg-white shadow-[0px_4px_10px_rgba(3,18,26,0.15)] pt-4 z-50">
          <h3 className="text-base font-bold text-[#03121a] px-4 leading-5">
            SORT BY
          </h3>

          <div className="px-4 py-3">
            {SORT_OPTIONS.map((item) => (
              <RadioItem
                  key={item}
                  label={item}
                  value={item}
                  selected={selectedSort}
                  onChange={setSelectedSort}
                  name="sort"
                />
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
