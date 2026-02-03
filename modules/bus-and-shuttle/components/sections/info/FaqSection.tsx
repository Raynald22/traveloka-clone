"use client";

import { useState } from "react";
import { cn } from "@/shared/utils/cn";
import { useGetFAQQuery } from "../../../services/bus.service";
import { useMswReady } from "@/shared/providers/MswProvider";

// ============================================================================
// Components
// ============================================================================

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      className={cn(
        "w-5 h-5 text-[#687176] transition-transform duration-200 shrink-0",
        expanded && "rotate-180"
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FaqItem({ question, answer, isOpen, onToggle }: FaqItemProps) {
  return (
    <div className="border-b border-[#E5E5E5]">
      <button
        type="button"
        onClick={onToggle}
        className="w-full py-5 flex items-center justify-between text-left gap-4"
      >
        <div className="text-xl font-normal leading-6 text-[#03121a]">
          {question}
        </div>
        <ChevronIcon expanded={isOpen} />
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-200 bg-[#FAFCFF]",
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        )}
      >
        <p className="text-[15px] font-medium text-[#03121a] leading-6 pl-5 whitespace-pre-line">
          {answer}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export function FaqSection() {
  const mswReady = useMswReady();
  const { data, isLoading, error } = useGetFAQQuery(undefined, { skip: !mswReady });
  const faqItems = data?.data ?? [];

  const [activeId, setActiveId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="pt-16">
      {/* Title */}
      <h2 className="text-2xl font-normal leading-9 text-[#03121a] text-center mb-12">
        Bus & Travel Frequently Asked Questions
      </h2>

      {/* FAQ List */}
      <div className="w-[1080px] mx-auto">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-16 animate-pulse rounded bg-gray-200" />
            ))}
          </div>
        ) : error ? (
          <div className="text-red-500 text-center">Failed to load FAQ</div>
        ) : (
          faqItems.map((faq) => (
            <FaqItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              isOpen={activeId === faq.id}
              onToggle={() => toggle(faq.id)}
            />
          ))
        )}
      </div>
    </section>
  );
}
