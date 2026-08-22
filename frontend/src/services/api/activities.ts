import { apiFetch } from './client';
import type { ActivityBase, Activity } from '../../types/activity';

export const activitiesService = {
  async getActivities(tripId: string, cityId: string): Promise<Activity[]> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}/activities`);
    return response.json();
  },

  async getActivity(tripId: string, cityId: string, activityId: string): Promise<Activity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}/activities/${activityId}`);
    return response.json();
  },

  async addActivity(tripId: string, cityId: string, data: ActivityBase): Promise<Activity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}/activities`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return response.json();
  },
  
  async updateActivity(tripId: string, cityId: string, activityId: string, data: Partial<ActivityBase>): Promise<Activity> {
    const response = await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}/activities/${activityId}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async deleteActivity(tripId: string, cityId: string, activityId: string): Promise<void> {
    await apiFetch(`/api/v1/trips/${tripId}/cities/${cityId}/activities/${activityId}`, {
      method: 'DELETE',
    });
  }
};
