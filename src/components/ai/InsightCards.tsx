"use client";

import { motion } from "framer-motion";
import { Sparkles, AlertTriangle, Lightbulb, BarChart } from "lucide-react";
import type { AIInsight } from "@/types";
import GlassCard from "@/components/ui/GlassCard";

interface InsightCardsProps {
  insights: AIInsight[];
}

const INSIGHT_ICONS = {
  weekly_summary: BarChart,
  anomaly: AlertTriangle,
  trend: Sparkles,
  tip: Lightbulb,
};

const INSIGHT_COLORS = {
  weekly_summary: "text-accent-blue-light bg-blue-500/10 border-blue-500/20",
  anomaly: "text-accent-amber-light bg-amber-500/10 border-amber-500/20",
  trend: "text-accent-violet-light bg-violet-500/10 border-violet-500/20",
  tip: "text-accent-emerald-light bg-emerald-500/10 border-emerald-500/20",
};

export default function InsightCards({ insights }: InsightCardsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent-violet-light" />
        <h3 className="text-sm font-medium text-text-primary">AI Insights</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((insight, i) => {
          const Icon = INSIGHT_ICONS[insight.type] || Sparkles;
          const colors = INSIGHT_COLORS[insight.type] || INSIGHT_COLORS.tip;
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="glass-card p-4 border border-white/5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${colors}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium text-text-primary">{insight.title}</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed line-clamp-4">
                {insight.content}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
