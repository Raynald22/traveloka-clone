export interface BusCoupon {
  id: string;
  title: string;
  description: string;
  code: string;
  tag: string;
  tagColor: "yellow" | "red";
}

export const BUS_COUPONS: BusCoupon[] = [
  {
    id: "1",
    title: "Cashback s.d Rp50.000",
    description: "Minimal transaksi Rp100.000 khusus Agra Mas, Juragan99, Mtrans, Cititrans Bus, Efisiensi & Joglosemar",
    code: "NAIKBUS",
    tag: "Tiket Bus",
    tagColor: "yellow",
  },
  {
    id: "2",
    title: "Spesial untuk Pengguna Baru",
    description: "Diskon 8% s.d. Rp300rb, tanpa minimal transaksi*",
    code: "JALANYUK",
    tag: "All Products",
    tagColor: "yellow",
  },
  // {
  //   id: "3",
  //   title: "Potongan Rp25.000 Semua Rute",
  //   description: "Berlaku untuk semua rute bus & travel",
  //   code: "BUS25K",
  //   tag: "Tiket Bus",
  //   tagColor: "yellow",
  // },
  // {
  //   id: "4",
  //   title: "Cashback 20% Tiket Bus",
  //   description: "Min. transaksi Rp100.000, maks cashback Rp50.000",
  //   code: "BUSBACK20",
  //   tag: "All Products",
  //   tagColor: "red",
  // },
];
