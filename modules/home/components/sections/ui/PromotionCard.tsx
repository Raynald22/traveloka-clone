import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";

export interface PromotionCardProps {
  id: string;
  image: string;
  title: string;
  category: string;
  link?: string;
  className?: string;
}

export function PromotionCard({
  image,
  title,
  link,
  className,
}: PromotionCardProps) {
  const content = (
    <div className="relative h-[192px] w-full overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        unoptimized
      />
    </div>
  );

  if (link) {
    return (
      <Link
        href={link}
        className={cn(
          "group block shrink-0 overflow-hidden rounded-md bg-white shadow-sm transition-all hover:shadow-md md:w-[380px]",
          className
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "group block shrink-0 overflow-hidden rounded-md bg-white shadow-sm md:w-[380px]",
        className
      )}
    >
      {content}
    </div>
  );
}
