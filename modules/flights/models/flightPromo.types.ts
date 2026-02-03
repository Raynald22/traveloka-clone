export type FlightPromo = {
  id: number;
  airline: string;
  route: string;
  price: string;
  date: string;
  routeType: string;
  domestic: boolean;
  data: FlightPromo[];
};