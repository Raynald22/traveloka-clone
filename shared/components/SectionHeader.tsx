import { ReactNode } from "react";

export function SectionHeader({
  title,
  actionLabel,
  icon,
  subtitle,
}: {
  title: string;
  actionLabel?: string;
  icon?: ReactNode;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col">
        <div className="flex items-center gap-4">
          {icon && <div className="text-blue-600">{icon}</div>}
          <h2 className="text-2xl font-bold">{title}</h2>
        </div>
        {subtitle && (
          <p className="text-sm text-[#8f8f8f]">{subtitle}</p>
        )}
      </div>
      {actionLabel ? (
        <a
          href="#"
          className="text-sm font-semibold text-teal-700 hover:underline item-end"
        >
          {actionLabel}
        </a>
      ) : null}

      
    </div>
  );
}
