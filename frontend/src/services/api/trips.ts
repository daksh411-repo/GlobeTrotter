import { apiFetch } from './client';
import type { TripBase, TripSummary, Trip } from '../../types/trip';

export const tripsService = {
  async getTrips(): Promise<TripSummary[]> {
    const response = await apiFetch('/api/v1/trips');
    return response.json();
  },

  async getTrip(tripId: string): Promise<Trip> {
    const response = await apiFetch(`/api/v1/trips/${tripId}`);
    return response.json();
  },

  async createTrip(data: TripBase): Promise<Trip> {
    const response = await apiFetch('/api/v1/trips', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  async updateTrip(tripId: string, data: Partial<TripBase>): Promise<Trip> {
    const response = await apiFetch(`/api/v1/trips/${tripId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async deleteTrip(tripId: string): Promise<void> {
    await apiFetch(`/api/v1/trips/${tripId}`, {
      method: 'DELETE',
    });
  }
};
