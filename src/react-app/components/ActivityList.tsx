import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";
import ActivityListItem from "@/react-app/components/ActivityListItem";
import type { Activity } from "@/shared/types";

interface ActivityListProps {
  activities: Activity[];
  isLoading: boolean;
  onUpdate: (id: number, updates: Partial<Activity>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

export default function ActivityList({ activities, isLoading, onUpdate, onDelete }: ActivityListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin">
          <Loader2 className="w-10 h-10 text-indigo-600" />
        </div>
      </div>
    );
  }

  if (activities.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-12 bg-white/60 backdrop-blur-sm rounded-3xl shadow-lg border border-gray-200/50 text-center"
      >
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No activities yet</h3>
        <p className="text-gray-600">Start tracking your day by adding your first activity above.</p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Today's Activities ({activities.length})
      </h2>
      
      <AnimatePresence mode="popLayout">
        {activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ delay: index * 0.05 }}
          >
            <ActivityListItem
              activity={activity}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
