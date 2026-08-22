import { useState, useCallback } from 'react';
import { tripsService } from '../services/api/trips';
import type { TripBase, TripSummary, Trip } from '../types/trip';

export function useTrips() {
  const [trips, setTrips] = useState<TripSummary[]>([]);
  const [currentTrip, setCurrentTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrips = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tripsService.getTrips();
      setTrips(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load trips');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTrip = useCallback(async (tripId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await tripsService.getTrip(tripId);
      setCurrentTrip(data);
      return data;
    } catch (err: any) {
      setError(err.message || 'Failed to load trip details');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createTrip = async (data: TripBase) => {
    setLoading(true);
    setError(null);
    try {
      const newTrip = await tripsService.createTrip(data);
      setTrips(prev => [...prev, newTrip]);
      return newTrip;
    } catch (err: any) {
      setError(err.message || 'Failed to create trip');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (tripId: string) => {
    setLoading(true);
    setError(null);
    try {
      await tripsService.deleteTrip(tripId);
      setTrips(prev => prev.filter(t => t.id !== tripId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete trip');
    } finally {
      setLoading(false);
    }
  };

  return {
    trips,
    currentTrip,
    loading,
    error,
    fetchTrips,
    fetchTrip,
    createTrip,
    deleteTrip
  };
}
