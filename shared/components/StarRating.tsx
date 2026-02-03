interface SimpleStarRatingProps {
  rating: number;
  maxStars?: number;
  size?: number;
  className?: string;
}

export function SimpleStarRating({ rating, maxStars = 5, size = 16, className = '' }: SimpleStarRatingProps) {
  return (
    <div className={`flex items-center ${className}`}>
      {Array.from({ length: maxStars }).map((_, index) => {
        const starValue = index + 1;
        let fillPercentage = 0;
        
        if (rating >= starValue) {
          fillPercentage = 100;
        } else if (rating > starValue - 1) {
          fillPercentage = (rating - (starValue - 1)) * 100;
        }
        
        return (
          <div key={index} className="relative" style={{ width: size, height: size }}>
            {/* Bintang kosong */}
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              className="absolute"
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="#e5e7eb"
                stroke="#d1d5db"
                strokeWidth="0.5"
              />
            </svg>
            
            {/* Bintang terisi (gradient) */}
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              className="absolute"
              style={{ clipPath: `inset(0 ${100 - fillPercentage}% 0 0)` }}
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="#fbbf24"
                stroke="#f59e0b"
                strokeWidth="0.5"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}