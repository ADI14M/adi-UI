"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import type { Transaction } from "@/types";
import { CATEGORIES, formatCurrency } from "@/lib/mock-data";
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight as TransferIcon, TrendingUp } from "lucide-react";
import Link from "next/link";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

const TYPE_ICONS = {
  income: ArrowUpRight,
  expense: ArrowDownRight,
  transfer: TransferIcon,
  investment: TrendingUp,
};

const TYPE_COLORS = {
  income: "text-accent-emerald bg-emerald-500/10",
  expense: "text-accent-rose bg-rose-500/10",
  transfer: "text-accent-blue-light bg-blue-500/10",
  investment: "text-accent-violet-light bg-violet-500/10",
};

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const recent = transactions.slice(0, 8);

  return (
    <GlassCard hoverable={false}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-sm font-medium text-text-primary">Recent Transactions</h3>
          <p className="text-xs text-text-muted mt-0.5">{transactions.length} total</p>
        </div>
        <Link
          href="/adi-wealth-vault-4821/transactions"
          className="text-xs text-accent-blue hover:text-accent-blue-light transition-colors"
        >
          View All →
        </Link>
      </div>

      <div className="space-y-1">
        {recent.map((tx, i) => {
          const cat = CATEGORIES.find((c) => c.name === tx.category);
          const Icon = TYPE_ICONS[tx.type];
          const colorClass = TYPE_COLORS[tx.type];

          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.3 }}
              className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors ${
                tx.isNew ? "ring-1 ring-accent-blue/20 bg-accent-blue/3" : ""
              }`}
            >
              {/* Category Icon */}
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorClass}`}>
                <Icon className="w-4 h-4" />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm text-text-primary truncate">{tx.notes || tx.category}</p>
                  {tx.isNew && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-accent-blue/20 text-accent-blue-light font-medium">
                      NEW
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-muted">
                  {cat?.icon} {tx.category} · {tx.bankName}
                </p>
              </div>

              {/* Amount */}
              <div className="text-right">
                <p className={`text-sm font-semibold tabular-nums ${
                  tx.type === "income" ? "text-accent-emerald" : tx.type === "expense" ? "text-accent-rose" : "text-text-primary"
                }`}>
                  {tx.type === "income" ? "+" : tx.type === "expense" ? "-" : ""}
                  {formatCurrency(tx.amount)}
                </p>
                <p className="text-[10px] text-text-muted mt-0.5">
                  {new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
