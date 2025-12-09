import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

export default function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="p-8 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 rounded-full mb-8"
        >
          <BarChart3 className="w-20 h-20 text-indigo-600" />
        </motion.div>
        
        {/* Floating elements */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            y: [0, 10, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
          className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full blur-xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center max-w-md"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          No data available for this date
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Start logging your day to see beautiful analytics and insights about how you spend your time!
        </p>
        
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg"
        >
          Go to Dashboard
        </motion.div>
      </motion.div>

      {/* Decorative elements */}
      <div className="mt-12 flex space-x-2">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
}
