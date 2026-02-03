import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils";
import React, { useState } from "react";
import { FlightFeaturesList } from "../../models/flightMainCardFeature.types";
import { FlightBadge } from "../../models/flightMainCardBadge.types";
import { FeatureChip } from "../widget/SearchPageFlightCardFeatureChip";
import { BadgesRow } from "../widget/SearchPageFlightCardBadge";
import { SearchPageFlightCardDetailDetails } from "../widget/SearchPageFlightCardDetailDetails";
import { SearchPageFLightCardDetailFare } from "../widget/SearchPageFLightCardDetailFare";
import { SearchPageFlightCardDetailRefund } from "../widget/SearchPageFlightCardDetailRefund";

type FlightCardProps = {
  airlineName: string;
  airlineLogo?: React.ReactNode; // optional: <Image/> or <Icon/>
  departureTime: string; // "11:10"
  departureAirport: string; // "CGK"
  arrivalTime: string; // "16:40"
  arrivalAirport: string; // "SIN"

  durationLabel: string; // "4h 30m"
  stopLabel: string; // "1 stop" / "Direct"

  priceLabel: string; // "Rp 1.015.875"
  priceSuffix?: string; // "/pax"
  saveLabel?: string; // "Save Rp 185.625 /pax"

  promoText?: string; // "'FLYOVERSEANOW' for your first flight! App only."
  features?: FlightFeaturesList;

  badges?: FlightBadge[]; // bottom badges row (e.g. Bigger Discount)
  selected?: boolean;

  onChoose?: () => void;

  onClickTab?: (
    tab: "details" | "fare" | "refund" | "reschedule" | "promos",
  ) => void;
  showTabs?: boolean;
};

function PromoPill({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 px-[8px] text-[11px] text-[rgb(48,197,247)]">
      <Icon name="gift" size={12} />
      <span className="whitespace-nowrap">{text}</span>
    </div>
  );
}

function TabButton({
  children,
  onClick,
  active,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  active: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "text-[14px] transition cursor-pointer",
        active ? "text-[rgb(1,148,243)]" : "text-slate-600 ",
      )}
    >
      {children}

      <div
        className={cn(
          "h-[3px] w-[24px] justify-self-center",
          active && "bg-[rgb(1,148,243)]",
        )}
      />
    </button>
  );
}

function Timeline({
  departureTime,
  departureAirport,
  arrivalTime,
  arrivalAirport,
  durationLabel,
  stopLabel,
}: {
  departureTime: string;
  departureAirport: string;
  arrivalTime: string;
  arrivalAirport: string;
  durationLabel: string;
  stopLabel: string;
}) {
  return (
    <div className="flex items-start justify-center gap-[16px]">
      <div className="text-left">
        <div className="text-[16px] font-medium text-slate-900">
          {departureTime}
        </div>
        <div className="mt-1 text-[12px] font-medium text-slate-500">
          {departureAirport}
        </div>
      </div>

      <div className="text-center">
        <div className="text-[12px] font-medium text-[rgba(104,113,118)]">
          {durationLabel}
        </div>

        <div className="flex items-center justify-center">
          <span className="h-[2px] w-[24px] rounded bg-slate-300" />
          <div className="text-[13px] font-medium text-[rgba(104,113,118)]">
            {stopLabel}
          </div>
          <span className="h-[2px] w-[24px] rounded bg-slate-300" />
        </div>
      </div>

      <div className="text-right">
        <div className="text-[16px] font-medium text-slate-900">
          {arrivalTime}
        </div>
        <div className="mt-1 text-[12px] font-medium text-slate-500">
          {arrivalAirport}
        </div>
      </div>
    </div>
  );
}

