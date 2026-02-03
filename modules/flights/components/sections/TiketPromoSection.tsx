"use client";

import { Container } from "@/shared/components/Container";
import { SectionHeader } from "@/shared/components/SectionHeader";

type TiketPromo = {
  id: string;
  imgUrl: string;
  alternateText: string;
};

export default function TiketPromoSection() {
  const tiketPromo: TiketPromo[] = [
    {
      id: "tiketpromo1",
      imgUrl:
        "https://ik.imagekit.io/tvlk/image/imageResource/2025/12/12/1765535634210-f071f840a2fa0cc9f0d0f7584e40ff23.png?tr=q-75,w-640",
      alternateText: "Year End Sale",
    },
    {
      id: "tiketpromo2",
      imgUrl:
        "https://ik.imagekit.io/tvlk/image/imageResource/2025/06/09/1749455421694-8694e7268d4101948ccb7f6662ebcc90.png?tr=q-75,w-640",
      alternateText: "Sri Wijaya Air Promo",
    },
  ];

  return (
    <section className="bg-white pb-10">
      <Container variant="flight-page">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Tiket Pesawat Promo, Always On Murah" />

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {tiketPromo.map((t) => (
              <div className="rounded-t-[6px] overflow-hidden" key={t.id}>
                <img
                  src={t.imgUrl}
                  alt={t.alternateText}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
