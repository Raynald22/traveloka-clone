import React from "react";

type TabButtonProps = {
  label: string;
  active: boolean;
  onClick: () => void;
};

export default function TabButtonCard({
  label,
  active,
  onClick,
}: TabButtonProps) {
  return (
    <div className="flex gap-6 pt-4 text-md font-semibold leading-5 items-start">
      <button
        className={`${active ? "text-[#0A9AF2]" : "text-[#707577]"} inline-flex flex-col items-center gap-2 cursor-pointer whitespace-nowrap`}
        onClick={(e) => {e.stopPropagation(); onClick()}}
      >
        <span>{label}</span>
        <span
          className={`left-1/2 bottom-0 w-[70px] h-[3px] rounded-full bg-[#0A9AF2] ${!active ? "invisible" : ""}`}
        />
      </button>
    </div>
  );
}
