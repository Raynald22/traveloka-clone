import { useState } from "react";
import { Coupon } from "../../models/coupon.types";
import { Icon } from "@/shared/components/Icon";

export function CouponCard({ coupon }: { coupon: Coupon }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await navigator.clipboard.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <div className="relative">
      <div className="relative rounded-[6px] bg-white shadow-xl ring-black/5">
        <div className="p-4">
          <div className="flex gap-2">
            <div className="grid h-13 w-13 place-items-center rounded-full bg-[#00C4F6] text-white text-base">
              <Icon name="plane" size={30} />
            </div>

            <div className="flex-1">
              <div className="flex justify-between gap-2">
                <div>
                  <div className="text-[13px] font-bold text-slate-900">
                    {coupon.title}
                  </div>
                  <div className="mt-0.5 whitespace-pre-line text-xs text-slate-500">
                    {coupon.subtitle}
                  </div>
                </div>

                <Icon name="info" size={16}/>
              </div>
            </div>
          </div>

          {/* divider */}
          <div>
            <div className="pointer-events-none absolute left-0 h-5 w-2.5 -translate-y-1/2 rounded-r-full bg-[#DAEED1]" />
            <div className="pointer-events-none absolute right-0 h-5 w-2.5 -translate-y-1/2 rounded-l-full bg-[#DAEED1]" />
            <div className="my-3 border-t border-dashed border-sky-200 mt-5" />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg bg-slate-50 px-3 py-2 flex gap-3">
              <Icon name="copy" size={14} className="font-bold"/>
              <span className="text-xs font-bold tracking-wide text-slate-700">
                {coupon.code}
              </span>
            </div>

            <button
              onClick={onCopy}
              className="rounded-full bg-sky-100 px-4 py-1.5 text-xs font-bold text-sky-700 hover:bg-sky-200"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
