import { Icon, IconName } from "@/shared/components/Icon";
import { SeatClassObject } from "@/shared/types/seatClass";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

type DatePrice = {
  id: string;
  dayLabel: string; // "Wed, 11 Mar"
  priceLabel: string; // "Rp 519.000"
  active?: boolean;
};

function PlaneIcon() {
  return (
    <svg
      viewBox="0 0 187 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "182px" }}
    >
      <path
        d="M25.895 35.042s127.02 13.23 147.81 3.56c0 0 4.51-5.78 3.58-7.15-1.33-1.96-4.63-1.95-4.63-1.95l9.54-28.62s-6.04-.97-8.21-.87h-.02c-.35.01-.6.05-.7.14-.02.02-.06.05-.12.1l-.01.01c-.74.64-4.09 3.66-8.08 7.25-7.05 6.34-16.05 14.47-16.05 14.47-11.61-.95-117.87-9.68-117.87-9.68s-10.18-1.3-17.55 1.85c-1.35.58-2.6 1.3-3.68 2.2 0 0-1.33.3-3.02.82-2.67.83-6.26 2.2-6.8 3.73-.89 2.51 5.07 12.22 25.81 14.14Z"
        fill="#85D6FF"
      ></path>
      <path
        d="M143.555 42.102c14.03-.18 25.16-1.18 30.15-3.5 0 0 4.51-5.78 3.58-7.15-1.33-1.96-4.63-1.95-4.63-1.95l9.54-28.62s-8.21-1.32-8.93-.73c-.02.02-.06.05-.12.1l-.01.01c-3.08 8.74-11.39 27.41-29.58 41.84Z"
        fill="#1BA0E2"
      ></path>
      <path
        d="M5.922 28.932c4.06 2.71 10.46 5.23 19.96 6.11 0 0 62.55 6.52 107.05 7.05"
        stroke="#0194F3"
        strokeWidth="2.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      ></path>
      <path
        d="M43.793 24.492c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.1 1.08.72 2.04 1.8 2.12ZM54.085 25.342l2.57.21c.37.03.71-.25.74-.62l.36-4.39a.69.69 0 0 0-.62-.74l-2.57-.21a.69.69 0 0 0-.74.62l-.36 4.39c-.04.38.24.71.62.74ZM66.932 26.402c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.09 1.07.72 2.03 1.8 2.12ZM78.51 27.352c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.09 1.07.72 2.03 1.8 2.12ZM90.08 28.302c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.09 1.07.72 2.03 1.8 2.12ZM101.651 29.252c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.09 1.07.72 2.03 1.8 2.12ZM113.237 30.202c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83c-.09 1.07.72 2.03 1.8 2.12ZM124.799 31.152c1.08.09 2.04-.72 2.12-1.8l.15-1.83c.09-1.08-.72-2.04-1.8-2.12-1.08-.09-2.04.72-2.12 1.8l-.15 1.83a1.97 1.97 0 0 0 1.8 2.12ZM19.074 14.592l-2.91 3.34 2.38.2 3.32-3.31-2.79-.23ZM13.577 14.142c-1.25.58-3.17 1.31-4.18 2.22 0 0-2.35.74-3.92 1.27l8.35.11 2.91-3.34M30.122 26.662c1.64.13 3.07-1.08 3.21-2.72l.42-5.16a2.978 2.978 0 0 0-2.72-3.21 2.978 2.978 0 0 0-3.21 2.72l-.42 5.16a2.966 2.966 0 0 0 2.72 3.21ZM133.465 35.152c1.64.13 3.07-1.08 3.21-2.72l.42-5.16a2.978 2.978 0 0 0-2.72-3.21 2.978 2.978 0 0 0-3.21 2.72l-.42 5.16a2.966 2.966 0 0 0 2.72 3.21ZM81.048 47.912l1.95.16c1.53.13 2.96-1.35 3.09-2.93l-.09.3c.13-1.58-1-2.95-2.53-3.08l-1.95-.16c-1.53-.13-2.87 1.05-3 2.62-.13 1.58 1 2.96 2.53 3.09ZM59.432 39.602l-.57 6.94c-.13 1.54.99 2.9 2.48 3.02l2.42-.02c-.95-.5-1.55-1.55-1.46-2.72l.57-6.94c.1-1.17.86-2.11 1.88-2.45l-2.39-.41c-1.48-.12-2.8 1.03-2.93 2.58Z"
        fill="#1870C9"
      ></path>
      <path
        d="m62.87 39.882-.57 6.93c-.13 1.54.99 2.9 2.48 3.02l1.78-.02 7.08-.05 6.21-.05c1.5.12 2.81-1.03 2.94-2.57l.35-4.25c.13-1.54-.98-2.89-2.48-3.01l-6.12-1.06-6.98-1.21-1.76-.31c-1.48-.11-2.8 1.04-2.93 2.58Z"
        fill="#85D6FF"
      ></path>
      <path
        d="m67.57 37.622-1 12.2 7.08-.05.9-10.95-6.98-1.2Z"
        fill="#BDE9FF"
      ></path>
      <path
        d="m65.785 42.072 32.47 2.67c1.22.1 2.3-.81 2.4-2.03l.48-5.8a.856.856 0 0 0-.79-.93l-33.83-2.78a.856.856 0 0 0-.93.79l-.59 7.15c-.04.47.32.89.79.93Z"
        fill="#1BA0E2"
      ></path>
      <path
        d="m160.207 32.972 24.05 1.98c.84.07 1.58-.56 1.65-1.4l.26-3.19a.163.163 0 0 0-.16-.18l-25.41-2.09a.163.163 0 0 0-.18.16l-.37 4.55c0 .08.07.16.16.17Z"
        fill="#1870C9"
      ></path>
    </svg>
  );
}

