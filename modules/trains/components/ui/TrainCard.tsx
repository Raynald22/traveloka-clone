import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { TrainJourney as TrainJourneyModel } from '../../models/train.types';
import TabButtonCard from './TabButtonCard';
import TrainJourney from './TrainJourney';
import TrainInfo from './TrainInfo';
import { INFO } from '../../models/info.data';

type TrainCardProps = {
  trainName: string;
  trainCode?: string;
  className: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  arrivalDayNote?: string; // "+1 day"
  stations: string[];
  price: number;
  seatsLeft: number;
  isDirect?: boolean;
  psAdult:string,
  psInfant?:string,
  journey: {
    departure: TrainJourneyModel,
    arrival: TrainJourneyModel
  }
  isRoundTrip: boolean
};

type Tab = 'journey' | 'info' | null


export default function TrainCard({
  trainName,
  trainCode,
  className,
  departTime,
  arriveTime,
  duration,
  arrivalDayNote,
  stations,
  price,
  seatsLeft,
  isDirect = true,
  psAdult,
  psInfant,
  journey,
  isRoundTrip
}: TrainCardProps) {
  const router = useRouter();
  const idBooking = "lcx-932c577e-a5bc-415a-8569-68384c8f5446"; // hardcode buat test url
  const [activeTab, setActiveTab] = useState<Tab>(null);

  const handleSelect = () => {
    router.push(
      `/booking/v2/${idBooking}`
    );
  };

  return (
    <div className="mb-3 shadow-[0px_2px_24px_rgba(11,11,11,0.1)] transition-shadow duration-0 rounded-[10px]">
      <div
        className={`flex items-center justify-between bg-white
        px-4 pt-4 pb-3 hover:cursor-pointer ${activeTab ? "rounded-t-[10px]" : "rounded-[10px]"}`}
        onClick={() =>
          setActiveTab((prev) => (prev === "journey" ? null : "journey"))
        }
      >
        {/* LEFT */}
        <div className="space-y-1">
          <h3 className="text-xl font-semibold text-[#242628] leading-6">
            {trainName} {trainCode && <span>({trainCode})</span>}
          </h3>

          <p
            className={`text-md font-medium leading-5 ${!seatsLeft ? "text-[#A2A6A8]" : "text-[#707577]"}`}
          >
            {className}
          </p>

          {seatsLeft > 0 && (
            <div className="flex gap-6 pt-4 text-md font-semibold leading-5 items-start">
              <TabButtonCard
                label="Train Journey"
                active={activeTab === "journey"}
                onClick={() =>
                  setActiveTab((prev) =>
                    prev === "journey" ? null : "journey",
                  )
                }
              ></TabButtonCard>
              <TabButtonCard
                label="Info"
                active={activeTab === "info"}
                onClick={() =>
                  setActiveTab((prev) => (prev === "info" ? null : "info"))
                }
              ></TabButtonCard>
            </div>
          )}
        </div>

        <div className={`flex gap-x-[80px] ${isRoundTrip ? 'invisible' : ''}`}>
          {/* MIDDLE */}
          <div className="flex gap-4 self-start">
            {/* Depart */}
            <div className="text-center flex flex-col justify-between">
              <p
                className={`text-xl font-semibold leading-6 ${seatsLeft ? "text-[#242628]" : "text-[#0b0b0b99]"}`}
              >
                {departTime}
              </p>
              <span
                className={`w-fit mt-2 px-1 self-center rounded-full bg-[#f2f3f3] font-semibold text-sm ${seatsLeft ? "text-[#707577]" : "text-[#A2A6A8]"}`}
              >
                {stations[0]}
              </span>
            </div>

            {/* Duration */}
            <div
              className={`text-center flex flex-col justify-start ${seatsLeft ? "text-[#707577]" : "text-[#A2A6A8]"}`}
            >
              <div>
                <p className="font-semibold text-[10px] leading-3">
                  {duration}
                </p>
                <div className="flex items-center gap-0.5">
                  <span className="w-[3px] h-[3px] rounded-full border border-[#CDD0D1]" />
                  <span className="relative w-14 h-[1px] bg-[#CDD0D1]">
                    {!isDirect && (
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#F0F1F2] border border-[#D8D8D8]" />
                    )}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#D8D8D8]" />
                </div>
                <p className="font-semibold text-[10px] leading-3">
                  {isDirect ? "Direct" : "Transit"}
                </p>
              </div>
              {stations.length > 2 && (
                <span className="w-fit mt-2 px-1 self-center rounded-full bg-[#f2f3f3] font-semibold text-sm">
                  {stations[1]}
                </span>
              )}
            </div>

            {/* Arrive */}
            <div className="text-center flex flex-col justify-between">
              <p
                className={`text-xl font-semibold leading-6 ${seatsLeft ? "text-[#242628]" : "text-[#0b0b0b99]"}`}
              >
                {arriveTime}&nbsp;
                {arrivalDayNote && (
                  <sup className="text-[10px] leading-[12px] text-[#707577] font-semibold">
                    {arrivalDayNote}
                  </sup>
                )}
              </p>
              <span
                className={`w-fit mt-2 px-1 self-center rounded-full bg-[#f2f3f3] font-semibold text-sm  ${seatsLeft ? "text-[#707577]" : "text-[#A2A6A8]"}`}
              >
                {stations.length > 2 ? stations[2] : stations[1]}
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="text-right gap-2">
            <div>
              <p
                className={`text-xl font-semibold leading-6 ${seatsLeft ? "text-[#FD5D1C]" : "text-[#A2A6A8]"}`}
              >
                Rp {price.toLocaleString("id-ID")}
                <span className="text-md font-medium leading-7 text-[#707577]">
                  /pax
                </span>
              </p>

              {seatsLeft ? (
                <p
                  className={`text-xs font-medium leading-4 text-[#d32d55] ${seatsLeft > 50 ? "invisible" : ""}`}
                >
                  {seatsLeft} seat(s) left
                </p>
              ) : (
                <p className="text-sm font-semibold leading-5 text-[#242628] mb-1">
                  Fully booked
                </p>
              )}
            </div>

            {seatsLeft > 0 && (
              <button
                onClick={handleSelect}
                className="mt-3 px-4 rounded-full bg-[#fd5d1c] text-white font-semibold text-md leading-5 hover:bg-[#D33E09] transition h-12"
              >
                Select
              </button>
            )}
          </div>
        </div>
      </div>

      {/* OPEN TRAIN JOURNEY */}
      {activeTab == "journey" && (
        <TrainJourney journey={journey} duration={duration} />
      )}

      {/* OPEN INFO */}
      {activeTab == "info" && (
        <TrainInfo trainName={trainName} price={price} psAdult={psAdult} psInfant={psInfant} articleInfo={INFO} />
      )}
    </div>
  );


}


