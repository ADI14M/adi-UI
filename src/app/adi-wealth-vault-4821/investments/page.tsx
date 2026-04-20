"use client";

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Briefcase, Upload, TrendingUp, TrendingDown } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import { formatCurrency } from "@/lib/mock-data";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { useData } from "@/hooks/useData";

const TYPE_COLORS: Record<string, string> = {
  mutual_fund: "#8b5cf6",
  stock: "#3b82f6",
  fd: "#f59e0b",
  ppf: "#10b981",
  other: "#94a3b8",
};

const TYPE_LABELS: Record<string, string> = {
  mutual_fund: "Mutual Funds",
  stock: "Stocks",
  fd: "Fixed Deposits",
  ppf: "PPF",
  other: "Other",
};

export default function InvestmentsPage() {
  const { currentProfile } = useProfile();
  const { isLoading, investments } = useData(currentProfile.id);

  const totalInvested = investments.reduce((s, i) => s + i.investedValue, 0);
  const totalCurrent = investments.reduce((s, i) => s + i.currentValue, 0);
  const totalPL = totalCurrent - totalInvested;
  const totalPLPercent = totalInvested > 0 ? (totalPL / totalInvested) * 100 : 0;

  // Group by type for allocation chart
  const allocationData = Object.entries(
    investments.reduce<Record<string, number>>((acc, inv) => {
      acc[inv.type] = (acc[inv.type] || 0) + inv.currentValue;
      return acc;
    }, {})
  ).map(([type, value]) => ({
    name: TYPE_LABELS[type] || type,
    value,
    color: TYPE_COLORS[type] || "#94a3b8",
  }));

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Invested", value: totalInvested, color: "text-accent-blue-light", bg: "bg-blue-500/10" },
          { label: "Current Value", value: totalCurrent, color: "text-accent-violet-light", bg: "bg-violet-500/10" },
          { label: "Total P&L", value: totalPL, color: totalPL >= 0 ? "text-accent-emerald" : "text-accent-rose", bg: totalPL >= 0 ? "bg-emerald-500/10" : "bg-rose-500/10" },
          { label: "Returns", value: totalPLPercent, color: totalPLPercent >= 0 ? "text-accent-emerald" : "text-accent-rose", bg: totalPLPercent >= 0 ? "bg-emerald-500/10" : "bg-rose-500/10", isPercent: true },
        ].map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5"
          >
            <p className="text-xs text-text-muted mb-2">{card.label}</p>
            <p className={`text-2xl font-bold ${card.color}`}>
              <AnimatedNumber
                value={card.value}
                prefix={card.isPercent ? "" : "₹"}
                suffix={card.isPercent ? "%" : ""}
                duration={1500}
                formatter={card.isPercent ? (n) => n.toFixed(1) : (n) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              />
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Chart */}
        <GlassCard hoverable={false} className="lg:col-span-1">
          <h3 className="text-sm font-medium text-text-primary mb-4">Portfolio Allocation</h3>
          <div className="w-full h-48 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                  animationDuration={1200}
                >
                  {allocationData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.[0]) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="bg-bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl">
                        <p className="text-xs text-text-primary font-medium">{d.name}</p>
                        <p className="text-xs text-text-secondary mt-1">{formatCurrency(d.value)}</p>
                      </div>
                    );
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {allocationData.map((item) => (
              <div key={item.name} className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-text-secondary flex-1">{item.name}</span>
                <span className="text-xs text-text-primary font-medium tabular-nums">
                  {formatCurrency(item.value)}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Holdings List */}
        <GlassCard hoverable={false} className="lg:col-span-2 !p-0 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-text-primary">Holdings</h3>
              <p className="text-xs text-text-muted mt-0.5">{investments.length} investments</p>
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8 text-xs text-text-secondary hover:text-text-primary hover:bg-white/8 transition-colors">
              <Upload className="w-3.5 h-3.5" />
              Import CSV
            </button>
          </div>

          <div className="divide-y divide-white/5">
            {investments.map((inv, i) => {
              const pl = inv.currentValue - inv.investedValue;
              const plPercent = (pl / inv.investedValue) * 100;
              const isProfit = pl >= 0;

              return (
                <motion.div
                  key={inv.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 hover:bg-white/3 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${TYPE_COLORS[inv.type]}15` }}
                  >
                    <Briefcase className="w-4 h-4" style={{ color: TYPE_COLORS[inv.type] }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{inv.name}</p>
                    <p className="text-xs text-text-muted">
                      {TYPE_LABELS[inv.type]} · {inv.platform}
                    </p>
                  </div>

                  <div className="hidden sm:block text-right">
                    <p className="text-xs text-text-muted">Invested</p>
                    <p className="text-sm text-text-primary tabular-nums">{formatCurrency(inv.investedValue)}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-text-muted">Current</p>
                    <p className="text-sm font-semibold text-text-primary tabular-nums">{formatCurrency(inv.currentValue)}</p>
                  </div>

                  <div className="text-right min-w-[80px]">
                    <div className={`flex items-center justify-end gap-1 ${isProfit ? "text-accent-emerald" : "text-accent-rose"}`}>
                      {isProfit ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      <span className="text-xs font-medium tabular-nums">{isProfit ? "+" : ""}{plPercent.toFixed(1)}%</span>
                    </div>
                    <p className={`text-xs tabular-nums ${isProfit ? "text-accent-emerald" : "text-accent-rose"}`}>
                      {isProfit ? "+" : ""}{formatCurrency(pl)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
