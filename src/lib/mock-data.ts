import type { Profile, BankAccount, Transaction, Investment, AIInsight, CategoryBreakdown, CashFlowData, MonthlyComparison } from "@/types";

// ─── Profiles ───────────────────────────────────────────
export const PROFILES: Profile[] = [
  { id: "11111111-1111-4111-a111-111111111111", name: "Adi", slug: "adi", avatarColor: "from-blue-500 to-violet-600", initials: "AD" },
  { id: "22222222-2222-4222-a222-222222222222", name: "Family", slug: "family", avatarColor: "from-emerald-500 to-teal-600", initials: "FM" },
  { id: "33333333-3333-4333-a333-333333333333", name: "Monisha", slug: "monisha", avatarColor: "from-rose-500 to-pink-600", initials: "MO" },
];

// ─── Bank Accounts ──────────────────────────────────────
export const BANK_ACCOUNTS: BankAccount[] = [
  { id: "a1", profileId: "11111111-1111-4111-a111-111111111111", bankName: "SBI", balance: 245830.50, iconColor: "#3b82f6", gradient: "gradient-blue", lastUpdated: "2026-04-10" },
  { id: "a2", profileId: "11111111-1111-4111-a111-111111111111", bankName: "Karnataka Bank", balance: 89420.00, iconColor: "#8b5cf6", gradient: "gradient-violet", lastUpdated: "2026-04-10" },
  { id: "a3", profileId: "11111111-1111-4111-a111-111111111111", bankName: "Canara Bank", balance: 156750.25, iconColor: "#10b981", gradient: "gradient-emerald", lastUpdated: "2026-04-09" },
  { id: "a4", profileId: "11111111-1111-4111-a111-111111111111", bankName: "Kotak Bank", balance: 320100.00, iconColor: "#f43f5e", gradient: "gradient-rose", lastUpdated: "2026-04-10" },
  { id: "a5", profileId: "11111111-1111-4111-a111-111111111111", bankName: "Post Office IPBS", balance: 50000.00, iconColor: "#f59e0b", gradient: "gradient-amber", lastUpdated: "2026-04-08" },
  // Family
  { id: "a6", profileId: "22222222-2222-4222-a222-222222222222", bankName: "SBI", balance: 435200.00, iconColor: "#3b82f6", gradient: "gradient-blue", lastUpdated: "2026-04-10" },
  { id: "a7", profileId: "22222222-2222-4222-a222-222222222222", bankName: "Canara Bank", balance: 178900.75, iconColor: "#10b981", gradient: "gradient-emerald", lastUpdated: "2026-04-09" },
  // Monisha
  { id: "a8", profileId: "33333333-3333-4333-a333-333333333333", bankName: "Kotak Bank", balance: 198500.00, iconColor: "#f43f5e", gradient: "gradient-rose", lastUpdated: "2026-04-10" },
  { id: "a9", profileId: "33333333-3333-4333-a333-333333333333", bankName: "SBI", balance: 67300.50, iconColor: "#3b82f6", gradient: "gradient-blue", lastUpdated: "2026-04-09" },
];

// ─── Categories ─────────────────────────────────────────
export const CATEGORIES = [
  { name: "Food", icon: "🍽️", color: "#f59e0b" },
  { name: "Fuel", icon: "⛽", color: "#ef4444" },
  { name: "Travel", icon: "✈️", color: "#3b82f6" },
  { name: "Utility", icon: "💡", color: "#8b5cf6" },
  { name: "Self-care", icon: "💆", color: "#ec4899" },
  { name: "Shopping", icon: "🛍️", color: "#06b6d4" },
  { name: "Entertainment", icon: "🎬", color: "#f97316" },
  { name: "Health", icon: "🏥", color: "#10b981" },
  { name: "Education", icon: "📚", color: "#6366f1" },
  { name: "Salary", icon: "💰", color: "#22c55e" },
  { name: "Freelance", icon: "💻", color: "#14b8a6" },
  { name: "Gift", icon: "🎁", color: "#e879f9" },
  { name: "Rent", icon: "🏠", color: "#64748b" },
  { name: "EMI", icon: "🏦", color: "#78716c" },
  { name: "Investment", icon: "📈", color: "#0ea5e9" },
  { name: "Other", icon: "📌", color: "#94a3b8" },
];

