import type { IconName } from "@/shared/components/Icon";

export interface DomesticFlightDeal {
  id: string;
  origin: string;
  destination: string;
  destinationCity: string;
  date: string;
  price: number;
  imageUrl: string;
  tripType: "ONE-WAY" | "ROUND-TRIP";
  icon: string;
}

export const DESTINATION_CITIES = [
  "Bali",
  "Medan",
  "Surabaya",
  "Makassar",
  "Yogyakarta",
  "Palembang",
  "Lampung",
  "Lombok",
  "Balikpapan",
  "Jakarta",
] as const;

export type DestinationCity = (typeof DESTINATION_CITIES)[number];

export const DOMESTIC_FLIGHT_DEALS: Record<DestinationCity, DomesticFlightDeal[]> = {
  Bali: [
    {
      id: "bali-1",
      origin: "Jakarta",
      destination: "Bali / Denpasar",
      destinationCity: "Bali",
      date: "9 Feb 2026",
      price: 801900,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "https://ik.imagekit.io/tvlk/image/imageResource/2022/09/05/1662367239331-9fca504de7049b772dd2386631705024.png?tr=dpr-2,q-75,h-14",
    },
    {
      id: "bali-2",
      origin: "Jakarta",
      destination: "Bali / Denpasar",
      destinationCity: "Bali",
      date: "10 Feb 2026",
      price: 859000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "https://ik.imagekit.io/tvlk/image/imageResource/2019/12/12/1576139484141-e3bb88cae8d9f1f89d9b3d1b8788c450.png?tr=dpr-2,q-75,h-14",
    },
    {
      id: "bali-3",
      origin: "Jakarta",
      destination: "Bali / Denpasar",
      destinationCity: "Bali",
      date: "2 Mar 2026",
      price: 872677,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "https://ik.imagekit.io/tvlk/image/imageResource/2022/05/05/1651724293186-ee122b2d6b66f97e7262b4e2db977e1b.png?tr=dpr-2,q-75,h-14",
    },
    {
      id: "bali-4",
      origin: "Jakarta",
      destination: "Bali / Denpasar",
      destinationCity: "Bali",
      date: "25 Jan 2026",
      price: 886500,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "https://ik.imagekit.io/tvlk/image/imageResource/2015/12/17/1450349861201-09ec8f298222a73d66e8e96aa3b918f0.png?tr=dpr-2,q-75,h-14",
    },
  ],
  Medan: [
    {
      id: "medan-1",
      origin: "Jakarta",
      destination: "Medan / Kualanamu",
      destinationCity: "Medan",
      date: "15 Feb 2026",
      price: 750000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "planeTakeoff",
    },
    {
      id: "medan-2",
      origin: "Jakarta",
      destination: "Medan / Kualanamu",
      destinationCity: "Medan",
      date: "20 Feb 2026",
      price: 820000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "gift",
    },
  ],
  Surabaya: [
    {
      id: "sby-1",
      origin: "Jakarta",
      destination: "Surabaya / Juanda",
      destinationCity: "Surabaya",
      date: "12 Feb 2026",
      price: 450000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "night",
    },
  ],
  Makassar: [
    {
      id: "mks-1",
      origin: "Jakarta",
      destination: "Makassar / Sultan Hasanuddin",
      destinationCity: "Makassar",
      date: "18 Feb 2026",
      price: 680000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "tag",
    },
  ],
  Yogyakarta: [
    {
      id: "yog-1",
      origin: "Jakarta",
      destination: "Yogyakarta / Adisucipto",
      destinationCity: "Yogyakarta",
      date: "14 Feb 2026",
      price: 520000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "planeTakeoff",
    },
  ],
  Palembang: [
    {
      id: "plm-1",
      origin: "Jakarta",
      destination: "Palembang / SMB II",
      destinationCity: "Palembang",
      date: "22 Feb 2026",
      price: 380000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2024/06/24/1719218779617-3f0ae6b59dd5dd5186f4b177af52d230.jpeg?tr=dpr-2,q-75,w-313",
      tripType: "ONE-WAY",
      icon: "gift",
    },
  ],
  Lampung: [
    {
      id: "lmp-1",
      origin: "Jakarta",
      destination: "Lampung / Radin Inten II",
      destinationCity: "Lampung",
      date: "28 Feb 2026",
      price: 320000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/05/15/1684123456799-lampung.jpg?tr=q-75,w-320",
      tripType: "ONE-WAY",
      icon: "night",
    },
  ],
  Lombok: [
    {
      id: "lbk-1",
      origin: "Jakarta",
      destination: "Lombok / Praya",
      destinationCity: "Lombok",
      date: "5 Mar 2026",
      price: 720000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/05/15/1684123456800-lombok.jpg?tr=q-75,w-320",
      tripType: "ONE-WAY",
      icon: "tag",
    },
  ],
  Balikpapan: [
    {
      id: "bpn-1",
      origin: "Jakarta",
      destination: "Balikpapan / Sepinggan",
      destinationCity: "Balikpapan",
      date: "10 Mar 2026",
      price: 850000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/05/15/1684123456801-balikpapan.jpg?tr=q-75,w-320",
      tripType: "ONE-WAY",
      icon: "planeTakeoff",
    },
  ],
  Jakarta: [
    {
      id: "jkt-1",
      origin: "Bali",
      destination: "Jakarta / Soekarno-Hatta",
      destinationCity: "Jakarta",
      date: "8 Feb 2026",
      price: 790000,
      imageUrl: "https://ik.imagekit.io/tvlk/image/imageResource/2023/05/15/1684123456802-jakarta.jpg?tr=q-75,w-320",
      tripType: "ONE-WAY",
      icon: "gift",
    },
  ],
};
