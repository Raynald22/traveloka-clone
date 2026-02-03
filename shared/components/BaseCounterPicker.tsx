"use client";

import { useMemo, useRef, ReactNode, useState, useEffect } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { useCounter, type CounterConstraint } from "@/shared/hooks/useCounter";
import { useClickOutside } from "@/shared/hooks/useClickOutside";
import Image from "next/image";
import infantWarningIcon from "@/assets/icons/warning-infant-child-icon.png";
import { size } from "zod";
/**
 * Counter field configuration
 */
export interface CounterField<T> {
  key: keyof T;
  label: string;
  description?: string;
  icon?: ReactNode;
  min?: number;
  max?: number;
}

/**
 * Props untuk BaseCounterPicker component
 */
export interface BaseCounterPickerProps<T extends Record<string, number>> {
  value: T;
  onChange: (value: T) => void;
  fields: CounterField<T>[];
  variant?: "pill" | "inline" | "modal" | "flight-inline";
  className?: string;
  hideFields?: (keyof T)[];
  renderTrigger?: (value: T, isOpen: boolean, onClick: () => void) => ReactNode;
  formatValue?: (value: T) => string;
  title?: string;
  doneButtonText?: string;
  showChildWarning?: boolean;  // penyesuaian untuk hotel
  onLimitReached?: () => void; // pengesuaian untuk hotel
}

/**
 * Generic counter picker component untuk passengers, guests, rooms, dll
 * Uses useCounter hook untuk logic separation
 *
 * @example
 * ```tsx
 * <BaseCounterPicker<Passenger>
 *   value={passengers}
 *   onChange={setPassengers}
 *   fields={[
 *     { key: "adults", label: "Adults", min: 1 },
 *     { key: "children", label: "Children", min: 0 }
 *   ]}
 *   variant="pill"
 * />
 * ```
 */
