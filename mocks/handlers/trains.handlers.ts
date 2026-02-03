import { POPULAR_KAI_STATIONS } from "@/modules/trains/models/popular-stations.data";
import { POPULAR_TRAINS } from "@/modules/trains/models/popular-train.data";
import { STATIONS } from "@/modules/trains/models/stations.data";
import { TRAIN_RESULTS } from "@/modules/trains/models/train-results.data";
import { delay, http, HttpResponse } from "msw";

export const trainsHandlers = [

    http.get('/api/trains/getTrainsResult', async ({ request }) => {
        await delay(350);

        const url = new URL(request.url);
        const from = url.searchParams.get("from") ?? "YK";
        const to = url.searchParams.get("to") ?? "GMR";

        return HttpResponse.json(TRAIN_RESULTS)
    }),

    http.get('/api/trains/getStations', async () => {
        await delay(350);
        return HttpResponse.json({data: STATIONS});
    }),

    http.get('/api/trains/popularStations', async () => {
        await delay(350);
        return HttpResponse.json({data: POPULAR_KAI_STATIONS});
    }),

    http.get('/api/trains/popularTrains', async () => {
        await delay(350);
        return HttpResponse.json({data: POPULAR_TRAINS});
    })

]