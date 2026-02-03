import { CITY_IMAGES } from '../../models/city-image.data';
import PopularRouteCard from '@/shared/components/PopularRouteCard';

type RouteItem = {
  city: string;
  price: string;
  href: string;
};

type RouteCard = {
  from: string;
  image: string;
  routes: RouteItem[];
};

const ROUTE_CARDS: RouteCard[] = [
  {
    from: "Jakarta",
    image: CITY_IMAGES.jakarta,
    routes: [
      { city: "Bandung", price: "100k", href: "/trains/rute/jakarta.bandung" },
      { city: "Yogyakarta", price: "74k", href: "/trains/rute/jakarta.yogyakarta" },
      { city: "Surabaya", price: "104k", href: "/trains/rute/jakarta.surabaya" },
      { city: "Semarang", price: "104k", href: "/trains/rute/jakarta.semarang" },
      { city: "Malang", price: "245k", href: "/trains/rute/jakarta.malang" },
    ],
  },
  {
    from: "Bandung",
    image: CITY_IMAGES.bandung,
    routes: [
      { city: "Jakarta", price: "45k", href: "/trains/rute/bandung.jakarta" },
      { city: "Yogyakarta", price: "140k", href: "/trains/rute/bandung.yogyakarta" },
      { city: "Surabaya", price: "330k", href: "/trains/rute/bandung.surabaya" },
      { city: "Malang", price: "185k", href: "/trains/rute/bandung.malang" },
      { city: "Semarang", price: "225k", href: "/trains/rute/bandung.semarang" },
    ],
  },
  {
    from: "Surabaya",
    image: CITY_IMAGES.surabaya,
    routes: [
      { city: "Malang", price: "25k", href: "/trains/rute/surabaya.malang" },
      { city: "Jakarta", price: "104k", href: "/trains/rute/surabaya.jakarta" },
      { city: "Yogyakarta", price: "135k", href: "/trains/rute/surabaya.yogyakarta" },
      { city: "Banyuwangi", price: "56k", href: "/trains/srute/urabaya.banyuwangi" },
      { city: "Bandung", price: "225k", href: "/trains/rute/surabaya.bandung" },
    ],
  },
  {
    from: "Yogyakarta",
    image: CITY_IMAGES.yogyakarta,
    routes: [
      { city: "Madiun", price: "25k", href: "/trains/rute/yogyakarta.madiun" },
      { city: "Jakarta", price: "104k", href: "/trains/rute/yogyakarta.jakarta" },
      { city: "Bandung", price: "135k", href: "/trains/rute/yogyakarta.bandung" },
      { city: "Surabaya", price: "56k", href: "/trains/rute/yogyakarta.surabaya" },
      { city: "Malang", price: "225k", href: "/trains/rute/yogyakarta.malang" },
    ],
  },{
    from: "Semarang",
    image: CITY_IMAGES.semarang,
    routes: [
      { city: "Jakarta", price: "25k", href: "/trains/rute/semarang.jakarta" },
      { city: "Solo", price: "104k", href: "/trains/rute/semarang.solo" },
      { city: "Surabaya", price: "135k", href: "/trains/rute/semarang.surabaya" },
      { city: "Bandung", price: "56k", href: "/trains/rute/semarang.bandung" },
      { city: "Tegal", price: "225k", href: "/trains/rute/semarang.tegal" },
    ],
  },{
    from: "Malang",
    image: CITY_IMAGES.malang,
    routes: [
      { city: "Surabaya", price: "25k", href: "/trains/rute/malang.surabaya" },
      { city: "Jakarta", price: "104k", href: "/trains/rute/malang.jakarta" },
      { city: "Yogyakarta", price: "135k", href: "/trains/rute/malang.yogyakarta" },
      { city: "Bandung", price: "56k", href: "/trains/rute/malang.bandung" },
      { city: "Banyuwangi", price: "225k", href: "/trains/rute/malang.banyuwangi" },
    ],
  },
];

export default function PopularTrainRoutes() {
  return (
    <section className="mx-auto w-4/5 px-4 py-10">
      <h2 className="mb-8 text-center text-3xl font-bold text-zinc-900">
        Popular Train Routes
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {ROUTE_CARDS.map((route, index) => (
          <PopularRouteCard key={index} cardTitle='Train tickets from' priceTitle='starting from:' route={route}  />
        ))}
      </div>
    </section>
  )
}
