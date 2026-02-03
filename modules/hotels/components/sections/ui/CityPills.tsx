'use client';

import React from 'react';

export function CityPills({
  items,
  active,
  onChange,
  className,
}: {
  items: string[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div className={`flex gap-2 overflow-x-auto ${className ?? ''}`} role="tablist" aria-label="City or country filter">
      {items.map((it) => {
        const isActive = it === active;
        return (
          <button
            key={it}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(it)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              isActive
                ? 'bg-sky-600 text-white'
                : 'bg-zinc-100 text-sky-600 hover:bg-zinc-200'
            }`}
          >
            {it}
          </button>
        );
      })}
    </div>
  );
}