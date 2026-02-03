"use client";

import { CouponCard } from "@/shared/components/CouponCard";

export interface BusCouponCardProps {
  id: string;
  title: string;
  description: string;
  code: string;
  tag: string;
  tagColor: "blue" | "yellow";
  className?: string;
}

export function BusCouponCard({
  title,
  description,
  code,
  tag,
  tagColor,
  className,
}: BusCouponCardProps) {
  return (
    <CouponCard
      title={title}
      description={description}
      code={code}
      tag={tag}
      tagColor={tagColor}
      width="wide"
      className={className}
    />
  );
}