export function SearchPageFlightCard({
  airlineName,
  airlineLogo,
  departureTime,
  departureAirport,
  arrivalTime,
  arrivalAirport,
  durationLabel,
  stopLabel,
  priceLabel,
  priceSuffix = "/pax",
  saveLabel,
  promoText,
  features,
  badges,
  onChoose,
  onClickTab,
  showTabs = true,
}: FlightCardProps) {
  const [expand, setExpand] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "" | "details" | "fare" | "refund" | "reschedule" | "promos"
  >("");
  return (
    <div
      className={cn(
        "w-full rounded-[6px] bg-white shadow-sm",
        "border border-slate-200 hover:border-[#0194f3] hover:ring-1 hover:ring-[#0194f3]/20 cursor-pointer",
      )}
    >
      <div className="p-[12px]">
        <div className="grid items-start">
          {/* LEFT */}
          <div className="w-[286px]">
            <div className="flex items-center gap-3">
              {airlineLogo ?? <Icon name="plane" />}
              <div className="text-[16px] font-medium">{airlineName}</div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {features?.length && features.length === 1 && (
                <FeatureChip items={features[0]} />
              )}
              {features?.length && features.length > 1 && (
                <div className="flex gap-[8px]">
                  {features.map((f, idx) => (
                    <FeatureChip key={idx} items={f} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* MIDDLE */}
          <div className="w-[286px] justfy-center">
            <Timeline
              departureTime={departureTime}
              departureAirport={departureAirport}
              arrivalTime={arrivalTime}
              arrivalAirport={arrivalAirport}
              durationLabel={durationLabel}
              stopLabel={stopLabel}
            />
          </div>

          {/* RIGHT */}
          <div className="min-w-[120px] flex flex-col items-end mt-[8px] gap-[4px]">
            {/* <SaveRow saveLabel={saveLabel} /> */}
            {saveLabel && (
              <div className="flex items-center justify-end text-[12px] font-medium text-slate-600 content-center mb-[2px]">
                <Icon
                  name="ciclePercent"
                  className="text-[rgb(255,94,31)]"
                  size={12}
                />
                <span>{saveLabel}</span>
              </div>
            )}

            <div className="flex items-baseline">
              <div className="text-[16px] font-bold text-[rgb(255,94,31)]">
                {priceLabel}
              </div>
              <div className="text-[12px] font-medium text-slate-500">
                {priceSuffix}
              </div>
            </div>
          </div>

          <div className="col-span-12">
            {promoText ? (
              <div className="mt-3">
                <PromoPill text={promoText} />
              </div>
            ) : null}
          </div>
        </div>

        {/* TABS + CHOOSE */}
        {showTabs ? (
          <div className="mt-[12px] flex flex-col gap-[32px] lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-8">
              <TabButton
                onClick={() => {
                  setExpand(!expand);
                  if (activeTab === "details") {
                    setActiveTab("");
                    setExpand(false);
                  } else {
                    setActiveTab("details");
                    setExpand(true);
                  }
                  onClickTab?.("details");
                }}
                active={activeTab === "details"}
              >
                Flight Details
              </TabButton>
              <TabButton
                onClick={() => {
                  if (activeTab === "fare") {
                    setActiveTab("");
                    setExpand(false);
                  } else {
                    setActiveTab("fare");
                    setExpand(true);
                  }
                  console.log("active", activeTab);
                  onClickTab?.("fare");
                }}
                active={activeTab === "fare"}
              >
                Fare &amp; Benefits
              </TabButton>
              <TabButton
                onClick={() => {
                  setExpand(!expand);
                  if (activeTab === "refund") {
                    setActiveTab("");
                    setExpand(false);
                  } else {
                    setActiveTab("refund");
                    setExpand(true);
                  }
                  console.log("active", activeTab);
                  onClickTab?.("refund");
                }}
                active={activeTab === "refund"}
              >
                Refund
              </TabButton>
              <TabButton
                onClick={() => {
                  setExpand(!expand);
                  if (activeTab === "reschedule") {
                    setActiveTab("");
                    setExpand(false);
                  } else {
                    setActiveTab("reschedule");
                    setExpand(true);
                  }
                  onClickTab?.("reschedule");
                }}
                active={activeTab === "reschedule"}
              >
                Reschedule
              </TabButton>
              <TabButton
                onClick={() => {
                  setExpand(!expand);
                  if (activeTab === "promos") {
                    setActiveTab("");
                    setExpand(false);
                  } else {
                    setActiveTab("promos");
                    setExpand(true);
                  }
                  onClickTab?.("promos");
                }}
                active={activeTab === "promos"}
              >
                <div className="flex">
                  Promos
                  <Icon
                    name="squarePercent"
                    size={14}
                    className="self-center"
                  />
                </div>
              </TabButton>
            </div>

            <button
              type="button"
              onClick={onChoose}
              className=" box-content h-[16px] w-[96px] rounded-[8px] bg-[rgb(1,148,243)] px-[12px] py-[8px] text-[14px] font-semibold text-white hover:bg-[#007fdb]"
            >
              <div className="self-center">Choose</div>
            </button>
          </div>
        ) : (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onChoose}
              className="h-[16px] min-w-[96px] rounded-[8px] bg-[rgb(1,148,243)] px-[12px] py-[8px] text-[14px] font-semibold text-white hover:bg-[#007fdb]"
            >
              Choose
            </button>
          </div>
        )}
      </div>

      {expand && (
        <div className="grid bg-[rgb(247,249,250)] px-[16px] pb-[16px]">
          <div className="mt-[16px] grid">
            {activeTab === "fare" && <SearchPageFLightCardDetailFare />}

            {activeTab === "details" && (
              <SearchPageFlightCardDetailDetails
                timelineDetailGroup={{
                  timelineDetailList: [
                    [
                      {
                        time: "11:00",
                        date: "29 Jan",
                        title: "Bangkok (BKK)",
                        subtitle: "Soekarno Hatta International Airport",
                        terminal: "Terminal 2F",
                      },
                      {
                        time: "23:00",
                        date: "29 Jan",
                        title: "Singapore (SIN)",
                        subtitle: "Soekarno Hatta International Airport",
                        terminal: "Terminal 3",
                      },
                    ],
                    [
                      {
                        time: "24:00",
                        date: "29 Jan",
                        title: "Kuala Lumpur (Mly)",
                        subtitle: "Soekarno Hatta International Airport",
                        terminal: "Terminal 2F",
                      },
                      {
                        time: "03:00",
                        date: "30 Jan",
                        title: "Singapore (SIN)",
                        subtitle: "Soekarno Hatta International Airport",
                        terminal: "Terminal 3",
                      },
                    ],
                  ],
                  flightDetailFeatures: [
                    {
                      icon: "luggage",
                      lines: ["Baggage 25 kg", "Cabin baggage 7 kg"],
                    },
                    { icon: "utensils", lines: ["In-flight meal"] },
                    {
                      icon: "tvPlay",
                      lines: ["Free in-flight entertainment"],
                    },
                    { icon: "wifi", lines: ["WiFi not available"] },
                    { icon: "plug", lines: ["Free power/USB port"] },
                    { icon: "ticketPlane", lines: ["Boeing 737"] },
                    { icon: "seat", lines: ["3-3 Seat layout"] },
                    {
                      icon: "seat",
                      lines: ["30-inches Seat pitch (standard)"],
                    },
                  ],
                }}
                transitInfo={[
                  {
                    time: "1h 0m",
                    location: "Stop in Kuala Lumpur",
                    title: "Bring your passport and transit visa (if required)",
                    subtitle: [
                      "Check the local regulations and, if needed, prepare visa before departure",
                    ],
                    iconName: "bookOpenCheck",
                  },
                ]}
              />
            )}

            {activeTab === "refund" &&(<SearchPageFlightCardDetailRefund />)}
          </div>
        </div>
      )}

      <BadgesRow badges={badges} />
    </div>
  );
}
