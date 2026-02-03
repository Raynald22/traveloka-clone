"use client";

import Image from "next/image";
import PopularRouteCard from "@/shared/components/PopularRouteCard";
import { useGetPopularRoutesQuery, useGetPopularDestinationsQuery } from "../../../services/bus.service";
import { useMswReady } from "@/shared/providers/MswProvider";
import { formatPrice } from "../../../models/popularRoutes.data";
import type { PopularDestination } from "../../../models/bus.types";

function DestinationCard({ city, image, slug }: Omit<PopularDestination, "id">) {
  return (
    <a
      href={`/bus-and-shuttle/destination/${slug}`}
      className="relative w-[285px] h-[158px] rounded-sm overflow-hidden group mb-4"
    >
      <Image src={image} alt={city} fill className="object-cover" unoptimized />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white text-base font-bold drop-shadow-lg leading-6">
          Bus Ticket to {city}
        </span>
      </div>
    </a>
  );
}

function DestinationsSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-40 rounded-lg bg-zinc-200 animate-pulse" />
      ))}
    </div>
  );
}

function RoutesSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="h-64 rounded-lg bg-zinc-200 animate-pulse" />
      ))}
    </div>
  );
}

// Popular Bus Destinations Section
export function PopularDestinationsSection() {
  const mswReady = useMswReady();
  const { data: destinationsData, isLoading: destinationsLoading } = useGetPopularDestinationsQuery(undefined, { skip: !mswReady });
  const destinations = destinationsData?.data ?? [];

  return (
    <div id="routes" className="scroll-mt-16">
      <div className="pt-12">
        <div className="text-2xl font-normal leading-9 text-[#03121a] text-center mb-8">
          Popular Bus Destination
        </div>

        {destinationsLoading ? (
          <DestinationsSkeleton />
        ) : (
          <div className="grid grid-cols-3 gap-4 max-w-4xl mx-auto">
            {destinations.map((dest) => (
              <DestinationCard key={dest.id} city={dest.city} image={dest.image} slug={dest.slug} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Popular Bus & Shuttle Routes Section
export function PopularRoutesSection() {
  const mswReady = useMswReady();
  const { data: routesData, isLoading: routesLoading } = useGetPopularRoutesQuery(undefined, { skip: !mswReady });
  const routes = routesData?.data ?? [];

  const routeCards = routes.map((route) => ({
    from: route.from,
    image: route.image,
    routes: route.routes.map((r) => ({
      city: r.destination,
      price: formatPrice(r.price),
      href: `/bus-and-shuttle/route/${route.fromSlug}-${r.slug}`,
    })),
  }));

  return (
    <div className="pt-16">
      <div className="text-2xl font-normal leading-9 text-[#03121a] text-center mb-8">
        Popular Bus & Shuttle Routes
      </div>

      {routesLoading ? (
        <RoutesSkeleton />
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {routeCards.map((route) => (
            <PopularRouteCard
              key={route.from}
              cardTitle="Bus and shuttle tickets from"
              priceTitle="Price from:"
              route={route}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Keep RoutesTab for backward compatibility
export function RoutesTab() {
  return (
    <>
      <PopularDestinationsSection />
      <PopularRoutesSection />
    </>
  );
}
