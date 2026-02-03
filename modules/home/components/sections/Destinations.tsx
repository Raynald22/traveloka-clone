import { HOME_DESTINATIONS } from "@/modules/home/models/home.static";

export function Destinations() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">Rediscover yourself in Asia and beyond</h2>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {HOME_DESTINATIONS.map((d) => (
          <a key={d.name} href="#" className="rounded-2xl border p-4 hover:bg-zinc-50">
            <div className="font-semibold">{d.name}</div>
            <div className="text-sm text-zinc-600">{d.meta}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
