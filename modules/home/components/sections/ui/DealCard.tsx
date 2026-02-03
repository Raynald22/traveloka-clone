import Image from 'next/image';
import { cn } from '@/shared/utils/cn';
import { Button } from '@/shared/components/Button';

export interface DealCardProps {
  id: string;
  image: string;
  title: string;
  location?: string;
  category: string;
  discount: number;
  originalPrice: number;
  discountedPrice: number;
  currency?: string;
  className?: string;
  onBookNow?: () => void;
}

export function DealCard({
  image,
  title,
  location,
  category,
  discount,
  originalPrice,
  discountedPrice,
  currency = 'IDR',
  className,
  onBookNow,
}: DealCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div
      className={cn(
        'group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:shadow-lg',
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Discount Badge */}
        <div className="absolute right-3 top-3">
          <div className="rounded-lg bg-red-600 px-3 py-1.5 shadow-lg">
            <span className="text-sm font-bold text-white">
              {discount}% OFF
            </span>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <div className="rounded-md bg-white/95 px-2.5 py-1 backdrop-blur-sm">
            <span className="text-xs font-medium text-zinc-900">{category}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Location */}
        {location && (
          <p className="mb-1 text-xs font-medium text-zinc-500">{location}</p>
        )}

        {/* Title */}
        <h3 className="mb-3 line-clamp-2 font-semibold text-zinc-900">
          {title}
        </h3>

        {/* Price Section */}
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-lg font-bold text-blue-600">
            {formatPrice(discountedPrice)}
          </span>
          <span className="text-sm text-zinc-400 line-through">
            {formatPrice(originalPrice)}
          </span>
        </div>

        {/* CTA Button */}
        {onBookNow && (
          <Button
            onClick={onBookNow}
            className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Book Now
          </Button>
        )}
      </div>
    </div>
  );
}
