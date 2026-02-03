"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { airlines } from "../../models/maskapai.data";
import { Container } from "@/shared/components/Container";

export default function PartnerMaskapai() {
  return (
    <section className="space-y-6 pb-5">
      <Container variant="flight-page">
        <SectionHeader
          title="Partner Maskapai Traveloka: Lengkap, Resmi, Tepercaya!"
          subtitle="Maskapai Penerbangan: Pilihan Maskapai Penerbangan Indonesia & MaskapaiInternasional. Kami bekerja sama dengan aneka maskapai penerbangan terbaik di dunia, bawa Anda terbang ke mana pun Anda inginkan!"
        />

        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {airlines.map((name) => (
            <li
              key={name}
              className="text-sm text-slate-700 hover:text-sky-700 hover:underline cursor-pointer"
            >
              {name}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
