import { http, HttpResponse, delay } from "msw";

export const flightsHandlers = [
  http.get("/api/flights/search", async ({ request }) => {
    await delay(500);

    const url = new URL(request.url);
    const from = url.searchParams.get("from") ?? "CGK";
    const to = url.searchParams.get("to") ?? "DPS";

    return HttpResponse.json({
      data: [
        {
          id: "GA-101",
          airline: "Garuda Indonesia",
          from,
          to,
          price: 1250000,
          duration: "1h 50m",
        },
        {
          id: "JT-202",
          airline: "Lion Air",
          from,
          to,
          price: 890000,
          duration: "2h 05m",
        },
      ],
    });
  }),

  http.get("/api/flights/get", async ({ request }) => {
    await delay(500);

    return HttpResponse.json({
      data: [
        {
          code: "AAP",
          areaDisplay: null,
          countryDisplay: null,
          airportDisplay: {
            code: "AAP",
            name: "APT Pranoto Airport",
            location: "Samarinda",
            country: "Indonesia",
          },
        },
        {
          code: "ARN",
          areaDisplay: null,
          countryDisplay: null,
          airportDisplay: {
            code: "ARN",
            name: "Stockholm Arlanda Airport",
            location: "Stockholm",
            country: "Swedia",
          },
        },
        {
          code: "BEIA",
          areaDisplay: {
            code: "BEIA",
            name: "Beijing",
            location: "Beijing",
          },
          airportDisplay: null,
          countryDisplay: null,
        },
        {
          code: "CKGA",
          areaDisplay: {
            code: "CKGA",
            name: "Chongqing",
            location: "Chongqing",
          },
          airportDisplay: null,
          countryDisplay: null,
        },
      ],
    });
  }),

  http.get("/api/flights/promo-flight", async ({ request }) => {
    const promoFlights = [
      {
        id: 1,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Singapore (SIN)",
        price: "Rp 553.200",
        date: "Sen, 26 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 2,
        airline: "KLM",
        route: "Jakarta (CGK) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 648.700",
        date: "Sel, 20 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 3,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Kuala Lumpur (KUL) ⇆ Jakarta (CGK)",
        price: "Rp 874.700",
        date: "Sen, 26 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 4,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Bangkok (DMK)",
        price: "Rp 718.700",
        date: "Sel, 27 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 5,
        airline: "Batik Air Malaysia",
        route: "Jakarta (CGK) ⇆ Penang (PEN)",
        price: "Rp 900.202",
        date: "Jum, 9 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 6,
        airline: "AirAsia Indonesia",
        route: "Singapore (SIN) ⇆ Jakarta (CGK)",
        price: "Rp 1.066.513",
        date: "Kam, 22 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 7,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Medan (KNO) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 428.440",
        date: "Sen, 5 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 8,
        airline: "AirAsia Indonesia",
        route: "Medan (KNO) ⇆ Penang (PEN)",
        price: "Rp 437.900",
        date: "Sab, 17 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: true,
      },
      {
        id: 11,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Singapore (SIN)",
        price: "Rp 653.200",
        date: "Sen, 6 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 12,
        airline: "KLM",
        route: "Jakarta (CGK) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 848.700",
        date: "Sel, 2 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 13,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Kuala Lumpur (KUL) ⇆ Jakarta (CGK)",
        price: "Rp 274.700",
        date: "Sen, 2 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 14,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Bangkok (DMK)",
        price: "Rp 118.700",
        date: "Sel, 2 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 15,
        airline: "Batik Air Malaysia",
        route: "Jakarta (CGK) ⇆ Penang (PEN)",
        price: "Rp 400.202",
        date: "Jum, 19 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 16,
        airline: "AirAsia Indonesia",
        route: "Singapore (SIN) ⇆ Jakarta (CGK)",
        price: "Rp 2.066.513",
        date: "Kam, 30 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 17,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Medan (KNO) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 628.440",
        date: "Sen, 25 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 18,
        airline: "AirAsia Indonesia",
        route: "Medan (KNO) ⇆ Penang (PEN)",
        price: "Rp 737.900",
        date: "Sab, 27 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: true,
      },
      {
        id: 21,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Singapore (SIN)",
        price: "Rp 553.200",
        date: "Sen, 12 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 22,
        airline: "KLM",
        route: "Jakarta (CGK) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 648.700",
        date: "Sel, 13 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 23,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Kuala Lumpur (KUL) ⇆ Jakarta (CGK)",
        price: "Rp 874.700",
        date: "Sen, 14 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 24,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Bangkok (DMK)",
        price: "Rp 718.700",
        date: "Sel, 16 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 25,
        airline: "Batik Air Malaysia",
        route: "Jakarta (CGK) ⇆ Penang (PEN)",
        price: "Rp 900.202",
        date: "Jum, 29 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 26,
        airline: "AirAsia Indonesia",
        route: "Singapore (SIN) ⇆ Jakarta (CGK)",
        price: "Rp 1.066.513",
        date: "Kam, 28 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 27,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Medan (KNO) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 428.440",
        date: "Sen, 5 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 28,
        airline: "AirAsia Indonesia",
        route: "Medan (KNO) ⇆ Penang (PEN)",
        price: "Rp 437.900",
        date: "Sab, 27 Jan 2026",
        routeType: "Pulang Pergi",
        domestic: false,
      },
      {
        id: 31,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Singapore (SIN)",
        price: "Rp 553.200",
        date: "Sen, 26 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 32,
        airline: "KLM",
        route: "Jakarta (CGK) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 648.700",
        date: "Sel, 25 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 33,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Kuala Lumpur (KUL) ⇆ Jakarta (CGK)",
        price: "Rp 874.700",
        date: "Sen, 24 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 34,
        airline: "AirAsia Indonesia",
        route: "Jakarta (CGK) ⇆ Bangkok (DMK)",
        price: "Rp 718.700",
        date: "Sel, 4 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 35,
        airline: "Batik Air Malaysia",
        route: "Jakarta (CGK) ⇆ Penang (PEN)",
        price: "Rp 900.202",
        date: "Jum, 29 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 36,
        airline: "AirAsia Indonesia",
        route: "Singapore (SIN) ⇆ Jakarta (CGK)",
        price: "Rp 3.066.513",
        date: "Kam, 22 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 37,
        airline: "AirAsia Berhad (Malaysia)",
        route: "Medan (KNO) ⇆ Kuala Lumpur (KUL)",
        price: "Rp 128.440",
        date: "Sen, 5 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
      {
        id: 38,
        airline: "AirAsia Indonesia",
        route: "Medan (KNO) ⇆ Penang (PEN)",
        price: "Rp 237.900",
        date: "Sab, 17 Jan 2026",
        routeType: "Sekali Jalan",
        domestic: false,
      },
    ];

    await delay(500);
    const url = new URL(request.url);
    const routeType = (url.searchParams.get("routeType") ?? "").toLowerCase();
    const isDomestic =
      (url.searchParams.get("domestic") ?? "").toLowerCase() === "true";

    const filtered = promoFlights.filter(
      (h) =>
        h.routeType.toLowerCase().includes(routeType) &&
        h.domestic === isDomestic
    );

    return HttpResponse.json({
      data: filtered,
      meta: { routeType, domestic: isDomestic, total: filtered.length },
    });
  }),

  http.get("/api/flights/get-articles", async () => {
    await delay(500);

    return HttpResponse.json({
      data: [
        {
          id: "article-1",
          title: "28 Desember Memperingati Hari Apa? Ketahui Daftar Lengkapnya",
          description: "Travel Bestie",
          readTime: "Waktu baca 4 menit",
          imageUrl:
            "https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          id: "article-2",
          title:
            "Pesan Tiket Bus Arnes Shuttle Kadipaten-Arnes Shuttle Bandung",
          description: "Travel Bestie",
          readTime: "Waktu baca 4 menit",
          imageUrl:
            "https://images.pexels.com/photos/2530912/pexels-photo-2530912.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          id: "article-3",
          title: "Pesan Tiket Bus Outlet Slamet Riyadi-Outlet Sriwijaya",
          description: "Travel Bestie",
          readTime: "Waktu baca 4 menit",
          imageUrl:
            "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          id: "article-4",
          title: "Pesan Tiket Bus Alfamidi Ciwangi Purwakarta-JPO Kokas",
          description: "Travel Bestie",
          readTime: "Waktu baca 4 menit",
          imageUrl:
            "https://images.pexels.com/photos/1486861/pexels-photo-1486861.jpeg?auto=compress&cs=tinysrgb&w=800",
        },
        {
          id: "article-5",
          title:
            "eTravel Pass, All You Need to Know about Entry to Philippines!",
          description: "Traveloka Team",
          readTime: "Waktu baca 3 menit",
          imageUrl:
            "https://ik.imagekit.io/tvlk/blog/2024/08/shutterstock_2446871589.jpg?tr=w-320",
        },
      ],
    });
  }),

  http.get("/api/flights/get-cheap-flight", async () => {
    await delay(500);

    return HttpResponse.json({
      data: [
        {
          country: "Thailand",
          flights: [
            {
              route: "Jakarta (JKTA) ⇆ Phuket (HKT)",
              date: "20 - 25 Feb",
              price: "Rp 1.487.600",
            },
          ],
          imageUrl:
            "https://ik.imagekit.io/tvlk/image/imageResource/2019/03/13/1552465963244-c4dca43942bc996eb2956808affee2c5.jpeg?tr=q-75&quot",
        },
        {
          country: "Malaysia",
          flights: [
            {
              route: "Jakarta (JKTA) ⇆ Kuala Lumpur (XKLA)",
              date: "24 Feb - 4 Mar",
              price: "Rp 1.383.693",
            },
            {
              route: "Jakarta (JKTA) ⇆ Penang (PEN)",
              date: "2 - 7 Mar",
              price: "Rp 1.584.500",
            },
            {
              route: "Jakarta (JKTA) ⇆ Penang (PEN)",
              date: "15 - 20 Mar",
              price: "Rp 1.584.500",
            },
          ],
          imageUrl:
            "https://ik.imagekit.io/tvlk/image/imageResource/2019/05/21/1558443864488-3cc885530c6be85b1da8088a6babb64c.jpeg?tr=q-75&quot",
        },
        {
          country: "Singapore",
          flights: [
            {
              route: "Jakarta (JKTA) ⇆ Singapore (SIN)",
              date: "13 - 16 Nov",
              price: "Rp 1.369.354",
            },
          ],
          imageUrl:
            "https://ik.imagekit.io/tvlk/image/imageResource/2019/03/15/1552632269552-4b825ace7bf500b5ca20f1bb3872eea7.jpeg?tr=q-75&quot",
        },
      ],
    });
  }),

  http.get("/api/flights/get-coupon", async () => {
    await delay(500);

    return HttpResponse.json({
      data: [
        {
          id: "c1",
          badge: "Hangus sebentar lagi",
          title: "Diskon s.d 250rb",
          subtitle: "Diskon Penerbangan\nInternasional Pertama",
          code: "FLYOVERSEANOW",
        },
        {
          id: "c2",
          badge: "Hangus sebentar lagi",
          title: "Cashback s.d 300rb",
          subtitle: "Untuk Penerbangan\nInternasional",
          code: "TERBANGINT",
        },
        {
          id: "c3",
          badge: "Hangus sebentar lagi",
          title: "Cashback s.d 100rb",
          subtitle: "Untuk Penerbangan\nDomestik",
          code: "TERBANGDOM",
        },
      ],
    });
  }),

  http.get("/api/flights/get-faq", async () => {
    await delay(500);

    return HttpResponse.json({
      data: [
        {
          id: "faq-32",
          question:
            "Beli tiket pesawat murah di mana dan bagaimana cara pesan tiket pesawat di Traveloka?",
          answer:
            "Jawaban atas beli tiket pesawat murah di mana, ya tentu saja di Traveloka! Traveloka menyediakan berbagai pilihan maskapai dengan harga kompetitif. Gunakan fitur Price Alert untuk notifikasi harga turun, manfaatkan promo tiket pesawat Traveloka, serta cek tiket promo bank atau e-wallet yang tersedia. Tinggal pilih kota keberangkatan dan tujuan, tentukan tanggal perjalanan, cek harga tiket pesawat terbaru, lalu ikuti langkah pembayaran hingga selesai. E-tiket akan dikirim otomatis ke email dan bisa dilihat di menu Pesanan Saya. Itulah cara booking tiket pesawat di Traveloka, mudah kan!",
        },
        {
          id: "faq-31",
          question: "Kapan waktu terbaik membeli tiket pesawat?",
          answer:
            "Cari dan pesan tiket pesawat domestik 1-3 bulan sebelum keberangkatan, booking tiket pesawat internasional 2-6 bulan sebelum keberangkatan.",
        },
        {
          id: "faq-30",
          question: "Beli tiket pesawat murah hari apa?",
          answer:
            "Beli tiket pesawat murah pada hari Selasa atau Rabu, karena biasanya harga lebih rendah pada hari-hari tersebut.",
        },
        {
          id: "faq-29",
          question: "Bulan apa tiket pesawat biasanya lebih murah?",
          answer:
            "Tiket pesawat biasanya lebih murah pada bulan Januari, Februari, dan September. Hindari musim liburan atau libur panjang.",
        },
        {
          id: "faq-1",
          question: "Kapan tiket pesawat turun?",
          answer:
            "Tak perlu menunggu lama! Harga tiket pesawat turun jika kamu pesan jauh hari sebelum keberangkatan, terutama untuk rute populer atau saat musim liburan. Selain itu, penerbangan di hari kerja (Selasa–Kamis) atau di jam non-prime seperti pagi atau larut malam sering kali lebih murah. Gunakan fitur Price Alert di Traveloka supaya kamu dapat notifikasi otomatis saat harga tiket turun sesuai rute yang kamu incar.",
        },
        {
          id: "faq-2",
          question:
            "Apakah bisa memesan tiket pesawat pulang-pergi atau tiket multi-city di Traveloka?",
          answer:
            "Ya. Traveloka mendukung tiket pesawat one-way, round-trip, dan multi-city. Saat memilih tanggal penerbangan, cukup pilih opsi yang sesuai.",
        },
        {
          id: "faq-3",
          question: "Apakah tiket pesawat di Traveloka bisa untuk transit?",
          answer:
            "Ya, Traveloka mendukung cara pesan tiket online dengan jenis tiket pesawat transit. Pastikan cek aturan bagasi, visa negara transit, serta tarif pesawat untuk penerbangan transit.",
        },
        {
          id: "faq-4",
          question:
            "Apakah harga tiket pesawat di Traveloka sudah termasuk bagasi?",
          answer:
            "Harga tiket tergantung maskapai. Beberapa harga maskapai sudah termasuk bagasi gratis, sementara lainnya hanya mencakup bagasi kabin. Anda bisa cek detail bagasi di halaman penerbangan sebelum melakukan pembayaran.",
        },
        {
          id: "faq-5",
          question:
            "Bisakah saya memilih kursi saat memesan tiket pesawat Traveloka?",
          answer:
            "Ya, jika maskapai menyediakan opsi pilih kursi pesawat dengan ongkos pesawat ekstra. Jika tersedia, pilih kursi saat booking tiket pesawat atau melalui Kelola Pesanan. Biaya tambahan mungkin berlaku.",
        },
        {
          id: "faq-6",
          question: "Apakah tersedia asuransi perjalanan di Traveloka?",
          answer:
            "Ya. Tambahkan asuransi penerbangan saat booking untuk perlindungan keterlambatan, pembatalan, atau kehilangan bagasi pesawat.",
        },
        {
          id: "faq-7",
          question: "Apakah ada promo atau kode diskon di Traveloka?",
          answer:
            "Ya. Cek halaman Promo Traveloka atau berlangganan newsletter untuk info terbaru. Jika punya kode promo, masukkan saat checkout agar diskon tiket pesawat langsung terpotong.",
        },
        {
          id: "faq-8",
          question: "Apakah ada tiket pesawat last minute di Traveloka?",
          answer:
            "Ada! Anda bisa pesan tiket pesawat last minute di Traveloka selama kursi masih tersedia. Cari penerbangan dengan tanggal keberangkatan dekat, dan Anda akan langsung melihat harga tiket yang tersedia secara real time.",
        },
        {
          id: "faq-9",
          question: "Apa itu Smart Combo di Traveloka?",
          answer:
            "Smart Combo adalah fitur Traveloka yang menggabungkan tiket pesawat dari dua maskapai berbeda untuk perjalanan pergi dan pulang. Dengan Smart Combo, Anda bisa dapat harga tiket lebih hemat dibanding pesan tiket biasa.",
        },
        {
          id: "faq-10",
          question:
            "Apakah bisa pesan tiket pesawat untuk orang lain di Traveloka?",
          answer:
            "Bisa. Saat isi data penumpang, cukup masukkan identitas orang yang akan bepergian. Tiket akan terbit atas nama penumpang tersebut, meski pembelian dilakukan dari akun Anda.",
        },
        {
          id: "faq-11",
          question:
            "Metode pembayaran tiket pesawat apa saja yang tersedia di Traveloka?",
          answer:
            "Traveloka menyediakan berbagai opsi bayar tiket pesawat, misalnya transfer bank, kartu kredit/debit, e-wallet (OVO, GoPay), bayar di minimarket, hingga TPayLater.",
        },
        {
          id: "faq-12",
          question:
            "Bagaimana cara bayar tiket pesawat dengan cicilan/PayLater di Traveloka?",
          answer:
            "Anda bisa menggunakan TPayLater untuk bayar tiket pesawat dengan cicilan. Pilih metode pembayaran TPayLater saat checkout, lalu tentukan tenor cicilan sesuai kebutuhan. Tiket tetap langsung terbit meski bayarnya dicicil.",
        },
        {
          id: "faq-13",
          question:
            "Bagaimana cara cek tiket pesawat yang sudah dibeli di Traveloka?",
          answer:
            "Kamu bisa cek tiket pesawat melalui aplikasi atau website Traveloka di menu Pesanan Saya. Pilih booking yang ingin kamu lihat, lalu detail tiket dan e-tiket bisa langsung diakses atau diunduh. Selain itu, salinan e-tiket juga otomatis dikirim ke email yang terdaftar saat pemesanan.",
        },
        {
          id: "faq-14",
          question:
            "Apakah tiket pesawat momen spesial seperti tiket pesawat Lebaran tersedia di Traveloka?",
          answer:
            "Ya, tentu saja! Traveloka sediakan harga tiket pesawat Lebaran promo, termasuk untuk tiket pesawat Lebaran 2026. Tidak hanya tiket pesawat mudik, Traveloka juga menyediakan tiket pesawat Natal, tiket pesawat akhir tahun, tiket pesawat Imlek, dan lain sebagainya.",
        },
        {
          id: "faq-15",
          question: "Bagaimana cara check-in tiket pesawat di Traveloka?",
          answer:
            "Buka menu Pesanan Saya → pilih penerbangan → klik Check-in (jika tersedia). Boarding pass elektronik akan dikirim ke email atau bisa diunduh dari aplikasi.",
        },
        {
          id: "faq-16",
          question: "Apakah saya wajib check-in online atau bisa di bandara?",
          answer:
            "Anda bisa check-in online lewat Traveloka atau check-in pesawat langsung di counter bandara.",
        },
        {
          id: "faq-17",
          question:
            "Bagaimana cara mengecek status penerbangan Traveloka saya?",
          answer:
            "Gunakan fitur Flight Status di Traveloka. Masukkan kode booking atau nomor penerbangan untuk melihat jadwal, delay, dan gate boarding.",
        },
        {
          id: "faq-18",
          question:
            "Apa saja dokumen yang dibutuhkan untuk perjalanan naik pesawat?",
          answer:
            "Domestik: KTP atau identitas resmi, sedangkan internasional: Paspor, visa (jika dibutuhkan), sertifikat kesehatan/vaksin sesuai aturan tujuan (jika ada).",
        },
        {
          id: "faq-19",
          question: "Apakah tiket pesawat Traveloka bisa di-reschedule?",
          answer:
            "Ya. Gunakan fitur Easy Reschedule di Traveloka untuk ubah jadwal. Selisih harga dan biaya tambahan mengikuti aturan maskapai.",
        },
        {
          id: "faq-20",
          question: "Apakah tiket pesawat bisa direfund?",
          answer:
            "Bisa, sesuai syarat & ketentuan maskapai. Ajukan pembatalan melalui Pesanan Saya. Refund tiket pesawat Traveloka akan diproses tergantung maskapai dan metode pembayaran.",
        },
        {
          id: "faq-21",
          question: "Apakah tiket hangus jika saya ketinggalan pesawat?",
          answer:
            "Ya, biasanya tiket pesawat hangus jika Anda ketinggalan pesawat karena jadwal sudah lewat. Namun, tergantung aturan maskapai dan jenis tiket yang dibeli, ada kemungkinan Anda masih bisa melakukan reschedule atau refund.",
        },
        {
          id: "faq-22",
          question:
            "Bagaimana jika saya salah menuliskan nama saat memesan tiket pesawat Traveloka?",
          answer:
            "Perubahan nama tiket pesawat mengikuti kebijakan maskapai. Beberapa maskapai hanya izinkan koreksi kecil. Anda bisa menghubungi Customer Care Traveloka jika butuh bantuan lebih lanjut.",
        },
        {
          id: "faq-23",
          question:
            "Bagaimana cara mengetahui jumlah bagasi pesawat yang didapat saat pesan tiket pesawat online?",
          answer:
            "Informasi bagasi tersedia di detail penerbangan sebelum pemesanan, di e-tiket, dan di menu Pesanan Saya.",
        },
        {
          id: "faq-24",
          question: "Apa saja barang yang tidak boleh dibawa ke pesawat?",
          answer:
            "Benda tajam (pisau, gunting, cutter), bahan mudah terbakar/berbahaya, cairan >100 ml per wadah (internasional), dan power bank di atas kapasitas yang ditentukan maskapai.",
        },
        {
          id: "faq-25",
          question: "Apakah ada kategori usia tiket pesawat?",
          answer: "Bayi: <2 tahun, anak: 2-11 tahun, dewasa: ≥12 tahun.",
        },
        {
          id: "faq-26",
          question: "Apakah anak umur 3 tahun perlu beli tiket pesawat?",
          answer:
            "Ya, anak usia 2 tahun ke atas wajib membeli tiket pesawat anak.",
        },
        {
          id: "faq-27",
          question:
            "Mengapa tiket penerbangan yang saya cari tidak tersedia di Traveloka?",
          answer:
            "Ketersediaan tiket pesawat Indonesia maupun internasional mengikuti jadwal maskapai. Jika contoh tiket pesawat atau rute pesawat tidak muncul, kemungkinan tidak ada penerbangan aktif untuk periode tersebut.",
        },
        {
          id: "faq-28",
          question: "Bagaimana cara menghubungi Customer Care Traveloka?",
          answer:
            "Traveloka tersedia 24/7 melalui live chat di aplikasi, email, atau call center untuk bantuan pembatalan, reschedule, pembayaran, maupun kendala penerbangan.",
        },
      ],
    });
  }),
];