function DateCard({
  item,
  onClick,
}: {
  item: DatePrice;
  onClick?: () => void;
}) {
  const active = !!item.active;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-[6px] text-left transition h-[44px] min-w-[116px] p-[2px] overflow-visible
        ${active ? "bg-white/20" : "bg-transparent hover:bg-white/20"}`}
    >
      <div className="text-[13px] font-medium text-white/95 text-center">
        {item.dayLabel}
      </div>
      <div className="text-[12px] font-bold text-white text-center">
        {item.priceLabel}
      </div>
    </button>
  );
}

function PromoPill({
  leftIcon,
  text,
  leftImage,
}: {
  leftIcon?: IconName;
  text: string;
  leftImage?: string;
}) {
  return (
    <div className="inline-flex items-center gap-[4px] rounded-full border border-[#cdd0d1] bg-white py-[8px] px-[12px] text-[13px] text-slate-700 cursor-pointer">
      {leftIcon && <Icon name={leftIcon} size={16} />}

      {leftImage && (
        <div className="h-[16px] w-[16px]">
          <Image src={leftImage} alt="aa" width={16} height={16} />
        </div>
      )}

      <span className="whitespace-nowrap font-bold text-[12px] text-black">
        {text}
      </span>
    </div>
  );
}

export default function SearchPageTopBar() {
  const dates: DatePrice[] = [
    { id: "d1", dayLabel: "Wed, 11 Mar", priceLabel: "Rp 519.000" },
    { id: "d2", dayLabel: "Thu, 12 Mar", priceLabel: "Rp 962.000" },
    {
      id: "d3",
      dayLabel: "Fri, 13 Mar",
      priceLabel: "Rp 1.280.900",
      active: true,
    },
    { id: "d4", dayLabel: "Sat, 14 Mar", priceLabel: "Rp 1.508.000" },
    { id: "d5", dayLabel: "Sun, 15 Mar", priceLabel: "Rp 1.483.000" },
  ];

  const searchParams = useSearchParams();
  const airport = searchParams.get("ap")?.split(".");
  const date = searchParams.get("dt")?.split(".");
  const passanger = searchParams.get("ps")?.split(".");
  const seatClass = searchParams.get("sc");
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Oct",
    "Sep",
    "Nov",
    "Dec",
  ];

  useEffect(() => {
    console.log("masuuuk  ");
    console.log(airport);
    console.log(getDate(parseDateFromDmy(date![0])));
    console.log(passanger);
    console.log(seatClass);
  }, []);

  function parseDateFromDmy(dateStr: string): Date {
    const [day, month, year] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function getDate(d: Date) {
    console.log(dayNames[d.getDay()], d.getDay());
    return [
      [dayNames[d.getDay()], ","].join(""),
      d.getDate(),
      monthNames[d.getMonth()],
      d.getFullYear(),
    ].join(" ");
  }

  function getPassangerNum(pass: string[]) {
    const passangerNum: number =
      parseInt(pass[0]) + parseInt(pass[1]) + parseInt(pass[2]);
    return `${passangerNum} passenger(s)`;
  }

  const searchSummary: string[] = [
    getDate(parseDateFromDmy(date![0])),
    getPassangerNum(passanger!),
    SeatClassObject.find((s) => s.code === seatClass)!.label,
  ];

  return (
    <div className="w-full">
      <div className="mx-auto max-w-[1110px]">
        <div className="relative overflow-hidden rounded-[12px]">
          {/* decorative darker block (right) */}
          {/* <div className="absolute right-0 top-0 h-full w-[280px] rounded-l-3xl bg-blue-800/35" /> */}

          <div className="relative h-[220px] overflow-hidden">
            <svg
              viewBox="0 0 672 185"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M672 20c0-11.046-8.954-20-20-20H20C8.954 0 0 8.954 0 20v92.139c0 10.408 7.983 19.076 18.355 19.932l632 52.143c11.655.962 21.645-8.238 21.645-19.932V20Z"
                fill="#007CE8"
              ></path>
              <mask
                id="a"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="669"
                height="137"
                style={{ maskType: "alpha" }}
              >
                <path
                  d="M0 9.846C0 4.408 4.408 0 9.846 0h639.109c12.166 0 21.514 10.77 19.801 22.815l-.668 4.698c-9.345 65.723-67.73 113.161-133.974 108.855L91.608 107.602C40.08 104.253 0 61.482 0 9.846Z"
                  fill="#007CE8"
                ></path>
              </mask>
              <g mask="url(#a)">
                <path
                  d="M394.274 240.769c56.942-8.607 131.375-19.858 190.987-31.654C638.51 198.577 672 151.355 672 97.073V18c0-74.006-59.994-134-134-134H122C47.994-116-12-56.006-12 18v134.052c0 92.044 90.826 156.837 180.049 134.223 74.288-18.828 149.646-33.931 226.225-45.506Z"
                  fill="#1870C9"
                ></path>
                <path
                  d="M-127-301.319s111.381 69.475 209.934 146.083c52.883 41.156 161.504 107.483 175.94 176.688 19.846 87.361-94.025 175.741-161.296 220.019L.11 308.018-127-301.319Z"
                  fill="#29A5FE"
                ></path>
              </g>
            </svg>

            {/* plane illustration */}
            <div className="pointer-events-none absolute -right-[55px] top-[25px] opacity-90">
              <PlaneIcon />
            </div>
          </div>

          {/* Search bar row */}
          <div className="absolute top-0 w-[737px]">
            <div className="px-[12px] pt-[12px]">
              <div className="relative z-10 flex items-center bg-[#235d9f] rounded-[12px] w-[515px] h-[63px] transition-[width] duration-200 ease-out has-[.price-alert:hover]:w-[632px]  has-[.change-search:hover]:w-[632px]">
                <div className="flex items-center justify-between gap-3 rounded-[12px] bg-white px-5 shadow-sm h-[63px] w-[468px] z-11 transition-[width] duration-200 ease-out has-[.change-search:hover]:w-[580px]">
                  <div className="min-w-0">
                    <div className="truncate text-[16px] items-center gap-1 font-semibold text-[#0071ce] flex ">
                      Jakarta (JKTA)
                      <Icon
                        name="arrowRight"
                        size={14}
                        className="align-center"
                      />
                      Singapore (SIN)
                    </div>
                    <div className="mt-1 flex flex-wrap items-center truncate text-[14px] text-[#687176] font-medium">
                      {searchSummary.map((item, i) => (
                        <React.Fragment key={item}>
                          {i > 0 && <span className="mx-2 ">|</span>}
                          <span>{item}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="change-search group flex items-center h-10 w-10 hover:w-[150px] overflow-hidden rounded-xl transition-[width] duration-200 ease-out">
                    <button
                      type="button"
                      className="flex items-center justify-end w-full h-full hover:gap-2"
                      aria-label="Change search"
                    >
                      <span className="overflow-hidden whitespace-nowrap max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100 transition-all duration-200 text-[14px] font-semibold text-[#0194f3]">
                        Change search
                      </span>

                      <Icon
                        name="search"
                        className="text-[#0194f3]"
                        size={14}
                      />
                    </button>
                  </div>
                </div>

                <div className="price-alert group ml-auto flex items-center h-[44px] rounded-[10px] pr-[20px]">
                  <span className="overflow-hidden whitespace-nowrap max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100 transition-all duration-200 text-[14px] font-semibold text-[#B7F400]">
                    Price Alerts
                  </span>

                  <span className="ml-2 grid place-items-center text-[#B7F400]">
                    <Icon name="bell" size={16} />
                  </span>
                </div>
              </div>
            </div>

            {/* Date strip row */}
            <div className="px-[12px] pt-[8px]">
              <div className="relative z-10 flex rounded-[12px] bg-[#0264c8] ring-1 ring-white/10 h-[60px]">
                <div className="flex items-center max-w-[641px] ">
                  <button
                    type="button"
                    className="grid max-h-[36px] max-w-[24px] place-items-center text-white cursor-pointer"
                    aria-label="Previous date"
                  >
                    <Icon name="chevronLeft" />
                  </button>

                  <div className="flex flex-1 gap-[4px] overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ">
                    {dates.map((d) => (
                      <DateCard key={d.id} item={d} onClick={() => {}} />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="grid max-h-[36px] max-w-[24px] place-items-center text-white cursor-pointer"
                    aria-label="Next date"
                  >
                    <Icon name="chevronRight" />
                  </button>
                </div>

                <div className="grid rounded-r-[12px] w-full bg-[#0264c8] shadow-[0_2px_5px_rgba(3,18,26,0.15)] cursor-pointer">
                  <button
                    type="button"
                    className="relative grid h-[37px] items-center gap-1 text-[13px] font-semibold text-white justify-items-center cursor-pointer place-self-center"
                    aria-label="Open calendar"
                  >
                    <Icon name="calendar" size={16} />
                    <span className="text-[12px]">Calendar</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Promo Pill */}
            <div className="px-[12px] pt-[8px]">
              <div className="relative z-10 flex rounded-[12px] bg-white ring-1 ring-white/10 h-[60px] shadow-[0_2px_5px_rgba(3,18,26,0.15)] px-[16px] py-[12px]">
                <div className="flex items-center max-w-[615px] ">
                  <div className="flex items-center gap-[8px] overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <PromoPill
                      leftImage={`https://ik.imagekit.io/tvlk/image/imageResource/2026/01/20/1768892150796-0d2a05aea6cc74f9d5c48d99f9148e78.png?tr=dpr-2,h-16,q-75,w-16`}
                      text="Raya Sale"
                    />
                    <PromoPill
                      leftIcon={"ciclePercent"}
                      text="Up to 20% Baggage Discount"
                    />
                    <PromoPill
                      leftIcon={"gift"}
                      text="Code 'FLYOVERSEANOW' for your first flight"
                    />

                    <div className="ml-auto flex items-center gap-2">
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        aria-label="Previous promo"
                      >
                        <Icon name="chevronLeft" />
                      </button>
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        aria-label="Next promo"
                      >
                        <Icon name="chevronRight" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex w-full grid grid-flow-col justify-items-end">
                  <button
                    type="button"
                    className="grid max-w-[24px] place-items-center text-[#0071ce] cursor-pointer"
                    aria-label="Previous date"
                  >
                    <Icon name="chevronLeft" size={20} />
                  </button>

                  <button
                    type="button"
                    className="grid max-w-[24px] place-items-center text-[#0071ce] cursor-pointer"
                    aria-label="Next date"
                  >
                    <Icon name="chevronRight" size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Promo strip */}
        {/* <div className="absolute relative -mt-4 rounded-2xl bg-white px-5 py-4 shadow-md ring-1 ring-slate-100 z-10">
          <div className="flex items-center gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <PromoPill
              left={
                <span className="grid h-6 w-6 place-items-center rounded-full bg-sky-50 text-sky-600">
                  %
                </span>
              }
              text="Raya Sale"
            />
            <PromoPill
              left={
                <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-50 text-rose-600">
                  🎒
                </span>
              }
              text="Up to 20% Baggage Discount"
            />
            <PromoPill
              left={
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                  🏷️
                </span>
              }
              text="Code 'FLYOVERSEANOW' for your first flight"
            />

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="Previous promo"
              >
                <Icon name="chevronLeft" />
              </button>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="Next promo"
              >
                <Icon name="chevronRight" />
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}
