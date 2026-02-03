export interface TravelArticle {
  id: string;
  title: string;
  imageUrl: string;
  author: string;
  readTime: string;
  href: string;
}

export const TRAVEL_ARTICLES: TravelArticle[] = [
  {
    id: "article-1",
    title: "Apakah Transit Pesawat Bayar Lagi? Ini Penjelasan Lengkapnya",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/shutterstock_1928967617-1.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "3 min read",
    href: "/articles/transit-pesawat",
  },
  {
    id: "article-2",
    title: "Masjid Sultan Suriansyah: Jejak Sejarah Islam Tertua di Kalimantan Selatan",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/Masjid-Sultan-Suriansyah.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "3 min read",
    href: "/articles/masjid-sultan-suriansyah",
  },
  {
    id: "article-3",
    title: "Cara Isi Ulang Touch 'n Go: Panduan Lengkap dan Praktis untuk Pengguna di Malaysia",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/touch-n-go.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "3 min read",
    href: "/articles/touch-n-go",
  },
  {
    id: "article-4",
    title: "Panduan Lengkap dari Kuala Lumpur & Singapura: Cara ke Cameron Highlands",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/cameron-highlands.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "4 min read",
    href: "/articles/cameron-highlands",
  },
  {
    id: "article-5",
    title: "10 Tempat Wisata di Bali yang Wajib Dikunjungi",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/bali-wisata.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "5 min read",
    href: "/articles/wisata-bali",
  },
  {
    id: "article-6",
    title: "Tips Hemat Liburan ke Jepang untuk Pemula",
    imageUrl: "https://ik.imagekit.io/tvlk/blog/2023/09/japan-travel.jpg?tr=q-75,w-427",
    author: "Travel Bestie",
    readTime: "4 min read",
    href: "/articles/tips-jepang",
  },
];
