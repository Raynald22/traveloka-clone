"use client";

import { useState, useCallback, type ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { Icon } from "@/shared/components/Icon";
import { Toast } from "@/shared/components/CopiedToast";
import Image from "next/image";

export interface CouponCardProps {
  /** Title of the coupon */
  title: string;
  /** Description or validity text */
  description: string;
  /** Coupon code to copy */
  code: string;
  /** Optional image URL for icon */
  image?: string;
  /** Optional tag badge text */
  tag?: string;
  /** Tag badge color variant */
  tagColor?: "blue" | "yellow";
  /** Show info button */
  showInfoButton?: boolean;
  /** Custom className */
  className?: string;
  /** Card width variant */
  width?: "default" | "wide";
}

const TAG_STYLES = {
  blue: "bg-[#D1F0FF] text-[#0194F3]",
  yellow: "bg-[#FFF3D6] text-[#CD6200]",
} as const;

export function CouponCard({
  title,
  description,
  code,
  image,
  tag,
  tagColor = "blue",
  showInfoButton = false,
  className,
  width = "default",
}: CouponCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCloseToast = useCallback(() => {
    setCopied(false);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {}
  };

  const hasTag = Boolean(tag);
  const hasImage = Boolean(image);

  return (
    <>
      <div
        className={cn(
          "relative shrink-0",
          hasTag && "pt-3",
          width === "wide" ? "w-120" : "w-100",
          className
        )}
      >
        {/* Tag Badge */}
        {hasTag && (
          <span
            className={cn(
              "absolute -top-0.5 right-3 z-10 rounded px-2 py-1 text-[10px] font-semibold",
              TAG_STYLES[tagColor]
            )}
          >
            {tag}
          </span>
        )}

        {/* Card Container */}
        <div className="relative h-38.25 w-full overflow-hidden rounded-lg bg-white shadow-[2px_2px_8px_2px_rgba(0,0,0,0.08)]">
          {/* TOP - Content */}
          <div className={cn("px-5 pt-4 pb-3", hasImage ? "" : "ml-2")}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                {/* Icon */}
                {hasImage && (
                  <div className="flex shrink-0 items-center justify-center w-8 h-8 rounded-full bg-[#F7F9FA]">
                    <Image
                      src={image!}
                      width={20}
                      height={20}
                      alt={title}
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold leading-5 text-[#1A1A1A]">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-4 text-[#8f8f8f]">
                    {description}
                  </p>
                </div>
              </div>

              {/* Info button */}
              {showInfoButton && (
                <button
                  type="button"
                  aria-label="Info"
                  className="shrink-0 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#D9D9D9] text-[#D9D9D9] transition hover:border-zinc-400 hover:text-zinc-400"
                >
                  <Icon name="info" className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Divider with notches */}
          <div className="absolute left-0 right-0 bottom-15 mb-2">
            {/* Left notch */}
            <div className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#EDEEEF]" />
            {/* Right notch */}
            <div className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#EDEEEF]" />
            {/* Dashed line */}
            <div className="border-t border-dashed border-[#D9D9D9]" />
          </div>

          {/* BOTTOM - Coupon Code */}
          <div className="absolute bottom-0 left-0 right-0 px-3 py-3">
            <div className="flex items-center rounded-lg bg-[#F7F9FA] h-9">
              <div className="flex items-center gap-2 pl-3 flex-1">
                <Icon name="copy" className="h-4 w-4 text-[#0194F3]" />
                <span className="text-xs font-bold text-[#687176]">
                  {code}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="h-8 rounded-full px-5 mr-1 text-xs leading-4 font-semibold transition-colors cursor-pointer bg-[#D1F0FF] text-[#024590] hover:bg-[#91D6FD]"
              >
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Toast notification */}
      <Toast show={copied} message="Coupon copied!" onClose={handleCloseToast} />
    </>
  );
}
