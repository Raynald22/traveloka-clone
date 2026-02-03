"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { paymentMethods } from "../../models/paymentMethods";
import { Container } from "@/shared/components/Container";

export default function PartnerPembayaranSection() {
  return (
    <section className="space-y-6 pb-10">
      <Container variant="flight-page">
        <SectionHeader
          title="Partner Pembayaran Resmi Tiket Pesawat"
          subtitle="Kami bekerja sama dengan beragam penyedia layanan pembayaran terpercaya agar Anda bisa bertransaksi dengan aman dan lancar!"
        />

        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {paymentMethods.map((name) => (
            <li
              key={name}
              className="text-sm text-slate-700 hover:text-sky-700 hover:underline cursor-pointer"
            >
              {name}
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-3xl bg-[#0B3A5B] px-6 py-6 text-white sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-lg font-bold">
                T
              </div>
              <div className="text-lg font-semibold">TPayLater</div>
            </div>

            <p className="text-sm sm:text-base">
              <span className="text-lime-300 font-semibold">
                TPasti, TPraktis, TPercaya
              </span>{" "}
              untuk pesan tiket pesawat ke mana pun & kapan saja
            </p>

            <button
              type="button"
              className="inline-flex w-full items-center justify-center rounded-full bg-[#D7ECFF] px-6 py-3 text-sm font-bold text-[#0B3A5B] hover:bg-white sm:w-auto"
            >
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
