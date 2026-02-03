import { cn } from "@/shared/utils/cn";

type TimelinePointRowProps = {
  time: string;
  date: string;

  title: string;
  subtitle?: string;
  terminal?: string;

  dotVariant?: "filled" | "outlined";
  dotColorClass?: string;
  leftWidthClass?: string;
  gapRightClass?: string;
};

export function SearchPageMainCardDetailTimeline({
  time,
  date,
  title,
  subtitle,
  terminal,
  dotVariant = "filled",
  dotColorClass = "bg-[rgb(1,148,243)] top-[0px]",
  leftWidthClass = "w-[50px]",
  gapRightClass = "mr-[14px]",
}: TimelinePointRowProps) {
  const isOutlined = dotVariant === "outlined";

  return (
    <div className="flex">
      {/* kiri */}
      <div className={cn(leftWidthClass, "grid grid-rows-[auto_1fr]")}>
        <div className={cn("text-[rgb(3,18,26)] font-medium text-[14px]", isOutlined && "mb-[8px]")}>
          {time}
        </div>
        <div className="text-[rgb(104,113,118)] font-medium text-[12px]">
          {date}
        </div>
      </div>

      {/* tengah */}
      <div className={cn("relative w-[22px] flex justify-center", gapRightClass)}>
        {isOutlined && (
            <div className="absolute top-[15px] bottom-[0px] w-px bg-[rgba(104,113,118,0.25)]" />
        )}
        <div
          className={cn(
            "absolute z-10 h-[12px] w-[12px] rounded-full",
            isOutlined
              ? "bg-white top-[10px] border-2 border-[rgb(1,148,243)]"
              : dotColorClass + "",
          )}
        />
      </div>

      {/* kanan */}
      <div className="grid">
        <div className={cn("text-[rgb(3,18,26)] font-medium text-[14px]", isOutlined && "mb-[8px]")}>
          {title}
        </div>

        {subtitle ? (
          <div className="text-[rgb(104,113,118)] font-medium text-[12px]">
            {subtitle}
          </div>
        ) : null}

        {terminal ? (
          <div className="text-[rgb(104,113,118)] font-medium text-[12px]">
            {terminal}
          </div>
        ) : null}
      </div>
    </div>
  );
}
