import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, AlertCircle } from "lucide-react";
import type { Category } from "@/shared/types";

interface ActivityFormProps {
  selectedDate: string;
  remainingMinutes: number;
  onActivityCreated: () => void;
}

const categories: Category[] = ['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Personal', 'Other'];

export default function ActivityForm({ selectedDate, remainingMinutes, onActivityCreated }: ActivityFormProps) {
  const [activityName, setActivityName] = useState('');
  const [category, setCategory] = useState<Category>('Work');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const duration = parseInt(durationMinutes);
    if (!activityName.trim()) {
      setError('Activity name is required');
      return;
    }
    if (isNaN(duration) || duration < 1) {
      setError('Duration must be at least 1 minute');
      return;
    }
    if (duration > remainingMinutes) {
      setError(`Duration exceeds remaining minutes (${remainingMinutes} mins left)`);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activity_name: activityName,
          category,
          duration_minutes: duration,
          activity_date: selectedDate,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create activity');
      }

      setActivityName('');
      setDurationMinutes('');
      setCategory('Work');
      onActivityCreated();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Activity</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Activity Name
            </label>
            <input
              type="text"
              value={activityName}
              onChange={(e) => setActivityName(e.target.value)}
              placeholder="e.g., Morning workout"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration (minutes)
            </label>
            <input
              type="number"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(e.target.value)}
              placeholder="60"
              min="1"
              max={remainingMinutes}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">{error}</span>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-5 h-5" />
          <span>{isSubmitting ? 'Adding...' : 'Add Activity'}</span>
        </motion.button>
      </form>
    </div>
  );
}
