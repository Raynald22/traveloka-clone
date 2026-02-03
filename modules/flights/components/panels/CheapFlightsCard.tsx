"use client";

type FlightItem = {
  route: string;
  date: string;
  price: string;
};

type Props = {
  country: string;
  imageUrl: string;
  flights: FlightItem[];
};

export default function CheapFlightsCard({
  country,
  imageUrl,
  flights,
}: Props) {
  return (
    <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
      {/* Header Image */}
      <div className="relative h-40">
        <img
          src={imageUrl}
          alt={country}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 flex items-start justify-between p-4">
          <h3 className="text-xl font-semibold text-white">{country}</h3>

          <button className="rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-blue-600 hover:bg-white">
            Jelajahi Penerbangan
          </button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {flights.slice(0, 2).map((flight, idx) => (
          <div key={idx} className="border-b last:border-b-0 pb-4 last:pb-0">
            <p className="font-semibold text-slate-900 leading-snug">
              {flight.route}
            </p>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-slate-500">{flight.date}</span>

              <div className="flex items-center gap-1">
                <span className="text-sm text-slate-500">Mulai dari</span>
                <span className="font-semibold text-orange-600">
                  {flight.price}
                </span>
                <span className="text-blue-600 text-sm">{">"}</span>
              </div>
            </div>
          </div>
        ))}

        {flights.length > 2 && (
          <button className="w-full text-center text-sm font-semibold text-blue-600 hover:underline pt-1">
            Lihat Lebih Banyak Penerbangan
          </button>
        )}
      </div>
    </div>
  );
}
