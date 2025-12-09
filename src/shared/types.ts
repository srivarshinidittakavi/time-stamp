import z from "zod";

export const ActivitySchema = z.object({
  id: z.number(),
  user_id: z.string(),
  activity_name: z.string(),
  category: z.enum(['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Personal', 'Other']),
  duration_minutes: z.number(),
  activity_date: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type Activity = z.infer<typeof ActivitySchema>;

export type Category = 'Work' | 'Study' | 'Sleep' | 'Exercise' | 'Entertainment' | 'Personal' | 'Other';

export interface AnalyticsData {
  hasData: boolean;
  totalMinutes?: number;
  activityCount?: number;
  categoryTotals?: Record<string, number>;
  activities?: Activity[];
}
