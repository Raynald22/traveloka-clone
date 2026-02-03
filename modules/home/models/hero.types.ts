export type TripType = "ONEWAY_ROUNDTRIP" | "MULTICITY";

export type HeroTab =
    | "Hotels"
    | "Flights"
    | "Trains"
    | "New! Whoosh"
    | "Bus & Travel"
    | "Airport Transfer"
    | "Car Rental"
    | "Things to Do"
    | "More";

export type HeroTabItem = {
    key: HeroTab;
    label: string;
    icon: string;
    badge?: string;
};
