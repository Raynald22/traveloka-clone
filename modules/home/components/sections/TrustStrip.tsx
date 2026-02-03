export function TrustStrip() {
  return (
    <section className="rounded-2xl border p-6 space-y-4">
      <div>
        <h2 className="text-lg font-bold">Why book with Traveloka?</h2>
        <div className="text-sm text-zinc-600">Fast booking • Secure payment • 24/7 support</div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <Card title="Easy changes" desc="Cancel or change without drama." />
        <Card title="Exclusive deals" desc="Promos, perks, and member prices." />
        <Card title="Support anytime" desc="Help is always one click away." />
      </div>
    </section>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-4">
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-sm text-zinc-600">{desc}</div>
    </div>
  );
}
