"use client";

import Image from "next/image";
import Link from "next/link";

interface TripEnhancement {
  id: string;
  title: string;
  imageUrl: string;
  href: string;
}

const TRIP_ENHANCEMENTS: TripEnhancement[] = [
  {
    id: "cruise",
    title: "Cruise",
    imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/11/07/1730948366200-73acf6f22bc7d33bfdecf0df359ce586.jpeg?tr=q-75,w-320",
    href: "/cruise",
  },
  {
    id: "fun-activities",
    title: "Fun Activities",
    imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/06/20/1687227682697-02305318f6999d0142ef2261c167d374.png?tr=q-75,w-320",
    href: "/activities",
  },
  {
    id: "travel-insurance",
    title: "Travel Insurance",
    imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/06/20/1687227690463-708b02ea6e23476821e4ecb856cb43aa.png?tr=q-75,w-320",
    href: "/insurance",
  },
  {
    id: "tpaylater",
    title: "TPayLater",
    imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/10/15/1728961653189-086ff8d052e9137786ec6f6365997844.png?tr=q-75,w-320",
    href: "/tpaylater",
  },
];

export function EnhanceTrip() {
  return (
    <section className="w-full px-3">
      {/* Header */}
      <h2 className="mb-6 text-2xl font-bold text-[#1A1A1A]">
        Enhance your trip the way you like it
      </h2>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {TRIP_ENHANCEMENTS.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-md"
          >
            {/* Image */}
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Title */}
            <div className="border-t border-zinc-100 px-4 py-3">
              <h3 className="text-sm font-medium text-[#1A1A1A]">{item.title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
