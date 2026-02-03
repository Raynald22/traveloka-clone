"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { usePopularDestinationController } from "../../controllers/usePopularDestinationController";
import PopularDestinationsCard from "../panels/PopularDestinationsCard";
import { ArrowButtonSlider } from "@/shared/components/ArrowButtonSlider";
import { cn } from "@/shared/utils";
import { Container } from "@/shared/components/Container";

export default function PopularDestinations() {
  const {
    data,
    cities,
    cardWidth,
    cardGap,
    numberCardVisible,
    activeCity,
    setActiveCity,
  } = usePopularDestinationController();

  return (
    <section className="space-y-4 pb-10 mb-10">
      <Container variant="flight-page">
        <div className="grid gap-4">
          <SectionHeader
            title="Pesawat Sudah? Sekarang Hotel!"
            subtitle="Lengkapin tripmu dengan stay seru!"
          />

          {/* Pills kota */}
          <div className="mt-5">
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
              {cities.map((city) => {
                const active = city === activeCity;
                return (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setActiveCity(city)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer",
                      active
                        ? "bg-[#0770cd] text-white"
                        : "bg-slate-100 text-sky-700"
                    )}
                  >
                    {city}
                  </button>
                );
              })}
            </div>
          </div>

          <ArrowButtonSlider
            cardWidth={cardWidth}
            cardGap={cardGap}
            numberCardVisible={numberCardVisible}
            dataArrayLength={data.length}
          >
            {data.map((hotel: any) => (
              <div
                key={hotel.id}
                className="shrink-0"
                style={{ width: cardWidth }}
              >
                <PopularDestinationsCard {...hotel} />
              </div>
            ))}
          </ArrowButtonSlider>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-orange-600"
            >
              <span aria-hidden>⏳</span>
              <span>KAMAR CEPAT HABIS - BOOK NOW!</span>
              <span aria-hidden className="text-lg leading-none">
                ➔
              </span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
