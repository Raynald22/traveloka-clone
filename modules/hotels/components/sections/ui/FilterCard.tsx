"use client";

import { useState } from "react";
import clsx from "clsx";
import { Icon } from "@/shared/components/Icon";

export interface FilterItem {
  id: string;
  label: React.ReactNode;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

interface FilterCardProps {
  title: string;
  items: FilterItem[];
  defaultOpen?: boolean;
  className?: string;
  initialLimit?: number;
  isWhiteBg?: boolean;
}

export function FilterCard({
  title,
  items,
  defaultOpen = true,
  className,
  initialLimit,
  isWhiteBg = false,
}: FilterCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleItems =
    initialLimit && !isExpanded ? items.slice(0, initialLimit) : items;

  const showToggle = initialLimit && items.length > initialLimit;

  return (
    <div
      className={clsx(
        "flex flex-col relative rounded-[10px] border-2",
        isWhiteBg ? "bg-white border-white" : "bg-[#ECF8FF] border-[#ECF8FF]",
        className,
      )}
    >
      {/* Title Header */}
      <div
        className={clsx(
          "flex flex-col overflow-hidden px-4 py-2 gap-y-1 cursor-pointer",
          isWhiteBg ? "bg-white" : "bg-[#ECF8FF]",
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-row items-center justify-between gap-x-4">
          <span className="inline max-w-full overflow-hidden truncate text-left text-black font-bold text-sm leading-5">
            {title}
          </span>
          <div
            className={clsx(
              "flex flex-col items-center justify-center rounded-full select-none cursor-pointer transition-transform duration-300 w-6 h-6 touch-manipulation",
              isWhiteBg ? "bg-[#d1f0ff]" : "bg-white",
              isOpen && "rotate-180",
            )}
          >
            <span className="sr-only">Toggle</span>
            <div className="flex flex-1 items-center justify-center opacity-100">
              <div className="flex items-center text-sm">
                <Icon
                  name="chevronDown"
                  className="w-4 h-4 text-[#235d9f] fill-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={clsx(
          "flex flex-col overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-[550px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col items-stretch relative z-0 box-border rounded-[10px] px-4 pt-3 pb-4 bg-white">
          {/* Items List */}
          <div className="flex flex-col items-start relative z-0 gap-y-2">
            {visibleItems.map((item) => (
              <div key={item.id} className="flex flex-col relative w-full">
                <div className="flex flex-col relative select-none cursor-pointer touch-manipulation transition-opacity duration-0">
                  <div className="group/item flex items-center relative select-none cursor-pointer">
                    {/* Checkbox */}
                    <div className="flex flex-col relative select-none cursor-pointer self-start mr-3">
                      <div className="flex items-center flex-row self-start relative select-none cursor-pointer touch-manipulation opacity-100">
                        <label className="flex items-center cursor-pointer relative">
                          <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={item.checked}
                            onChange={(e) => item.onChange?.(e.target.checked)}
                            disabled={item.disabled}
                          />
                          <div
                            className={clsx(
                              "flex items-center justify-center w-4 h-4 m-[2px] bg-white border border-[#687176] rounded transition-all duration-200",
                              "text-[#CDD0D1] peer-checked:bg-[#0194f3] peer-checked:border-[#0194f3] peer-checked:text-white",
                            )}
                          >
                            <Icon
                              name="check"
                              className="w-3.5 h-3.5 text-current transition-colors duration-200"
                            />
                          </div>
                        </label>
                      </div>
                    </div>
                    {/* Label */}
                    <div className="flex flex-col flex-1 relative cursor-pointer">
                      {typeof item.label === "string" ? (
                        <div className="relative whitespace-pre-wrap break-words overflow-hidden text-ellipsis line-clamp-2">
                          <span className="cursor-pointer font-medium text-sm leading-5 break-words">
                            {item.label}
                          </span>
                        </div>
                      ) : (
                        item.label
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* See All Button */}
          {showToggle && (
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="cursor-pointer mt-3 self-start rounded-md font-bold text-sm leading-[16px] text-[#0194f3] text-center hover:text-[#0264C8] transition-colors duration-200"
            >
              {isExpanded ? "See Less" : "See All"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
