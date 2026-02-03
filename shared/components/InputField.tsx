import { cn } from "@/shared/utils/cn";

type Props = {
  label: string;
  placeholder?: string;
  value?: string;
  rightSlot?: React.ReactNode;
  leftSlot?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  onChange?: (value: string) => void;
};

export function InputField({
  label,
  placeholder,
  value,
  leftSlot,
  rightSlot,
  disabled,
  className,
  inputClassName,
  onChange,
}: Props) {
  return (
    <label className={cn("block", className)}>
      <div className="text-xs font-semibold text-zinc-700">{label}</div>

      <div
        className={cn(
          "mt-1 flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-sm",
          disabled ? "opacity-60" : "focus-within:border-teal-400"
        )}
      >
        {leftSlot ? <span className="shrink-0">{leftSlot}</span> : null}

        <input
          disabled={disabled}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "h-full w-full bg-transparent outline-none",
            inputClassName
          )}
        />

        {rightSlot ? <span className="shrink-0">{rightSlot}</span> : null}
      </div>
    </label>
  );
}
