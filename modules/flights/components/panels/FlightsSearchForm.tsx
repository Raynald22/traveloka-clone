import { Button } from "@/shared/components/Button";
import { Segmented } from "../widget/Segmented";
import { SelectFlightsSearchForm } from "../widget/SelectFlightsSearchForm";
import { DestinationsPicker } from "../widget/DestinationsPicker";
import { FlightDatePicker } from "../widget/FlightDatePicker";
import { PassengerPicker } from "@/shared/components/PassengerPicker";
import { ClassPicker } from "@/shared/components/ClassPicker";
import { MultiCitySegment } from "../widget/MultiCitySegment";
import { useFlightsSearchController } from "../../controllers/useFlightsSearchController";
import { Icon } from "@/shared/components/Icon";

export function FlightsSearchForm() {
  const {
    tripType,
    selectTripType,
    passengers,
    setPassengers,
    seatClass,
    setSeatClass,
    multiCityFlights,
    setMultiCityFlights,
    returnDate,
    setReturnDate,
    departureDate,
    setDepartureDate,
    handleAddFlight,
    handleRemoveFlight,
    handleUpdateFlight,
    handleSwapMultiCity,
    enableRoundTrip,
    disableRoundTrip,
    handleReturnDateChange,
    handleSearch,
    isRoundTrip,
  } = useFlightsSearchController();

  return (
    <div className="space-y-4 bg-white p-6 rounded-[20px] shadow-lg mt-7 pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          value={tripType}
          onChange={selectTripType}
          labels={["ONEWAY", "ROUNDTRIP", "MULTICITY"]}
        />

        <div className="flex flex-wrap gap-3">
          <SelectFlightsSearchForm
            label="Direct Flights only"
            selectType="checkbox"
          />
          <PassengerPicker
            value={passengers}
            onChange={setPassengers}
            className="min-w-65 cursor-pointer"
            variant="flight-inline"
          />
          <ClassPicker
            value={seatClass}
            onChange={setSeatClass}
            className="min-w-30 cursor-pointer"
            variant="flight-inline"
          />
        </div>
      </div>

      {tripType === "MULTICITY" ? (
        <>
          <div className="space-y-4">
            {multiCityFlights.map((flight, idx) => (
              <MultiCitySegment
                key={flight.id}
                from={flight.from}
                to={flight.to}
                date={flight.date}
                onFromChange={(airport) =>
                  handleUpdateFlight(flight.id, "from", airport)
                }
                onToChange={(airport) =>
                  handleUpdateFlight(flight.id, "to", airport)
                }
                onDateChange={(date) =>
                  handleUpdateFlight(flight.id, "date", date)
                }
                canRemove={multiCityFlights.length > 2}
                onRemove={() => handleRemoveFlight(flight.id)}
                onSwap={() => handleSwapMultiCity(idx)}
              />
            ))}

            {multiCityFlights.length < 6 && (
              <button
                type="button"
                onClick={handleAddFlight}
                className="inline-flex items-center gap-2 rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-bold text-[#0194F3] hover:bg-[#DDF0FF]"
              >
                TAMBAH PENERBANGAN <span aria-hidden>＋</span>
              </button>
            )}

            <button
              type="button"
              className="mt-2 h-14 w-full rounded-full bg-[#0194F3] text-base font-bold text-white hover:brightness-95"
            >
              Cari Tiket
            </button>
          </div>
        </>
      ) : (
        <div className="grid gap-3 lg:grid-cols-[480px_380px_287px]">
          <DestinationsPicker
            from={multiCityFlights[0].from}
            to={multiCityFlights[0].to}
            onFromChange={(a) =>
              handleUpdateFlight(multiCityFlights[0].id, "from", a)
            }
            onToChange={(a) =>
              handleUpdateFlight(multiCityFlights[0].id, "to", a)
            }
            onSwap={() => handleSwapMultiCity(0)}
          />

          <div>
            <FlightDatePicker
              departureDate={departureDate}
              returnDate={returnDate}
              isRoundTrip={isRoundTrip}
              onDepartureDateChange={setDepartureDate}
              onReturnDateChange={handleReturnDateChange}
              onEnableRoundTrip={enableRoundTrip}
              onDisableRoundTrip={disableRoundTrip}
              textColor="text-black"
            />
          </div>

          <div className="flex items-end">
            <Button
              variant="primary"
              size="icon"
              className="rounded-full w-full py-3"
              aria-label="Search"
              title="Search"
              onClick={handleSearch}
            >
              <label>Search Flights</label>
            </Button>
          </div>
        </div>
      )}
      <div className="text-[#0771CE] cursor-pointer text-xs font-semibold flex gap-2">
        <Icon name="location" size={13} />
        <span>Feeling spontaneous? Search flights to anywhere!</span>
      </div>
    </div>
  );
}
