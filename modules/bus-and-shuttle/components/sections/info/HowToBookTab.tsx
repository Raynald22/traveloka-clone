"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { HOW_TO_BOOK_STEPS } from "../../../models/howToBook.data";

const VISIBLE_STEPS = 2;

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={cn("w-4 h-4 transition-transform", expanded && "rotate-180")}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function HowToBookTab() {
  const [expanded, setExpanded] = useState(false);

  const steps = expanded ? HOW_TO_BOOK_STEPS : HOW_TO_BOOK_STEPS.slice(0, VISIBLE_STEPS);
  const hasMore = HOW_TO_BOOK_STEPS.length > VISIBLE_STEPS;

  return (
    <div id="how-to" className="scroll-mt-16">
      <div className="border-t border-zinc-200 pt-12">
        <h2 className="text-2xl leading-7 font-bold text-[#03121a] text-center mb-12">
          How to Book Bus & Shuttle Tickets Online at Traveloka
        </h2>

        <div className="space-y-20 max-w-4xl mx-auto">
          {steps.map((step) => (
            <div
              key={step.id}
              className="flex items-center justify-center gap-52"
            >
              {/* Image mockup with shadow */}
              <div className="shrink-0">
                <div
                  className="overflow-hidden"
                  style={{
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08), 0 0 1px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    width={200}
                    height={260}
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>

              {/* Step card */}
              <div
                className="w-[380px] shadow-lg rounded-3xl px-8 py-7 flex items-center"
                style={{
                  boxShadow: "8px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 shrink-0 bg-[#D1F0FF] rounded-full flex items-center justify-center text-[#0071D1] font-bold mr-5">
                    {step.step}
                  </div>
                  <div>
                    <div className="text-xl leading-6 font-bold text-[#03121a] mb-2">
                      {step.title}
                    </div>
                    <div className="text-base font-medium text-[#687176] leading-6">
                      {step.description}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 text-[#0194F3] font-semibold text-sm hover:underline"
            >
              {expanded ? "Hide" : "See More"}
              <ChevronIcon expanded={expanded} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
