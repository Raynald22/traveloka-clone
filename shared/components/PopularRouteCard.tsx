import Image from "next/image";
import Link from "next/link";
import React from "react";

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

type Props = {
  cardTitle: string;
  priceTitle: string;
  route: RouteCard;
};

export default function PopularRouteCard({cardTitle, priceTitle, route}: Props) {
  return (
    <div
      key={route.from}
      className="overflow-hidden rounded-sm border bg-white"
      style={{ borderColor: "#DEDEDE" }}
    >
      {/* Image header */}
      <div className="relative" style={{ height: "115.26px" }}>
        <Image src={route.image} alt={route.from} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col justify-center px-8 text-white">
          <p className="text-sm font-medium mt-2 self-center">
            {cardTitle}
          </p>
          <div className="flex flex-grid justify-between items-end mt-2">
            <p className="font-medium text-xl">
              {`${route.from} `}
              <span className="text-sm opacity-90 leading-6">to:</span>
            </p>
            {/* <h3 className="text-2xl font-bold">{card.from}</h3>
                  <p className="text-sm opacity-90">to:</p> */}
            <p className="text-sm opacity-90 leading-6">{priceTitle}</p>
          </div>
        </div>
      </div>

      {/* Routes */}
      <ul className="divide-y divide-zinc-200">
        {route.routes.map((route) => (
          <li
            key={route.city}
            className="flex items-center justify-between px-6 py-5"
          >
            <Link
              href={route.href}
              className="font-bold hover:underline"
              style={{ color: "#0071CE" }}
            >
              <u>{route.city}</u>
            </Link>
            <span className="font-medium" style={{ color: "#354148" }}>
              {route.price}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}


{/* EXAMPLE USAGE:
{ROUTE_CARDS.map((route) => (
  <PopularRouteCard cardTitle='Train tickets from' priceTitle='starting from:' route={route}  />
))}
*/}
