import React from "react";
export default function RecentFilter() {
  return (
    <div className="flex flex-col items-stretch flex-shrink-0 sticky top-[94px] z-[90]">
      <div className="flex flex-col items-stretch relative z-0 p-3 gap-3 bg-white border border-[#F2F3F3] rounded-[10px] shadow-md">
        <div className="flex flex-row items-center justify-between relative z-0">
          <div className="flex-1 font-bold text-[14px] leading-5 text-[#03121A] line-clamp-2 break-words whitespace-pre-wrap text-left overflow-hidden">
            Recent Filter
          </div>
          <div className="flex flex-col items-stretch relative z-0"></div>
          <div
            aria-live="polite"
            role="button"
            data-testid="reset-filter"
            aria-disabled="true"
            className="flex flex-col items-stretch relative z-0 rounded-md select-none outline-0 shadow-none"
          >
            <div className="flex flex-row items-center justify-center relative z-0 select-none opacity-100">
              <div className="inline-block select-none text-center font-bold text-gray-300 text-sm leading-4">
                Clear
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-row flex-1 items-stretch relative">
          <div className="flex flex-col flex-1 relative overflow-y-auto max-h-[90px]">
            <div className="flex flex-col relative">
              <div className="flex flex-row flex-wrap gap-y-2 gap-x-1 relative">
                <div className="flex flex-col relative cursor-pointer select-none transition-opacity">
                  <div className="flex items-center cursor-pointer relative rounded-full px-1.5 py-1 bg-white gap-1 max-w-full border border-gray-200">
                    <div className="flex flex-col flex-1 relative cursor-pointer select-none">
                      <div className="flex items-center gap-1 select-none cursor-pointer text-left font-medium text-[12px] leading-4 text-[#03121a] truncate">
                        <span className="inline select-none cursor-pointer text-left font-medium text-[12px] leading-4 truncate">
                          Restaurant
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="flex flex-col items-stretch relative z-0 select-none cursor-pointer transition-opacity"
                  data-testid="recent-item-GUEST_RATING_7"
                >
                  <div className="flex flex-row items-center relative z-0 select-none cursor-pointer rounded-full px-1.5 py-1 bg-white gap-1 max-w-full border border-gray-200">
                    <div
                      dir="auto"
                      className="flex items-center gap-x-1 select-none cursor-pointer truncate relative max-w-full text-xs leading-4 font-medium text-[#031216]"
                    >
                      <span className="select-none cursor-pointer font-medium text-xs leading-4 text-[#0071CE]">
                        7+
                      </span>
                      <span className="select-none cursor-pointer font-medium text-xs leading-4 text-[#0071CE]">
                        Convenient
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
