"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import GlassCard from "@/components/ui/GlassCard";
import type { CategoryBreakdown } from "@/types";
import { formatCurrency } from "@/lib/mock-data";

interface CategoryDonutProps {
  data: CategoryBreakdown[];
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload || !payload[0]) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
        <span className="text-xs text-text-primary font-medium">{d.category}</span>
      </div>
      <p className="text-xs text-text-secondary mt-1">{formatCurrency(d.amount)} ({d.percentage}%)</p>
    </div>
  );
}

export default function CategoryDonut({ data }: CategoryDonutProps) {
  const total = data.reduce((s, d) => s + d.amount, 0);

  return (
    <GlassCard hoverable={false}>
      <h3 className="text-sm font-medium text-text-primary mb-1">Spending by Category</h3>
      <p className="text-xs text-text-muted mb-4">All expenses breakdown</p>
      <div className="flex items-center gap-6">
        <div className="w-48 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="amount"
                stroke="none"
                animationDuration={1200}
                animationEasing="ease-out"
              >
                {data.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xs text-text-muted">Total</p>
            <p className="text-sm font-bold text-text-primary">{formatCurrency(total)}</p>
          </div>
        </div>
        {/* Legend */}
        <div className="flex-1 space-y-2 max-h-48 overflow-y-auto">
          {data.slice(0, 8).map((item) => (
            <div key={item.category} className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-text-secondary flex-1 truncate">{item.category}</span>
              <span className="text-xs text-text-primary font-medium tabular-nums">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}
