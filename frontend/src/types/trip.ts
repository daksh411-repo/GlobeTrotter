export interface TripBase {
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  cover_image?: string;
  status?: string;
}

export interface TripSummary {
  id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  cover_image?: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Trip extends TripSummary {
  cities: any[]; // We will refine this when adding cities
}

export interface TripAggregateSummary {
  trip: TripSummary;
  cities_count: number;
  activities_count: number;
  total_activity_cost: number;
  budget?: any;
  remaining_budget?: number;
}
