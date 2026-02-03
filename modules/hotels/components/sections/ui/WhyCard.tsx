import { StaticImageData } from "next/image";
import Image from "next/image";

interface WhyCardProps {
  icon: string | StaticImageData;
  title: string;
  description: string;
}

export default function WhyCard({ icon, title, description }: WhyCardProps) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <div className="flex justify-center">
        <Image
          src={icon}
          alt={title}
          width={150}
          height={150}
          className="object-contain"
        />
      </div>

      <h3 className="font-bold text-xl">{title}</h3>

      <p className="font-medium">{description}</p>
    </div>
  );
}
