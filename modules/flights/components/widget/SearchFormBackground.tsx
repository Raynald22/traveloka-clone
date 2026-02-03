import Image from "next/image";
import bgHero from "@/assets/images/hero-background.png";

export function SearchFormBackground() {
  return (
    <div className="absolute inset-x-0 top-5 h-[330px] z-0 mx-28">
      <div className="relative h-full w-full rounded-[20px] overflow-hidden">
        <img
          src="https://ik.imagekit.io/tvlk/image/imageResource/2025/09/24/1758700376555-2fae37e987ff269ed9b2a2d31c40da63.jpeg?tr=h-329,q-75,w-1305"
          alt="Hero background"
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
