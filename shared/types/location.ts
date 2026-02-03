export interface Location {
  id: string;
  name: string;
  description: string;
  type: "city" | "region";
  country: string;
  hotelCount?: number;
}
