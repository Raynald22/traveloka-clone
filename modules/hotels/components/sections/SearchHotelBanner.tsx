"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/shared/components/Icon";

export default function SearchHotelBanner() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev === 0 ? 1 : 0));
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev === 0 ? 1 : 0));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <div
      className="relative flex flex-col items-stretch shrink-0 min-w-0 rounded-[10px] min-h-[48px] max-h-[72px] group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* banner image */}
      <div className="flex-1 overflow-x-hidden rounded-[10px]">
        <div
          className="flex flex-row h-full will-change-transform"
          style={{
            transform: `translate(-${index * 100}%, 0px)`,
            transition: "transform 0.35s cubic-bezier(0.15, 0.3, 0.25, 1)",
          }}
        >
          {/* slide 1: coupon */}
          <div
            aria-hidden={index !== 0}
            data-swipeable="true"
            className="w-full shrink-0 overflow-auto antialiased"
            style={{ direction: "ltr" }}
          >
            <div className="relative flex items-center gap-x-2 shrink-0 min-w-0 h-full px-4 py-2 pr-[47px] bg-[#f7fcde] bg-center bg-cover">
              <Image
                src="https://ik.imagekit.io/tvlk/image/imageResource/2025/12/19/1766137848179-63272ea9e6c1a622c984aa18365acf71.png"
                alt=""
                width={32}
                height={32}
                loading="lazy"
                decoding="async"
                className="object-fill object-center"
              />
              <div className="relative flex flex-col flex-1 items-stretch min-w-0 min-h-0">
                <div className="line-clamp-3 text-sm font-semibold leading-5 break-words">
                  Get 10% off up to Rp100.000 on your first booking. Use coupon
                  code “JALANYUK” on the app.{" "}
                  <a
                    href="https://www.traveloka.com/en-id/download-app"
                    target="_blank" //membuka link di tab baru, kalau mau dihalaman yang sama, pakai target="_self" atau hapus properti target karna defaultnya _self
                    rel="noopener noreferrer" //mencegah halaman baru mengakses halaman asal (window.opener) agar aman & jaga privasi
                    className="whitespace-pre-wrap break-words text-[#0071ce]"
                  >
                    Download app
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* slide 2: Login/register */}
          <div
            aria-hidden={index !== 1}
            data-swipeable="true"
            className="w-full shrink-0 overflow-auto antialiased"
            style={{ direction: "ltr" }}
          >
            <div className="relative flex items-center gap-x-2 shrink-0 min-w-0 min-h-0 h-full px-4 py-2 pr-[47px] bg-[#d1f0ff] bg-center bg-cover">
              <Image
                src="https://ik.imagekit.io/tvlk/image/imageResource/2025/12/19/1766137854215-c0c87e16793b699b3be33ab91cc5ce8d.png"
                alt=""
                width={32}
                height={32}
                loading="lazy"
                className="object-fill object-center"
              />
              <div className="relative flex flex-col flex-1 items-stretch min-w-0 min-h-0">
                <div className="line-clamp-3 text-sm font-semibold leading-5 break-words">
                  <a
                    href="https://www.traveloka.com/en-id/user/signin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-pre-wrap break-words text-[#0071ce] no-underline"
                  >
                    Log in / Register{" "}
                  </a>
                  to unlock exclusive discounts, bonus cashback points, and many
                  more!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute top-1/2 -left-3 -translate-y-1/2 z-10 flex flex-col items-stretch rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="relative flex w-6 flex-col items-stretch">
          <button
            onClick={handlePrev}
            className="relative flex w-full cursor-pointer flex-col items-stretch outline-none touch-manipulation"
            aria-label="Previous slide"
          >
            <div className="relative flex h-6 flex-row items-center justify-center rounded-full border-[3px] border-transparent bg-[#024590] px-2 cursor-pointer hover:bg-[#05285d]">
              <div className="relative z-10 flex flex-col items-stretch cursor-pointer">
                <Icon name="chevronLeft" className="h-4 w-4 text-[#d1f0ff]" />
              </div>
            </div>
          </button>
          <div className="absolute -left-0.5 -top-0.5 -z-10 flex h-7 min-w-7 flex-col items-stretch rounded-full border-2 border-transparent cursor-pointer"></div>
        </div>
      </div>

      <div className="absolute top-1/2 -right-3 -translate-y-1/2 z-10 flex flex-col items-stretch rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="relative flex w-6 flex-col items-stretch">
          <button
            onClick={handleNext}
            className="relative flex w-full cursor-pointer flex-col items-stretch outline-none touch-manipulation"
            aria-label="Next slide"
          >
            <div className="relative flex h-6 flex-row items-center justify-center rounded-full border-[3px] border-transparent bg-[#024590] px-2 cursor-pointer hover:bg-[#05285d]">
              <div className="relative z-10 flex flex-col items-stretch cursor-pointer">
                <Icon name="chevronRight" className="h-4 w-4 text-[#d1f0ff]" />
              </div>
            </div>
          </button>
          <div className="absolute -left-0.5 -top-0.5 -z-10 flex h-7 min-w-7 flex-col items-stretch rounded-full border-2 border-transparent cursor-pointer"></div>
        </div>
      </div>

      {/* indicator */}
      <div className="absolute right-4 bottom-2 flex flex-row items-stretch gap-x-1 shrink-0 min-w-0 min-h-0 z-10">
        {[0, 1].map((i) => (
          <div
            key={i}
            tabIndex={0}
            onClick={() => setIndex(i)}
            className="relative flex flex-col shrink-0 items-stretch min-w-0 min-h-0 cursor-pointer select-none touch-manipulation transition-opacity duration-0"
          >
            <div
              data-testid={`indicator-${i}`}
              className="flex flex-col shrink-0 relative z-0 h-[6px] rounded-full transition-[width] duration-300 bg-[#024590]"
              style={{
                width: index === i ? "15px" : "6px",
              }}
            ></div>
          </div>
        ))}
      </div>
    </div>
  );
}
