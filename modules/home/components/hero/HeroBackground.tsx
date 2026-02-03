import Image from "next/image";
import bgHero from "@/assets/images/hero-background.png";

export function HeroBackground() {
  return (
    <div className="absolute inset-x-0 -top-30 sm:-top-32 lg:-top-32 bottom-0 z-0">
      <div className="relative h-full w-full">
        <Image
          src={bgHero}
          alt="Hero background"
          fill
          priority
          className="object-cover object-top"
        />
        {/* overlay biar text kebaca */}
        <div className="absolute inset-0" />
      </div>
    </div>
  );
}
