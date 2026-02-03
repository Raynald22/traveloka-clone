import { Icon } from "@/shared/components/Icon";

export function SearchPageFLightCardDetailFare() {
  return (
    <>
      <div className="mb-[8px]">
        <div className="text-[14px] font-bold">Conditions</div>
      </div>

      <div className="shadow-[0_1px_2px_rgba(3,18,26,0.2)] bg-[rgba(255,255,255,1.00)] p-[12px] overflow-hidden rounded-[6px] grid">
        <div className="grid border-b-[1px] border-[rgb(205,208,209)]">
          <div className="mb-[4px] flex">
            <Icon name="plane" size={22} />
            <span className="font-medium text-[14px]">Malaysia Airlines</span>
          </div>

          <div className="mb-[8px]">
            <span className="font-medium text-[12px] flex text-[rgb(104,113,118)]">
              Jakarta
              <Icon name="arrowRight" size={18} />
              Singapore
              <Icon name="dot" size={18} />
              Economy
            </span>
          </div>

          <div className="mb-[8px]">
            <span className="font-medium text-[12px] flex text-[rgb(104,113,118)]">
              <Icon name="banknoteX" size={16} className="mr-[8px]" />
              Non-Refundable
            </span>
          </div>

          <div className="mb-[8px]">
            <span className="font-medium text-[12px] flex text-[rgb(0,135,90)]">
              <Icon name="calendarSync" size={16} className="mr-[8px]" />
              Reschedule Available
            </span>
          </div>
        </div>

        <div className="mt-[10px] grid">
          <div className="">
            <span className="text-[12px] text-[rgb(104,113,118)] font-semibold">
              Special Deals
            </span>
          </div>

          <div className="mt-[8px] pl-[4px]">
            <div className="flex">
              <div>
                <Icon name="gift" size={16} />
              </div>
              <div className="grid ml-[4px]">
                <span className="text-[rgb(3,18,26)] font-medium text-[14px]">
                  'FLYOVERSEANOW' for your first flight! App only.
                </span>
                <span className="text-[12px] text-[rgb(104,113,118)] font-normal my-[8px]">
                  Booking your first flight? Use code 'FLYOVERSEANOW' in
                  Traveloka app to get up to Rp 250.000 off your booking.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
