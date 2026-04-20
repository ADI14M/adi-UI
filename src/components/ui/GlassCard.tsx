"use client";

import { motion } from "framer-motion";
import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  gradient?: string;
  onClick?: () => void;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  hoverable = true,
  gradient,
  onClick,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.4, 0, 0.2, 1] }}
      whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
      className={`${hoverable ? "glass-card" : "glass-card-static"} ${gradient || ""} p-6 ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : undefined }}
    >
      {children}
    </motion.div>
  );
}
