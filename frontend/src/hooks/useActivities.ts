import { useState, useCallback } from 'react';
import { activitiesService } from '../services/api/activities';
import type { ActivityBase, Activity } from '../types/activity';

export function useActivities(tripId: string, cityId: string | null) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchActivities = useCallback(async () => {
    if (!tripId || !cityId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await activitiesService.getActivities(tripId, cityId);
      data.sort((a, b) => a.order_index - b.order_index);
      setActivities(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load activities');
    } finally {
      setLoading(false);
    }
  }, [tripId, cityId]);

  const addActivity = async (data: ActivityBase) => {
    if (!cityId) throw new Error("No city selected");
    setLoading(true);
    setError(null);
    try {
      const newActivity = await activitiesService.addActivity(tripId, cityId, data);
      setActivities(prev => [...prev, newActivity].sort((a, b) => a.order_index - b.order_index));
      return newActivity;
    } catch (err: any) {
      setError(err.message || 'Failed to add activity');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteActivity = async (activityId: string) => {
    if (!cityId) return;
    setLoading(true);
    setError(null);
    try {
      await activitiesService.deleteActivity(tripId, cityId, activityId);
      setActivities(prev => prev.filter(a => a.id !== activityId));
    } catch (err: any) {
      setError(err.message || 'Failed to delete activity');
    } finally {
      setLoading(false);
    }
  };

  return {
    activities,
    loading,
    error,
    fetchActivities,
    addActivity,
    deleteActivity
  };
}