export function BaseCounterPicker<T extends Record<string, number>>({
  value,
  onChange,
  fields,
  variant = "pill",
  className,
  hideFields = [],
  renderTrigger,
  formatValue,
  title = "Select Count",
  doneButtonText = "Done",
  showChildWarning = true,
  onLimitReached,
}: BaseCounterPickerProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Build constraints from fields
  const constraints = useMemo(() => {
    const result: Record<keyof T, CounterConstraint> = {} as any;
    fields.forEach((field) => {
      result[field.key] = {
        min: field.min ?? 0,
        max: field.max,
      };
    });
    return result;
  }, [fields]);

  // Use counter hook
  const counter = useCounter({
    initialValue: value,
    constraints,
    onChange,
  });

  // Close picker when clicking outside
  useClickOutside(pickerRef, () => setIsOpen(false), isOpen);

  // Check if infant > adult and show toast
  const infantCount = counter.value["infants" as keyof T] as number;
  const adultCount = counter.value["adults" as keyof T] as number;
  const hasInfantWarning = infantCount > adultCount && infantCount > 0;

  useEffect(() => {
    if (hasInfantWarning) {
      const hideTimer = setTimeout(() => {
        setShowToast(false);
      }, 2500); // 2.5 seconds

      return () => {
        clearTimeout(hideTimer);
      };
    }
  }, [hasInfantWarning]);

  // Update toast visibility when warning condition changes
  useEffect(() => {
    setShowToast(hasInfantWarning);
  }, [hasInfantWarning]);

  /**
   * Handle done button click
   */
  const handleDone = () => {
    counter.commit();
    setIsOpen(false);
  };

  /**
   * Default format value function
   */
  const defaultFormatValue = (val: T): string => {
    const visibleFields = fields.filter((f) => !hideFields.includes(f.key));
    const parts = visibleFields
      .filter((field) => val[field.key] > 0)
      .map((field) => `${val[field.key]} ${field.label}`);
    return parts.length > 0 ? parts.join(", ") : "Select count";
  };

  const formattedValue = formatValue
    ? formatValue(value)
    : defaultFormatValue(value);

  /**
   * Render counter row
   */
  const renderCounterRow = (field: CounterField<T>) => {
    // Skip hidden fields
    if (hideFields.includes(field.key)) {
      return null;
    }

    const currentValue = counter.value[field.key];
    const constraint = constraints[field.key];
    const canDecrement = currentValue > constraint.min;

    // Special logic for infants: can exceed adults by 1 (to trigger warning)
    const isInfantField = String(field.key) === "infants";
    const infantCanIncrement = isInfantField
      ? currentValue <= (counter.value["adults" as keyof T] as number)
      : true;

    const canIncrement =
      infantCanIncrement &&
      (constraint.max === undefined || currentValue < constraint.max);

    return (
      <div
        key={String(field.key)}
        className={cn(
          "flex items-center justify-between ",
          variant === "flight-inline"
            ? "py-2 first:py-0"
            : "border-b border-zinc-100 last:border-0"
        )}
      >
        <div className="flex items-center gap-3">
          {field.icon && (<div className={cn("text-[#0194F3]", variant === "flight-inline" && "text-black")}>{field.icon}</div>)}
          <div>
            <div className="text-base leading-6 font-medium text-zinc-900">
              {field.label}
            </div>
            {field.description && (
              <div className="text-[12px] leading-[18px] text-zinc-500">
                {field.description}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 h-10">
          <button
            type="button"
            onClick={() => {
              if (!canDecrement) {
                onLimitReached?.();
                return;
              }
              counter.decrement(field.key);
            }}
            disabled={!canDecrement && !onLimitReached}
            className={cn(
              "flex items-center justify-center w-8 h-8 rounded bg-[#F7F9FA] border border-transparent transition",
              canDecrement
                ? "text-[#0194F3] hover:border-[#0194F3]"
                : "text-[#707A7F] cursor-not-allowed",
              variant === "flight-inline" &&
                "rounded-full bg-[#D1F0FF] text-[#0194F3] cursor-pointer hover:border-[#0194F3]"
            )}
          >
            <svg className="w-3 h-3" viewBox="0 0 12 2" fill="none">
              <path
                d="M0 1H12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <div className="border-b-1 border-black/8 min-w-[57.7px] text-center">
            <span
              className={cn(
                "text-base font-normal text-zinc-900",
                variant === "flight-inline" &&
                  "py-[8px] border-b border-[#CDD0D1]  font-semibold"
              )}
            >
              {currentValue}
            </span>
          </div>
          
          <button
            type="button"
            onClick={() => {
              if (!canIncrement) {
                onLimitReached?.();
                return;
              }
              counter.increment(field.key);
            }}
            disabled={!canIncrement && !onLimitReached}
            className={cn(
              "flex items-center justify-center w-8 h-8 rounded bg-[#F7F9FA] border border-transparent transition",
              canIncrement
                ? "text-[#0194F3] hover:border-[#0194F3]"
                : "text-[#707A7F] cursor-not-allowed",
              variant === "flight-inline" && "rounded-full  bg-[#D1F0FF] cursor-pointer"
            )}
          >
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 0V12M0 6H12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  /**
   * Default trigger button
   */
  const defaultTrigger = (val: T, open: boolean, onClick: () => void) => {
    // Check if className overrides are present
    const hasCustomBg = className?.includes("bg-");
    const hasCustomBorder = className?.includes("border-");
    const hasCustomRounded = className?.includes("rounded-");
    const hasCustomHeight = className?.includes("h-");
    const hasCustomPadding =
      className?.includes("p-") || className?.includes("px-");
    const hasCustomHover = className?.includes("hover:");

    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          variant === "pill"
            ? "flex items-center gap-2 border backdrop-blur-sm"
            : "flex w-full items-center gap-3 text-sm font-semibold transition backdrop-blur-sm",
          variant === "pill" && !hasCustomHeight && "h-11",
          variant === "pill" && !hasCustomRounded && "rounded-full",
          variant === "pill" && !hasCustomBg && "bg-white/10",
          variant === "pill" && !hasCustomBorder && "border-white/20",
          variant === "pill" && !hasCustomPadding && "px-4 py-2",
          variant === "pill" && !hasCustomHover && "hover:bg-white/20",
          variant !== "pill" && !hasCustomHeight && "h-[35px]",
          variant !== "pill" && !hasCustomRounded && "rounded",
          variant !== "pill" && !hasCustomBg && "bg-white/10",
          variant !== "pill" && !hasCustomBorder && "border border-white/20",
          variant !== "pill" && !hasCustomPadding && "px-4",
          variant !== "pill" && !hasCustomHover && "hover:bg-white/20",
          variant === "flight-inline" && "gap-0 px-0",
          className
        )}
      >
        <Icon
          name="user"
          className={cn(
            "shrink-0",
            variant === "pill" ? "h-4 w-4 text-white" : "h-5 w-5 text-white",
            variant === "flight-inline" && "text-[#0071ce]"
          )}
          size={Number(cn(variant === "flight-inline" ? 16 : 24))}
        />
        <span
          className={cn(
            "whitespace-nowrap",
            variant === "pill"
              ? "text-sm font-medium text-white"
              : "flex-1 text-left text-sm font-medium text-white",
            variant === "flight-inline" &&
              "text-[#0071ce] text-xs truncate max-w-[185px] pl-1"
          )}
        >
          {formattedValue}
        </span>
        <Icon
          name="chevronDown"
          className={cn(
            variant === "pill"
              ? "h-4 w-4 text-white"
              : "h-4 w-4 text-zinc-500 ml-auto",
            variant === "flight-inline" && "text-[#0071ce] ml-0"
          )}
        />
      </button>
    );
  };

  return (
    <div
      className={cn("relative", variant === "flight-inline" && "w-60")}
      ref={pickerRef}
    >
      {/* Trigger Button */}
      {renderTrigger
        ? renderTrigger(value, isOpen, () => setIsOpen(!isOpen))
        : defaultTrigger(value, isOpen, () => setIsOpen(!isOpen))}

      {/* Toast Notification - positioned above dropdown */}
      {showToast && isOpen && variant !== "pill" && (
        <div className="absolute bottom-full left-0 right-0 mb-2 z-[10001]">
          <div className="bg-black text-white px-5 py-3 rounded-lg shadow-lg text-sm font-medium text-center animate-fadeIn">
            Number of infant passengers can&apos;t be more than adult
            passengers.
          </div>
        </div>
      )}

      {/* Dropdown Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className={cn(
              variant === "pill"
                ? "fixed inset-0 bg-black/30 z-9998"
                : "fixed inset-0 z-40"
            )}
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div
            className={cn(
              "bg-white rounded-2xl shadow-2xl border border-zinc-200 z-9999",
              variant === "pill"
                ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md p-6"
                : "absolute top-full left-0 mt-2 w-full min-w-[300px] max-w-[90vw] md:max-w-none z-50 rounded-lg p-4",
              variant === "flight-inline" && "absolute top-full overflow-hidden flex flex-col w-[320px] right-0 p-[16px]"
              
            )}
          >
            {/* {variant !== "flight-inline" && (
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] leading-[28px] font-medium text-[rgb(104,113,118)]">
                  {title}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-400 hover:text-zinc-600 transition"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            )} */}

            {/* Counter Rows */}
            <div>{fields.map((field) => renderCounterRow(field))}</div>

            {/* Warning Messages */}
            {variant !== "pill" && (
              <>
                {/* Warning: Child or Infant > 0 */}
                {((showChildWarning && (counter.value["children" as keyof T] as number) > 0) ||
                  (counter.value["infants" as keyof T] as number) > 0) && (
                  <div className="mt-3 bg-[#FEF9E6] rounded-lg p-3 flex gap-3">
                    <div className="flex-shrink-0">
                      <Image
                        src={infantWarningIcon}
                        alt="Warning"
                        width={60}
                        height={60}
                        className="w-[60px] h-[60px]"
                      />
                    </div>
                    <div className="flex-1 text-xs leading-[18px] text-zinc-700">
                      <p>
                        Prices vary by age group. In the search results,
                        we&apos;ll show the{" "}
                        <span className="font-semibold">average price/pax</span>{" "}
                        (total price ÷ total passengers).
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Done Button */}
            <div className={cn("pt-4 flex justify-end", variant === "flight-inline" && "justify-end")}>
              
              <Button
                variant="primary"
                className={cn("w-full h-10 text-base font-semibold", variant === "flight-inline" && "w-[120px] rounded-full bg-[#D1F0FF] text-[#024590] cursor-pointer")}
                onClick={handleDone}
              >
                {doneButtonText}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
