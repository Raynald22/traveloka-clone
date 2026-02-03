import { Icon } from "@/shared/components/Icon";
import { SearchPageFlightCardDetailTransitInfo } from "./SearchPageFlightCardDetailTransitInfo";
import { SearchPageMainCardDetailGridRows } from "./SearchPageMainCardDetailGridRows";
import { SearchPageMainCardDetailTimeline } from "./SearchPageMainCardDetailTimeline";
import { DetailTransitInfo } from "../../models/detailTransitInfo.types";
import { TimelineDetailGroup } from "../../models/timelineDetail.types";

export function SearchPageFlightCardDetailDetails({
  timelineDetailGroup,
  transitInfo = [],
}: {
  timelineDetailGroup: TimelineDetailGroup;
  transitInfo?: DetailTransitInfo[];
}) {
  const hasMultipleLegs = timelineDetailGroup.timelineDetailList.length > 1;

  return (
    <div className="grid">
      {timelineDetailGroup.timelineDetailList.map((leg, i) => {
        const isLastLeg =
          i === timelineDetailGroup.timelineDetailList.length - 1;

        const top = leg?.[0];
        const bottom = leg?.[1];

        return (
          <div key={i} className="grid">
            {/* atas */}
            {top && (
              <SearchPageMainCardDetailTimeline
                time={top.time}
                date={top.date}
                title={top.title}
                subtitle={top.subtitle}
                terminal={top.terminal}
                dotVariant="outlined"
              />
            )}

            {/* tengah (detail flight segment) */}
            <div className="flex">
              {/* kiri */}
              <div className="w-[50px] place-content-center mt-[12px] mb-[16px]">
                <div className="text-[rgb(104,113,118)] font-medium text-[12px]">
                  2h 15m
                </div>
              </div>

              {/* tengah */}
              <div>
                <div className="relative w-[22px] flex justify-center mr-[14px] h-full">
                  <div className="absolute top-[0px] bottom-[0px] w-px bg-[rgba(104,113,118,0.25)]" />
                  &nbsp;
                </div>
              </div>

              {/* kanan */}
              <div className="grid mt-[12px] mb-[16px] pb-[8px]">
                <div className="mb-[4px]">
                  <div className="flex">
                    <div className="text-[rgb(3,18,26)] font-medium text-[14px]">
                      Batik Air Malaysia
                    </div>
                    <div className="place-content-center">
                      <Icon name="plane" size={17} />
                    </div>
                  </div>

                  <div className="mt-[4px] text-[rgb(3,18,26)] font-medium text-[14px]">
                    <span>MH-716</span>
                    <span> • </span>
                    <span>Economy</span>
                  </div>
                </div>

                <SearchPageMainCardDetailGridRows
                  //   items={[
                  //     {
                  //       icon: "luggage",
                  //       lines: ["Baggage 25 kg", "Cabin baggage 7 kg"],
                  //     },
                  //     { icon: "utensils", lines: ["In-flight meal"] },
                  //     {
                  //       icon: "tvPlay",
                  //       lines: ["Free in-flight entertainment"],
                  //     },
                  //     { icon: "wifi", lines: ["WiFi not available"] },
                  //     { icon: "plug", lines: ["Free power/USB port"] },
                  //     { icon: "ticketPlane", lines: ["Boeing 737"] },
                  //     { icon: "seat", lines: ["3-3 Seat layout"] },
                  //     {
                  //       icon: "seat",
                  //       lines: ["30-inches Seat pitch (standard)"],
                  //     },
                  //   ]}
                  items={timelineDetailGroup.flightDetailFeatures}
                  perCol={4}
                  colGapPx={32}
                />
              </div>
            </div>

            {/* bawah */}
            {bottom && (
              <SearchPageMainCardDetailTimeline
                time={bottom.time}
                date={bottom.date}
                title={bottom.title}
                subtitle={bottom.subtitle}
                terminal={bottom.terminal}
                dotVariant="filled"
              />
            )}

            {/* transit info: hanya kalau leg > 1 dan bukan leg terakhir */}
            {hasMultipleLegs && !isLastLeg && transitInfo[i] && (
              <div className="mt-[8px]">
                <SearchPageFlightCardDetailTransitInfo
                  location={transitInfo[i].location}
                  title={transitInfo[i].title}
                  subtitle={transitInfo[i].subtitle}
                  iconName={transitInfo[i].iconName}
                  time={transitInfo[i].time}
                  info={transitInfo[i].info}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
