"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Download, ArrowUpRight, ArrowDownRight, ArrowLeftRight as TransferIcon, TrendingUp } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import { formatCurrency, CATEGORIES } from "@/lib/mock-data";
import GlassCard from "@/components/ui/GlassCard";
import { useData } from "@/hooks/useData";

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

export default function TransactionsPage() {
  const { currentProfile } = useProfile();
  const { isLoading, transactions: allTransactions } = useData(currentProfile.id);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<"date" | "amount">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const filtered = useMemo(() => {
    let result = [...allTransactions];

    if (search) {
      const s = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.notes.toLowerCase().includes(s) ||
          t.category.toLowerCase().includes(s) ||
          t.bankName.toLowerCase().includes(s)
      );
    }

    if (typeFilter !== "all") {
      result = result.filter((t) => t.type === typeFilter);
    }

    if (categoryFilter !== "all") {
      result = result.filter((t) => t.category === categoryFilter);
    }

    result.sort((a, b) => {
      const mult = sortDir === "desc" ? -1 : 1;
      if (sortField === "date") return mult * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return mult * (a.amount - b.amount);
    });

    return result;
  }, [allTransactions, search, typeFilter, categoryFilter, sortField, sortDir]);

  const uniqueCategories = Array.from(new Set(allTransactions.map((t) => t.category)));

  const handleExport = () => {
    const csv = [
      "Date,Amount,Type,Category,Bank,Notes",
      ...filtered.map(
        (t) => `${t.date},${t.amount},${t.type},${t.category},${t.bankName},"${t.notes}"`
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions_${currentProfile.slug}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Filters */}
      <GlassCard hoverable={false} className="!p-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-blue/40 transition-colors"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-sm text-text-primary focus:outline-none focus:border-accent-blue/40 transition-colors appearance-none cursor-pointer"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
            <option value="transfer">Transfer</option>
            <option value="investment">Investment</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/8 text-sm text-text-primary focus:outline-none focus:border-accent-blue/40 transition-colors appearance-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            {uniqueCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <button
            onClick={() => {
              if (sortField === "date") {
                setSortDir(sortDir === "desc" ? "asc" : "desc");
              } else {
                setSortField("date");
                setSortDir("desc");
              }
            }}
            className={`px-4 py-2.5 rounded-xl text-sm border transition-colors ${
              sortField === "date" ? "bg-accent-blue/10 border-accent-blue/30 text-accent-blue-light" : "bg-white/5 border-white/8 text-text-secondary"
            }`}
          >
            Date {sortField === "date" ? (sortDir === "desc" ? "↓" : "↑") : ""}
          </button>

          <button
            onClick={() => {
              if (sortField === "amount") {
                setSortDir(sortDir === "desc" ? "asc" : "desc");
              } else {
                setSortField("amount");
                setSortDir("desc");
              }
            }}
            className={`px-4 py-2.5 rounded-xl text-sm border transition-colors ${
              sortField === "amount" ? "bg-accent-blue/10 border-accent-blue/30 text-accent-blue-light" : "bg-white/5 border-white/8 text-text-secondary"
            }`}
          >
            Amount {sortField === "amount" ? (sortDir === "desc" ? "↓" : "↑") : ""}
          </button>

          {/* Export */}
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-blue/10 border border-accent-blue/20 text-sm text-accent-blue-light hover:bg-accent-blue/20 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </GlassCard>

      {/* Results count */}
      <p className="text-xs text-text-muted">
        Showing {filtered.length} of {allTransactions.length} transactions
      </p>

      {/* Transaction List */}
      <GlassCard hoverable={false} className="!p-0 overflow-hidden">
        <div className="divide-y divide-white/5">
          <AnimatePresence>
            {filtered.map((tx, i) => {
              const Icon = TYPE_ICONS[tx.type];
              const colorClass = TYPE_COLORS[tx.type];
              const cat = CATEGORIES.find((c) => c.name === tx.category);

              return (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.3) }}
                  className={`flex items-center gap-4 p-4 hover:bg-white/3 transition-colors ${
                    tx.isNew ? "bg-accent-blue/3" : ""
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary truncate">{tx.notes || tx.category}</p>
                      {tx.isNew && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-accent-blue/20 text-accent-blue-light font-medium flex-shrink-0">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-muted mt-0.5">
                      {cat?.icon} {tx.category}
                    </p>
                  </div>

                  <div className="hidden sm:block text-xs text-text-muted flex-shrink-0">{tx.bankName}</div>

                  <div className="hidden md:block text-xs text-text-muted flex-shrink-0">
                    {new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className={`text-sm font-semibold tabular-nums ${
                      tx.type === "income" ? "text-accent-emerald" : tx.type === "expense" ? "text-accent-rose" : "text-text-primary"
                    }`}>
                      {tx.type === "income" ? "+" : tx.type === "expense" ? "-" : ""}
                      {formatCurrency(tx.amount)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-text-muted text-sm">No transactions match your filters</p>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
