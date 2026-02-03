'use client';

import Image from 'next/image';

const newPromoBanner = "https://ik.imagekit.io/tvlk/image/imageResource/2025/12/23/1766478210006-e4b908a10c72d7a8f1f475b58b0473e0.jpeg?tr=q-75,w-1280"
const gebyarTraveloka = "https://ik.imagekit.io/tvlk/image/imageResource/2026/01/13/1768295991373-46b3388276ce5f8efa9e9ed5216c2640.png?tr=q-75,w-1280"

export function BetterDealsInApp() {
  return (
    <section className="w-full px-2">
      <div className="relative overflow-hidden rounded-md mb-20">
        <Image
          src={newPromoBanner}
          alt="Better deals in app - New user benefit up to Rp300k off"
          width={1222}
          height={145}
          className="h-auto w-full object-cover"
          priority
        />
      </div>

      <div className="relative overflow-hidden rounded-md">
        <Image
          src={gebyarTraveloka}
          alt="Better deals in app - New user benefit up to Rp300k off"
          width={1222}
          height={145}
          className="h-auto w-full object-cover"
          priority
        />
      </div>
    </section>
  );
}
