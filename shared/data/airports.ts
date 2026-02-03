import type { Airport } from "@/shared/types/airport";

/**
 * Data bandara dan kota populer buat pencarian penerbangan
 * Mix antara airport code dan city code
 */
export const POPULAR_AIRPORTS: Airport[] = [
  {
    id: "cgk",
    code: "CGK",
    name: "Soekarno Hatta International Airport",
    city: "Jakarta",
    country: "Indonesia",
    type: "airport",
  },
  {
    id: "dps",
    code: "DPS",
    name: "Ngurah Rai International Airport",
    city: "Bali / Denpasar",
    country: "Indonesia",
    type: "airport",
  },
  {
    id: "sub",
    code: "SUB",
    name: "Juanda",
    city: "Surabaya",
    country: "Indonesia",
    type: "airport",
  },
  {
    id: "sin",
    code: "SIN",
    name: "Changi Intl",
    city: "Singapore",
    country: "Singapore",
    type: "airport",
  },
  {
    id: "bkk",
    code: "BKK",
    name: "Bangkok",
    city: "Thailand",
    country: "Thailand",
    type: "city",
  },
  {
    id: "nrt",
    code: "NRT",
    name: "Tokyo",
    city: "Japan",
    country: "Japan",
    type: "city",
  },
  {
    id: "icn",
    code: "ICN",
    name: "Seoul",
    city: "South Korea",
    country: "South Korea",
    type: "city",
  },
  {
    id: "hkg",
    code: "HKG",
    name: "Hong Kong International Airport",
    city: "Hong Kong",
    country: "Hong Kong",
    type: "airport",
  },
  {
    id: "aaa",
    code: "AAA",
    name: "aaaaaaaaaaaaaa",
    city: "A",
    country: "AAA",
    type: "airport",
  },
];
