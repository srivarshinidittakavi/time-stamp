import { useState } from "react";
import { motion } from "framer-motion";
import { Edit2, Trash2, Check, X } from "lucide-react";
import type { Activity, Category } from "@/shared/types";

interface ActivityListItemProps {
  activity: Activity;
  onUpdate: (id: number, updates: Partial<Activity>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
}

const categories: Category[] = ['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Personal', 'Other'];

const categoryColors: Record<Category, string> = {
  Work: 'from-blue-500 to-blue-600',
  Study: 'from-purple-500 to-purple-600',
  Sleep: 'from-indigo-500 to-indigo-600',
  Exercise: 'from-green-500 to-green-600',
  Entertainment: 'from-pink-500 to-pink-600',
  Personal: 'from-orange-500 to-orange-600',
  Other: 'from-gray-500 to-gray-600',
};

export default function ActivityListItem({ activity, onUpdate, onDelete }: ActivityListItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(activity.activity_name);
  const [editCategory, setEditCategory] = useState(activity.category);
  const [editDuration, setEditDuration] = useState(activity.duration_minutes.toString());
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleUpdate = async () => {
    const duration = parseInt(editDuration);
    if (!editName.trim() || isNaN(duration) || duration < 1) return;

    setIsUpdating(true);
    try {
      await onUpdate(activity.id, {
        activity_name: editName,
        category: editCategory,
        duration_minutes: duration,
      });
      setIsEditing(false);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this activity?')) return;
    
    setIsDeleting(true);
    try {
      await onDelete(activity.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancel = () => {
    setEditName(activity.activity_name);
    setEditCategory(activity.category);
    setEditDuration(activity.duration_minutes.toString());
    setIsEditing(false);
  };

  return (
    <div className="p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 hover:shadow-xl transition-all">
      {isEditing ? (
        <div className="space-y-4">
          <div className="grid md:grid-cols-3 gap-3">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <select
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value as Category)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="number"
              value={editDuration}
              onChange={(e) => setEditDuration(e.target.value)}
              min="1"
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleUpdate}
              disabled={isUpdating}
              className="flex items-center space-x-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <Check className="w-4 h-4" />
              <span>Save</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCancel}
              className="flex items-center space-x-1 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className={`px-3 py-1 bg-gradient-to-r ${categoryColors[activity.category]} text-white text-xs font-semibold rounded-full`}>
                {activity.category}
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{activity.activity_name}</h3>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span className="font-medium">{activity.duration_minutes} minutes</span>
              <span>•</span>
              <span>{Math.floor(activity.duration_minutes / 60)}h {activity.duration_minutes % 60}m</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            >
              <Edit2 className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
            >
              <Trash2 className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
