import { cn } from "@/shared/utils/cn";
import { Icon } from "./Icon";
import { type ReactNode } from "react";

type IconName = "location" | "calendar" | "user" | "hotel" | "search";

interface SearchFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  icon?: IconName;
  onClick?: () => void;
  className?: string;
  readOnly?: boolean;
  type?: "input" | "button";
  rightIcon?: ReactNode;
}

export function SearchField({
  label,
  value,
  placeholder,
  icon,
  onClick,
  className,
  readOnly = false,
  type = "input",
  rightIcon,
}: SearchFieldProps) {
  const content = (
    <div
      className={cn(
        "flex h-14 items-center gap-3 rounded-lg bg-white border border-zinc-200 px-4 transition",
        onClick || type === "button"
          ? "cursor-pointer hover:border-[#0194F3]"
          : "hover:border-[#0194F3]",
        className
      )}
      onClick={onClick}
    >
      {icon && <Icon name={icon} className="h-5 w-5 text-[#0194F3] shrink-0" />}

      {type === "input" ? (
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          readOnly={readOnly || !!onClick}
          className="flex-1 bg-transparent outline-none text-sm font-medium text-zinc-900 placeholder:text-zinc-400"
        />
      ) : (
        <span className="flex-1 text-left text-sm font-medium text-zinc-900">
          {value || <span className="text-zinc-400">{placeholder}</span>}
        </span>
      )}

      {rightIcon}
    </div>
  );

  if (label) {
    return (
      <div>
        <div className="mb-1.5 text-xs font-semibold text-white">{label}</div>
        {content}
      </div>
    );
  }

  return content;
}
