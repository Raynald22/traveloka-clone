"use client";

import { SectionHeader } from "@/shared/components/SectionHeader";
import { MiniDoc } from "@/shared/types/miniDoc";
import { useState } from "react";

export default function MiniDocument({miniDoc}:{miniDoc : MiniDoc}) {
  const documentsExample: MiniDoc = {
    preview: [
      {
        id: "text1",
        textType: "p",
        content:
          "Nikmati kemudahan memesan tiket pesawat murah melalui Traveloka, aplikasi tiket pesawat unggulan di Indonesia dan berbagai belahan dunia.",
      },
      {
        id: "text2",
        textType: "p",
        content:
          "Platform tiket ini bekerja sama dengan lebih dari 100 maskapai penerbangan domestik dan internasional, serta melayani lebih dari 100.000 rute penerbangan di seluruh Asia Pasifik dan Eropa. Traveloka juga berkolaborasi dengan berbagai penyedia sistem pembayaran tiket pesawat resmi, baik lokal maupun internasional, untuk memastikan transaksi yang aman dan nyaman.",
      },
    ],
    extend: [
      {
        id: "text11",
        textType: "header",
        content: "1. Kenyamanan dalam Pemesanan Tiket",
      },
      {
        id: "text12",
        textType: "p",
        content:
          "Dengan Traveloka, Anda tidak perlu lagi ke loket tiket atau agen tiket pesawat untuk mengantri panjang. Pesan tiket bisa dilakukan kapan saja dan di mana saja melalui komputer atau ponsel. Traveloka juga menyediakan layanan pelanggan 24/7 serta fitur pembatalan dan perubahan trip jadwal penerbangan yang mudah, sehingga Anda dapat merencanakan perjalanan pesawat terbang lainnya.",
      },
      {
        id: "text13",
        textType: "header",
        content: "2. Fleksibilitas dan Kemudahan",
      },
      {
        id: "text14",
        textType: "p",
        content:
          "Traveloka menyediakan ribuan rute pesawat domestik maupun pesawat internasional yang bisa disesuaikan dengan jadwal Anda. Anda dapat memilih maskapai, tanggal, dan jam keberangkatan sesuai kebutuhan, sekaligus membandingkan harga dengan mudah. Promo dan diskon rutin juga tersedia agar perjalanan tetap hemat.",
      },
      {
        id: "text15",
        textType: "header",
        content: "3. Pilihan Lengkap dengan Harga Terbaik",
      },
      {
        id: "text16",
        textType: "p",
        content:
          "Traveloka secara rutin menawarkan berbagai promo tiket pesawat, bundling tiket murah pesawat + hotel, hingga promo kartu kredit. Dengan memanfaatkannya, Anda bisa mendapatkan harga yang lebih terjangkau.",
      },
    ],
  };

  const [isExpanded, setIsExpanded] = useState(false);
  const [documents, setDocuments] =  useState(miniDoc || documentsExample);
  const [previewText, setPreviewText] = useState(documents.preview)
  const [extendText, setExtendText] = useState(documents.extend)

  const toggleText = () => setIsExpanded(!isExpanded);

  return (
    <section className="bg-white pb-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader title="Tiket Pesawat: Yuk, Cari Harga Tiket Pesawat Murah Terbaik di Traveloka!" />

        {previewText.map((p) =>
          p.textType === "p" ? (
            <p
              key={p.id}
              className={`mt-3 text-slate-600 ${
                isExpanded ? "block" : "line-clamp-3"
              }`}
            >
              {p.content}
            </p>
          ) : (
            <strong
              key={p.id}
              className={`mt-3 text-slate-600 ${
                isExpanded ? "block" : "line-clamp-3"
              }`}
            >
              {p.content}
            </strong>
          )
        )}

        {isExpanded && (
          <div className="mt-3 text-slate-600">
            {extendText.map((e) =>
              e.textType === "p" ? (
                <p key={e.id}>{e.content}</p>
              ) : (
                <strong key={e.id}>{e.content}</strong>
              )
            )}
          </div>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            className="mt-4 text-blue-600 hover:text-blue-800 "
            onClick={toggleText}
          >
            {isExpanded ? "Lihat Lebih Sedikit" : "Lihat Lebih Banyak"}
          </button>
        </div>
      </div>
    </section>
  );
}
