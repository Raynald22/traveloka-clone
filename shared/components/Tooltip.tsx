import { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface TooltipProps {
  text: string;
  children?: ReactNode;
  className?: string;
  variant?: "default" | "validation";
  isVisible?: boolean;
}

export function Tooltip({
  text,
  children,
  className,
  variant = "default",
  isVisible
}: TooltipProps) {
  const isDefault = variant === "default";
  const isValidation = variant === "validation";

  return (
    <div className={cn("group relative", isDefault ? "w-fit" : "w-full")}>
      {children}
      {isValidation && (
        <div
          className={cn(
            "absolute bottom-full left-1/2 -translate-x-1/2 flex flex-col shrink-0 w-auto z-50 transition-[opacity,transform] duration-200 pointer-events-none mb-2",
            isVisible ? "opacity-100 -translate-y-1" : "opacity-0 -translate-y-5",
            className
          )}
        >
          {/* Arrow */}
          <div
            className="absolute bottom-0 left-1/2 z-10 flex flex-col shrink-0 w-0 h-0 border-[8px] rounded-[2px] border-[#e7090e] -rotate-45 origin-bottom-left"
          ></div>

          {/* Content Box */}
          <div className="relative z-10 flex flex-col shrink-0 mb-2 px-3 py-2 rounded-md overflow-hidden bg-[#e7090e] shadow-[0_4px_10px_rgba(3,18,26,0.15)]">
            <div className="text-base leading-6 font-medium text-white text-center whitespace-pre-wrap break-words min-w-[200px] max-w-[280px]">
              {text}
            </div>
          </div>
        </div>
      )}
      {isDefault && (
        <div
          className={cn(
            "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 hidden group-hover:block whitespace-nowrap opacity-100 translate-y-0",
            className
          )}
        >
          <div className="relative px-3 py-2 text-sm font-bold text-white bg-[#03121A] rounded-[4px] shadow-sm">
            {text}
            <div className="absolute top-full left-1/2 -mt-2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 bg-[#03121A]" />
          </div>
        </div>
      )}
    </div>
  );
}
