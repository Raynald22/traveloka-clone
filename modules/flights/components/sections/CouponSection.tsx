"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { CouponCard } from "../panels/CouponCard";
import { useFlightCouponData } from "../../controllers/useFlightCouponData";
import { Container } from "@/shared/components/Container";

export default function CouponSpecialSection() {
  const { data } = useFlightCouponData();

  return (
    <section className="pt-[32px] bg-[#E6FFDB] pb-10  mb-5">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="SPECIAL COUPON FOR YOU!" subtitle="Don't miss these limited coupons!"/>

          <div className="mt-6 grid gap-3 md:grid-cols-4 overflow-hidden p-1">
            {data.map((c) => (
              <CouponCard key={c.id} coupon={c} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
