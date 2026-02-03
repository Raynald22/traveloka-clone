import { Card } from "@/shared/components/Card";

export function SponsoredBanner() {
  return (
    <section>
      <Card className="p-5 bg-zinc-50">
        <div className="text-sm font-semibold">Mudik dengan Sweety, claim Voucher disini</div>
        <div className="mt-1 text-xs text-zinc-600">Sponsored by Sweety</div>
        <div className="mt-3 flex gap-2">
          <button className="h-10 rounded-xl bg-[#0194F3] px-4 text-white text-sm font-semibold hover:bg-[#0066cc]">
            Claim voucher
          </button>
          <button className="h-10 rounded-xl border px-4 text-sm font-semibold hover:bg-white">
            Learn more
          </button>
        </div>
      </Card>
    </section>
  );
}
