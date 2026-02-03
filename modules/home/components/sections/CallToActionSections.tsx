'use client';

import Image from 'next/image';
import { NewsletterForm } from './ui/NewsletterForm';
import { AppDownloadBadges } from './ui/AppDownloadBadges';

import bg from '@/assets/images/newslater-bg.png';
import mobileBg from '@/assets/images/mobile-newslater.png';

export function CallToActionSections() {
  const handleNewsletterSubscribe = async (email: string) => {
    console.log('Subscribing email:', email);
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={bg}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/15" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-[360px] lg:h-[400px]">
          <div className="pointer-events-none absolute left-6 top-8/12 hidden -translate-y-[56%] lg:block">
            <div className="relative h-[320px] w-[320px]">
              <Image
                src={mobileBg}
                alt="Traveloka App"
                fill
                priority
                sizes="320px"
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="flex h-full items-center">
            <div className="w-full lg:pl-[380px]">
              <div className="max-w-[740px]">
                <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Stay updated with travel tips,
                  <br className="hidden sm:block" />
                  recommendations, and latest promos.
                </h2>

                <div className="mt-4 max-w-[640px]">
                  <NewsletterForm onSubscribe={handleNewsletterSubscribe} />
                </div>
              </div>

              <div className="my-2 h-px w-full max-w-[820px] bg-white/30" />

              <div className="max-w-[820px]">
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  Have your dream trip at your fingertips. Get The App.
                </h3>

                <div className="mt-3">
                  <AppDownloadBadges showQRCode align="left" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
