import { useState, useEffect } from "react";
import type { Activity } from "@/shared/types";

export function useActivities(selectedDate: string) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchActivities = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/activities?date=${selectedDate}`);
      if (response.ok) {
        const data = await response.json();
        setActivities(data);
      }
    } catch (error) {
      console.error("Failed to fetch activities:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities();
  }, [selectedDate]);

  const totalMinutes = activities.reduce((sum, activity) => sum + activity.duration_minutes, 0);

  const createActivity = async (activity: Omit<Activity, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    const response = await fetch('/api/activities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(activity),
    });
    
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to create activity');
    }
    
    await fetchActivities();
  };

  const updateActivity = async (id: number, updates: Partial<Activity>) => {
    const activity = activities.find(a => a.id === id);
    if (!activity) return;

    const response = await fetch(`/api/activities/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        activity_name: updates.activity_name ?? activity.activity_name,
        category: updates.category ?? activity.category,
        duration_minutes: updates.duration_minutes ?? activity.duration_minutes,
        activity_date: updates.activity_date ?? activity.activity_date,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to update activity');
    }

    await fetchActivities();
  };

  const deleteActivity = async (id: number) => {
    const response = await fetch(`/api/activities/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete activity');
    }

    await fetchActivities();
  };

  return {
    activities,
    isLoading,
    totalMinutes,
    createActivity,
    updateActivity,
    deleteActivity,
    refreshActivities: fetchActivities,
  };
}
