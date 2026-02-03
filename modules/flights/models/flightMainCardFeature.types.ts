export type FlightFeature = {
  type: "logo" | "baggage" | "meal" | "entertainment" | "extra";
  label: string;
};

export type FlightFeaturesList = FlightFeature[][];
