import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function PriceRange() {
  const [minValue, setMinValue] = useState(0);
  const [maxValue, setMaxValue] = useState(16000000);
  const [maxTouched, setMaxTouched] = useState(false);
  const MIN_MAX_PRICE = 50000;
  const [showError, setShowError] = useState(false);
  const inputContainerRef = useRef<HTMLDivElement>(null);
  const [tooltipPos, setTooltipPos] = useState({ top: 0, left: 0 });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (showError) {
      const timer = setTimeout(() => {
        setShowError(false);
        if (maxValue < MIN_MAX_PRICE) {
          setMaxValue(MIN_MAX_PRICE);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [showError, maxValue]);

  useEffect(() => {
    const updatePosition = () => {
      if (inputContainerRef.current) {
        const rect = inputContainerRef.current.getBoundingClientRect();
        setTooltipPos({
          top: rect.top, // Tooltip bottom aligns with input top
          left: rect.left + rect.width / 2, // Center horizontally
        });
      }
    };

    if (mounted) {
      updatePosition();
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
    }

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [showError, mounted]);

  return (
    <div className="flex flex-col items-stretch gap-y-3 p-3 border border-gray-200 rounded-[10px] bg-white relative z-0">
      <div className="flex flex-col">
        <div className="flex flex-row items-center justify-between">
          <span className="text-sm leading-5 font-bold text-[#03121A] whitespace-pre-wrap break-words">
            Price Range
          </span>
          <div className="flex flex-col"></div>
          <div className="flex flex-col rounded-md select-none cursor-pointer focus:outline-none touch-manipulation">
            <div className="flex flex-row items-center justify-center select-none cursor-pointer">
              <span className="text-sm leading-4 font-bold text-[#0264C8] text-center whitespace-pre-wrap break-words select-none cursor-pointer">
                Reset
              </span>
            </div>
          </div>
        </div>
        <span className="text-xs leading-4 font-medium text-[#687176] whitespace-pre-wrap break-words font-sans">
          Per room, per night
        </span>
      </div>

      <div className="flex flex-col">
        <div className="flex flex-col-reverse gap-y-3">
          <div className="flex flex-row justify-between">
            {/* input min */}
            <div className="flex flex-row items-center px-1.5 py-1 w-[109px] border border-[#CDD0D1] rounded-full bg-white select-none z-2">
              <span className="text-[11px] font-medium leading-4 text-[#03121A] mr-1 select-none break-words">
                IDR
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={minValue.toLocaleString("id-ID")}
                onChange={(e) => {
                  // ambil hanya angka
                  const raw = e.target.value.replace(/[^0-9]/g, "");

                  // kalau user hapus semua, tetap 0
                  const numberValue = raw === "" ? 0 : Number(raw);

                  // pastikan tidak pernah < 0
                  setMinValue(Math.max(0, numberValue));
                }}
                className="w-[66px] text-[11px] leading-[11px] font-medium font-sans border-0 bg-transparent select-none appearance-none"
              />
            </div>

            {/* input max */}
            <div className="flex flex-col z-30">
              <div className="flex flex-col relative" ref={inputContainerRef}>
                {mounted &&
                  createPortal(
                    <div
                      className="fixed z-[9999] pointer-events-none"
                      style={{
                        top: tooltipPos.top,
                        left: tooltipPos.left,
                      }}
                    >
                      <div
                        className={`flex flex-col items-stretch flex-shrink-0 w-[150px] absolute bottom-0 left-0 -translate-x-1/2 z-0 transition-transform transition-opacity duration-200 pointer-events-auto ${showError
                          ? "-translate-y-1 opacity-100"
                          : "-translate-y-5 opacity-0 hidden"
                          }`}
                      >
                        <div className="flex flex-col items-stretch flex-shrink-0 w-0 h-0 absolute left-1/2 bottom-0 z-[1] rounded-[2px] border-[8px] border-[#E7090E] -rotate-45 origin-bottom-left pointer-events-auto"></div>
                        <div className="flex flex-col items-stretch flex-shrink-0 relative z-[1] px-3 py-2 mb-2 rounded-[6px] bg-[#E7090E] shadow-[0_4px_10px_rgba(3,18,26,0.15)] overflow-hidden pointer-events-auto">
                          <div
                            dir="auto"
                            className="inline text-[12px] leading-4 font-medium text-white font-sans whitespace-pre-wrap break-words pointer-events-auto antialiased"
                          >
                            Maximum price can&apos;t be less than Rp 50.000
                          </div>
                        </div>
                      </div>
                    </div>,
                    document.body
                  )}
                <div className="flex flex-row items-center relative w-[109px] px-[6px] py-[4px] border border-[#cdd0d1] rounded-full bg-white select-none flex-grow-0 flex-shrink-0 z-20">
                  <span className="inline text-[11px] leading-[16px] font-medium font-sans text-[#031216] mr-1 select-none whitespace-pre-wrap break-words">
                    IDR
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={maxValue.toLocaleString("id-ID")}
                    onChange={(e) => {
                      // ambil hanya angka
                      const raw = e.target.value.replace(/[^0-9]/g, "");

                      // kalau user hapus semua, tetap 0
                      const numberValue = raw === "" ? 0 : Number(raw);

                      // pastikan tidak pernah < 0
                      const finalVal = Math.max(0, numberValue);
                      setMaxValue(finalVal);

                      //kalau input max 0, muncul validasi
                      setMaxTouched(true);

                      if (finalVal < MIN_MAX_PRICE) {
                        setShowError(true);
                      } else {
                        setShowError(false);
                      }
                    }}
                    className="w-[66px] text-[11px] leading-[11px] font-medium font-sans border-0 bg-transparent select-none appearance-none"
                  />
                </div>
              </div>
            </div>
            {/* <div className="flex flex-col w-full h-[1px] bg-[#cdcdd1] absolute top-1/2 z-1"></div> */}
          </div>
          <div className="flex flex-col">
            <div
              className="flex flex-col justify-center relative h-10 z-20"
              data-testid="slider-container"
            >
              <div className="relative h-1 mx-6 bg-gray-300 rounded-[2px]"></div>
              <div
                className="absolute h-1 bg-blue-500 rounded-[2px]"
                style={{ left: 28, width: 169 }}
              ></div>
              <div
                className="absolute flex items-center justify-center bg-white border border-gray-300 rounded-full shadow-md"
                style={{
                  width: 28,
                  height: 28,
                  transform: "translateX(0px)",
                  zIndex: 0,
                }}
              >
                <div
                  className="relative flex items-stretch justify-stretch bg-white border-2 border-gray-100 rounded-full"
                  style={{
                    width: 14,
                    height: 14,
                    zIndex: 0,
                  }}
                ></div>
              </div>
              <div
                className="absolute flex items-center justify-center bg-white border border-gray-300 rounded-[14px]"
                style={{
                  width: 28,
                  height: 28,
                  transform: "translateX(197px)",
                  zIndex: 0,
                }}
              >
                <div
                  className="relative flex items-stretch bg-transparent rounded-full border-2 border-gray-100"
                  style={{ width: 14, height: 14, zIndex: 0 }}
                ></div>
              </div>
              <div
                className="absolute top-0 left-0 right-0 bottom-0 flex flex-col items-stretch"
                style={{
                  marginTop: -4,
                  marginBottom: -4,
                  marginLeft: -10,
                  marginRight: -10,
                  backgroundColor: "transparent",
                  zIndex: 0,
                }}
              ></div>
              <div
                className="absolute top-0 left-0 right-0 bottom-0 flex flex-col items-stretch"
                style={{
                  marginTop: -4,
                  marginBottom: -4,
                  marginLeft: -10,
                  marginRight: -10,
                  backgroundColor: "transparent",
                  zIndex: 0,
                }}
              ></div>
            </div>
            {/* <div className="absolute left-0 top-[19px] w-full h-0.5 bg-gray-300"></div> */}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex flex-col"></div>
        </div>
      </div>
    </div>
  );
}
