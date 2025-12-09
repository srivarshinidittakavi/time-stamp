import { useAuth } from "@getmocha/users-service/react";
import { Navigate } from "react-router";
import { motion } from "framer-motion";
import { Clock, TrendingUp, BarChart3 } from "lucide-react";

export default function Landing() {
  const { user, redirectToLogin, isPending } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-2xl">
              <Clock className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            TimeFlow
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-4 max-w-3xl mx-auto">
            Track your daily activities with precision
          </p>
          
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Gain insights into how you spend your time. Build better habits. Achieve your goals.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={redirectToLogin}
            disabled={isPending}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Loading..." : "Get Started with Google"}
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 mt-24"
        >
          <FeatureCard
            icon={<Clock className="w-8 h-8" />}
            title="Daily Tracking"
            description="Log your activities with categories and durations. Never exceed 24 hours."
            gradient="from-blue-500 to-cyan-500"
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Visual Analytics"
            description="Beautiful charts and insights show how you spend your time."
            gradient="from-purple-500 to-pink-500"
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Smart Insights"
            description="Discover patterns and optimize your daily routine effortlessly."
            gradient="from-orange-500 to-red-500"
          />
        </motion.div>

        {/* Category Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Track Multiple Categories
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['Work', 'Study', 'Sleep', 'Exercise', 'Entertainment', 'Personal', 'Other'].map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-200/50 font-medium text-gray-700"
              >
                {cat}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  gradient: string;
}

function FeatureCard({ icon, title, description, gradient }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all"
    >
      <div className={`inline-flex p-3 bg-gradient-to-br ${gradient} rounded-2xl text-white mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
