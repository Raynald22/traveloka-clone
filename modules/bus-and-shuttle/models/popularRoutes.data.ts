export interface Route {
  destination: string;
  slug: string;
  price: number;
}

export interface PopularRoute {
  id: string;
  from: string;
  fromSlug: string;
  image: string;
  routes: Route[];
}

export const POPULAR_ROUTES: PopularRoute[] = [
  {
    id: "1",
    from: "Jakarta",
    fromSlug: "jakarta",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2020/07/01/1593603110505-aced2144832175574ba54c4244f3d312.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Bandung", slug: "bandung", price: 70000 },
      { destination: "Yogyakarta", slug: "yogyakarta", price: 125000 },
      { destination: "Surabaya", slug: "surabaya", price: 210000 },
      { destination: "Semarang", slug: "semarang", price: 105000 },
      { destination: "Solo", slug: "solo", price: 120000 },
      { destination: "Lampung", slug: "lampung", price: 180000 },
    ],
  },
  {
    id: "2",
    from: "Bandung",
    fromSlug: "bandung",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2020/07/01/1593603254670-62f96205efa066524e2d39a32bb8f0a8.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Jakarta", slug: "jakarta", price: 45000 },
      { destination: "Yogyakarta", slug: "yogyakarta", price: 115000 },
      { destination: "Cirebon", slug: "cirebon", price: 100000 },
      { destination: "Surabaya", slug: "surabaya", price: 230000 },
      { destination: "Semarang", slug: "semarang", price: 115000 },
      { destination: "Bekasi", slug: "bekasi", price: 75000 },
    ],
  },
  {
    id: "3",
    from: "Yogyakarta",
    fromSlug: "yogyakarta",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2021/03/04/1614850615432-e6e4074c837265f90ae08dd4232c4a57.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Jakarta", slug: "jakarta", price: 105000 },
      { destination: "Semarang", slug: "semarang", price: 45000 },
      { destination: "Surabaya", slug: "surabaya", price: 85000 },
      { destination: "Bandung", slug: "bandung", price: 125000 },
      { destination: "Denpasar", slug: "denpasar", price: 250000 },
      { destination: "Malang", slug: "malang", price: 310000 },
    ],
  },
  {
    id: "4",
    from: "Surabaya",
    fromSlug: "surabaya",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2021/03/04/1614850716152-8b44faad0539e78583d857941d9b5ebd.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Denpasar", slug: "denpasar", price: 160000 },
      { destination: "Jakarta", slug: "jakarta", price: 215000 },
      { destination: "Yogyakarta", slug: "yogyakarta", price: 85000 },
      { destination: "Bandung", slug: "bandung", price: 195000 },
      { destination: "Semarang", slug: "semarang", price: 95000 },
    ],
  },
  {
    id: "5",
    from: "Semarang",
    fromSlug: "semarang",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2020/07/01/1593603110505-aced2144832175574ba54c4244f3d312.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Yogyakarta", slug: "yogyakarta", price: 45000 },
      { destination: "Jakarta", slug: "jakarta", price: 140000 },
      { destination: "Bandung", slug: "bandung", price: 130000 },
      { destination: "Surabaya", slug: "surabaya", price: 95000 },
      { destination: "Solo", slug: "solo", price: 45000 },
    ],
  },
  {
    id: "6",
    from: "Tangerang",
    fromSlug: "tangerang",
    image:
      "https://ik.imagekit.io/tvlk/image/imageResource/2021/03/04/1614850615432-e6e4074c837265f90ae08dd4232c4a57.jpeg?tr=q-75,w-427",
    routes: [
      { destination: "Bandung", slug: "bandung", price: 90000 },
      { destination: "Yogyakarta", slug: "yogyakarta", price: 125000 },
      { destination: "Solo", slug: "solo", price: 135000 },
      { destination: "Semarang", slug: "semarang", price: 135000 },
      { destination: "Surabaya", slug: "surabaya", price: 260000 },
    ],
  },
];

export function formatPrice(price: number): string {
  return `Rp${price.toLocaleString("id-ID")}`;
}
