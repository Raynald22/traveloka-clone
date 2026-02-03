"use client";

import { useState, ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface ExpandableContentProps {
  title: string;
  intro: ReactNode;
  expandedContent: ReactNode;
}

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

export function ExpandableContent({ title, intro, expandedContent }: ExpandableContentProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-t border-zinc-200 pt-12">
      <div className="text-2xl font-bold text-[#707577] text-center mb-6">{title}</div>

      <div className="max-w-4xl mx-auto text-[#354148] text-base font-medium leading-[29px]">
        {intro}
        {expanded && <div className="mt-4 space-y-4">{expandedContent}</div>}

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-[#0770cd] font-bold text-sm mt-4 mx-auto hover:underline"
        >
          {expanded ? "Read Less" : "Read More"}
          <ChevronIcon expanded={expanded} />
        </button>
      </div>
    </div>
  );
}

// Pre-built content sections
export function GetReadySection() {
  return (
    <ExpandableContent
      title="Get Ready for Your Trip: Book Bus & Shuttle Tickets Online via Traveloka"
      intro={
        <>
          <div className="mb-4">
            Get ready to enjoy more convenience when planning your trip for vacations, Lebaran bus
            tickets, or returning home using a bus/travel shuttle or intercity bus with Traveloka.
            Traveloka&apos;s latest online bus ticket feature makes booking bus and travel shuttle
            tickets as easy as online shopping. With the 3P motto, you only need to follow three
            simple steps. First, choose the bus/travel that fits your needs. Book the bus/travel
            ticket you want, and then travel comfortably and peacefully with Traveloka bus, because
            everything is sorted in no time.
          </div>
          <p>
            Here are some tips to make buying bus tickets on Traveloka even easier, ensuring a
            smoother journey for you!
          </p>
        </>
      }
      expandedContent={
        <>
          <p>
            <strong>1. Compare Prices and Schedules</strong>
            <br />
            Before booking, compare different bus operators to find the best price and most
            convenient departure time for your journey.
          </p>
          <p>
            <strong>2. Book in Advance</strong>
            <br />
            Especially during peak seasons like Lebaran or long weekends, book your tickets early to
            secure your preferred seats and avoid sold-out situations.
          </p>
          <p>
            <strong>3. Check Bus Facilities</strong>
            <br />
            Different buses offer different amenities. Check if the bus has AC, reclining seats,
            WiFi, or toilet facilities based on your comfort needs.
          </p>
          <p>
            <strong>4. Save Your E-Ticket</strong>
            <br />
            After booking, make sure to save your e-ticket in your phone or print it out. You&apos;ll
            need to show it when boarding the bus.
          </p>
        </>
      }
    />
  );
}

export function AdvantagesSection() {
  return (
    <ExpandableContent
      title="Advantages of Booking Bus & Travel Tickets Online at Traveloka"
      intro={
        <>
          <p className="mb-4">
            As a trusted platform for booking bus and travel tickets, Traveloka makes it easy to
            purchase bus and shuttle travel tickets without needing to visit a bus agency in person.
            With Traveloka, you can handle all your bus and travel ticket bookings through a single
            application, making the process highly convenient and efficient.
          </p>
          <p>
            Traveloka has established partnerships with various official bus operators and travel
            agencies, ensuring that your travel needs are met quickly and easily. Here are some of
            the benefits you can enjoy when booking bus and travel tickets through Traveloka:
          </p>
        </>
      }
      expandedContent={
        <>
          <p>
            <strong>1. Wide Selection of Bus Operators</strong>
            <br />
            Choose from hundreds of trusted bus operators across Indonesia, from economy to executive
            class buses.
          </p>
          <p>
            <strong>2. Transparent Pricing</strong>
            <br />
            See all prices upfront with no hidden fees. Compare different options to find the best
            value for your journey.
          </p>
          <p>
            <strong>3. Secure Payment Options</strong>
            <br />
            Pay safely using various methods including credit cards, bank transfers, e-wallets, and
            even pay at convenience stores.
          </p>
          <p>
            <strong>4. Instant E-Ticket</strong>
            <br />
            Receive your e-ticket immediately after payment confirmation. No need to print - just
            show it on your phone.
          </p>
          <p>
            <strong>5. 24/7 Customer Support</strong>
            <br />
            Our customer service team is available around the clock to help with any questions or
            issues with your booking.
          </p>
        </>
      }
    />
  );
}
