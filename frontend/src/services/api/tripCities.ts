import { apiFetch } from './client';
import type { TripCityBase, TripCitySummary, TripCity } from '../../types/tripCity';

export const tripCitiesService = {
  async getCities(tripId: string): Promise<TripCitySummary[]> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities`);
    return response.json();
  },

  async getCity(tripId: string, cityId: string): Promise<TripCity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}`);
    return response.json();
  },

  async addCity(tripId: string, data: TripCityBase): Promise<TripCity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  async updateCity(tripId: string, cityId: string, data: Partial<TripCityBase>): Promise<TripCity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async deleteCity(tripId: string, cityId: string): Promise<void> {
    await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}`, {
      method: 'DELETE',
    });
  }
};
