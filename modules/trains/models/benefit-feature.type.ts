import { StaticImageData } from "next/image";

export type BenefitFeature = {
  title: string;
  description: string;
  icon: StaticImageData;
  align: "left" | "right";
};