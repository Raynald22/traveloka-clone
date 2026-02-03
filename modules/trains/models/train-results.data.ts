import { Train, TrainResponse } from "./train.types";

export const TRAIN_RESULTS: TrainResponse = {
  status: "SUCCESSFUL", //UNAVAILABLE_SUGGEST_SEARCH_BY_CITY
  ctaButtonType: "NONE",
  data: {
    trains: [
      {
        id: "TRN001",
        name: "Harina",
        code: "96",
        class: {
          name: "Economy",
          code: "CD",
        },
        schedule: {
          departTime: "21:35",
          arriveTime: "01:40",
          arrivalDayOffset: 1,
          duration: "4h 5m",
          isDirect: true,
        },
        stations: ["PSE", "YK"],
        price: {
          amount: 255000,
          currency: "IDR",
          per: "pax",
        },
        availability: {
          seatsLeft: 27,
        },
        journey: {
          departure: {
            time: "00:10",
            date: "20 January 2026",
            station: "Gambir (GMR)",
            city: "Jakarta",
          },
          arrival: {
            time: "07:28",
            date: "20 January 2026",
            station: "Yogyakarta (YK)",
            city: "Yogyakarta",
          },
        },
      },
      {
        id: "TRN002",
        name: "Harina",
        code: "96",
        class: {
          name: "Executive",
          code: "AD",
        },
        schedule: {
          departTime: "21:35",
          arriveTime: "01:40",
          arrivalDayOffset: 1,
          duration: "4h 5m",
          isDirect: true,
        },
        stations: ["GMR", "YK"],
        price: {
          amount: 430000,
          currency: "IDR",
          per: "pax",
        },
        availability: {
          seatsLeft: 17,
        },
        journey: {
          departure: {
            time: "00:10",
            date: "20 January 2026",
            station: "Gambir (GMR)",
            city: "Jakarta",
          },
          arrival: {
            time: "07:28",
            date: "20 January 2026",
            station: "Yogyakarta (YK)",
            city: "Yogyakarta",
          },
        },
      },
      {
        id: "TRN003",
        name: "Connecting Trains",
        class: [
          {
            name: "Executive",
            code: "AD",
          },
          {
            name: "Economy",
            code: "CD",
          },
        ],
        schedule: {
          departTime: "09:15",
          arriveTime: "00:51",
          arrivalDayOffset: 1,
          duration: "15h 36m",
          isDirect: false,
        },
        stations: ["GMR", "BD", "YK"],
        price: {
          amount: 540000,
          currency: "IDR",
          per: "pax",
        },
        availability: {
          seatsLeft: 51,
        },
        journey: {
          departure: {
            time: "00:10",
            date: "20 January 2026",
            station: "Gambir (GMR)",
            city: "Jakarta",
          },
          arrival: {
            time: "07:28",
            date: "20 January 2026",
            station: "Yogyakarta (YK)",
            city: "Yogyakarta",
          },
        },
      },
      {
        id: "TRN004",
        name: "Bohowonto",
        code: "104",
        class: {
          name: "Executive",
          code: "AA",
        },
        schedule: {
          departTime: "18:10",
          arriveTime: "01:38",
          arrivalDayOffset: 1,
          duration: "7h 28m",
          isDirect: true,
        },
        stations: ["PSE", "YK"],
        price: {
          amount: 740000,
          currency: "IDR",
          per: "pax",
        },
        availability: {
          seatsLeft: 0,
        },
        journey: {
          departure: {
            time: "00:10",
            date: "20 January 2026",
            station: "Gambir (GMR)",
            city: "Jakarta",
          },
          arrival: {
            time: "07:28",
            date: "20 January 2026",
            station: "Yogyakarta (YK)",
            city: "Yogyakarta",
          },
        },
      },
    ],
  },
};
