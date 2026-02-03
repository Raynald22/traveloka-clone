import React, { useEffect, useRef, useState } from "react";

export type Range = { min: number; max: number };

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export function DualThumbSlider({
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  className = "",
}: {
  min?: number;
  max?: number;
  step?: number;
  value: Range;
  onChange: (v: Range) => void;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = useState<"min" | "max" | null>(null);

  const minVal = clamp(value.min, min, max);
  const maxVal = clamp(value.max, min, max);

  const minPct = ((minVal - min) / (max - min)) * 100;
  const maxPct = ((maxVal - min) / (max - min)) * 100;

  function snapToStep(v: number) {
    const snapped = Math.round(v / step) * step;
    return clamp(snapped, min, max);
  }

  function valueFromClientX(clientX: number) {
    const el = trackRef.current;
    if (!el) return min;
    const rect = el.getBoundingClientRect();
    const x = clamp(clientX - rect.left, 0, rect.width);
    const pct = rect.width === 0 ? 0 : x / rect.width;
    const raw = min + pct * (max - min);
    return snapToStep(raw);
  }

  function startDrag(which: "min" | "max") {
    setDragging(which);
  }

  useEffect(() => {
    if (!dragging) return;

    function onMove(e: PointerEvent) {
      const next = valueFromClientX(e.clientX);

      if (dragging === "min") {
        const newMin = Math.min(next, maxVal - step);
        onChange({ min: newMin, max: maxVal });
      } else {
        const newMax = Math.max(next, minVal + step);
        onChange({ min: minVal, max: newMax });
      }
    }

    function onUp() {
      setDragging(null);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging, minVal, maxVal, min, max, step, onChange]);

  function onTrackPointerDown(e: React.PointerEvent) {
    const next = valueFromClientX(e.clientX);
    const distToMin = Math.abs(next - minVal);
    const distToMax = Math.abs(next - maxVal);

    if (distToMin <= distToMax) {
      const newMin = Math.min(next, maxVal - step);
      onChange({ min: newMin, max: maxVal });
      startDrag("min");
    } else {
      const newMax = Math.max(next, minVal + step);
      onChange({ min: minVal, max: newMax });
      startDrag("max");
    }
  }

  return (
    <div
      ref={trackRef}
      onPointerDown={onTrackPointerDown}
      className={`relative h-1 rounded bg-slate-300 mx-[14px] ${className}`}
    >
      <div
        className="absolute h-1 rounded bg-[#0194f3]"
        style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
      />

      <div
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={minVal}
        tabIndex={0}
        onPointerDown={(e) => {
          e.stopPropagation();
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          startDrag("min");
        }}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border border-[#cdd0d1] bg-white shadow h-[28px] w-[28px] flex items-center justify-center"
        style={{
          left: `${minPct}%`,
          zIndex: dragging === "min" ? 30 : 20,
        }}
      >
        <div className="border rounded-full h-[14px] w-[14px] border-[#f7f9fa]" />
      </div>

      <div
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={maxVal}
        tabIndex={0}
        onPointerDown={(e) => {
          e.stopPropagation();
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          startDrag("max");
        }}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border border-[#cdd0d1] bg-white shadow h-[28px] w-[28px] flex items-center justify-center"
        style={{
          left: `${maxPct}%`,
          zIndex: dragging === "max" ? 30 : 20,
        }}
      >
        <div className="border rounded-full h-[14px] w-[14px] border-[#f7f9fa]" />
      </div>
    </div>
  );
}
