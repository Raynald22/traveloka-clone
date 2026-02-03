import { cn } from "@/shared/utils/cn";

export function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs transition",
        active ? "border-teal-200 bg-teal-50 text-teal-700" : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
      )}
    >
      {children}
    </button>
  );
}
