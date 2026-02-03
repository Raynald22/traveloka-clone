import Image from 'next/image';
import { cn } from '@/shared/utils/cn';
import qrCode from '@/assets/images/qr.svg';

export interface AppDownloadBadgesProps {
  showQRCode?: boolean;
  className?: string;
  align?: 'center' | 'left';
}

export function AppDownloadBadges({
  showQRCode = true,
  className,
  align = 'center',
}: AppDownloadBadgesProps) {
  const googlePlayUrl = 'https://play.google.com/store/apps/details?id=com.traveloka.android';
  const appStoreUrl = 'https://apps.apple.com/us/app/traveloka-book-hotel-flight/id898244857';

  const justifyClass = align === 'left' ? 'justify-start' : 'justify-center';

  return (
    <div className={cn('flex flex-wrap items-center gap-6', justifyClass, className)}>
      {showQRCode && (
        <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-white p-3 shadow-lg">
          <div className="relative h-full w-full">
            <Image src={qrCode} alt="Scan to download app" fill className="object-contain" />
          </div>
        </div>
      )}

      <div className={cn('flex flex-col gap-4 sm:flex-row', align === 'left' ? 'justify-start' : 'justify-center')}>
        <a
          href={googlePlayUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group transition-transform hover:scale-105"
        >
          <div className="flex h-14 items-center gap-3 rounded-lg bg-black px-5 py-3 shadow-lg">
            <svg className="h-9 w-9 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className="text-left">
              <p className="text-xs font-medium text-white/90">GET IT ON</p>
              <p className="text-base font-semibold text-white">Google Play</p>
            </div>
          </div>
        </a>

        <a
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group transition-transform hover:scale-105"
        >
          <div className="flex h-14 items-center gap-3 rounded-lg bg-black px-5 py-3 shadow-lg">
            <svg className="h-9 w-9 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <p className="text-xs font-medium text-white/90">Download on the</p>
              <p className="text-base font-semibold text-white">App Store</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
