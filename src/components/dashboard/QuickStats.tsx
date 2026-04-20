"use client";

import { motion } from "framer-motion";
import { ArrowUpCircle, ArrowDownCircle, PiggyBank, Percent } from "lucide-react";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

interface QuickStatsProps {
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsRate: number;
  investmentTotal: number;
}

export default function QuickStats({ monthlyIncome, monthlyExpenses, savingsRate, investmentTotal }: QuickStatsProps) {
  const stats = [
    {
      label: "Monthly Income",
      value: monthlyIncome,
      icon: ArrowUpCircle,
      color: "text-accent-emerald",
      bgColor: "bg-emerald-500/10",
      prefix: "₹",
    },
    {
      label: "Monthly Expenses",
      value: monthlyExpenses,
      icon: ArrowDownCircle,
      color: "text-accent-rose",
      bgColor: "bg-rose-500/10",
      prefix: "₹",
    },
    {
      label: "Savings Rate",
      value: savingsRate,
      icon: Percent,
      color: "text-accent-blue-light",
      bgColor: "bg-blue-500/10",
      suffix: "%",
    },
    {
      label: "Total Invested",
      value: investmentTotal,
      icon: PiggyBank,
      color: "text-accent-violet-light",
      bgColor: "bg-violet-500/10",
      prefix: "₹",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i, duration: 0.5 }}
            whileHover={{ y: -2 }}
            className="glass-card p-4 lg:p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <Icon className={`w-[18px] h-[18px] ${stat.color}`} />
              </div>
            </div>
            <p className="text-xs text-text-muted mb-1">{stat.label}</p>
            <p className="text-xl font-bold text-text-primary">
              <AnimatedNumber
                value={stat.value}
                prefix={stat.prefix || ""}
                suffix={stat.suffix || ""}
                duration={1500}
                formatter={
                  stat.suffix === "%"
                    ? (n) => n.toFixed(1)
                    : (n) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 })
                }
              />
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
