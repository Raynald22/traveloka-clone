import { HOME_PROMOS } from "@/modules/home/models/home.static";

export function PromoGrid() {
  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-lg font-bold">Best deals for a price-less travel!</h2>
        <a href="#" className="text-sm font-semibold text-[#0194F3] hover:underline">
          See all promos
        </a>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {HOME_PROMOS.map((p) => (
          <div key={p.title} className="rounded-2xl border p-4 hover:bg-zinc-50">
            <div className="font-semibold">{p.title}</div>
            <div className="mt-1 text-sm text-zinc-600">{p.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
