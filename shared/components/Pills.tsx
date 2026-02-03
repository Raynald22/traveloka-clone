import { cn } from "@/shared/utils/cn";

interface PillItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface PillsProps {
  items: PillItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Pills({ items, activeId, onChange, className }: PillsProps) {
  return (
    <div className={cn("inline-flex gap-2", className)}>
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition-all",
              isActive
                ? "bg-[#0194F3] text-white shadow-sm"
                : "bg-[#03121a4d] text-white"
            )}
          >
            {item.icon && (
              <span className={cn(isActive ? "text-white" : "")}>
                {item.icon}
              </span>
            )}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
