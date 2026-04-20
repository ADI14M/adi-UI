"use client";

import { motion } from "framer-motion";

interface SyncBadgeProps {
  lastSynced: string | null;
  isLoading?: boolean;
  onSync?: () => void;
}

export default function SyncBadge({ lastSynced, isLoading, onSync }: SyncBadgeProps) {
  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  return (
    <button
      onClick={onSync}
      disabled={isLoading}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/8 hover:bg-white/8 transition-all text-xs text-text-secondary hover:text-text-primary"
    >
      <span className="relative flex h-2 w-2">
        <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isLoading ? "animate-ping bg-amber-400" : "bg-emerald-400"}`} />
        <span className={`relative inline-flex rounded-full h-2 w-2 ${isLoading ? "bg-amber-400" : "bg-emerald-400"}`} />
      </span>
      {isLoading ? (
        <span>Syncing...</span>
      ) : (
        <span>Synced {lastSynced ? formatTime(lastSynced) : "never"}</span>
      )}
    </button>
  );
}
