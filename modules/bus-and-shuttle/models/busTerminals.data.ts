import type { SelectableItem } from "@/shared/components/BaseSelector";

export interface BusTerminal extends SelectableItem {
  id: string;
  code: string;
  name: string;
  city: string;
  province: string;
  type: "CITY_GENERAL" | "TERMINAL";
  description?: string;
}

// Popular cities - these show "All terminals / boarding points in [City]"
export const BUS_TERMINALS: BusTerminal[] = [
  {
    id: "city-jakarta",
    code: "CITY_GENERAL",
    name: "Jakarta",
    city: "Jakarta",
    province: "DKI Jakarta",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Jakarta",
  },
  {
    id: "city-bandung",
    code: "CITY_GENERAL",
    name: "Bandung",
    city: "Bandung",
    province: "Jawa Barat",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Bandung",
  },
  {
    id: "city-surabaya",
    code: "CITY_GENERAL",
    name: "Surabaya",
    city: "Surabaya",
    province: "Jawa Timur",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Surabaya",
  },
  {
    id: "city-yogyakarta",
    code: "CITY_GENERAL",
    name: "Yogyakarta",
    city: "Yogyakarta",
    province: "DI Yogyakarta",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Yogyakarta",
  },
  {
    id: "city-semarang",
    code: "CITY_GENERAL",
    name: "Semarang",
    city: "Semarang",
    province: "Jawa Tengah",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Semarang",
  },
  {
    id: "city-malang",
    code: "CITY_GENERAL",
    name: "Malang",
    city: "Malang",
    province: "Jawa Timur",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Malang",
  },
  {
    id: "city-solo",
    code: "CITY_GENERAL",
    name: "Solo",
    city: "Solo",
    province: "Jawa Tengah",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Solo",
  },
  {
    id: "city-medan",
    code: "CITY_GENERAL",
    name: "Medan",
    city: "Medan",
    province: "Sumatera Utara",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Medan",
  },
  {
    id: "city-palembang",
    code: "CITY_GENERAL",
    name: "Palembang",
    city: "Palembang",
    province: "Sumatera Selatan",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Palembang",
  },
  {
    id: "city-denpasar",
    code: "CITY_GENERAL",
    name: "Denpasar",
    city: "Denpasar",
    province: "Bali",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Denpasar",
  },
  {
    id: "city-cirebon",
    code: "CITY_GENERAL",
    name: "Cirebon",
    city: "Cirebon",
    province: "Jawa Barat",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Cirebon",
  },
  {
    id: "city-bogor",
    code: "CITY_GENERAL",
    name: "Bogor",
    city: "Bogor",
    province: "Jawa Barat",
    type: "CITY_GENERAL",
    description: "All terminals / boarding points in Bogor",
  },
];
