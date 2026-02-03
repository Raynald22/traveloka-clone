"use client";
import Image from "next/image";

export default function ExploreOnMap() {
  return (
    <div className="flex flex-col flex-shrink-0 items-stretch relative z-1 select-none cursor-pointer touch-manipulation transition-all duration-0 min-h-0 min-w-0">
      <div className="flex flex-col flex-shrink-0 items-stretch relative z-0 select-none cursor-pointer overflow-hidden rounded-[10px] bg-white w-[250px] min-h-0 min-w-0">
        <div className="flex flex-col flex-shrink-0 items-center justify-center relative z-0 overflow-hidden w-full h-[125px] gap-y-2 select-none cursor-pointer min-h-0 min-w-0">
          <Image
            src="https://ik.imagekit.io/tvlk/image/imageResource/2024/09/05/1725509884357-7c1a5596fb0e685b4d41bee6ba3b3edd.svg?tr=q-75"
            alt="explore on map"
            className="absolute top-0 left-0 object-left-top object-cover"
            width={463}
            height={188}
            priority
          />
          <div className="flex flex-col items-center relative cursor-pointer select-none z-0">
            <Image
              src="https://ik.imagekit.io/tvlk/image/imageResource/2023/11/16/1700131234701-4b2708ab9c8da08fbcd18fc444610aa6.png?tr=q-75"
              alt="icon"
              width={36}
              height={36}
              className="top-1 mt-6 z-10 select-none cursor-pointer"
            />
          </div>
          {/* HAPUS pt-12 dan ubah menjadi mt-auto agar button naik ke atas */}
          <div className="flex flex-col items-center relative z-0 mt-auto mb-4 select-none cursor-pointer">
            <div className="w-full select-none cursor-pointer">
              <div className="flex flex-col flex-shrink-0 relative select-none cursor-pointer outline-none rounded-full px-3 py-2 bg-gradient-to-br from-[#024590] via-[#0071CE] to-[#0A9AF2]">
                <span className="sr-only">Explore on Map</span>
                <div className="flex flex-1 flex-row items-center justify-center relative z-0 cursor-pointer select-none opacity-100">
                  <span className="inline-block select-none cursor-pointer truncate text-center font-bold text-white text-sm leading-4">
                    Explore on Map
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}