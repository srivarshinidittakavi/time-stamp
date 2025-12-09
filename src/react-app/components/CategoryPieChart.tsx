import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { Category } from "@/shared/types";

interface CategoryPieChartProps {
  data: Record<string, number>;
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

export default function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = Object.entries(data).map(([name, value]) => ({
    name,
    value,
    color: COLORS[name as Category],
  }));

  return (
    <div className="p-6 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Time by Category</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => `${value} mins (${Math.floor(value / 60)}h ${value % 60}m)`}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => <span className="text-sm text-gray-700">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
