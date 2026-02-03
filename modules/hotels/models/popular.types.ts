export interface PopularGroup {
  id: string;
  title: string;
  items: string[];
}

export type PopularCategory = 'city' | 'hotel' | 'landmark' | 'other';