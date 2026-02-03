import React, { useEffect, useRef, useState } from "react";
import SwapButton from "../../../../shared/components/SwapButton";
import { Icon } from "@/shared/components/Icon";
import { useClickOutside } from "@/shared/hooks";
import { SimpleDatePicker } from "@/shared/components/SimpleDatePicker";
import { useRouter } from "next/navigation";
import PassengerInput from "../../../../shared/components/PassengerInput";
import AlertMessage from "@/shared/components/AlertMessage";
import StationPicker from "../ui/StationPicker";
import { useTrainsSearchController } from "../../controllers/useTrainsSearchController";
import { SectionItem } from "../../models/train.types";

type TrainSearchProps = {
  station?:SectionItem[];
  date?: string[];
  passenger?: string[];
  trainType?: string
}

export default function TrainSearchForm({station, date, passenger, trainType}: TrainSearchProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [adult, setAdult] = useState(1);
    const [infant, setInfant] = useState(0);
    const [showAlert, setShowAlert] = useState(false);
    const [titleAlert, setTitleAlert] = useState('');
    const [messageAlert, setMessageAlert] = useState('');
    const cardRef = useRef<HTMLDivElement>(null);

    const router = useRouter();
    const PASSENGER_OPTIONS = [
      {
        label: 1,
        value: 1,
      },
      {
        label: 2,
        value: 2,
      },
      {
        label: 3,
        value: 3,
      },
      {
        label: 4,
        value: 4,
      },
    ];

    const {
        originStation,
        destinationStation,
        departureDate,
        returnDate,
        isRoundTrip,
        showDeparturePicker,
        showReturnPicker,
        today,
        setOriginStation,
        setDestinationStation,
        setIsRoundTrip,
        setShowDeparturePicker,
        setDepartureDate,
        setReturnDate,
        setShowReturnPicker,
        handleDepartureDateSelect,
        handleReturnDateSelect,
    } = useTrainsSearchController();

    const swapStation = () => {
        setOriginStation(destinationStation);
        setDestinationStation(originStation);
    };

    const handleSearch = () => {
      if (!originStation || !destinationStation) {
        setTitleAlert("Choose your origin city/station")
        setMessageAlert("Your origin city/station cannot be empty.")
        setShowAlert(true);
        return;
      }

      if (originStation.code === destinationStation.code) {
        setTitleAlert("Please double-check your route")
        setMessageAlert("Your city/station of origin must be different from your destination.")
        setShowAlert(true);
        return;
      } 

      router.push(
        `/trains/search?st=${originStation ? originStation?.code : null}.${
          destinationStation ? destinationStation?.code : null
        }&dt=${
          departureDate
            ? departureDate.toLocaleDateString("en-GB").replace(/\//g, "-")
            : null
        }.${
          isRoundTrip
            ? returnDate?.toLocaleDateString("en-GB").replace(/\//g, "-")
            : null
        }&ps=${adult}.${infant}&pd=KAI`
      );
    };  

    function parseDDMMYYYY(value?: string): Date | null {
      if (!value) return null;

      const [dd, mm, yyyy] = value.split('-').map(Number);
      return new Date(yyyy, mm - 1, dd);
    }

    useEffect(() => {
      if (station) {
        setOriginStation(station[0]);
        setDestinationStation(station[1]);
      }

      if (date) {
        setDepartureDate(date?.[0] ? parseDDMMYYYY(date[0]) : null);

        if (date?.length > 1 && date[1] !== "null") {
          setIsRoundTrip(true);
          setReturnDate(date?.[1] ? parseDDMMYYYY(date[1]) : null);
        }
      }

      if (passenger) {
        setAdult(passenger?.[0] ? Number(passenger[0]) : 1);
        setInfant(passenger?.[1] ? Number(passenger[1]) : 0);
      }

      const handleClickOutside = (event: MouseEvent) => {
        if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
          setIsFocused(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [station, date, passenger, trainType])

    const departureRef = useRef<HTMLDivElement>(null);
    const returnRef = useRef<HTMLDivElement>(null);

    // Tutup date picker kalo klik di luar
    useClickOutside(departureRef, () => setShowDeparturePicker(false), showDeparturePicker);
    useClickOutside(returnRef, () => setShowReturnPicker(false), showReturnPicker);

    return (
      <>
        {isFocused && (
          <div
            className="fixed inset-0 bg-[#03121A]/95 z-30 transition-opacity duration-200"
            style={{ top: "100px" }} // Below navbar
          />
        )}

        <div
          className={`bg-white rounded-sm p-6 mx-auto shadow-[0px_4px_10px_rgba(3,18,26,0.15)]
        relative transition-all ${isFocused ? "z-40" : ""}`}
          ref={cardRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsFocused(true);
            }
          }}
        >
          <h2 className="text-base font-bold mb-4">Trains</h2>

          <div
            className="flex flex-wrap gap-2 relative"
            style={{ alignItems: "center" }}
          >
            <div className="flex-1">
              <label className="block text-base font-black">Origin</label>
            </div>
            <div style={{ width: "30px" }}></div>
            <div className="flex-1">
              <label className="block text-base font-black">Destination</label>
            </div>
          </div>

          <div
            className="flex flex-wrap relative"
            style={{ alignItems: "center" }}
          >
            <div
              className="border rounded-md flex-1 border-gray-400"
              style={{ height: "35px !important" }}
            >
              <StationPicker
                value={originStation}
                onChange={setOriginStation}
                placeholder="Origin"
                className="h-full rounded-md"
                iconSize={23.3}
                showDivider
              />
            </div>

            <div>
              <SwapButton
                size={24}
                onClick={() => {
                  swapStation();
                }}
              />
            </div>

            <div
              className="border rounded-md flex-1 border-gray-400"
              style={{ height: "35px !important" }}
            >
               <StationPicker
                value={destinationStation}
                onChange={setDestinationStation}
                placeholder="Destination"
                className="h-full rounded-md"
                iconSize={23.3}
                showDivider
              />
            </div>
          </div>

          <div
            className="grid grid-cols-2 relative mb-1 mt-6 gap-x-[46px]"
            style={{ alignItems: "center" }}
          >
            <div className="grid grid-cols-2 gap-2">
              <div className="">
                <label className="block text-base font-black">Departure</label>
              </div>

              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isRoundTrip}
                  onChange={(e) => setIsRoundTrip(e.target.checked)}
                  className="sr-only peer"
                />

                <div
                  className="
                  w-5 h-5
                  border border-[#687176]
                  rounded-md
                  flex items-center justify-center
                  peer-checked:bg-blue-500
                  peer-checked:border-blue-500
                "
                >
                  {/* unchecked */}
                  <Icon
                    name="check"
                    className="block peer-checked:hidden w-3 h-3 text-[#cdd0d1]"
                  />
                  {/* checked */}
                  <Icon
                    name="check"
                    className="hidden peer-checked:block w-3 h-3 text-white"
                  />
                </div>
                <span className="block text-base font-black ml-3">Return</span>
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="">
                <label className="block text-base font-black">Adult</label>
              </div>
              <div className="">
                <label className="block text-base font-black">Infant</label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 self-start">
              <div
                ref={departureRef}
                className="border rounded-md h-10 border-gray-400"
              >
                <button
                  type="button"
                  onClick={() => setShowDeparturePicker(!showDeparturePicker)}
                  className="flex h-10 w-full items-center gap-3 px-4 text-sm font-semibold text-zinc-900 
                transition hover:border-zinc-200 hover:rounded-md"
                >
                  <Icon
                    name="calendar"
                    className="h-5 w-5 text-[#0194F3] shrink-0"
                  />
                  <span className="truncate">
                    {departureDate
                      ? departureDate.toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Select date"}
                  </span>
                </button>
                {showDeparturePicker && (
                  <div
                    className="absolute z-50 bg-white rounded-lg shadow-2xl border border-zinc-200 p-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SimpleDatePicker
                      selectedDate={departureDate}
                      onDateSelect={handleDepartureDateSelect}
                      minDate={today}
                    />
                  </div>
                )}
              </div>

              <div
                ref={returnRef}
                className={
                  isRoundTrip
                    ? "border rounded-md h-10 border-gray-400"
                    : "invisible"
                }
              >
                <button
                  type="button"
                  onClick={() => {
                    if (!isRoundTrip) {
                      setIsRoundTrip(true);
                    } else {
                      setShowReturnPicker(!showReturnPicker);
                    }
                  }}
                  className="flex h-10 w-full items-center gap-3 px-4 text-sm font-semibold text-zinc-900 transition hover:rounded-md"
                >
                  <Icon
                    name="calendar"
                    className="h-5 w-5 text-[#007CE8] shrink-0"
                  />
                  <span className="truncate">
                    {isRoundTrip && returnDate
                      ? returnDate.toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })
                      : "Select date"}
                  </span>
                </button>

                {showReturnPicker && isRoundTrip && (
                  <div
                    className="absolute z-50 bg-white rounded-lg shadow-2xl border border-zinc-200 p-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SimpleDatePicker
                      selectedDate={returnDate}
                      onDateSelect={handleReturnDateSelect}
                      minDate={departureDate || today}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <PassengerInput
                  icon="userRound"
                  options={PASSENGER_OPTIONS}
                  subLabel="Age 3+"
                  value={adult}
                  onChange={setAdult}
                />
              </div>

              <div>
                <PassengerInput
                  icon="baby"
                  options={[
                    { label: 0, value: 0 },
                    ...PASSENGER_OPTIONS.slice(0, adult),
                  ]}
                  subLabel="Below age 3"
                  value={infant}
                  onChange={setInfant}
                />
              </div>
              <div className="flex justify-end">
                <button
                  onClick={handleSearch}
                  style={{ width: "-webkit-fill-available" }}
                  className="bg-[#FF5E1F] hover:bg-[#E9440F] text-white font-bold leading-[16px] text-sm px-2 py-2 rounded-md flex items-center transition h-10"
                // disabled:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-60 hover:disabled:bg-gray-400"
                //   disabled={isRoundTrip}
                >
                  <Icon name="search" className="pr-1" />
                  Search Ticket
                </button>
                <AlertMessage
                  open={showAlert}
                  title={titleAlert}
                  message={messageAlert}
                  onClose={() => setShowAlert(false)}
                />
              </div>
            </div>
          </div>
        </div>
      </>
    );
}
