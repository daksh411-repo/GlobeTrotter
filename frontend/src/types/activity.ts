export interface ActivityBase {
  name: string;
  description?: string;
  category?: string;
  date: string;
  start_time?: string;
  end_time?: string;
  duration_minutes?: number;
  estimated_cost?: number;
  currency?: string;
  location_name?: string;
  latitude?: number;
  longitude?: number;
  notes?: string;
  order_index: number;
}

export interface Activity extends ActivityBase {
  id: string;
  trip_city_id: string;
  created_at: string;
}
