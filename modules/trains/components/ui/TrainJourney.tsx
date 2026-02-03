import React from 'react'
import { TrainJourney as TrainJourneyModel } from '../../models/train.types';

type TrainJourneyProps = {
  journey: {
    departure: TrainJourneyModel;
    arrival: TrainJourneyModel;
  };
  duration: string;
};

export default function TrainJourney({journey, duration}: TrainJourneyProps) {
  return (
    <div className="px-4 py-4 bg-[#fafcff] rounded-b-[10px]">
          <div className="flex gap-4">
            {/* TIMELINE */}
            <div className="flex flex-col items-center mt-2 mb-5">
              <span className="w-2 h-2 rounded-full border-1 border-[#0194f3] bg-white" />
              <span className="flex-1 w-px border-l-1 border-dashed border-black mb-1" />
              <span className="w-2 h-2 rounded-full bg-[#0194f3]" />
            </div>

            {/* CONTENT */}
            <div className="flex-1">
              {/* Departure */}
              <div className="flex gap-10">
                <div className="w-28">
                  <p className="text-sm font-bold leading-5 text-[#03121A]">
                    {journey.departure.time}
                  </p>
                  <p className="text-xs font-bold text-[#687176]">
                    {journey.departure.date}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#03121A]">
                    {journey.departure.station}
                  </p>
                  <p className="text-xs font-medium text-[#687176]">
                    {journey.departure.city}
                  </p>
                </div>
              </div>

              <p className="font-medium text-xs text-[#687176] mt-2 mb-4">
                {duration}
              </p>

              {/* Arrival */}
              <div className="flex gap-10">
                <div className="w-28">
                  <p className="text-sm font-bold leading-5 text-[#03121A]">
                    {journey.arrival.time}
                  </p>
                  <p className="text-xs font-bold text-[#687176]">
                    {journey.arrival.date}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#03121A]">
                    {journey.arrival.station}
                  </p>
                  <p className="text-xs font-medium text-[#687176]">
                    {journey.arrival.city}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
  )
}
