import { motion } from "framer-motion";
import { Clock, AlertTriangle } from "lucide-react";

interface RemainingMinutesBadgeProps {
  totalMinutes: number;
}

export default function RemainingMinutesBadge({ totalMinutes }: RemainingMinutesBadgeProps) {
  const remainingMinutes = 1440 - totalMinutes;
  const percentage = (totalMinutes / 1440) * 100;
  
  const getColor = () => {
    if (percentage >= 90) return 'from-red-500 to-red-600';
    if (percentage >= 70) return 'from-orange-500 to-orange-600';
    return 'from-green-500 to-green-600';
  };

  const getTextColor = () => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className={`p-2 bg-gradient-to-br ${getColor()} rounded-xl`}>
            <Clock className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-700">Time Remaining</span>
        </div>
        {percentage >= 90 && (
          <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
        )}
      </div>
      
      <div className="space-y-2">
        <div className={`text-4xl font-bold ${getTextColor()}`}>
          {remainingMinutes} <span className="text-2xl">mins</span>
        </div>
        <div className="text-sm text-gray-600">
          {Math.floor(remainingMinutes / 60)}h {remainingMinutes % 60}m left today
        </div>
        
        {/* Progress bar */}
        <div className="relative pt-3">
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-full bg-gradient-to-r ${getColor()} rounded-full`}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1 text-right">
            {percentage.toFixed(1)}% used
          </div>
        </div>
      </div>
    </div>
  );
}
