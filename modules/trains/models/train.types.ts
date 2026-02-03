import { ReactNode } from "react";

export type Train = {
  id: string;
  name: string;
  code?: string;
  class: TrainClass | TrainClass[];
  schedule: {
    departTime: string;
    arriveTime: string;
    arrivalDayOffset?: number;
    duration: string;
    isDirect: boolean;
  };
  stations: string[];
  price: {
    amount: number;
    currency: 'IDR';
    per: 'pax';
  };
  availability: {
    seatsLeft: number;
  };
  journey: {
    departure: TrainJourney,
    arrival: TrainJourney
  }
};

export type StationKAI = {
  id: string
  name: string,
  label: string,
  code: string,
  searchFormLabel: string
}

export type Faq = {
    id?: string;
    question: string;
    answer?: ReactNode | string;
}

export type Destination = {
    id: number;
    name: string;
    image: string;
};

export type PopularTrain = {
    id: number;
    items: string[];
};

export type PopularStation = {
    id: number;
    items: string[];
};


export type TrainClass = {
  name: string;
  code: string;
}

export type TrainJourney = {
  time: string,
  date: string,
  station: string,
  city: string,
}

export type ArticleInfo = {
  title: string;
  content: ReactNode | string;
};

export type TrainResponse = {
  status: string; // "SUCCESSFUL" | "UNAVAILABLE_SUGGEST_SEARCH_BY_CITY";
  ctaButtonType: string; // "NONE" | "BACK_TO_SEARCH_FORM"
  data: { trains: Train[] };
};

type stationRes = { label: string; items: StationKAI[] }
export type StationResponse = {
  data: stationRes[];
};

export type PopularStationResponse = {
  data: PopularStation[];
};

export type PopularTrainsResponse = {
  data: PopularTrain[];
};

export type SectionItem =
  | {
    __type: "header";
    label: string;
    id: string;
    code: string;
    name: string;
    searchFormLabel: string
    }
  | ({ __type: "item" } & StationKAI);

export type StepItem = {
  id: number;
  title: string;
  subtitle: string;
};