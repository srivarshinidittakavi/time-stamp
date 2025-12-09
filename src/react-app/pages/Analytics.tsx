import { useState } from "react";
import { format } from "date-fns";
import Navbar from "@/react-app/components/Navbar";
import { useAnalytics } from "@/react-app/hooks/useAnalytics";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Clock, Activity } from "lucide-react";
import EmptyState from "@/react-app/components/EmptyState";
import CategoryPieChart from "@/react-app/components/CategoryPieChart";
import ActivityBarChart from "@/react-app/components/ActivityBarChart";

export default function Analytics() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const { analytics, isLoading } = useAnalytics(selectedDate);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Analytics Dashboard
          </h1>
          <p className="text-gray-600">Visualize your time distribution</p>
        </motion.div>

        {/* Date Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 max-w-md">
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
        </motion.div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin">
              <Clock className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
        ) : !analytics?.hasData ? (
          <EmptyState />
        ) : (
          <>
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-3 gap-6 mb-8"
            >
              <StatCard
                icon={<Clock className="w-6 h-6" />}
                title="Total Time"
                value={`${analytics.totalMinutes} mins`}
                subtitle={`${Math.floor(analytics.totalMinutes! / 60)}h ${analytics.totalMinutes! % 60}m`}
                gradient="from-blue-500 to-cyan-500"
              />
              <StatCard
                icon={<Activity className="w-6 h-6" />}
                title="Activities"
                value={analytics.activityCount!.toString()}
                subtitle="logged today"
                gradient="from-purple-500 to-pink-500"
              />
              <StatCard
                icon={<TrendingUp className="w-6 h-6" />}
                title="Coverage"
                value={`${Math.round((analytics.totalMinutes! / 1440) * 100)}%`}
                subtitle="of the day"
                gradient="from-orange-500 to-red-500"
              />
            </motion.div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <CategoryPieChart data={analytics.categoryTotals!} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <ActivityBarChart activities={analytics.activities!} />
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle: string;
  gradient: string;
}

function StatCard({ icon, title, value, subtitle, gradient }: StatCardProps) {
  return (
    <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 bg-gradient-to-br ${gradient} rounded-2xl text-white`}>
          {icon}
        </div>
      </div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{subtitle}</p>
    </div>
  );
}
