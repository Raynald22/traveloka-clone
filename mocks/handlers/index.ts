import { homeHandlers } from "./home.handlers";
import { flightsHandlers } from "./flights.handlers";
import { hotelsHandlers } from "./hotels.handlers";
import { activitiesHandlers } from "./activities.handlers";
import { destinationsHandlers } from "./destinations.handlers";
import { dealsHandlers } from "./deals.handlers";
import { articlesHandlers } from "./articles.handlers";
import { trainsHandlers } from "./trains.handlers";
import { busHandlers } from "./bus";

export const handlers = [
  ...homeHandlers,
  ...flightsHandlers,
  ...hotelsHandlers,
  ...activitiesHandlers,
  ...destinationsHandlers,
  ...dealsHandlers,
  ...articlesHandlers,
  ...trainsHandlers,
  ...busHandlers,
];
