import clsx from "clsx";
import React from "react";

interface StepperProps {
  step?: number;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onActionClick?: () => void;
  className?: string;
}

export default function TrainStepper({
  step,
  title,
  subtitle,
  actionLabel,
  onActionClick,
  className,
}: StepperProps) {
  return (
    <div
      className={clsx(
        "w-full bg-[#0D99FF] flex items-center justify-between px-6 py-5",
        className,
      )}
    >
      <div className="flex items-center">
        {/* Step Box */}
        <div className="pr-6 mr-6 br-r-2 border-r-2 h-[52] border-white">
          <div className="text-white font-bold text-[32px] leading-10">{step}</div>
        </div>

        {/* Text */}
        <div className="text-white w-[70%]">
          <div className="text-md font-bold leading-tight">{title}</div>
          <div className="text-xs font-medium">{subtitle}</div> 
        </div>
      </div>

      {/* Action Button */}
      {actionLabel && (
        <button
          onClick={onActionClick}
          className="border-1 border-[#f2f3f3] text-white font-bold text-sm leading-4 px-5 py-2 rounded-lg cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
