"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  className?: string;
  lines?: number;
  style?: React.CSSProperties;
}

export function Skeleton({ className = "", style }: SkeletonProps) {
  return (
    <div className={`rounded-xl bg-white/5 shimmer ${className}`} style={style} />
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card-static p-6 space-y-4">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-3 w-1/4" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="glass-card-static p-6 space-y-4">
      <Skeleton className="h-4 w-1/4" />
      <div className="flex items-end gap-2 h-40">
        {[40, 65, 30, 80, 55, 70, 45, 90, 35, 60].map((h, i) => (
          <Skeleton key={i} className="flex-1" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}
