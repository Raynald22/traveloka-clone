import { Icon } from "@/shared/components/Icon";
import { cn } from "@/shared/utils";
import React, { useEffect, useMemo, useRef, useState } from "react";

type SortKey =
  | "lowest_price"
  | "shortest_duration"
  | "direct_first"
  | "earliest_departure"
  | "latest_departure"
  | "earliest_arrival"
  | "latest_arrival";

type SortOption = {
  key: SortKey;
  label: string;
  sub?: string;
};

function useClickOutside<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      const el = ref.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) onOutside();
    }
    window.addEventListener("mousedown", handler);
    return () => window.removeEventListener("mousedown", handler);
  }, [onOutside]);

  return ref;
}

function SortIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      data-id="IcSystemToolSort"
    >
      <path
        d="M4.50012 4.5C4.91433 4.5 5.25012 4.83579 5.25012 5.25V16.9395L6.46984 15.7197C6.76274 15.4268 7.2375 15.4268 7.53039 15.7197C7.82328 16.0126 7.82328 16.4874 7.53039 16.7803L5.03039 19.2803C4.7375 19.5732 4.26274 19.5732 3.96984 19.2803L1.46984 16.7803L1.41809 16.7236C1.17778 16.4291 1.19524 15.9943 1.46984 15.7197C1.74445 15.4451 2.17917 15.4277 2.47375 15.668L2.53039 15.7197L3.75012 16.9395V5.25C3.75012 4.83579 4.0859 4.5 4.50012 4.5ZM15.837 16.5039C16.2151 16.5424 16.5099 16.8618 16.5099 17.25C16.5099 17.6382 16.2151 17.9576 15.837 17.9961L15.7599 18H10.0001C9.5859 18 9.25012 17.6642 9.25012 17.25C9.25012 16.8358 9.5859 16.5 10.0001 16.5H15.7599L15.837 16.5039ZM19.1964 10.5039C19.5748 10.5421 19.8702 10.8615 19.8702 11.25C19.8702 11.6385 19.5748 11.9579 19.1964 11.9961L19.1202 12H10.0001C9.5859 12 9.25012 11.6642 9.25012 11.25C9.25012 10.8358 9.5859 10.5 10.0001 10.5H19.1202L19.1964 10.5039ZM22.0773 4.50391C22.4552 4.54253 22.7501 4.86183 22.7501 5.25C22.7501 5.63817 22.4552 5.95747 22.0773 5.99609L22.0001 6H10.0001C9.5859 6 9.25012 5.66421 9.25012 5.25C9.25012 4.83579 9.5859 4.5 10.0001 4.5H22.0001L22.0773 4.50391Z"
        fill="#242628"
      ></path>
    </svg>
  );
}

function QuickCard({
  title,
  price,
  duration,
  active,
  onClick,
}: {
  title: string;
  price?: string;
  duration?: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "box-content flex-none shrink-0 w-[206px] rounded-[12px] px-[12px] py-[8px] text-left transition",
        active
          ? "bg-[#f7f9fa] border-[#f7f9fa]"
          : "bg-white hover:ring-2 hover:ring-[#0194f3] hover:bg-[#ecf8ff]",
      )}
    >
      <div className="gap-[4px]">
        <div className="text-[#0194f3] text-[14px] font-medium">{title}</div>
        <div className="gap-[2px]">
          {price ? (
            <div className="text-[12px] font-semibold text-[#707577]">
              {price}
            </div>
          ) : null}
          {duration ? (
            <div className="text-[10px] text-[#707577] font-semibold">
              {duration}
            </div>
          ) : null}
        </div>
      </div>
    </button>
  );
}

export function SearchPageSortingSection() {
  const [active, setActive] = useState<SortKey>("lowest_price");
  const [open, setOpen] = useState(false);

  const otherOptions: SortOption[] = useMemo(
    () => [
      {
        key: "direct_first",
        label: "Direct flights first",
        sub: "Rp 1.025.100",
      },
      { key: "earliest_departure", label: "Earliest departure" },
      { key: "latest_departure", label: "Latest departure" },
      { key: "earliest_arrival", label: "Earliest arrival" },
      { key: "latest_arrival", label: "Latest arrival" },
    ],
    [],
  );

  const activeIsOther = useMemo(
    () => !["lowest_price", "shortest_duration"].includes(active),
    [active],
  );

  const dropdownRef = useClickOutside<HTMLDivElement>(() => setOpen(false));

  const othersLabel = useMemo(() => {
    if (!activeIsOther) return "Others";
    const found = otherOptions.find((o) => o.key === active);
    return found?.label ?? "Others";
  }, [active, activeIsOther, otherOptions]);

  return (
    <div className="w-full mb-[8px]">
      <div className="rounded-[8px] bg-white shadow-[0_1px_2px_rgba(3,18,26,0.2)] px-[12px] py-[8px]">
        <div className="flex gap-[8px]">
          <QuickCard
            title="Lowest price"
            price="Rp 1.015.875"
            duration="4h 30m"
            active={active === "lowest_price"}
            onClick={() => {
              setActive("lowest_price");
              setOpen(false);
            }}
          />

          <QuickCard
            title="Shortest duration"
            duration="1h 40m"
            active={active === "shortest_duration"}
            onClick={() => {
              setActive("shortest_duration");
              setOpen(false);
            }}
          />

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "box-content shrink-0 w-[206px] h-[50px] relative flex items-center justify-center rounded-[12px] px-[12px] pt-[8px] text-left transition",
                "bg-slate-50 cursor-pointer bg-white hover:ring-2 hover:ring-[#0194f3] hover:bg-[#ecf8ff]",
              )}
            >
              <span className="inline-flex items-center gap-3 text-slate-700">
                <span className="text-slate-700">
                  <SortIcon />
                </span>
                <span className="text-[14px] font-medium text-[#687176]">{othersLabel}</span>
                {open ? <Icon name="chevronUp" size={20} className="text-[#687176]"/> : <Icon name="chevronDown" size={20} className="text-[#687176]"/>}
              </span>
            </button>

            {open ? (
              <div
                className="
                  absolute right-0 w-[260px]
                  rounded-[6px] bg-white
                  shadow-lg ring-1 ring-slate-200
                  overflow-hidden
                  z-50
                "
              >
                {otherOptions.map((opt, idx) => {
                  const selected = active === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => {
                        setActive(opt.key);
                        setOpen(false);
                      }}
                      className={[
                        "w-full text-left px-5 py-4 transition",
                        "hover:bg-slate-50",
                        selected ? "bg-slate-50" : "bg-white",
                        idx !== 0 ? "border-t border-slate-100" : "",
                      ].join(" ")}
                    >
                      <div className="text-[16px] font-medium">
                        {opt.label}
                      </div>
                      {opt.sub ? (
                        <div className="mt-1 text-[12px] font-medium text-[#687176]">
                          {opt.sub}
                        </div>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* debug / contoh output
      <div className="mt-3 text-[13px] text-slate-500">
        Active sort: {active}
      </div> */}
    </div>
  );
}
