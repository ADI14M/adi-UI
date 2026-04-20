"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import GlassCard from "@/components/ui/GlassCard";
import type { ChatMessage } from "@/types";
import { formatCurrency } from "@/lib/mock-data";
import { useData } from "@/hooks/useData";

const SUGGESTED_PROMPTS = [
  "How much did I spend this week?",
  "Where am I overspending?",
  "How can I save more?",
  "Show my spending breakdown",
  "What's my financial health like?",
  "Analyze my investment portfolio",
];

function generateAIResponse(
  question: string, 
  profileId: string, 
  data: any
): string {
  const { transactions, accounts, stats, categoryData: categories } = data;
  const income = stats.monthlyIncome;
  const expenses = stats.monthlyExpenses;
  const netWorth = stats.totalNetWorth;
  const savingsRate = stats.savingsRate;
  const q = question.toLowerCase();

  if (q.includes("spend") && q.includes("week")) {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekExpenses = transactions
      .filter((t: any) => t.type === "expense" && new Date(t.date) >= weekAgo)
      .reduce((s: any, t: any) => s + t.amount, 0);
    const topCats = categories.slice(0, 3).map((c: any) => `${c.category} (${formatCurrency(c.amount)})`).join(", ");
    return `📊 **This Week's Spending Analysis**\n\nYou've spent **${formatCurrency(weekExpenses)}** this week.\n\n**Top categories:** ${topCats}\n\nCompared to your monthly income of ${formatCurrency(income)}, this puts you at a ${savingsRate.toFixed(0)}% savings rate. ${savingsRate > 30 ? "Great job staying disciplined! 🎯" : "Consider reducing discretionary spending to improve savings. 💡"}`;
  }

  if (q.includes("overspend") || q.includes("too much")) {
    const topCat = categories[0];
    return `⚠️ **Overspending Analysis**\n\nYour highest expense category is **${topCat?.category}** at **${formatCurrency(topCat?.amount || 0)}** (${topCat?.percentage}% of total spending).\n\n**Areas to watch:**\n${categories.slice(0, 4).map((c: any) => `• ${c.category}: ${formatCurrency(c.amount)} (${c.percentage}%)`).join('\n')}\n\n**Suggestion:** Try setting a weekly budget cap for ${topCat?.category} to keep it under control. Even a 15% reduction could save you ${formatCurrency((topCat?.amount || 0) * 0.15)} per month.`;
  }

  if (q.includes("save") || q.includes("saving")) {
    return `💰 **Savings Optimization Tips**\n\nYour current savings rate: **${savingsRate.toFixed(1)}%** (${formatCurrency(income - expenses)} per month)\n\n**Actionable suggestions:**\n1. 🍽️ Cook at home 3 more days/week → save ~₹3,000/month\n2. ⛽ Optimize travel/fuel routes → save ~₹500/month\n3. 📱 Review subscriptions → potential savings of ₹500-1,000/month\n4. 📈 Increase SIP by ₹5,000 to accelerate wealth growth\n\n**Goal:** Aim for a 40% savings rate (currently ${savingsRate.toFixed(0)}%). That means reducing expenses by ${formatCurrency(income * 0.4 - (income - expenses))} per month.`;
  }

  if (q.includes("breakdown") || q.includes("categor")) {
    return `📦 **Spending Breakdown**\n\n${categories.map((c: any) => `• **${c.category}**: ${formatCurrency(c.amount)} (${c.percentage}%)`).join('\n')}\n\n**Total expenses:** ${formatCurrency(expenses)}\n**Monthly income:** ${formatCurrency(income)}\n**Net surplus:** ${formatCurrency(income - expenses)}`;
  }

  if (q.includes("health") || q.includes("financial")) {
    const healthScore = Math.min(100, Math.round(savingsRate * 2 + 20));
    return `🏥 **Financial Health Score: ${healthScore}/100**\n\n**Key Metrics:**\n• Net Worth: ${formatCurrency(netWorth)}\n• Monthly Income: ${formatCurrency(income)}\n• Monthly Expenses: ${formatCurrency(expenses)}\n• Savings Rate: ${savingsRate.toFixed(1)}%\n• Bank Accounts: ${accounts.length}\n\n**Assessment:** ${healthScore > 70 ? "Your finances are in great shape! 🌟 Focus on growing investments." : healthScore > 50 ? "You're doing okay, but there's room for improvement. Focus on reducing discretionary spending." : "Time to take action! Consider creating a strict budget and automating savings."}`;
  }

  if (q.includes("invest") || q.includes("portfolio")) {
    return `📈 **Portfolio Analysis**\n\nBased on your current portfolio data:\n\n• Your investments are diversified across multiple asset types\n• Consider rebalancing if any single asset exceeds 40% of portfolio\n• SIPs are a great strategy — consider increasing allocation\n• Review FD rates quarterly to ensure competitive returns\n\n**Recommendation:** For your risk profile, maintain a 60:30:10 split between equity mutual funds, debt instruments, and stocks.`;
  }

  return `🤖 Thanks for your question!\n\nHere's a quick snapshot of your finances:\n\n• **Net Worth:** ${formatCurrency(netWorth)}\n• **Monthly Income:** ${formatCurrency(income)}\n• **Monthly Expenses:** ${formatCurrency(expenses)}\n• **Savings Rate:** ${savingsRate.toFixed(1)}%\n\nFeel free to ask me about:\n• Weekly/monthly spending analysis\n• Savings optimization\n• Investment insights\n• Budget recommendations`;
}

