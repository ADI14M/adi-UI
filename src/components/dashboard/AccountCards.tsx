"use client";

import { motion } from "framer-motion";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import type { BankAccount } from "@/types";
import { Landmark } from "lucide-react";

interface AccountCardsProps {
  accounts: BankAccount[];
}

const BANK_ICONS: Record<string, string> = {
  SBI: "🏦",
  "Karnataka Bank": "🏛️",
  "Canara Bank": "🏛️",
  "Kotak Bank": "🔴",
  "Post Office IPBS": "📮",
};

export default function AccountCards({ accounts }: AccountCardsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider">Bank Accounts</h3>
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-none">
        {accounts.map((account, i) => (
          <motion.div
            key={account.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.5 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className={`${account.gradient} min-w-[220px] rounded-2xl p-5 border border-white/8 cursor-pointer transition-shadow hover:shadow-lg hover:shadow-black/20`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{BANK_ICONS[account.bankName] || "🏦"}</span>
              <div className="w-8 h-5 rounded bg-white/10 flex items-center justify-center">
                <div className="w-4 h-3 rounded-sm border border-white/20" />
              </div>
            </div>
            <p className="text-xs text-white/60 mb-1">{account.bankName}</p>
            <div className="text-lg font-bold text-white">
              <AnimatedNumber
                value={account.balance}
                prefix="₹"
                duration={1800}
                formatter={(n) => n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              />
            </div>
            <p className="text-[10px] text-white/40 mt-2">
              Updated {account.lastUpdated}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
