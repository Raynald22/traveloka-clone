const ITEMS = [
  { title: "Cruise", desc: "Explore at sea" },
  { title: "Travel Insurance", desc: "Worry-free trip" },
  { title: "TPayLater", desc: "Pay next month" },
  { title: "Airport Transfer", desc: "Easy pickup" },
];

export function QuickProducts() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold">Enhance your trip the way you like it</h2>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
        {ITEMS.map((x) => (
          <a key={x.title} href="#" className="rounded-2xl border p-4 hover:bg-zinc-50">
            <div className="font-semibold">{x.title}</div>
            <div className="mt-1 text-sm text-zinc-600">{x.desc}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
