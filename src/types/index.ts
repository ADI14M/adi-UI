export interface Profile {
  id: string;
  name: string;
  slug: "adi" | "family" | "monisha";
  avatarColor: string;
  initials: string;
}

export interface BankAccount {
  id: string;
  profileId: string;
  bankName: string;
  balance: number;
  iconColor: string;
  gradient: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  profileId: string;
  accountId: string;
  date: string;
  amount: number;
  type: "income" | "expense" | "transfer" | "investment";
  category: string;
  bankName: string;
  notes: string;
  source: "sheets" | "manual";
  createdAt: string;
  isNew?: boolean;
}

export interface Investment {
  id: string;
  profileId: string;
  name: string;
  type: "stock" | "mutual_fund" | "fd" | "ppf" | "other";
  platform: string;
  investedValue: number;
  currentValue: number;
  units: number;
  purchaseDate: string;
  lastUpdated: string;
}

export interface AIInsight {
  id: string;
  profileId: string;
  type: "weekly_summary" | "anomaly" | "trend" | "tip";
  title: string;
  content: string;
  generatedAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface SyncStatus {
  lastSynced: string | null;
  isLoading: boolean;
  rowsSynced: number;
}

export interface DashboardStats {
  totalNetWorth: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  savingsRate: number;
  netWorthChange: number;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  color: string;
  percentage: number;
}

export interface CashFlowData {
  date: string;
  income: number;
  expense: number;
  net: number;
}

export interface MonthlyComparison {
  month: string;
  income: number;
  expenses: number;
}
