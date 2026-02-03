import { DualThumbSlider } from "@/shared/components/DualThumbSlider";
import { DualThumbSliderType } from "@/shared/types/dualThumbSlider";
import { useEffect, useState } from "react";

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export function FlightDuration({
  min = 0,
  max = 28,
  value,
  onChange,
}: {
  min?: number;
  max?: number;
  value: DualThumbSliderType;
  onChange: (v: DualThumbSliderType) => void;
}) {
  const minVal = clamp(value.min, min, max);
  const maxVal = clamp(value.max, min, max);

  const PRICE_MIN = 1280900;
  const PRICE_MAX = 18929900;
  const PRICE_STEP = Math.round((PRICE_MAX - PRICE_MIN)/10000000);
  const [price, setPrice] = useState({ min: 500_000, max: 2_000_000 });
  
  // useEffect(() => {
  //   console.log("price", price)
  // }, [price])

  return (
    <div className="w-full py-[20px]">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[14px]">Flight Duration</span>
        <span className="text-[14px]">
          {minVal}h - {maxVal}h
        </span>
      </div>

      <div className="relative py-5">
        <DualThumbSlider
          value={value}
          onChange={onChange}
          min={0}
          max={28}
          step={1}
        />
        {/* <DualThumbSlider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={price}
          onChange={setPrice}
        /> */}

        <div className="mt-4 flex justify-between text-[14px] text-[#687176] mx-[10px]">
          <span>{min}h</span>
          <span>{max}h</span>
        </div>
      </div>
    </div>
  );
}
