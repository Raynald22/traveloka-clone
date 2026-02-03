import { StaticImageData } from "next/image";

export interface ShuttlePartner {
  id: string;
  name: string;
  logo: StaticImageData;
}

export const SHUTTLE_PARTNERS: ShuttlePartner[] = [];
