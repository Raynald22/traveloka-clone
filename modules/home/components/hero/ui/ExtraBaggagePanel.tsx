"use client";

import { Button } from "@/shared/components/Button";
import { Icon } from "@/shared/components/Icon";

const FEATURES = [
  "Add baggage before your flight",
  "Cheaper than at the airport",
  "Easy and quick process",
  "Available for various airlines",
];

export function ExtraBaggagePanel() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h2 className="text-xl font-bold text-white">Extra Baggage</h2>
        <div className="text-right text-sm text-white/90">
          <p>Add extra baggage to your flight booking easily via Traveloka.</p>
          <p className="mt-1 flex items-center justify-end gap-1">
            <Icon name="headphones" className="h-4 w-4" />
            <span>Need help? Contact our </span>
            <a href="#" className="underline font-semibold hover:text-white">customer service</a>
          </p>
        </div>
      </div>

      {/* Labels Row */}
      <div className="hidden lg:grid lg:grid-cols-[1fr_auto] gap-0 px-1">
        <div className="text-xs font-semibold text-white">
          Flight Booking
        </div>
        <div></div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow-lg overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200">
          {/* Field */}
          <button
            type="button"
            className="flex h-14 w-full items-center gap-3 px-4 text-sm text-zinc-400 transition hover:bg-zinc-50 text-left"
          >
            <Icon name="suitcase" className="h-5 w-5 text-[#0194F3] shrink-0" />
            <span>Log in/register to add extra baggage to your booking!</span>
          </button>

          {/* Tombol */}
          <div className="shrink-0">
            <Button variant="orange" size="lg" className="w-full h-14 rounded-none lg:rounded-r-xl px-8">
              Log In
            </Button>
          </div>
        </div>
      </div>

      {/* No account link */}
      <div className="text-right text-sm text-white">
        No account yet?{" "}
        <a href="#" className="underline font-semibold hover:text-white">Register</a>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-2">
        {FEATURES.map((feature) => (
          <div key={feature} className="flex items-center gap-3 text-white">
            <div className="h-3 w-3 rounded-full bg-white border-2 border-white shrink-0" />
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>
    </div>
  );
}