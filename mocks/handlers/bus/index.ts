import { delay, http, HttpResponse } from "msw";
import { POPULAR_ROUTES } from "@/modules/bus-and-shuttle/models/popularRoutes.data";
import { POPULAR_DESTINATIONS } from "@/modules/bus-and-shuttle/models/popularDestinations.data";
import { PROMO_BANNERS, getActiveBanners } from "@/modules/bus-and-shuttle/models/heroBanner.data";
import { BUS_COUPONS } from "@/modules/bus-and-shuttle/models/busCoupons.data";
import { BUS_TERMINALS } from "@/modules/bus-and-shuttle/models/busTerminals.data";
import { FAQ_ITEMS } from "@/modules/bus-and-shuttle/models/faq.data";

export const busHandlers = [
  http.get("/api/bus/popular-routes", async () => {
    await delay(400);
    return HttpResponse.json({ data: POPULAR_ROUTES });
  }),

  http.get("/api/bus/popular-destinations", async () => {
    await delay(350);
    return HttpResponse.json({ data: POPULAR_DESTINATIONS });
  }),

  http.get("/api/bus/hero-banner", async () => {
    await delay(200);
    const activeBanners = getActiveBanners(PROMO_BANNERS);
    return HttpResponse.json({ data: activeBanners });
  }),

  http.get("/api/bus/coupons", async () => {
    await delay(300);
    return HttpResponse.json({ data: BUS_COUPONS });
  }),

  http.get("/api/bus/terminals", async ({ request }) => {
    await delay(200);
    const url = new URL(request.url);
    const search = url.searchParams.get("q")?.toLowerCase() || "";

    const filtered = search
      ? BUS_TERMINALS.filter(
          (terminal) =>
            terminal.name.toLowerCase().includes(search) ||
            terminal.city.toLowerCase().includes(search) ||
            terminal.province.toLowerCase().includes(search)
        )
      : BUS_TERMINALS;

    return HttpResponse.json({ data: filtered });
  }),

  http.get("/api/bus/faq", async () => {
    await delay(250);
    return HttpResponse.json({ data: FAQ_ITEMS });
  }),
];
