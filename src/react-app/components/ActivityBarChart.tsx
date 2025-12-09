import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { Activity, Category } from "@/shared/types";

interface ActivityBarChartProps {
  activities: Activity[];
}

const COLORS: Record<Category, string> = {
  Work: '#3B82F6',
  Study: '#8B5CF6',
  Sleep: '#6366F1',
  Exercise: '#10B981',
  Entertainment: '#EC4899',
  Personal: '#F59E0B',
  Other: '#6B7280',
};

export default function ActivityBarChart({ activities }: ActivityBarChartProps) {
  // Take top 10 activities by duration
  const chartData = activities
    .sort((a, b) => b.duration_minutes - a.duration_minutes)
    .slice(0, 10)
    .map(activity => ({
      name: activity.activity_name.length > 15 
        ? activity.activity_name.substring(0, 15) + '...' 
        : activity.activity_name,
      minutes: activity.duration_minutes,
      category: activity.category,
    }));

  return (
    <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Top Activities by Duration</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            dataKey="name"
            angle={-45}
            textAnchor="end"
            height={100}
            tick={{ fontSize: 12, fill: '#6B7280' }}
          />
          <YAxis
            tick={{ fontSize: 12, fill: '#6B7280' }}
            label={{ value: 'Minutes', angle: -90, position: 'insideLeft', style: { fill: '#6B7280' } }}
          />
          <Tooltip
            formatter={(value: number) => [`${value} mins (${Math.floor(value / 60)}h ${value % 60}m)`, 'Duration']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #E5E7EB',
              borderRadius: '0.75rem',
              padding: '8px 12px',
            }}
          />
          <Bar dataKey="minutes" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.category]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
