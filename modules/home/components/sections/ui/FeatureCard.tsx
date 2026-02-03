import { Icon } from '@/shared/components/Icon';
import { cn } from '@/shared/utils/cn';

type IconName = Parameters<typeof Icon>[0]['name'];

export interface FeatureCardProps {
  icon: IconName;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({
  icon,
  title,
  description,
  className,
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        'flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-sm',
        className
      )}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100">
        <Icon name={icon} className="h-5 w-5 text-zinc-700" />
      </div>
      <div className="flex-1">
        <h3 className="mb-1.5 font-semibold text-zinc-900">{title}</h3>
        <p className="text-sm leading-relaxed text-zinc-600">{description}</p>
      </div>
    </div>
  );
}
