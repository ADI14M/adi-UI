"use client";

import { useProfile } from "@/context/ProfileContext";
import {
  getAccountsForProfile,
  getTransactionsForProfile,
  getInvestmentsForProfile,
  getInsightsForProfile,
  getTotalNetWorth,
  getMonthlyIncome,
  getMonthlyExpenses,
  getCategoryBreakdown,
  getCashFlowData,
  getMonthlyComparison,
} from "@/lib/mock-data";
import NetWorthCard from "@/components/dashboard/NetWorthCard";
import AccountCards from "@/components/dashboard/AccountCards";
import QuickStats from "@/components/dashboard/QuickStats";
import CashFlowChart from "@/components/dashboard/CashFlowChart";
import IncomeExpenseBar from "@/components/dashboard/IncomeExpenseBar";
import CategoryDonut from "@/components/dashboard/CategoryDonut";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import InsightCards from "@/components/ai/InsightCards";
import { useData } from "@/hooks/useData";

export default function DashboardPage() {
  const { currentProfile } = useProfile();
  const { 
    isLoading, 
    accounts, 
    transactions, 
    investments,
    insights, 
    stats, 
    categoryData, 
    cashFlowData, 
    monthlyComparison 
  } = useData(currentProfile.id);

  if (isLoading) {
    return <div className="p-8 text-center text-text-muted">Loading your finances...</div>;
  }

  const investmentTotal = investments.reduce((s, i) => s + i.currentValue, 0);

  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      {/* Net Worth + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <NetWorthCard totalNetWorth={stats.totalNetWorth} changePercent={stats.netWorthChange} />
        </div>
        <div className="lg:col-span-2">
          <QuickStats
            monthlyIncome={stats.monthlyIncome}
            monthlyExpenses={stats.monthlyExpenses}
            savingsRate={stats.savingsRate}
            investmentTotal={investmentTotal}
          />
        </div>
      </div>

      {/* Account Cards */}
      <AccountCards accounts={accounts} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CashFlowChart data={cashFlowData} />
        <IncomeExpenseBar data={monthlyComparison} />
      </div>

      {/* Category + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <CategoryDonut data={categoryData} />
        </div>
        <div className="lg:col-span-3">
          <RecentTransactions transactions={transactions} />
        </div>
      </div>

      {/* AI Insights */}
      {insights.length > 0 && <InsightCards insights={insights} />}
    </div>
  );
}
