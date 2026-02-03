"use client";

import { useState } from "react";
import { cn } from "@/shared/utils/cn";

// Section imports
import {
  PartnersSection,
  HowToBookSection,
  DestinationsSection,
  FaqSection,
  RoutesSection,
  GetReadySection,
  AdvantagesSection,
} from "./info";

// ============================================================================
// Constants
// ============================================================================

const PAGE_TITLE =
  "Book Bus & Travel Tickets at Traveloka: Convenient & Comfortable for All Your Travel Needs";

const PAGE_INTRO = [
  `Book your bus and travel tickets via Traveloka for your vacation or any other travel
   needs! Tickets are available quickly and easily. The process is incredibly convenient,
   requiring just a few simple steps to choose your schedule, bus or travel type, and make
   payment through various methods—all from anywhere.`,
  `In addition to the comfort and convenience, booking bus and travel tickets with Traveloka
   offers other great benefits, such as the ease of selecting your seat and receiving detailed
   travel information. What's more, enjoy Traveloka promos or bus and travel ticket
   discounts for even more affordable prices!`,
];

const TABS = [
  { id: "partners", label: "Bus & Shuttle Partners" },
  { id: "routes", label: "Popular Bus & Shuttle Routes" },
  { id: "how-to", label: "How to Book Bus and Shuttle Tickets at Traveloka" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// Section layout configuration (width, padding & margin)
const SECTION_STYLES = {
  partners: { width: "w-240", padding: "px-0", margin: "mx-auto" },
  howToBook: { width: "w-240", padding: "px-0", margin: "mx-auto" },
  destinations: { width: "w-240", padding: "px-0", margin: "mx-auto" },
  faq: { width: "w-full", padding: "px-16", margin: "mx-auto" },
  routes: { width: "w-240", padding: "px-0", margin: "mx-auto" },
  getReady: { width: "w-240", padding: "px-0", margin: "mx-auto" },
  advantages: { width: "w-240", padding: "px-0", margin: "mx-auto" },
} as const;

// ============================================================================
// Sub Components
// ============================================================================

function PageHeader() {
  return (
    <header className="mb-10">
      <h2 className="text-2xl leading-7 font-bold text-[#707577] text-center mb-8">
        {PAGE_TITLE}
      </h2>

      <div className="text-[#03121a] text-base font-medium leading-7">
        {PAGE_INTRO.map((paragraph, index) => (
          <p key={index} className={index < PAGE_INTRO.length - 1 ? "mb-6" : ""}>
            {paragraph}
          </p>
        ))}
      </div>
    </header>
  );
}

function NavigationTabs({
  activeTab,
  onTabChange,
}: {
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
}) {
  return (
    <nav className="border-b border-[#8BE200] sticky top-0 bg-white w-full z-10">
      <div className="flex justify-center gap-16">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "pb-4 text-sm font-bold leading-5 transition-colors relative",
              activeTab === tab.id ? "text-[#0071ce]" : "text-[#707577]"
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 -left-2 -right-2 h-1 bg-[#8BE200] rounded-t-full" />
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ============================================================================
// Main Component
// ============================================================================

export function BusInfoSection() {
  const [activeTab, setActiveTab] = useState<TabId>("partners");

  const scrollToSection = (tabId: TabId) => {
    setActiveTab(tabId);
    document.getElementById(tabId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="py-12">
      {/* Header & Introduction */}
      <div className="w-240 mx-auto">
        <PageHeader />
      </div>

      {/* Navigation Tabs - full width border, centered content */}
      <NavigationTabs activeTab={activeTab} onTabChange={scrollToSection} />

      {/* Content Sections */}
      <div className="mt-8 space-y-16">
        <div className={cn(SECTION_STYLES.partners.width, SECTION_STYLES.partners.padding, SECTION_STYLES.partners.margin)}>
          <PartnersSection />
        </div>
        <div className={cn(SECTION_STYLES.howToBook.width, SECTION_STYLES.howToBook.padding, SECTION_STYLES.howToBook.margin)}>
          <HowToBookSection />
        </div>
        <div className={cn(SECTION_STYLES.destinations.width, SECTION_STYLES.destinations.padding, SECTION_STYLES.destinations.margin)}>
          <DestinationsSection />
        </div>
        <div className={cn(SECTION_STYLES.faq.width, SECTION_STYLES.faq.padding, SECTION_STYLES.faq.margin)}>
          <FaqSection />
        </div>
        <div className={cn(SECTION_STYLES.routes.width, SECTION_STYLES.routes.padding, SECTION_STYLES.routes.margin)}>
          <RoutesSection />
        </div>
        <div className={cn(SECTION_STYLES.getReady.width, SECTION_STYLES.getReady.padding, SECTION_STYLES.getReady.margin)}>
          <GetReadySection />
        </div>
        <div className={cn(SECTION_STYLES.advantages.width, SECTION_STYLES.advantages.padding, SECTION_STYLES.advantages.margin)}>
          <AdvantagesSection />
        </div>
      </div>
    </section>
  );
}