export const CATEGORY_COLORS: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.name, c.color])
);

// ─── Mock Transactions ──────────────────────────────────
const today = new Date();
function daysAgo(n: number): string {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(0), amount: 450, type: "expense", category: "Food", bankName: "SBI", notes: "Dinner at restaurant", source: "sheets", createdAt: new Date().toISOString(), isNew: true },
  { id: "t2", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a4", date: daysAgo(0), amount: 1200, type: "expense", category: "Fuel", bankName: "Kotak Bank", notes: "Petrol refill", source: "sheets", createdAt: new Date().toISOString(), isNew: true },
  { id: "t3", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(1), amount: 75000, type: "income", category: "Salary", bankName: "SBI", notes: "April salary", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t4", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a2", date: daysAgo(1), amount: 2500, type: "expense", category: "Shopping", bankName: "Karnataka Bank", notes: "Amazon order", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t5", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a3", date: daysAgo(2), amount: 800, type: "expense", category: "Entertainment", bankName: "Canara Bank", notes: "Movie night", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t6", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(2), amount: 3200, type: "expense", category: "Utility", bankName: "SBI", notes: "Electricity bill", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t7", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a4", date: daysAgo(3), amount: 15000, type: "investment", category: "Investment", bankName: "Kotak Bank", notes: "MF SIP", source: "manual", createdAt: new Date().toISOString() },
  { id: "t8", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(3), amount: 650, type: "expense", category: "Food", bankName: "SBI", notes: "Groceries", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t9", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a2", date: daysAgo(4), amount: 1800, type: "expense", category: "Self-care", bankName: "Karnataka Bank", notes: "Salon visit", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t10", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a3", date: daysAgo(5), amount: 25000, type: "income", category: "Freelance", bankName: "Canara Bank", notes: "Client project payment", source: "manual", createdAt: new Date().toISOString() },
  { id: "t11", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(5), amount: 5500, type: "expense", category: "Health", bankName: "SBI", notes: "Doctor consultation", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t12", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a4", date: daysAgo(6), amount: 900, type: "expense", category: "Travel", bankName: "Kotak Bank", notes: "Uber rides", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t13", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(7), amount: 12000, type: "expense", category: "Rent", bankName: "SBI", notes: "Room rent", source: "manual", createdAt: new Date().toISOString() },
  { id: "t14", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a2", date: daysAgo(8), amount: 2200, type: "expense", category: "Food", bankName: "Karnataka Bank", notes: "Week groceries", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t15", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a3", date: daysAgo(10), amount: 7500, type: "expense", category: "EMI", bankName: "Canara Bank", notes: "Loan EMI", source: "manual", createdAt: new Date().toISOString() },
  { id: "t16", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(12), amount: 350, type: "expense", category: "Entertainment", bankName: "SBI", notes: "Spotify subscription", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t17", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a4", date: daysAgo(14), amount: 4200, type: "expense", category: "Shopping", bankName: "Kotak Bank", notes: "Clothes shopping", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t18", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a1", date: daysAgo(15), amount: 75000, type: "income", category: "Salary", bankName: "SBI", notes: "March salary", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t19", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a5", date: daysAgo(20), amount: 10000, type: "investment", category: "Investment", bankName: "Post Office IPBS", notes: "PPF deposit", source: "manual", createdAt: new Date().toISOString() },
  { id: "t20", profileId: "11111111-1111-4111-a111-111111111111", accountId: "a3", date: daysAgo(25), amount: 1500, type: "expense", category: "Education", bankName: "Canara Bank", notes: "Online course", source: "sheets", createdAt: new Date().toISOString() },
  // Family transactions
  { id: "t21", profileId: "22222222-2222-4222-a222-222222222222", accountId: "a6", date: daysAgo(0), amount: 3500, type: "expense", category: "Food", bankName: "SBI", notes: "Family dinner", source: "sheets", createdAt: new Date().toISOString(), isNew: true },
  { id: "t22", profileId: "22222222-2222-4222-a222-222222222222", accountId: "a7", date: daysAgo(1), amount: 8500, type: "expense", category: "Utility", bankName: "Canara Bank", notes: "Gas + water bills", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t23", profileId: "22222222-2222-4222-a222-222222222222", accountId: "a6", date: daysAgo(2), amount: 120000, type: "income", category: "Salary", bankName: "SBI", notes: "Dad's pension", source: "manual", createdAt: new Date().toISOString() },
  // Monisha transactions
  { id: "t24", profileId: "33333333-3333-4333-a333-333333333333", accountId: "a8", date: daysAgo(0), amount: 2800, type: "expense", category: "Shopping", bankName: "Kotak Bank", notes: "Clothes", source: "sheets", createdAt: new Date().toISOString(), isNew: true },
  { id: "t25", profileId: "33333333-3333-4333-a333-333333333333", accountId: "a9", date: daysAgo(1), amount: 45000, type: "income", category: "Salary", bankName: "SBI", notes: "March salary", source: "sheets", createdAt: new Date().toISOString() },
  { id: "t26", profileId: "33333333-3333-4333-a333-333333333333", accountId: "a8", date: daysAgo(3), amount: 1200, type: "expense", category: "Food", bankName: "Kotak Bank", notes: "Cafe visit", source: "sheets", createdAt: new Date().toISOString() },
];

// ─── Mock Investments ───────────────────────────────────
export const MOCK_INVESTMENTS: Investment[] = [
  { id: "inv1", profileId: "11111111-1111-4111-a111-111111111111", name: "HDFC Nifty 50 Index Fund", type: "mutual_fund", platform: "Groww", investedValue: 120000, currentValue: 142800, units: 234.56, purchaseDate: "2025-06-15", lastUpdated: "2026-04-10" },
  { id: "inv2", profileId: "11111111-1111-4111-a111-111111111111", name: "Reliance Industries", type: "stock", platform: "Zerodha", investedValue: 45000, currentValue: 52300, units: 20, purchaseDate: "2025-08-20", lastUpdated: "2026-04-10" },
  { id: "inv3", profileId: "11111111-1111-4111-a111-111111111111", name: "Parag Parikh Flexicap", type: "mutual_fund", platform: "Groww", investedValue: 80000, currentValue: 91200, units: 156.78, purchaseDate: "2025-03-10", lastUpdated: "2026-04-10" },
  { id: "inv4", profileId: "11111111-1111-4111-a111-111111111111", name: "SBI FD (1 Year)", type: "fd", platform: "SBI", investedValue: 100000, currentValue: 107200, units: 1, purchaseDate: "2025-10-01", lastUpdated: "2026-04-10" },
  { id: "inv5", profileId: "11111111-1111-4111-a111-111111111111", name: "PPF Account", type: "ppf", platform: "Post Office", investedValue: 250000, currentValue: 271000, units: 1, purchaseDate: "2024-01-01", lastUpdated: "2026-04-10" },
  { id: "inv6", profileId: "11111111-1111-4111-a111-111111111111", name: "Infosys", type: "stock", platform: "Zerodha", investedValue: 32000, currentValue: 28500, units: 15, purchaseDate: "2025-11-10", lastUpdated: "2026-04-10" },
  { id: "inv7", profileId: "11111111-1111-4111-a111-111111111111", name: "Tata Digital India Fund", type: "mutual_fund", platform: "Groww", investedValue: 60000, currentValue: 68400, units: 98.34, purchaseDate: "2025-07-01", lastUpdated: "2026-04-10" },
  { id: "inv8", profileId: "11111111-1111-4111-a111-111111111111", name: "Axis Bluechip Fund", type: "mutual_fund", platform: "Groww", investedValue: 50000, currentValue: 54100, units: 112.45, purchaseDate: "2025-09-15", lastUpdated: "2026-04-10" },
];

// ─── Mock AI Insights ───────────────────────────────────
export const MOCK_AI_INSIGHTS: AIInsight[] = [
  {
    id: "ai1",
    profileId: "11111111-1111-4111-a111-111111111111",
    type: "weekly_summary",
    title: "Weekly Spending Summary",
    content: "You spent ₹12,850 this week, which is 8% less than last week. Your biggest category was Food (₹3,300), followed by Shopping (₹2,500). Great job controlling fuel expenses!",
    generatedAt: new Date().toISOString(),
  },
  {
    id: "ai2",
    profileId: "11111111-1111-4111-a111-111111111111",
    type: "anomaly",
    title: "Unusual Expense Detected",
    content: "Your Health spending (₹5,500) is 3x higher than your monthly average. This was due to the doctor consultation on " + daysAgo(5) + ". Consider adding health insurance to reduce future medical costs.",
    generatedAt: new Date().toISOString(),
  },
  {
    id: "ai3",
    profileId: "11111111-1111-4111-a111-111111111111",
    type: "tip",
    title: "Savings Opportunity",
    content: "You're saving approximately 32% of your income — excellent! Consider increasing your SIP by ₹5,000 to reach your annual investment goal faster.",
    generatedAt: new Date().toISOString(),
  },
];

// ─── Data Derivation Helpers ────────────────────────────
export function getAccountsForProfile(profileId: string): BankAccount[] {
  return BANK_ACCOUNTS.filter((a) => a.profileId === profileId);
}

export function getTransactionsForProfile(profileId: string): Transaction[] {
  return MOCK_TRANSACTIONS.filter((t) => t.profileId === profileId);
}

export function getInvestmentsForProfile(profileId: string): Investment[] {
  return MOCK_INVESTMENTS.filter((i) => i.profileId === profileId);
}

export function getInsightsForProfile(profileId: string): AIInsight[] {
  return MOCK_AI_INSIGHTS.filter((i) => i.profileId === profileId);
}

export function getTotalNetWorth(profileId: string): number {
  return getAccountsForProfile(profileId).reduce((sum, a) => sum + a.balance, 0);
}

export function getMonthlyIncome(profileId: string): number {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return getTransactionsForProfile(profileId)
    .filter((t) => t.type === "income" && new Date(t.date) >= thirtyDaysAgo)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthlyExpenses(profileId: string): number {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return getTransactionsForProfile(profileId)
    .filter((t) => t.type === "expense" && new Date(t.date) >= thirtyDaysAgo)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getCategoryBreakdown(profileId: string): CategoryBreakdown[] {
  const transactions = getTransactionsForProfile(profileId).filter((t) => t.type === "expense");
  const categoryMap = new Map<string, number>();
  transactions.forEach((t) => {
    categoryMap.set(t.category, (categoryMap.get(t.category) || 0) + t.amount);
  });
  const total = Array.from(categoryMap.values()).reduce((s, v) => s + v, 0);
  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      color: CATEGORY_COLORS[category] || "#94a3b8",
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getCashFlowData(profileId: string): CashFlowData[] {
  const transactions = getTransactionsForProfile(profileId);
  const dateMap = new Map<string, { income: number; expense: number }>();

  for (let i = 29; i >= 0; i--) {
    const date = daysAgo(i);
    dateMap.set(date, { income: 0, expense: 0 });
  }

  transactions.forEach((t) => {
    const entry = dateMap.get(t.date);
    if (entry) {
      if (t.type === "income") entry.income += t.amount;
      else if (t.type === "expense") entry.expense += t.amount;
    }
  });

  return Array.from(dateMap.entries()).map(([date, { income, expense }]) => ({
    date: new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    income,
    expense,
    net: income - expense,
  }));
}

export function getMonthlyComparison(profileId: string): MonthlyComparison[] {
  const months = ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr"];
  // Simulated data for past months
  const data: MonthlyComparison[] = [
    { month: "Nov", income: 85000, expenses: 42000 },
    { month: "Dec", income: 95000, expenses: 58000 },
    { month: "Jan", income: 78000, expenses: 39000 },
    { month: "Feb", income: 82000, expenses: 45000 },
    { month: "Mar", income: 100000, expenses: 51000 },
  ];

  const currentIncome = getMonthlyIncome(profileId);
  const currentExpenses = getMonthlyExpenses(profileId);
  data.push({ month: "Apr", income: currentIncome, expenses: currentExpenses });

  return data;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyCompact(amount: number): string {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return `₹${amount.toFixed(0)}`;
}
