import { useState, useCallback } from 'react';
import { tripCitiesService } from '../services/api/tripCities';
import type { TripCityBase, TripCitySummary } from '../types/tripCity';

export function useTripCities(tripId: string) {
  const [cities, setCities] = useState<TripCitySummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCities = useCallback(async () => {
    if (!tripId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await tripCitiesService.getCities(tripId);
      // Ensure they are ordered by order_index
      data.sort((a, b) => a.order_index - b.order_index);
      setCities(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load cities');
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  const addCity = async (data: TripCityBase) => {
    setLoading(true);
    setError(null);
    try {
      const newCity = await tripCitiesService.addCity(tripId, data);
      setCities(prev => [...prev, newCity].sort((a, b) => a.order_index - b.order_index));
      return newCity;
    } catch (err: any) {
      setError(err.message || 'Failed to add city');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteCity = async (cityId: string) => {
    setLoading(true);
    setError(null);
    try {
      await tripCitiesService.deleteCity(tripId, cityId);
      setCities(prev => prev.filter(c => c.id !== cityId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete city');
    } finally {
      setLoading(false);
    }
  };

  return {
    cities,
    loading,
    error,
    fetchCities,
    addCity,
    deleteCity
  };
}
