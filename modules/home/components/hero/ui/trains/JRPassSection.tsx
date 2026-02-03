"use client";

import { useState } from "react";
import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils/cn";
import { JRPassCard } from "./JRPassCard";
import {
  JR_PASS_BENEFITS,
  REGIONAL_FILTERS,
  DELIVERY_FILTERS,
  REGIONAL_JR_PASSES,
  NATIONWIDE_JR_PASSES,
  OTHER_TRAIN_OPTIONS,
  POPULAR_JR_PASSES,
} from "@/shared/constant/jrPassData";

interface FilterButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
  variant?: "filled" | "outline";
}

function FilterButton({ label, isActive, onClick, variant = "filled" }: FilterButtonProps) {
  if (variant === "outline") {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-semibold transition",
          isActive
            ? "bg-[#FF6D70] text-white border border-[#FF6D70]"
            : "border border-[#FF6D70] bg-white text-[#FF6D70] hover:bg-[#FF6D70]/10"
        )}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-1.5 text-sm font-semibold transition",
        isActive
          ? "bg-[#FF6D70] text-white border border-[#FF6D70]"
          : "border border-[#FF6D70] bg-white text-[#FF6D70] hover:bg-[#FF6D70]/10"
      )}
    >
      {label}
    </button>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  showArrow?: boolean;
  variant?: "gray" | "white";
}

function SectionHeader({ title, subtitle, showArrow, variant = "gray" }: SectionHeaderProps) {
  const textColor = variant === "white" ? "text-white" : "text-[#434343]";
  const subtitleColor = variant === "white" ? "text-white/70" : "text-[#8f8f8f]";

  return (
    <div className="mb-4 flex items-start justify-between">
      <div>
        <h2 className={cn("text-2xl font-bold", textColor)}>{title}</h2>
        {subtitle && <p className={cn("mt-1 text-base", subtitleColor)}>{subtitle}</p>}
      </div>
      {showArrow && (
        <button type="button" className="mt-1 text-[#687176] hover:text-white">
          <Icon name="chevronRight" className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

function ProductCarousel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {children}
      </div>
    </div>
  );
}

export function JRPassSection() {
  const [regionalFilter, setRegionalFilter] = useState("tokyo");
  const [nationwideFilter, setNationwideFilter] = useState("pickup");
  const [popularFilter, setPopularFilter] = useState("pickup");

  return (
    <div className="space-y-10 pb-8">
      {/* JR Pass Header with Benefits */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-white">JR Pass</h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {JR_PASS_BENEFITS.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="flex h-4 w-4 items-center justify-center rounded-full bg-white">
                <Icon name="check" className="h-3 w-3 text-black" />
              </div>
              <span className="text-sm font-semibold text-white">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Regional JR Passes */}
      <div>
        <SectionHeader
          title="Regional JR Passes"
          subtitle="Find a JR Pass based on your destination region!"
          showArrow
        />
        <div className="mb-4 flex flex-wrap gap-2">
          {REGIONAL_FILTERS.map((filter) => (
            <FilterButton
              key={filter.key}
              label={filter.label}
              isActive={regionalFilter === filter.key}
              onClick={() => setRegionalFilter(filter.key)}
            />
          ))}
        </div>
        <ProductCarousel>
          {REGIONAL_JR_PASSES.map((pass) => (
            <JRPassCard key={pass.id} {...pass} />
          ))}
        </ProductCarousel>
      </div>

      {/* Nationwide JR Passes */}
      <div>
        <SectionHeader
          title="Nationwide JR Passes"
          subtitle="Get your JR Pass easily to travel across Japan"
          variant="white"
        />
        <div className="mb-4 flex flex-wrap gap-2">
          {DELIVERY_FILTERS.slice(0, 2).map((filter) => (
            <FilterButton
              key={filter.key}
              label={filter.label}
              isActive={nationwideFilter === filter.key}
              onClick={() => setNationwideFilter(filter.key)}
            />
          ))}
        </div>
        <ProductCarousel>
          {NATIONWIDE_JR_PASSES.map((pass) => (
            <JRPassCard key={pass.id} {...pass} />
          ))}
        </ProductCarousel>
        <div className="mt-4 text-center">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0194F3] hover:text-[#0194F3]/80"
          >
            See All
            <Icon name="chevronRight" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Other Train Options */}
      <div>
        <SectionHeader
          title="Other Train Options"
          subtitle="Easily book travel passes and transport cards"
          variant="white"
        />
        <ProductCarousel>
          {OTHER_TRAIN_OPTIONS.map((pass) => (
            <JRPassCard key={pass.id} {...pass} variant="white-card" />
          ))}
        </ProductCarousel>
        <div className="mt-4 text-center">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0194F3] hover:text-[#0194F3]/80"
          >
            See Other Trains
            <Icon name="chevronRight" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Popular JR Passes */}
      <div>
        <SectionHeader
          title="Popular JR Passes"
          subtitle="Find the JR Pass that meets your travel needs!"
          showArrow
          variant="white"
        />
        <div className="mb-4 flex flex-wrap gap-2">
          {DELIVERY_FILTERS.map((filter) => (
            <FilterButton
              key={filter.key}
              label={filter.label}
              isActive={popularFilter === filter.key}
              onClick={() => setPopularFilter(filter.key)}
              variant="outline"
            />
          ))}
        </div>
        <ProductCarousel>
          {POPULAR_JR_PASSES.map((pass) => (
            <JRPassCard key={pass.id} {...pass} />
          ))}
        </ProductCarousel>
      </div>
    </div>
  );
}
