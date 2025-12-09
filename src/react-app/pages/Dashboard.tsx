import { useState } from "react";
import { format } from "date-fns";
import Navbar from "@/react-app/components/Navbar";
import ActivityForm from "@/react-app/components/ActivityForm";
import ActivityList from "@/react-app/components/ActivityList";
import RemainingMinutesBadge from "@/react-app/components/RemainingMinutesBadge";
import { useActivities } from "@/react-app/hooks/useActivities";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

export default function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const { activities, isLoading, totalMinutes, updateActivity, deleteActivity, refreshActivities } = useActivities(selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Daily Activity Tracker
          </h1>
          <p className="text-gray-600">Log and manage your daily activities</p>
        </motion.div>

        {/* Date Selector and Remaining Minutes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
              <Calendar className="w-4 h-4 text-indigo-600" />
              <span>Select Date</span>
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={format(new Date(), 'yyyy-MM-dd')}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-lg"
            />
          </div>

          <RemainingMinutesBadge totalMinutes={totalMinutes} />
        </motion.div>

        {/* Activity Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <ActivityForm
            selectedDate={selectedDate}
            remainingMinutes={1440 - totalMinutes}
            onActivityCreated={refreshActivities}
          />
        </motion.div>

        {/* Activity List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ActivityList
            activities={activities}
            isLoading={isLoading}
            onUpdate={updateActivity}
            onDelete={deleteActivity}
          />
        </motion.div>
      </div>
    </div>
  );
}
