import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils";
import { useState } from "react";

function FlightCard({
  airlineName,
  destination,
  seatClass,
}: {
  airlineName: string;
  destination: string[];
  seatClass: string;
}) {
  return (
    <div className="flex justify-between p-[16px] items-center">
      <div className="grid">
        <div className="mb-[4px] items-center flex">
          <div className="text-[rgb(3,18,26)] font-medium text-[14px] mr-[8px] text-left">
            {airlineName}{" "}
          </div>
          <div className="mr-[8px]">
            <Icon name="plane" size={24} />{" "}
          </div>
        </div>

        <div className="text-[12px] text-[rgb(104,113,118)] font-medium text-left flex items-center">
          {destination[0]}
          <Icon name="arrowRight" size={12} />
          {destination[1]}
        </div>
      </div>
      <div className="">
        <div className="text-[12px] font-medium text-[rgb(104,113,118)] text-left ">
          {seatClass}
        </div>
      </div>
    </div>
  );
}

function RefundTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <div>
      <div
        className={cn(
          "my-[4px] rounded-[8px] p-[16px] border-[1px]",
          active
            ? "border-[rgb(1,148,243)]"
            : "border-[rgba(205,208,209,1.00)]",
        )}
        onClick={onClick}
      >
        <span className="text-[14px] font-bold text-[rgb(3,18,26)] text-left">
          {label}
        </span>
      </div>
    </div>
  );
}

function RefundContent({
  activeTab,
  refundable,
  policy,
  refundableInfo,
}: {
  activeTab: string;
  refundable?: boolean;
  policy?: string[];
  refundableInfo?: boolean
}) {
  const labelTitle = [
    { label: "Your Refund Policy", tab: "policy" },
    { label: "Refund Estimation", tab: "estimation" },
    { label: "Refund Process", tab: "process" },
    { label: "Other Refund Info", tab: "other" },
  ];
  const label = labelTitle.find((l) => l.tab === activeTab)?.label;
  return (
    <>
      <span className="text-[rgb(3,18,26)] font-bold text-[16px]">{label}</span>
      <div className="py-[12px]">
        {activeTab === "policy" && (
          <div>
            <div className="p-[12px] w-auto grid">
              {refundable ? (
                <>
                  <div></div>
                </>
              ) : (
                <>
                  <div className="text-[rgb(3,18,26)] font-medium text-[14px] text-left">
                    However, should you need to refund your ticket due to
                    reasons beyond your control, you will still be able to
                    submit a refund request:
                    <p className="my-[1em]">
                      Reasons beyond your control include :
                    </p>
                  </div>
                  {policy?.map((p, idx) => (
                    <div key={idx} className="flex mt-[4px] items-center">
                      {/* <Icon name="dot" size={24} className="mr-[8px]" /> */}
                      <div className="w-[6px] h-[6px] bg-[rgb(3,18,26)] mr-[8px] rounded-[3px] "></div>
                      <div className="text-[rgb(3,18,26)] font-medium text-[14px]">
                        {p}
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
            {refundableInfo && <div className="p-[12px] w-auto grid"></div>}
          </div>
        )}
      </div>
    </>
  );
}

export function SearchPageFlightCardDetailRefund() {
  const [activeTab, setActiveTab] = useState<
    "policy" | "estimation" | "process" | "other"
  >("policy");
  return (
    <div className="bg-[rgba(255,255,255,1.00)] shadow-[0_1px_2px_rgba(3,18,26,0.2)] rounded-[6px]">
      <div className="grid ">
        <FlightCard
          airlineName="Malaysia Airlines"
          destination={["Jakarta", "Kuala Lumpur"]}
          seatClass="Economy"
        />
        <FlightCard
          airlineName="Malaysia Airlines"
          destination={["Kuala Lumpur", "Singapore"]}
          seatClass="Economy"
        />
        <div className="flex items-center p-[16px] bg-[rgb(247,249,250)]">
          <div>
            <Icon name="close" size={14} />
          </div>
          <span className="text-[16px] text-[rgb(104,113,118)] font-bold text-left ml-[8px]">
            Non-Refundable
          </span>
        </div>
      </div>

      <div className="grid-cols-[1.21fr_3fr] grid p-[12px]">
        <div className="grid">
          <RefundTab
            label="Your Refund Policy"
            active={activeTab === "policy"}
            onClick={() => setActiveTab("policy")}
          />

          <RefundTab
            label="Refund Estimation"
            active={activeTab === "estimation"}
            onClick={() => setActiveTab("estimation")}
          />

          <RefundTab
            label="Refund Process"
            active={activeTab === "process"}
            onClick={() => setActiveTab("process")}
          />

          <RefundTab
            label="Other Refund Info"
            active={activeTab === "other"}
            onClick={() => setActiveTab("other")}
          />
        </div>

        <div className="px-[12px] grid grid-rows-[auto_1fr]">
          <RefundContent
            activeTab={activeTab}
            policy={[
              "Flight canceled by airline",
              "Flight rescheduled by airline",
              "Passenger's death",
            ]}
          />
        </div>
      </div>
    </div>
  );
}