export default function AIChatPage() {
  const { currentProfile } = useProfile();
  const rawData = useData(currentProfile.id);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `👋 Hi ${currentProfile.name}! I'm your AI financial assistant.\n\nI can analyze your spending patterns, provide savings tips, and help you make smarter financial decisions. Try asking me something!`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

    const response = generateAIResponse(text, currentProfile.id, rawData);
    const aiMsg: ChatMessage = {
      id: `ai-${Date.now()}`,
      role: "assistant",
      content: response,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pb-4 pr-2">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                msg.role === "assistant"
                  ? "bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20"
                  : `bg-gradient-to-br ${currentProfile.avatarColor}`
              }`}>
                {msg.role === "assistant" ? (
                  <Sparkles className="w-4 h-4 text-violet-400" />
                ) : (
                  <span className="text-[10px] font-bold text-white">{currentProfile.initials}</span>
                )}
              </div>

              {/* Bubble */}
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "assistant"
                  ? "glass-card-static text-text-primary"
                  : "bg-accent-blue/15 border border-accent-blue/20 text-text-primary"
              }`}>
                {msg.content.split("\n").map((line, i) => {
                  // Bold formatting
                  const parts = line.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className={i > 0 ? "mt-1" : ""}>
                      {parts.map((part, j) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong key={j} className="font-semibold text-text-primary">
                            {part.slice(2, -2)}
                          </strong>
                        ) : (
                          <span key={j} className="text-text-secondary">
                            {part}
                          </span>
                        )
                      )}
                    </p>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-violet-400" />
            </div>
            <div className="glass-card-static px-4 py-3 flex items-center gap-1.5">
              <Loader2 className="w-4 h-4 text-text-muted animate-spin" />
              <span className="text-xs text-text-muted">Analyzing your data...</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-4"
        >
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="px-3 py-2 rounded-xl bg-white/5 border border-white/8 text-xs text-text-secondary hover:text-text-primary hover:bg-white/8 hover:border-white/15 transition-all"
            >
              {prompt}
            </button>
          ))}
        </motion.div>
      )}

      {/* Input */}
      <div className="glass-card-static p-2 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
          placeholder="Ask about your finances..."
          className="flex-1 px-4 py-3 bg-transparent text-sm text-text-primary placeholder-text-muted focus:outline-none"
          disabled={isTyping}
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isTyping}
          className="p-3 rounded-xl bg-accent-blue/20 border border-accent-blue/30 text-accent-blue-light hover:bg-accent-blue/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
