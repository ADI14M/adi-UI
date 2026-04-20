"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { useProfile } from "@/context/ProfileContext";
import {
  formatCurrency,
  formatCurrencyCompact,
  CATEGORIES,
} from "@/lib/mock-data";
import GlassCard from "@/components/ui/GlassCard";
import { useData } from "@/hooks/useData";

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload) return null;
  return (
    <div className="bg-bg-secondary/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-2xl">
      <p className="text-xs text-text-muted mb-1.5">{label}</p>
      {payload.map((entry: any, i: number) => (
        <div key={i} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-text-secondary capitalize">{entry.name}:</span>
          <span className="text-text-primary font-medium">₹{entry.value?.toLocaleString("en-IN")}</span>
        </div>
      ))}
    </div>
  );
}

export default function ReportsPage() {
  const { currentProfile } = useProfile();
  const { 
    isLoading,
    transactions,
    accounts,
    categoryData,
    monthlyComparison: monthlyData
  } = useData(currentProfile.id);

  // Account balance distribution
  const accountDistribution = accounts.map((a) => ({
    name: a.bankName,
    value: a.balance,
    color: a.iconColor,
  }));

  // Top spending categories
  const topCategories = categoryData.slice(0, 6);

  // Monthly savings
  const savingsData = monthlyData.map((m) => ({
    month: m.month,
    savings: m.income - m.expenses,
    income: m.income,
    expenses: m.expenses,
  }));

  // Daily spending (last 14 days)
  const dailySpending: { day: string; amount: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const dayTotal = transactions
      .filter((t) => t.date === dateStr && t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    dailySpending.push({
      day: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      amount: dayTotal,
    });
  }

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-text-primary">Financial Reports</h2>
        <p className="text-sm text-text-muted mt-1">Detailed analytics for {currentProfile.name}&apos;s finances</p>
      </div>

      {/* Top Row: Account Distribution + Top Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account Balance Distribution */}
        <GlassCard hoverable={false}>
          <h3 className="text-sm font-medium text-text-primary mb-4">Account Balance Distribution</h3>
          <div className="flex items-center gap-6">
            <div className="w-44 h-44 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={accountDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1200}
                  >
                    {accountDistribution.map((entry, i) => (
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
            <div className="flex-1 space-y-2.5">
              {accountDistribution.map((a) => (
                <div key={a.name} className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: a.color }} />
                  <span className="text-xs text-text-secondary flex-1 truncate">{a.name}</span>
                  <span className="text-xs text-text-primary font-medium tabular-nums">{formatCurrency(a.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Top Categories */}
        <GlassCard hoverable={false}>
          <h3 className="text-sm font-medium text-text-primary mb-4">Top Spending Categories</h3>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topCategories} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrencyCompact(v)} />
                <YAxis type="category" dataKey="category" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={80} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="amount" radius={[0, 6, 6, 0]} animationDuration={1200}>
                  {topCategories.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Monthly Savings Trend */}
      <GlassCard hoverable={false}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Monthly Savings Trend</h3>
            <p className="text-xs text-text-muted mt-0.5">Net savings per month</p>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={savingsData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrencyCompact(v)} />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="savings" name="Savings" fill="#10b981" radius={[6, 6, 0, 0]} animationDuration={1200} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Daily Spending */}
      <GlassCard hoverable={false}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium text-text-primary">Daily Spending</h3>
            <p className="text-xs text-text-muted mt-0.5">Last 14 days</p>
          </div>
        </div>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailySpending} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="dailyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={(v) => formatCurrencyCompact(v)} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="amount" name="Spending" stroke="#f43f5e" strokeWidth={2} dot={{ r: 3, fill: "#f43f5e" }} animationDuration={1500} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
}
