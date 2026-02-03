import { Destination } from "./train.types";
import { CITY_IMAGES } from "./city-image.data";

export const DESTINATIONS: Destination[] = [
  { id: 1, name: "Bandung", image: CITY_IMAGES.bandung},
  { id: 2, name: "Banyuwangi", image: CITY_IMAGES.banyuwangi },
  { id: 3, name: "Yogyakarta", image: CITY_IMAGES.yogyakarta },
  { id: 4, name: "Surabaya", image: CITY_IMAGES.surabaya },
  { id: 5, name: "Malang", image: CITY_IMAGES.malang },
  { id: 6, name: "Semarang", image: CITY_IMAGES.semarang },
  { id: 7, name: "Jakarta", image: CITY_IMAGES.jakarta },
  { id: 8, name: "Solo", image: CITY_IMAGES.solo },
  { id: 9, name: "Cirebon", image: CITY_IMAGES.cirebon },
];