"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import GlassCard from "@/components/ui/GlassCard";

interface NetWorthCardProps {
  totalNetWorth: number;
  changePercent: number;
}

export default function NetWorthCard({ totalNetWorth, changePercent }: NetWorthCardProps) {
  const isPositive = changePercent >= 0;

  return (
    <GlassCard className="relative overflow-hidden" hoverable={false}>
      {/* Ambient glow */}
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-accent-blue/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-violet/6 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <p className="text-sm text-text-muted mb-1 uppercase tracking-wider font-medium">
          Total Net Worth
        </p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl lg:text-4xl font-bold text-text-primary">
            <AnimatedNumber
              value={totalNetWorth}
              prefix="₹"
              duration={2000}
              formatter={(n) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
            />
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className={`flex items-center gap-1.5 mt-3 ${
            isPositive ? "text-accent-emerald" : "text-accent-rose"
          }`}
        >
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-medium">
            {isPositive ? "+" : ""}
            {changePercent.toFixed(1)}%
          </span>
          <span className="text-xs text-text-muted ml-1">vs last month</span>
        </motion.div>
      </div>
    </GlassCard>
  );
}
