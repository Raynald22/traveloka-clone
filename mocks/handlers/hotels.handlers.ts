import { HOTEL_SEARCH_DATA } from "@/modules/hotels/models/hotelSearch.data";
import { http, HttpResponse, delay } from "msw";

export const hotelsHandlers = [
  // Get featured hotels
  http.get("/api/hotels/featured", async () => {
    await delay(350);

    return HttpResponse.json({
      data: [
        {
          id: "hotel-1",
          name: "The St. Regis New York",
          location: "Midtown Manhattan",
          city: "New York",
          country: "United States",
          imageUrl:
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
          rating: 9.2,
          reviewCount: 1247,
          pricePerNight: 850,
          currency: "USD",
          discountPercentage: 25,
          isFeatured: true,
          amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Room Service"],
        },
        {
          id: "hotel-2",
          name: "Bellagio Las Vegas",
          location: "Las Vegas Strip",
          city: "Las Vegas",
          country: "United States",
          imageUrl:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
          rating: 8.8,
          reviewCount: 2891,
          pricePerNight: 320,
          currency: "USD",
          discountPercentage: 15,
          isFeatured: true,
          amenities: ["Casino", "Pool", "Spa", "Multiple Restaurants", "Shows"],
        },
        {
          id: "hotel-3",
          name: "Park Hyatt Tokyo",
          location: "Shinjuku",
          city: "Tokyo",
          country: "Japan",
          imageUrl:
            "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
          rating: 9.5,
          reviewCount: 1654,
          pricePerNight: 650,
          currency: "USD",
          isFeatured: true,
          amenities: ["Free WiFi", "Pool", "Spa", "Gym", "City Views"],
        },
        {
          id: "hotel-4",
          name: "Hôtel Plaza Athénée",
          location: "Champs-Élysées",
          city: "Paris",
          country: "France",
          imageUrl:
            "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
          rating: 9.3,
          reviewCount: 982,
          pricePerNight: 1200,
          currency: "USD",
          discountPercentage: 20,
          isFeatured: true,
          amenities: ["Michelin Star Restaurant", "Spa", "Concierge", "Bar"],
        },
        {
          id: "hotel-5",
          name: "The Savoy",
          location: "Covent Garden",
          city: "London",
          country: "United Kingdom",
          imageUrl:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
          rating: 9.0,
          reviewCount: 1543,
          pricePerNight: 580,
          currency: "USD",
          isFeatured: true,
          amenities: ["Afternoon Tea", "Spa", "Pool", "River Views", "Bar"],
        },
        {
          id: "hotel-6",
          name: "Mandarin Oriental Bangkok",
          location: "Riverside",
          city: "Bangkok",
          country: "Thailand",
          imageUrl:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
          rating: 9.1,
          reviewCount: 2103,
          pricePerNight: 280,
          currency: "USD",
          discountPercentage: 30,
          isFeatured: true,
          amenities: [
            "River Views",
            "Spa",
            "Pool",
            "Thai Restaurant",
            "Shuttle Boat",
          ],
        },
      ],
    });
  }),

  // Search hotels
  http.get("/api/hotels/search", async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const destination = url.searchParams.get("destination") ?? "Bangkok";

    return HttpResponse.json({
      data: [
        {
          id: "hotel-search-1",
          name: `Luxury Hotel in ${destination}`,
          location: "City Center",
          city: destination,
          country: "Thailand",
          imageUrl:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
          rating: 8.5,
          reviewCount: 456,
          pricePerNight: 180,
          currency: "USD",
          isFeatured: false,
          amenities: ["Free WiFi", "Pool", "Breakfast"],
        },
      ],
    });
  }),

  http.get("/api/hotels/get", async ({ request }) => {
    await delay(350);

    const HOTELS = [
      {
        id: "hotel-1",
        location: "Benda",
        city: "Jakarta",
        country: "Indonesia",
        name: "Anara Airport Hotel Termninal 3",
        discount: 25,
        rating: 8.9,
        reviewCount: 2500,
        initialPrice: 1624352,
        pricePerNight: 1218264,
        imageUrl:
          "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Harga lebih rendah dari biasanya!",
        trend: "Populer",
        hotelStar: 4,
      },
      {
        id: "hotel-2",
        location: "Tanah Abang",
        city: "Jakarta",
        country: "Indonesia",
        name: "Ashley Tanah Abang",
        discount: 25,
        rating: 9.0,
        reviewCount: 1200,
        initialPrice: 1372329,
        pricePerNight: 1029247,
        imageUrl:
          "https://images.pexels.com/photos/2530912/pexels-photo-2530912.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "Trending",
        hotelStar: 4,
      },
      {
        id: "hotel-3",
        location: "Senayan",
        city: "Jakarta",
        country: "Indonesia",
        name: "ARTOTEL Gelora Senayan",
        discount: 25,
        rating: 9.1,
        reviewCount: 1400,
        initialPrice: 1372379,
        pricePerNight: 1029284,
        imageUrl:
          "https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Dipesan 8 kali pada tanggal pilihanmu!",
        trend: "Hemat",
        hotelStar: 4,
      },
      {
        id: "hotel-4",
        name: "Hotel Indonesia Kempinski Jakarta",
        location: "Thamrin",
        city: "Jakarta",
        country: "Indonesia",
        imageUrl:
          "https://images.pexels.com/photos/1486861/pexels-photo-1486861.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 9.0,
        reviewCount: 5700,
        discount: 25,
        initialPrice: 3399760,
        pricePerNight: 2549820,
        currency: "USD",
        discountPercentage: 25,
        isFeatured: true,
        amenities: ["Free WiFi", "Pool", "Spa", "Restaurant", "Room Service"],
        info: "Sisa 4 kamar di harga ini!",
        hotelStar: 5,
      },
      {
        id: "hotel-5",
        name: "Brits Hotel Legian",
        location: "Legian",
        city: "Bali",
        country: "Indonesia",
        imageUrl:
          "https://images.pexels.com/photos/2582818/pexels-photo-2582818.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 8.7,
        reviewCount: 3400,
        discount: 25,
        initialPrice: 401856,
        pricePerNight: 301392,
        currency: "USD",
        discountPercentage: 15,
        isFeatured: true,
        amenities: ["Casino", "Pool", "Spa", "Multiple Restaurants", "Shows"],
        info: "Dipesan 11 kali pada tanggal pilihanmu!",
        hotelStar: 4,
      },
      {
        id: "hotel-6",
        name: "Sense Sunset Seminyak",
        location: "Seminyak",
        city: "Bali",
        country: "Indonesia",
        imageUrl:
          "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 8.3,
        reviewCount: 4200,
        discount: 25,
        initialPrice: 420405,
        pricePerNight: 316094,
        currency: "USD",
        isFeatured: true,
        amenities: ["Free WiFi", "Pool", "Spa", "Gym", "City Views"],
        info: "Dipesan 14 kali pada tanggal pilihanmu!",
        hotelStar: 4,
      },
      {
        id: "hotel-7",
        name: "100 Sunset Kuta",
        location: "Kuta",
        city: "Bali",
        country: "Indonesia",
        imageUrl:
          "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
        rating: 8.2,
        reviewCount: 2800,
        initialPrice: 406224,
        pricePerNight: 304668,
        discount: 25,
        currency: "USD",
        discountPercentage: 20,
        isFeatured: true,
        amenities: ["Michelin Star Restaurant", "Spa", "Concierge", "Bar"],
        info: "Sering habis terpesan!",
        hotelStar: 3,
      },
      {
        id: "hotel-8",
        name: "Quest Hotel Kuta by Aston",
        location: "Tuban",
        city: "Bali",
        country: "Indonesia",
        imageUrl:
          "https://images.unsplash.com/photo-1560200353-ce0a76b1d438?w=800",
        rating: 8.4,
        reviewCount: 2300,
        discount: null,
        initialPrice: 342712,
        pricePerNight: 334144,
        currency: "USD",
        isFeatured: true,
        amenities: ["Afternoon Tea", "Spa", "Pool", "River Views", "Bar"],
        info: "Dipesan 8 kali pada tanggal pilihanmu!",
        hotelStar: 3,
      },
      {
        id: "hotel-9",
        name: "Goldvitel Hotel Surabaya",
        location: "Genteng",
        city: "Surabaya",
        country: "Indonesia",
        imageUrl:
          "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
        rating: 8.5,
        reviewCount: 1600,
        initialPrice: 580141,
        pricePerNight: 435106,
        discount: 25,
        currency: "USD",
        discountPercentage: 30,
        isFeatured: true,
        amenities: [
          "River Views",
          "Spa",
          "Pool",
          "Thai Restaurant",
          "Shuttle Boat",
        ],
        info: "Sering habis terpesan!",
        hotelStar: 4,
      },
      {
        id: "hotel-10",
        location: "Gubeng",
        city: "Surabaya",
        country: "Indonesia",
        name: "Sahid Hotel Surabaya",
        discount: 25,
        rating: 8.0,
        reviewCount: 8200,
        initialPrice: 492829,
        pricePerNight: 369622,
        imageUrl:
          "https://images.pexels.com/photos/1486861/pexels-photo-1486861.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sisa 1 kamar di harga ini!",
        trend: "",
        hotelStar: 3,
      },
      {
        id: "hotel-11",
        location: "Genteng",
        city: "Surabaya",
        country: "Indonesia",
        name: "Grand Whiz Hotel Praxis Surabaya",
        discount: 25,
        rating: 9.3,
        reviewCount: 175,
        initialPrice: 656750,
        pricePerNight: 492563,
        imageUrl:
          "https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-12",
        location: "Rungkut",
        city: "Surabaya",
        country: "Indonesia",
        name: "favehotel Rungkut Surabaya",
        discount: 25,
        rating: 8.3,
        reviewCount: 12700,
        initialPrice: 342893,
        pricePerNight: 257169,
        imageUrl:
          "https://images.pexels.com/photos/2530912/pexels-photo-2530912.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "",
        hotelStar: 3,
      },
      {
        id: "hotel-13",
        location: "Sukarame",
        city: "Palembang",
        country: "Indonesia",
        name: "Hotel Santika Premiere Palembang",
        discount: 25,
        rating: 8.7,
        reviewCount: 5800,
        initialPrice: 998689,
        pricePerNight: 749017,
        imageUrl:
          "https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-14",
        location: "Cihampelas",
        city: "Bandung",
        country: "Indonesia",
        name: "Grand Tjokro Premiere Bandung",
        discount: 25,
        rating: 8.4,
        reviewCount: 16800,
        initialPrice: 653328,
        pricePerNight: 490746,
        imageUrl:
          "https://images.pexels.com/photos/2582818/pexels-photo-2582818.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Dipesan 9 kali pada tanggal pilihanmu!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-15",
        location: "Pusat Kota Balikpapan",
        city: "Medan",
        country: "Indonesia",
        name: "Astara Hotel Balikpapan",
        discount: 10,
        rating: 8.2,
        reviewCount: 5600,
        initialPrice: 968610,
        pricePerNight: 868843,
        imageUrl:
          "https://images.pexels.com/photos/1486861/pexels-photo-1486861.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-16",
        location: "Pusat Kota Batam",
        city: "Batam",
        country: "Indonesia",
        name: "Harmoni One Convention Hotel",
        discount: 25,
        rating: 8.5,
        reviewCount: 7000,
        initialPrice: 532896,
        pricePerNight: 399672,
        imageUrl:
          "https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sering habis terpesan!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-17",
        location: "Pantai Losari",
        city: "Makassar",
        country: "Indonesia",
        name: "Arthama Hotel Makassar",
        discount: 25,
        rating: 8.3,
        reviewCount: 8400,
        initialPrice: 539993,
        pricePerNight: 404995,
        imageUrl:
          "https://images.pexels.com/photos/2530912/pexels-photo-2530912.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sisa 5 kamar di harga ini!",
        trend: "",
        hotelStar: 4,
      },
      {
        id: "hotel-18",
        location: "Jalan Prawirotaman",
        city: "Yogyakarta",
        country: "Indonesia",
        name: "101 Urban Hotel Yogyakarta",
        discount: 25,
        rating: 9.2,
        reviewCount: 259,
        initialPrice: 564297,
        pricePerNight: 423223,
        imageUrl:
          "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sisa 2 kamar di harga ini!",
        trend: "",
        hotelStar: 3,
      },
      {
        id: "hotel-18",
        location: "Jalan Prawirotaman",
        city: "Jakarta",
        country: "Indonesia",
        name: "101 Urban Hotel Yogyakarta",
        discount: 25,
        rating: 9.2,
        reviewCount: 259,
        initialPrice: 564297,
        pricePerNight: 423223,
        imageUrl:
          "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800",
        info: "Sisa 2 kamar di harga ini!",
        trend: "",
        hotelStar: 3,
      },
    ];

    const url = new URL(request.url);
    const location = (url.searchParams.get("location") ?? "").toLowerCase();

    const filtered =
      location.length === 0
        ? HOTELS
        : HOTELS.filter((h) => h.city.toLowerCase().includes(location));

    return HttpResponse.json({
      data: filtered,
      meta: { location: location || null, total: filtered.length },
    });
  }),

  http.get("/api/hotels/featuredDomInt", () => {
    return HttpResponse.json({
      domestic: [
        {
          id: "dom_01",
          city: "Jakarta",
          country: "Indonesia",
          hotels: [
            {
              id: "jkt_01",
              name: "Horison Ultima Menteng Jakarta",
              location: "Kebon Sirih",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20070566-cfce616f3ccdd303c3e18507279200c6.png?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 9.0, stars: 4, reviews: 1400 },
              currency: "IDR",
              pricing: {
                original: 836285,
                discounted: 627214,
              },
            },
            {
              id: "jkt_02",
              name: "grandkemang Hotel",
              location: "Kemang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10013035-1500x1079-FIT_AND_TRIM-97d81bb8ca96242ad81216172d718dc7.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.4, stars: 4, reviews: 4200 },
              currency: "IDR",
              pricing: {
                original: 655201,
                discounted: 596233,
              },
            },
            {
              id: "jkt_03",
              name: "Ashley Tang Menteng",
              location: "Jalan Sabang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20062992-d0f93879ae017fb1e84592ab031af17c.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 9.1, stars: 4, reviews: 1200 },
              currency: "IDR",
              pricing: {
                original: 996486,
                discounted: 980541,
              },
            },
            {
              id: "jkt_04",
              name: "Ambhara Hotel",
              location: "Melawai",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10001865-2048x1536-FIT_AND_TRIM-0390de4a441259409c72c95a97f43c19.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.2, stars: 4, reviews: 5300 },
              currency: "IDR",
              pricing: {
                original: 707617,
                discounted: 634733,
              },
            },
            {
              id: "jkt_05",
              name: "Ashley Tanah Abang",
              location: "Tanah Abang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20056870-66806feb5643656d32f7e27b2b8ce898.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 9.0, stars: 4, reviews: 1200 },
              currency: "IDR",
              pricing: {
                original: 1029247,
                discounted: 1012778,
              },
            },
          ],
        },
        {
          id: "dom_02",
          city: "Bali",
          country: "Indonesia",
          hotels: [
            {
              id: "bali_01",
              name: "Quest Hotel Kuta by ASTON",
              location: "Tuban",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10006929-792x475-FIT_AND_TRIM-427aae0699711ef453c305dc514980e9.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.4, stars: 3, reviews: 2300 },
              currency: "IDR",
              pricing: {
                original: 342712,
                discounted: 334144,
              },
            },
            {
              id: "bali_02",
              name: "Sovereign Bali Hotel",
              location: "Tuban",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20057831-1db343cb59a6f270a0121302c2e32fb2.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.6, stars: 4, reviews: 3700 },
              currency: "IDR",
              pricing: {
                original: 565109,
                discounted: 423832,
              },
            },
            {
              id: "bali_03",
              name: "HARRIS Hotel and Conventions Denpasar Bali",
              location: "North Denpasar",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10003802-1600x1066-FIT_AND_TRIM-ecfcefe094cd731a15cacc05320e7167.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.5, stars: 4, reviews: 2100 },
              currency: "IDR",
              pricing: {
                original: 531769,
                discounted: 398827,
              },
            },
            {
              id: "bali_04",
              name: "100 Sunset Kuta Hotel & Ballroom",
              location: "Kuta",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10004099-8f311a8413ea720f1088e34e4c26617b.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.2, stars: 3, reviews: 2800 },
              currency: "IDR",
              pricing: {
                original: 459951,
                discounted: 454523,
              },
            },
            {
              id: "bali_05",
              name: "Brits Hotel Legian",
              location: "Legian",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20024643-a7ad4669ef0ce58cb88c00d9ba2e5d30.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.7, stars: 4, reviews: 3300 },
              currency: "IDR",
              pricing: {
                original: 401856,
                discounted: 301392,
              },
            },
          ],
        },
        {
          id: "dom_03",
          city: "Bandung",
          country: "Indonesia",
          hotels: [
            {
              id: "bdg_01",
              name: "Grand Tjokro Premiere Bandung",
              location: "Cihampelas",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10008390-642a4da8a288f0473f6b341e0a3519f6.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.4, stars: 4, reviews: 16800 },
              currency: "IDR",
              pricing: {
                original: 955253,
                discounted: 789457,
              },
            },
            {
              id: "bdg_02",
              name: "Aston Pasteur",
              location: "Pasteur",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10013360-1280x853-FIT_AND_TRIM-ecc2c43ac88fb04225dd32850c55dca0.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.6, stars: 4, reviews: 15600 },
              currency: "IDR",
              pricing: {
                original: 998547,
                discounted: 748910,
              },
            },
            {
              id: "bdg_03",
              name: "eL Hotel Bandung",
              location: "Pasteur",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10003464-fdc575988cf6e0d3a93fcd07e23b15e9.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.7, stars: 4, reviews: 19700 },
              currency: "IDR",
              pricing: {
                original: 686241,
                discounted: 514681,
              },
            },
            {
              id: "bdg_04",
              name: "YELLO Hotel Paskal Bandung",
              location: "Pasirkaliki",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20009559-2f775ca2aa6164730b8a348cccc36fa1.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.6, stars: 3, reviews: 6100 },
              currency: "IDR",
              pricing: {
                original: 640961,
                discounted: 480721,
              },
            },
          ],
        },
        {
          id: "dom_04",
          city: "Surabaya",
          country: "Indonesia",
          hotels: [
            {
              id: "sby_01",
              name: "Grand Darmo Suite by AMITHYA",
              location: "Wonokromo",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10000355-b59e43c659f4022e8cece61c3a7daebb.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.3, stars: 4, reviews: 9800 },
              currency: "IDR",
              pricing: {
                original: 414619,
                discounted: 409643,
              },
            },
            {
              id: "sby_02",
              name: "Goldvitel Hotel Surabaya",
              location: "Genteng",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20050540-56bd12e8fa3a7b3a3f5415a844fe3f70.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.5, stars: 4, reviews: 1500 },
              currency: "IDR",
              pricing: {
                original: 433569,
                discounted: 383275,
              },
            },
            {
              id: "sby_03",
              name: "The Life Styles Hotel Surabaya",
              location: "Gubeng",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20021193-426247d246cc77c71a245a93b56ea36b.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.9, stars: 3.5, reviews: 15100 },
              currency: "IDR",
              pricing: {
                original: 414413,
                discounted: 310810,
              },
            },
            {
              id: "sby_04",
              name: "Surabaya Suites Hotel Powered by Archipelago",
              location: "Genteng",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10000976-8680c1e40bd8a93bd45aa71df6d791f2.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.5, stars: 4, reviews: 8500 },
              currency: "IDR",
              pricing: {
                original: 471496,
                discounted: 353622,
              },
            },
          ],
        },
        {
          id: "dom_05",
          city: "Yogyakarta",
          country: "Indonesia",
          hotels: [
            {
              id: "jog_01",
              name: "Grand Diamond Hotel Yogyakarta (Formerly Grand Quality Hotel Yogyakarta)",
              location: "Depok",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10001027-7dcabce7d5fcd31e3308455c8be473d0.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.6, stars: 4, reviews: 3500 },
              currency: "IDR",
              pricing: {
                original: 511122,
                discounted: 485054,
              },
            },
          ],
        },
        {
          id: "dom_06",
          city: "Bogor",
          country: "Indonesia",
          hotels: [
            {
              id: "bgr_01",
              name: "BIGLAND Hotel & Convention Sentul",
              location: "Sentul",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10021442-e88210badebd0e5dd81e95150eb13ddb.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.6, stars: 4, reviews: 5000 },
              currency: "IDR",
              pricing: {
                original: 632815,
                discounted: 474611,
              },
            },
          ],
        },
      ],
      international: [
        {
          id: "int_01",
          city: "Singapore",
          country: "Singapore",
          hotels: [
            {
              id: "sing_01",
              name: "Hotel Grand Pacific",
              location: "Bugis",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10020701-26bd3e0509d6e4db34b8160b7bf81058.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.2, stars: 4, reviews: 2600 },
              currency: "IDR",
              pricing: {
                original: 1647242,
                discounted: 1497467,
              },
            },
            {
              id: "sing_02",
              name: "York Hotel",
              location: "Orchard",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20001604-8688339fa8e70164e2678e39ff96fef2.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.4, stars: 4, reviews: 5300 },
              currency: "IDR",
              pricing: {
                original: 2442988,
                discounted: 1987115,
              },
            },
            {
              id: "sing_03",
              name: "Concerde Hotel Singapore",
              location: "Orchard",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/20001565-aca211143bc56cf71c7747ef082386bd.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.5, stars: 4, reviews: 2100 },
              currency: "IDR",
              pricing: {
                original: 3131580,
                discounted: 2398404,
              },
            },
            {
              id: "sing_04",
              name: "Carlton Hotel Singapore",
              location: "Marina Bay",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20047992-40161028bd6f651bf757cac1339d68da.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.7, stars: 5, reviews: 669 },
              currency: "IDR",
              pricing: {
                original: 2908737,
                discounted: 2644261,
              },
            },
            {
              id: "sing_05",
              name: "Travelodge Harbourfront Singapore",
              location: "HarbourFont",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10019863-f4d94182033ef476c814cc1042cabbf7.png?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.1, stars: 4, reviews: 2400 },
              currency: "IDR",
              pricing: {
                original: 2844512,
                discounted: 2133384,
              },
            },
          ],
        },
        {
          id: "int_02",
          city: "Kuala Lumpur",
          country: "Malaysia",
          hotels: [
            {
              id: "kl_01",
              name: "Central City Hotel @Chinatown",
              location: "Bukit Bintang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20085573-f1839bf34d7b9479370bd923a3521758.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.8, stars: 3, reviews: 441 },
              currency: "IDR",
              pricing: {
                original: 392285,
                discounted: 353678,
              },
            },
            {
              id: "kl_02",
              name: "Sleeping Lion Suites",
              location: "Bukit Bintang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20065178-6a093c4ab257bd39a047041fe354c383.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 9.1, stars: 3, reviews: 3900 },
              currency: "IDR",
              pricing: {
                original: 737894,
                discounted: 664155,
              },
            },
            {
              id: "kl_03",
              name: "J-Hotel by Dorsett",
              location: "Bukit Bintang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/TzEv3ZUmG4-4Dz22hvmO9NUDzw1DGCIdWl4oPtKumOg=/lodging/39000000/38870000/38863500/38863405/d06f9489_z.jpg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.9, stars: 3, reviews: 666 },
              currency: "IDR",
              pricing: {
                original: 748744,
                discounted: 673940,
              },
            },
            {
              id: "kl_04",
              name: "MOV Hotel Kuala Lumpur",
              location: "Bukit Bintang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/20006527-c2af9da1cf2398b10755d44f06a1dabb.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.7, stars: 4, reviews: 2100 },
              currency: "IDR",
              pricing: {
                original: 567725,
                discounted: 551541,
              },
            },
            {
              id: "kl_05",
              name: "Hotel 99 Kuala Lumpur City",
              location: "Bukit Bintang",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10005580-a1e322f84775ed1a3e4939561210e906.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.1, stars: 3, reviews: 8800 },
              currency: "IDR",
              pricing: {
                original: 443100,
                discounted: 398825,
              },
            },
          ],
        },
        {
          id: "int_03",
          city: "Bangkok",
          country: "Thailand",
          hotels: [
            {
              id: "bkk_01",
              name: "Ascella Bangkok Hotel",
              location: "Pratunam",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/67850052-b82c89ea475ca9211e9fb12905926cd3.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 9.0, stars: 3, reviews: 291 },
              currency: "IDR",
              pricing: {
                original: 923953,
                discounted: 692965,
              },
            },
            {
              id: "bkk_02",
              name: "Cozi Inn Hotel",
              location: "Pratunam",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10011961-3e13b3bf0b3af577cb9a5494fcb77b9a.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 7.9, stars: 3, reviews: 1600 },
              currency: "IDR",
              pricing: {
                original: 513423,
                discounted: 385067,
              },
            },
            {
              id: "bkk_03",
              name: "First House Hotel",
              location: "Pratunam",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10008462-3940x2628-FIT_AND_TRIM-aeea81b7dec02f1e42bbaf884ca645c4.jpeg?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.3, stars: 3, reviews: 3000 },
              currency: "IDR",
              pricing: {
                original: 886993,
                discounted: 665245,
              },
            },
            {
              id: "bkk_04",
              name: "Patra Boutique Hotel",
              location: "Pratunam",
              image:
                "https://ik.imagekit.io/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10015787-800x600-FIT_AND_TRIM-cae5bd460448ddd6cf910a6f05231c12.png?_src=imagekit&tr=dpr-2,c-at_max,f-jpg,h-360,pr-true,q-80,w-640",
              rating: { score: 8.4, stars: 3, reviews: 2100 },
              currency: "IDR",
              pricing: {
                original: 625328,
                discounted: 468996,
              },
            },
          ],
        },
      ],
      recommendedHotels: [
        {
          id: "rec_01",
          country: "Indonesia",
          hotel_count: 17962,
          imageUrl: "https://borobudur.injourneydestination.id/wp-content/uploads/2017/02/Borobudur-Temple-7-1-2048x1365.jpg",
        },
        {
          id: "rec_02",
          country: "Malaysia",
          hotel_count: 5602,
          imageUrl: "https://media.istockphoto.com/id/1322948326/id/foto/kuala-lumpur-malaysia-11-nov-2019-pemandangan-udara-cakrawala-kota-kuala-lumpur-saat-matahari.jpg?s=1024x1024&w=is&k=20&c=-e0BRHPYOON7mbizvWdg-8LAnzh94-9_WRSpdBln8LA=",
        },
        {
          id: "rec_03",
          country: "Singapore",
          hotel_count: 503,
          imageUrl: "https://biodef.co.id/assets/protection/AB_41.png",
        },
        {
          id: "rec_04",
          country: "Thailand",
          hotel_count: 15984,
          imageUrl: "https://asset.kompas.com/crops/EwraWXks_J8pR4OqvjJqsiFFPcc=/0x0:739x493/1200x800/data/photo/2020/02/09/5e400c2a285b6.jpg",
        },
        {
          id: "rec_05",
          country: "Hong Kong",
          hotel_count: 514,
          imageUrl: "https://d1bv4heaa2n05k.cloudfront.net/other%2Fbc82a7d5-0cd9-4c6b-97e6-67c93d4cb11f_1470656990380%2F1470657818555-shutterstock_425683831.jpg",
        },
        {
          id: "rec_06",
          country: "Japan",
          hotel_count: 7878,
          imageUrl: "https://www.celebritycruises.com/blog/content/uploads/2021/03/what-is-japan-known-for-mt-fuji-hero-1600x890.jpg",
        },
        {
          id: "rec_07",
          country: "China",
          hotel_count: 4324,
          imageUrl: "https://ik.imagekit.io/tvlk/dam/i/01k3fw3t0vt0fw9w0jm1de5wed.jpeg?tr=q-70,c-at_max,w-500,h-250,dpr-2",
        },
        {
          id: "rec_08",
          country: "South Korea",
          hotel_count: 3258,
          imageUrl: "https://cdn.bunniktours.com.au/public/posts/October2022/2022%20-%20South%20Korea%20-%20Seoul%20-%20Gyeongbokgung%20Palace%20-%20Jeremy%20van%20Heerde%20(41)1.jpg",
        },
        {
          id: "rec_09",
          country: "Vietnam",
          hotel_count: 7467,
          imageUrl: "https://hoponworld.com/wp-content/uploads/2021/07/golden-hand-bridge-danang.jpg",
        },
        {
          id: "rec_10",
          country: "Philippines",
          hotel_count: 4446,
          imageUrl: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/44/da/ac/caption.jpg?w=1400&h=800&s=1",
        },
        {
          id: "rec_11",
          country: "Italy",
          hotel_count: 31190,
          imageUrl: "https://www.contiki.com/six-two/images/width=1900,height=0,crop=0/2024/07/urlaubstracker-U7t8sWaXd_8-unsplash.jpg",
        },
        {
          id: "rec_12",
          country: "Netherlands",
          hotel_count: 2080,
          imageUrl: "https://worldwildschooling.com/wp-content/uploads/2024/12/Famous-Landmarks-in-the-Netherlands_Kinderdijk-Windmills-Kinderdijk_%C2%A9-Jenifoto_Adobe-Stock_326800560.jpg",
        },
        {
          id: "rec_13",
          country: "United Kingdom",
          hotel_count: 30443,
          imageUrl: "https://ik.imagekit.io/tvlk/blog/2024/09/shutterstock_583939735.jpg?tr=q-70,c-at_max,w-1000,h-600",
        },
        {
          id: "rec_14",
          country: "Australia",
          hotel_count: 9232,
          imageUrl: "https://travel2next.com/wp-content/uploads/Sydney-Opera-House-1024x603.jpg",
        },
        {
          id: "rec_15",
          country: "Cambodia",
          hotel_count: 1212,
          imageUrl: "https://res.cloudinary.com/rainforest-cruises/images/c_fill,g_auto/f_auto,q_auto/w_1120,h_732,c_fill,g_auto/v1620068395/Tourist-Attractions-Cambodia-Must-See-Angkor-Wat/Tourist-Attractions-Cambodia-Must-See-Angkor-Wat-1120x732.jpg",
        },
      ],
    });
  }),

  http.get("/api/hotels/hotelSearch", async () => {
    await delay(400);
    return HttpResponse.json(HOTEL_SEARCH_DATA);
  }),
];
