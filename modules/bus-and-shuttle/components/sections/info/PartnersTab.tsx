
import Image, { StaticImageData } from "next/image";
import { BUS_PARTNERS } from "../../../models/busPartners.data";
import { PAYMENT_PARTNERS } from "../../../models/paymentPartners.data";
import { WHY_BUY_FEATURES } from "../../../models/whyBuyFeatures.data";
import { cn } from "@/shared/utils/cn";
import { BUS_FAVORITE_SHUTTLES } from "@/modules/bus-and-shuttle/models/busFavoriteShuttle.data";

interface PartnerSectionProps {
  title?: string;
  subtitle: string;
  description: string;
  partners: { id: string; name: string; logo: StaticImageData | string }[];
  columns?: number;
  leftMarginTop?: string;
  rightMarginTop?: string;
}

function PartnerSection({
  title,
  subtitle,
  description,
  partners,
  columns = 5,
  leftMarginTop = "mt-12",
  rightMarginTop = "mt-10",
}: PartnerSectionProps) {
  return (
    <div className="flex gap-1 mx-auto">
      <div className={cn("w-81.75 shrink-0", leftMarginTop)}>
        {title && (
          <div className="text-2xl font-bold leading-7 text-[#03121a] mb-4">{title}</div>
        )}
        <div className="text-xl font-bold leading-6 text-[#03121a] mb-3">{subtitle}</div>
        <div className="text-base font-medium leading-6 text-[#354148]">{description}</div>
      </div>

      <div className={cn("flex-1", rightMarginTop)}>
        <div
          className="grid gap-9"
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {partners.map((partner) => (
            <div key={partner.id} className="flex items-center justify-center">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={70}
                height={70}
                className="object-contain"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WhyBuySection() {
  return (
    <div className="mx-auto">
      <h2 className="text-2xl leading-7 font-bold text-[#03121a] text-center mb-16">
        Why buy bus & shuttle tickets online at Traveloka?
      </h2>

      <div className="space-y-16 px-16">
        {WHY_BUY_FEATURES.map((feature) => (
          <div
            key={feature.id}
            className={cn(
              "flex items-start gap-8",
              feature.imagePosition === "right" ? "flex-row-reverse" : "flex-row"
            )}
          >
            {/* Image */}
            <div className="w-[17%] shrink-0 flex items-center justify-center float-left mr-16">
              <Image
                src={feature.image}
                alt={feature.title}
                width={140}
                height={140}
                className="object-contain"
                unoptimized
              />
            </div>

            {/* Content */}
            <div className="flex-1 pr-3 pl-3 w-[58.3%] mb-3">
              <div className="text-xl font-bold leading-6 text-[#03121a] mb-4">
                {feature.title}
              </div>
              <div className="text-base font-medium leading-6 text-[#354148]">
                {feature.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersTab() {
  return (
    <div id="partners" className="scroll-mt-16 space-y-12">
      <PartnerSection
        title="Bus Partners"
        subtitle="Your Favorite Bus Operators"
        description="We partner with your favorite bus operators across Indonesia to take you wherever you need to be."
        partners={BUS_PARTNERS}
        columns={5}
        leftMarginTop="mt-12"
        rightMarginTop="mt-10"
      />

      <div className="border-t border-zinc-200" />

      <PartnerSection
        subtitle="Your Favorite Shuttle Operators"
        description="Whether it's for holiday or simply coming home to your family, booking your favorite shuttle tickets is now easier with us."
        partners={BUS_FAVORITE_SHUTTLES}
        columns={5}
        leftMarginTop="mt-0"
        rightMarginTop="mt-0"
      />

      <div className="border-t border-zinc-200" />

      <PartnerSection
        title="Payment Partners"
        subtitle="Making Your Payment Easy"
        description="We partner with trusted banks and mini markets so you can make your payments easily."
        partners={PAYMENT_PARTNERS}
        columns={7}
        leftMarginTop="mt-8"
        rightMarginTop="mt-3"
      />

      <div className="border-t border-zinc-200" />

      <WhyBuySection />
    </div>
  );
}
