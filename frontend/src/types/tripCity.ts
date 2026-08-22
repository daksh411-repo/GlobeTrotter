export interface TripCityBase {
  city_name: string;
  country: string;
  latitude?: number;
  longitude?: number;
  arrival_date: string;
  departure_date: string;
  order_index: number;
  notes?: string;
}

export interface TripCitySummary {
  id: string;
  city_name: string;
  country: string;
  arrival_date: string;
  departure_date: string;
  order_index: number;
  notes?: string;
}

export interface TripCity extends TripCitySummary {
  latitude?: number;
  longitude?: number;
  activities: any[]; // We will update this when adding activities
}
