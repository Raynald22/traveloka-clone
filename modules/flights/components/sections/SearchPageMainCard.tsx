import { DetailTransitInfo } from "../../models/detailTransitInfo.types";
import { FlightBadge } from "../../models/flightMainCardBadge.types";
import {
  FlightFeature,
  FlightFeaturesList,
} from "../../models/flightMainCardFeature.types";
import { SearchPageFlightCard } from "../panels/SearchPageFlightCard";

type FlightItem = {
  airlineName: string;
  departureTime: string;
  departureAirport: string;
  arrivalTime: string;
  arrivalAirport: string;
  durationLabel: string;
  stopLabel: string;
  saveLabel?: string;
  priceLabel: string;
  features: FlightFeaturesList;
  badges?: FlightBadge[];
  transitInfo?: DetailTransitInfo[];
};

const FLIGHTS: FlightItem[] = [
  {
    airlineName: "Malaysia Airlines",
    departureTime: "11:10",
    departureAirport: "CGK",
    arrivalTime: "16:40",
    arrivalAirport: "SIN",
    durationLabel: "4h 30m",
    stopLabel: "1 stop",
    saveLabel: "Save Rp 185.625 /pax",
    priceLabel: "Rp 1.015.875",
    features: [
      [
        { type: "logo", label: "logo" },
        { type: "baggage", label: "25kg" },
        { type: "meal", label: "Meal" },
      ],
      [
        { type: "logo", label: "logo" },
        { type: "entertainment", label: "TV" },
        { type: "extra", label: "+2" },
      ],
    ],
    badges: [{ label: "Bigger Discount", icon: "🏷️" }],
    transitInfo: [
      {
        time: "1h 0m",
        location: "Stop in Kuala Lumpur",
        title: "Bring your passport and transit visa (if required)",
        subtitle: [
          "Check the local regulations and, if needed, prepare visa before departure",
        ],
        iconName: "bookOpenCheck",
      },
    ],
  },
  {
    airlineName: "Singapore Airlines",
    departureTime: "07:00",
    departureAirport: "CGK",
    arrivalTime: "10:00",
    arrivalAirport: "SIN",
    durationLabel: "3h 00m",
    stopLabel: "Direct",
    saveLabel: "Save Rp 201.625 /pax",
    priceLabel: "Rp 1.250.000",
    features: [
      [
        { type: "logo", label: "logo" },
        { type: "baggage", label: "30kg" },
        { type: "meal", label: "Meal" },
      ],
      [
        { type: "logo", label: "logo" },
        { type: "entertainment", label: "TV" },
      ],
    ],
    badges: [{ label: "Best Seller", icon: "🔥" }],
  },
  {
    airlineName: "Batik Air",
    departureTime: "13:40",
    departureAirport: "CGK",
    arrivalTime: "18:20",
    arrivalAirport: "SIN",
    durationLabel: "4h 40m",
    stopLabel: "1 stop",
    priceLabel: "Rp 980.000",
    features: [
      [
        { type: "baggage", label: "20kg" },
        { type: "meal", label: "Meal" },
      ],
    ],
    badges: [{ label: "Cheapest", icon: "💰" }],
  },
  {
    airlineName: "AirAsia",
    departureTime: "18:30",
    departureAirport: "CGK",
    arrivalTime: "21:40",
    arrivalAirport: "SIN",
    durationLabel: "3h 10m",
    stopLabel: "Direct",
    priceLabel: "Rp 1.050.000",
    features: [
      [
        { type: "baggage", label: "20kg" },
        { type: "extra", label: "+1" },
      ],
    ],
    badges: [],
  },
  {
    airlineName: "Garuda Indonesia",
    departureTime: "06:30",
    departureAirport: "CGK",
    arrivalTime: "09:40",
    arrivalAirport: "SIN",
    durationLabel: "3h 10m",
    stopLabel: "Direct",
    priceLabel: "Rp 1.320.000",
    features: [
      [
        { type: "baggage", label: "30kg" },
        { type: "meal", label: "Meal" },
      ],
      [
        { type: "logo", label: "logo" },
        { type: "entertainment", label: "TV" },
      ],
    ],
    badges: [{ label: "Recommended", icon: "⭐" }],
  },
  {
    airlineName: "Scoot",
    departureTime: "10:20",
    departureAirport: "CGK",
    arrivalTime: "13:30",
    arrivalAirport: "SIN",
    durationLabel: "3h 10m",
    stopLabel: "Direct",
    priceLabel: "Rp 950.000",
    features: [
      [
        { type: "baggage", label: "20kg" },
        { type: "extra", label: "+1" },
      ],
    ],
    badges: [{ label: "Cheapest", icon: "💰" }],
  },
  {
    airlineName: "Thai Airways",
    departureTime: "08:15",
    departureAirport: "CGK",
    arrivalTime: "14:00",
    arrivalAirport: "SIN",
    durationLabel: "5h 45m",
    stopLabel: "1 stop",
    priceLabel: "Rp 1.180.000",
    features: [
      [
        { type: "baggage", label: "25kg" },
        { type: "meal", label: "Meal" },
      ],
    ],
    badges: [{ label: "Limited Deal", icon: "⚡" }],
  },
  {
    airlineName: "Citilink",
    departureTime: "12:10",
    departureAirport: "CGK",
    arrivalTime: "15:20",
    arrivalAirport: "SIN",
    durationLabel: "3h 10m",
    stopLabel: "Direct",
    priceLabel: "Rp 990.000",
    features: [[{ type: "baggage", label: "20kg" }]],
    badges: [],
  },
  {
    airlineName: "Lion Air",
    departureTime: "14:30",
    departureAirport: "CGK",
    arrivalTime: "17:45",
    arrivalAirport: "SIN",
    durationLabel: "3h 15m",
    stopLabel: "Direct",
    priceLabel: "Rp 1.000.000",
    features: [
      [
        { type: "baggage", label: "20kg" },
        { type: "meal", label: "Meal" },
      ],
    ],
    badges: [{ label: "Best Seller", icon: "🔥" }],
  },
  {
    airlineName: "Jetstar Asia",
    departureTime: "16:00",
    departureAirport: "CGK",
    arrivalTime: "19:10",
    arrivalAirport: "SIN",
    durationLabel: "3h 10m",
    stopLabel: "Direct",
    priceLabel: "Rp 1.030.000",
    features: [
      [
        { type: "baggage", label: "20kg" },
        { type: "extra", label: "+1" },
      ],
    ],
    badges: [],
  },
  {
    airlineName: "Philippine Airlines",
    departureTime: "05:50",
    departureAirport: "CGK",
    arrivalTime: "12:20",
    arrivalAirport: "SIN",
    durationLabel: "6h 30m",
    stopLabel: "1 stop",
    priceLabel: "Rp 1.270.000",
    features: [
      [
        { type: "baggage", label: "25kg" },
        { type: "meal", label: "Meal" },
      ],
    ],
    badges: [{ label: "Bigger Discount", icon: "🏷️" }],
  },
  {
    airlineName: "Vietnam Airlines",
    departureTime: "09:00",
    departureAirport: "CGK",
    arrivalTime: "15:10",
    arrivalAirport: "SIN",
    durationLabel: "6h 10m",
    stopLabel: "1 stop",
    priceLabel: "Rp 1.190.000",
    features: [
      [
        { type: "baggage", label: "25kg" },
        { type: "entertainment", label: "TV" },
      ],
    ],
    badges: [],
  },
  {
    airlineName: "China Airlines",
    departureTime: "22:00",
    departureAirport: "CGK",
    arrivalTime: "08:30",
    arrivalAirport: "SIN",
    durationLabel: "10h 30m",
    stopLabel: "1 stop",
    priceLabel: "Rp 1.350.000",
    features: [
      [
        { type: "baggage", label: "30kg" },
        { type: "meal", label: "Meal" },
      ],
    ],
    badges: [{ label: "Overnight Flight", icon: "🌙" }],
  },
  {
    airlineName: "ANA",
    departureTime: "07:40",
    departureAirport: "CGK",
    arrivalTime: "14:10",
    arrivalAirport: "SIN",
    durationLabel: "6h 30m",
    stopLabel: "1 stop",
    priceLabel: "Rp 1.290.000",
    features: [
      [
        { type: "logo", label: "logo" },
        { type: "baggage", label: "30kg" },
        { type: "meal", label: "Meal" },
      ],
      [
        { type: "logo", label: "logo" },
        { type: "entertainment", label: "TV" },
      ],
    ],
    badges: [{ label: "Recommended", icon: "⭐" }],
  },
];

export function SearchPageMainCard() {
  return (
    <div className="max-w-[1100px] space-y-4">
      {FLIGHTS.map((item, index) => (
        <SearchPageFlightCard
          key={index}
          selected={index === 0}
          airlineName={item.airlineName}
          departureTime={item.departureTime}
          departureAirport={item.departureAirport}
          arrivalTime={item.arrivalTime}
          arrivalAirport={item.arrivalAirport}
          durationLabel={item.durationLabel}
          stopLabel={item.stopLabel}
          saveLabel={item.saveLabel}
          priceLabel={item.priceLabel}
          promoText="'FLYOVERSEANOW' for your first flight! App only."
          features={item.features}
          badges={item.badges}
          onChoose={() => console.log("choose", item.airlineName)}
          onClickTab={(tab) => console.log("tab:", tab)}
        />
      ))}
    </div>
  );
}
