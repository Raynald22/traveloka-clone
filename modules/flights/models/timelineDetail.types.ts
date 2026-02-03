import { FlightFeatureItem } from "./flightFeatures.types";

export type TimelineDetail = {
  time: string;
  date: string;
  title: string;
  subtitle: string;
  terminal: string;
};

export type TimelineDetailGroup = {
  timelineDetailList: TimelineDetail[][];
  flightDetailFeatures: FlightFeatureItem[];
};
