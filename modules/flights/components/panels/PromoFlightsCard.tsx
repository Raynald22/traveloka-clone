"use client";

type PromoFlightCardProps = {
  airline: string;
  route: string;
  dateText: string;
  price: string;
  tripType?: string;
  logoText?: string;
  onClick?: () => void;
};

export default function PromoFlightCard({
  airline,
  route,
  dateText,
  price,
  tripType = "Sekali Jalan",
  logoText = "Air",
  onClick,
}: PromoFlightCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl bg-white px-5 py-4 hover:ring-slate-200 transition text-left"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 ring-1 ring-slate-100">
          <span className="text-xs font-semibold text-red-500">{logoText}</span>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">{airline}</p>
          <p className="mt-0.5 truncate text-base font-semibold text-slate-900">
            {route}
          </p>
          <p className="mt-1 text-sm text-slate-500 font-semibold">{dateText}</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xl font-semibold text-[#0071ce]">{price}</p>
            <p className="text-sm font-semibold text-slate-500">{tripType}</p>
          </div>

          <span className="text-[#0071ce] text-2xl leading-none">{">"}</span>
        </div>
      </div>
    </button>
  );
}
