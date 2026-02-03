"use client";

import { useState } from "react";
import { cn } from "@/shared/utils/cn";
import Image from "next/image";

interface PromoItem {
  id: string;
  image: string;
  link: string;
}

interface PromoBannerSliderProps {
  promos: PromoItem[];
}

const defaultPromos: PromoItem[] = [
  {
    id: "1",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/11/17/1763363077137-bf35d72152f9d56bf99763323ae1380a.png?tr=dpr-2,h-230,q-75,w-472",
    link: "/en-id/promotion/staycation-murah",
  },
  {
    id: "2",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/20/1768883546725-d5b50521286920d5ce1f422867dff938.png?tr=dpr-2,h-230,q-75,w-472",
    link: "/en-id/promotion/hello-singapore",
  },
  {
    id: "3",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/20/1768876696557-577bfc6cb655a10e9f0d5c7fa4730b3a.png?tr=dpr-2,h-230,q-75,w-472",
    link: "/en-id/promotion/visitsaudiarabia",
  },
  {
    id: "4",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/12/02/1764658926584-7efe45113fa080c5e983419c8d3a4fa2.png?tr=dpr-2,h-230,q-75,w-472",
    link: "/en-id/promotion/best-price-guarantee",
  },
  {
    id: "5",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2025/12/31/1767173583436-bb16152cb166c4eb62ca60fa8280ac30.png?tr=dpr-2,h-230,q-75,w-472",
    link: "/en-id/promotion/hello-philippines",
  },
];

export function PromoBannerSlider({
  promos = defaultPromos,
}: Partial<PromoBannerSliderProps>) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? promos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === promos.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative flex flex-col items-stretch shrink-0 bg-[#49B3E8] pb-12">
      <div className="absolute inset-0 flex flex-col items-stretch shrink-0 opacity-80 bg-[linear-gradient(-180deg,rgba(0,160,255,0),#0770cd)]" />
      <div tabIndex={0}>
        <div className="relative flex flex-col items-stretch shrink-0 mt-2 overflow-hidden">
          {/* Hero Text Section */}
          <div className="relative mx-auto flex flex-row items-stretch shrink-0 gap-4 w-[1024px]">
            <div className="absolute flex flex-col items-stretch shrink-0 w-[472px] h-[230px] z-0 transform scale-100 perspective-[1000px]">
              <div className="relative flex flex-col items-stretch justify-center shrink-0 w-full h-full">
                <h1 className="text-2xl leading-7 font-medium text-white mb-6 whitespace-pre-wrap break-words">
                  <span>Find the Best Hotel Deals Here!</span>
                </h1>
                <div className="relative">
                  <h2 className="text-xl leading-7 font-medium text-white/80 whitespace-pre-wrap break-words">
                    <span>
                      Find the best deals on every Traveloka product you
                      need!{" "}
                    </span>
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Banner Carousel */}
          <div className="relative mx-auto flex flex-row items-stretch shrink-0 w-[1024px] min-h-[230px] overflow-visible">
            <div
              className="relative flex flex-row items-stretch w-[1024px] min-h-[230px] gap-x-4 z-0 transition-transform duration-500 ease-in-out perspective-[1000px]"
              style={{
                transform: `translateX(${488 - currentIndex * 488}px)`,
              }}
            >
              {promos.map((promo, index) => (
                <a
                  key={promo.id}
                  href={promo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  <div className="relative flex flex-col items-stretch shrink-0 overflow-hidden rounded-[6px] shadow-[0_2px_5px_rgba(3,18,26,0.15)] bg-[#0194F3] w-[472px] h-[230px]">
                    <Image
                      src={promo.image}
                      width={472}
                      height={230}
                      alt={`Promo ${index + 1}`}
                      priority={index === 0}
                      className="object-fill object-center"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="relative flex flex-row items-center justify-center shrink-0 py-2 text-white">
            <div
              className={cn(
                "relative flex flex-col items-stretch w-10 transition-opacity",
                currentIndex === 0 ? "opacity-30" : "cursor-pointer",
              )}
            >
              <button
                className={`flex items-center justify-center ${
                  currentIndex === 0 ? "cursor-default" : "cursor-pointer"
                }`}
                onClick={handlePrev}
                disabled={currentIndex === 0}
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            </div>
            <div className="relative flex flex-col items-stretch shrink-0 flex-grow basis-0 max-w-[96px]" />
            <a
              href="/en-id/promotion"
              target="_blank"
              rel="noopener noreferrer"
              className="flex content-center no-underline"
            >
              <div className="text-center text-xs leading-4 font-extrabold text-white opacity-80">
                See more promos
              </div>
            </a>
            <div className="relative flex flex-col items-stretch shrink-0 flex-grow basis-0 max-w-[96px]" />
            <div
              className={cn(
                "relative flex flex-col items-stretch shrink-0 w-10 transition-opacity",
                currentIndex === promos.length - 1
                  ? "opacity-30"
                  : "cursor-pointer",
              )}
            >
              <button
                onClick={handleNext}
                disabled={currentIndex === promos.length - 1}
                className={`flex items-center justify-center ${
                  currentIndex === promos.length - 1
                    ? "cursor-default"
                    : "cursor-pointer"
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
