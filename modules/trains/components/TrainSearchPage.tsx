"use client";

import { Navbar } from '@/shared/components/Navbar'
import React, { useEffect, useState } from 'react'
import { Footer } from '@/shared/components/Footer'
import TrainSearchForm from './sections/TrainSearchForm';
import { Container } from '@/shared/components/Container';
import { useSearchParams } from 'next/navigation';
import { formatDateToDay } from '@/shared/utils';
import FilterBar from './sections/FilterBar';
import TrainCard from './ui/TrainCard';
import Image from 'next/image';
import HeroBanner from '@/assets/images/hero-train-search.webp'
import { useMswReady } from '@/shared/providers/MswProvider';
import { useGetStationsQuery, useGetTrainsResultQuery } from '../services/trains.services';
import { SectionItem, StationKAI } from '../models/train.types';
import TrainStepper from './ui/TrainStepper';
import imageRouteNotAvailable from '@/assets/images/route-not-availble.png'
import { Icon } from '@/shared/components/Icon';
 

export default function TrainSearchPage() {
  const [isSearchVisible, setIsSearchVisivle] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const searchParams = useSearchParams();
  const station = searchParams.get("st")?.split(".");
  const date = searchParams.get("dt")?.split(".");
  const passenger = searchParams.get("ps")?.split(".");
  const trainType = searchParams.get("pd");

  const mswReady = useMswReady();
  const { data: stationData } = useGetStationsQuery(undefined, { skip: !mswReady });
  const stations = stationData?.data ?? [];
  const { data: trainsData } = useGetTrainsResultQuery(undefined, { skip: !mswReady });
  const trainsResult = trainsData?.data?.trains ?? [];
  const apiStatus = trainsData?.status;
  
  const onChangeSearch = () => {
    setIsSearchVisivle(isSearchVisible ? false : true);
  }; 

  useEffect(() => {
    setIsRoundTrip(date?.[1] !== "null" ? true : false);
  }, [date])

  const flattenStations: SectionItem[] = stations.flatMap((section, idx) => [
      {
        __type: "header",
        label: section.label,
        id: idx.toString(),
        code: "__header__",
        name: "__header__",
        searchFormLabel: "__header__"
      },
      ...section.items.map((item) => ({
        ...item,
        __type: "item" as const,
      })),
    ]);

  function getStation(code?: string | null): SectionItem | null {
    if (!code) return null;
    return flattenStations.find(s => s.code === code) ?? null;
  }
  

  return (
    <div className="min-h-dvh bg-white text-zinc-900">
      <Navbar />

      <main className="pb-10 overflow-hidden">
        {/* <SearchBanner /> */}
        <Image
          src={HeroBanner}
          alt=""
          priority
          className="object-cover scale-135 object-center w-full relative -top-[37px]"
        />

        <Container>
          <div className="w-4/5 py-12 mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="flex text-xl font-bold text-[#03121a] leading-6">
                  {getStation(station?.[0])?.name}
                  <Icon name="arrowRight" size={14} className="mx-2 my-1" />
                  {getStation(station?.[1])?.name}
                </h1>

                <p className="mt-1 font-medium text-md text-[#687176]">
                  <span suppressHydrationWarning>
                    {formatDateToDay(date?.[0]!)}
                  </span>{" "}
                  &nbsp; {passenger?.[0]} Adult
                  {Number(passenger?.[1]) > 0 && (
                    <p>, {passenger?.[1]} Infant</p>
                  )}
                </p>
              </div>

              <button
                onClick={onChangeSearch}
                className="rounded-lg bg-[#0194f3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#007ce8]"
              >
                Change Search
              </button>
            </div>

            {isSearchVisible && (
              <div className="mt-4">
                <TrainSearchForm
                  station={(station ?? [])
                    .map((stat) => getStation(stat))
                    .filter((s): s is SectionItem => s !== null)}
                  date={date}
                  passenger={passenger}
                  trainType={trainType!}
                />
              </div>
            )}
          </div>

          {apiStatus === "SUCCESSFUL" ? (
            <div
              className={`gap-4 max-w-4/5 mx-auto justify-center ${isRoundTrip ? "flex" : ""}`}
            >
              <div className={`${isRoundTrip ? "flex-[3_1_0%] min-w-0" : ""}`}>
                {isRoundTrip && (
                  <div
                    className={`mx-auto mb-4 ${isRoundTrip ? "w-full" : "w-4/5"}`}
                  >
                    <TrainStepper
                      step={1}
                      title="Choose Departure Train"
                      subtitle={`${formatDateToDay(date?.[0]!, true)} ${getStation(station?.[0])?.name} -> ${getStation(station?.[1])?.name}`}
                      actionLabel={
                        activeStep === 1 ? "See Other Dates" : undefined
                      }
                      onActionClick={() => console.log("change date")}
                      className={activeStep !== 1 ? "opacity-20" : ""}
                    />
                  </div>
                )}
                <div
                  className={`filter-n-sort mx-auto mb-4 ${isRoundTrip ? "w-full" : ""}`}
                >
                  <FilterBar />
                </div>
                <div className={`mx-auto ${isRoundTrip ? "w-full" : ""}`}>
                  {trainsResult.map((train) => (
                    <TrainCard
                      key={train.id}
                      trainName={train.name}
                      trainCode={train.code}
                      className={
                        Array.isArray(train.class)
                          ? `${train.class[0].name} (${train.class[0].code}) + ${train.class[1].name} (${train.class[1].code})`
                          : `${train.class.name} (${train.class.code})`
                      }
                      departTime={train.schedule.departTime}
                      arriveTime={train.schedule.arriveTime}
                      duration={train.schedule.duration}
                      arrivalDayNote={
                        train.schedule.arrivalDayOffset
                          ? `+${train.schedule.arrivalDayOffset} day`
                          : undefined
                      }
                      stations={train.stations}
                      price={train.price.amount}
                      seatsLeft={train.availability.seatsLeft}
                      isDirect={train.schedule.isDirect}
                      journey={train.journey}
                      psAdult={passenger?.[0]!}
                      psInfant={passenger?.[1]}
                      isRoundTrip={isRoundTrip}
                    />
                  ))}
                </div>
              </div>
              {isRoundTrip && (
                <div className="flex-[2_1_0%] min-w-0">
                  <div className="w-full mx-auto mb-4">
                    <TrainStepper
                      step={2}
                      title="Choose Retun Train"
                      subtitle={`${formatDateToDay(date?.[1]!, true)} ${getStation(station?.[1])?.name} -> ${getStation(station?.[0])?.name}`}
                      actionLabel={
                        activeStep === 2 ? "See Other Dates" : undefined
                      }
                      onActionClick={() => console.log("change date")}
                      className={activeStep !== 2 ? "opacity-20" : ""}
                    />
                  </div>
                  <div className={`mx-auto ${isRoundTrip ? "" : ""}`}>
                    {trainsResult.map((train) => (
                      <TrainCard
                        key={train.id}
                        trainName={train.name}
                        trainCode={train.code}
                        className={
                          Array.isArray(train.class)
                            ? `${train.class[0].name} (${train.class[0].code}) + ${train.class[1].name} (${train.class[1].code})`
                            : `${train.class.name} (${train.class.code})`
                        }
                        departTime={train.schedule.departTime}
                        arriveTime={train.schedule.arriveTime}
                        duration={train.schedule.duration}
                        arrivalDayNote={
                          train.schedule.arrivalDayOffset
                            ? `+${train.schedule.arrivalDayOffset} day`
                            : undefined
                        }
                        stations={train.stations}
                        price={train.price.amount}
                        seatsLeft={train.availability.seatsLeft}
                        isDirect={train.schedule.isDirect}
                        journey={train.journey}
                        psAdult={passenger?.[0]!}
                        psInfant={passenger?.[1]}
                        isRoundTrip={isRoundTrip}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div
              className="w-full flex flex-col items-center text-center mt-8"
              data-testid="empty-state"
            >
              <div className="w-[360px] max-w-full">
                <Image
                  src={imageRouteNotAvailable}
                  alt=""
                  width={345}
                  height={181}
                  className="w-full h-auto object-contain object-center"
                  priority={false}
                />
              </div>

              <h2
                className="mb-1 text-[#03121A] font-bold text-md"
                data-testid="empty-state-title"
              >
                Route not available
              </h2>

              <p
                className="text-[#687176] text-sm leading-5 px-6"
                data-testid="empty-state-subtitle"
              >
                No trains are operating between these stations. Please try
                nearby stations to reach your destination.
              </p>

              <p
                className="text-[#687176] text-sm leading-5 px-6"
                data-testid="empty-state-description"
              >
                {getStation(station?.[0])?.name} <span className="mx-2">→</span>{" "}
                {getStation(station?.[1])?.name}
              </p>

              <button
                onClick={() => {
                  console.log("Go to nearby stations");
                }}
                className="mt-4 bg-[#0088FF] hover:bg-[#0070D6] transition text-white font-bold text-md px-8 py-3 rounded-lg shadow-sm"
                data-testid="empty-state-cta"
              >
                SEE NEARBY STATION
              </button>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
}

