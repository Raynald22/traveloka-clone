import { CheckRow } from "../../models/checkRow";
import { useMemo, useState } from "react";
import { FilterSection } from "../widget/SearchPageFilterHeader";
import { CheckboxRow } from "../widget/SearchPageFilterCheckbox";
import { TimeFilterSegment } from "../widget/TimeFilterSegment";
import { FlightDuration } from "../widget/FlightDuration";
import { DualThumbSliderType } from "@/shared/types/dualThumbSlider";

export default function SearchPageFilter() {
  const transitOptions: CheckRow[] = useMemo(
    () => [
      { id: "direct", label: "Direct", price: "Rp 995.375" },
      { id: "1", label: "1 transit(s)", price: "Rp 1.058.700" },
      { id: "2plus", label: "2+ transits", price: "Rp 1.429.789" },
    ],
    [],
  );

  const airlineOptions: CheckRow[] = useMemo(
    () => [
      {
        id: "aa_my",
        label: "AirAsia Berhad (Malaysia)",
        price: "Rp 1.998.000",
        leftIcon: "plane",
      },
      {
        id: "aa_id",
        label: "AirAsia Indonesia",
        price: "Rp 1.181.200",
        leftIcon: "plane",
      },
      {
        id: "batik",
        label: "Batik Air",
        price: "Rp 995.375",
        leftIcon: "plane",
      },
      {
        id: "batik_my",
        label: "Batik Air Malaysia",
        price: "Rp 1.429.789",
        leftIcon: "plane",
      },
      {
        id: "citilink",
        label: "Citilink",
        price: "Rp 1.170.500",
        leftIcon: "plane",
      },
      {
        id: "garuda",
        label: "Garuda Indonesia",
        price: "Rp 1.890.731",
        leftIcon: "plane",
      },
      {
        id: "lion",
        label: "Lion Air",
        price: "Rp 2.978.698",
        leftIcon: "plane",
      },
      {
        id: "mas",
        label: "Malaysia Airlines",
        price: "Rp 1.058.700",
        leftIcon: "plane",
      },
    ],
    [],
  );

  const facilitiesOptions: CheckRow[] = useMemo(
    () => [
      {
        id: "fa_1",
        label: "Baggage",
        rightIcon: "luggage",
      },
      {
        id: "fa_2",
        label: "In-flight meal",
        rightIcon: "utensils",
      },
      {
        id: "fa_3",
        label: "In-flight entertainment",
        rightIcon: "tvPlay",
      },
      {
        id: "fa_4",
        label: "WiFi",
        rightIcon: "wifi",
      },
      {
        id: "fa_5",
        label: "Power / USB Port",
        rightIcon: "plug",
      },
    ],
    [],
  );

  const [transit, setTransit] = useState<Record<string, boolean>>({});
  const [airline, setAirline] = useState<Record<string, boolean>>({});
  const [facilities, setFacilities] = useState<Record<string, boolean>>({});
  const [departureTime, setDepartureTime] = useState<string[]>([]);
  const [arrivalTime, setArrivalTime] = useState<string[]>([]);
  // const [duration, setDuration] = useState(28);
  const [duration, setDuration] = useState<DualThumbSliderType>({ min: 0, max: 28 });

  function resetAll() {
    setTransit({ direct: false, "1": false, "2plus": false });
    setAirline({
      aa_my: false,
      aa_id: false,
      batik: false,
      batik_my: false,
      citilink: false,
      garuda: false,
      lion: false,
      mas: false,
    });
  }

  return (
    <aside className="w-[350px] max-w-full bg-white mr-[32px]">
      <div className="max-h-[520px] overflow-y-auto pr-[8px]">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[16px] font-bold text-slate-900">Filter:</div>
          <button
            type="button"
            onClick={resetAll}
            className="text-[16px] font-bold text-[#0194f3] hover:text-[#0264c8] cursor-pointer"
          >
            Reset
          </button>
        </div>

        <div className="py-[4px]">
          <FilterSection title="No. of Transit" defaultOpen={true}>
            <div className="flex flex-col">
              {transitOptions.map((opt) => (
                <CheckboxRow
                  key={opt.id}
                  item={opt}
                  checked={!!transit[opt.id]}
                  onChange={(v) => setTransit((s) => ({ ...s, [opt.id]: v }))}
                  pricePosition="right"
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Airline" defaultOpen={true}>
            <div className="flex flex-col">
              {airlineOptions.map((opt) => (
                <CheckboxRow
                  key={opt.id}
                  item={opt}
                  checked={!!airline[opt.id]}
                  onChange={(v) => setAirline((s) => ({ ...s, [opt.id]: v }))}
                  pricePosition="bottom"
                />
              ))}
            </div>
          </FilterSection>

          <FilterSection title="Time" defaultOpen={true}>
            <TimeFilterSegment
              title="Departure Time"
              value={departureTime}
              onChange={setDepartureTime}
            />

            <TimeFilterSegment
              title="Arrival Time"
              value={arrivalTime}
              onChange={setArrivalTime}
            />

            <FlightDuration value={duration} onChange={setDuration} />
          </FilterSection>

          <FilterSection title="Facilities">
            <div className="flex flex-col">
              {facilitiesOptions.map((opt) => (
                <CheckboxRow
                  key={opt.id}
                  item={opt}
                  checked={!!facilities[opt.id]}
                  onChange={(v) =>
                    setFacilities((s) => ({ ...s, [opt.id]: v }))
                  }
                />
              ))}
            </div>
          </FilterSection>
        </div>

        <div className="py-4" />
      </div>
    </aside>
  );
}
