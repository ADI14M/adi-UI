"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { BankAccount, Transaction, Investment, AIInsight, DashboardStats, CategoryBreakdown, CashFlowData, MonthlyComparison } from "@/types";
import { getAccountsForProfile, getTransactionsForProfile, getInvestmentsForProfile, getInsightsForProfile, getTotalNetWorth, getMonthlyIncome, getMonthlyExpenses, getCategoryBreakdown, getCashFlowData, getMonthlyComparison } from "@/lib/mock-data";

// If you want to force mock data while developing, set this to true
const USE_MOCK_DATA = false; 

export function useData(profileId: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [accounts, setAccounts] = useState<BankAccount[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);

  // Derived state
  const [stats, setStats] = useState<DashboardStats>({
    totalNetWorth: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    savingsRate: 0,
    netWorthChange: 0,
  });
  const [categoryData, setCategoryData] = useState<CategoryBreakdown[]>([]);
  const [cashFlowData, setCashFlowData] = useState<CashFlowData[]>([]);
  const [monthlyComparison, setMonthlyComparison] = useState<MonthlyComparison[]>([]);

  const supabase = createClient();

  const fetchLiveSupabaseData = async () => {
    try {
      setIsLoading(true);

      // Fetch accounts
      const { data: accData, error: accErr } = await supabase
        .from('accounts')
        .select('*')
        .eq('profile_id', profileId);
      if (accErr) throw accErr;

      // Fetch transactions
      const { data: txData, error: txErr } = await supabase
        .from('transactions')
        .select('*')
        .eq('profile_id', profileId)
        .order('date', { ascending: false });
      if (txErr) throw txErr;

      // Fetch investments
      const { data: invData, error: invErr } = await supabase
        .from('investments')
        .select('*')
        .eq('profile_id', profileId);
      if (invErr) throw invErr;

      // Fetch insights
      const { data: insData, error: insErr } = await supabase
        .from('ai_insights')
        .select('*')
        .eq('profile_id', profileId)
        .order('generated_at', { ascending: false });
      if (insErr) throw insErr;

      // Format DB records to match our frontend Types
      const formattedAccounts: BankAccount[] = (accData || []).map(a => ({
        id: a.id,
        profileId: a.profile_id,
        bankName: a.bank_name,
        balance: Number(a.balance),
        iconColor: a.icon_color || "#3b82f6",
        gradient: a.gradient || "gradient-blue",
        lastUpdated: String(a.last_updated)
      }));

      const formattedTrans: Transaction[] = (txData || []).map(t => ({
        id: t.id,
        profileId: t.profile_id,
        accountId: t.account_id,
        date: String(t.date),
        amount: Number(t.amount),
        type: t.type as any,
        category: t.category,
        bankName: t.bank_name || "",
        notes: t.notes || "",
        source: t.source as any,
        createdAt: String(t.created_at)
      }));

      // NOTE: In production, you would duplicate the data-derivation algorithms from lib/mock-data
      // and run them on 'formattedAccounts' and 'formattedTrans', OR do this calculation via Supabase SQL functions.
      // For visual continuity while adopting live databases, we are still computing the UI math purely purely in the browser.

      setAccounts(formattedAccounts);
      setTransactions(formattedTrans);
      
      // Calculate derived metrics
      const netWorth = formattedAccounts.reduce((sum, a) => sum + a.balance, 0);
      
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const income = formattedTrans
        .filter(t => t.type === "income" && new Date(t.date) >= thirtyDaysAgo)
        .reduce((sum, t) => sum + t.amount, 0);
        
      const expenses = formattedTrans
        .filter(t => t.type === "expense" && new Date(t.date) >= thirtyDaysAgo)
        .reduce((sum, t) => sum + t.amount, 0);

      setStats({
        totalNetWorth: netWorth,
        monthlyIncome: income,
        monthlyExpenses: expenses,
        savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0,
        netWorthChange: 4.2 // Placeholder 
      });

    } catch (err: any) {
      console.error("Failed to fetch Supabase data:", err);
      // Fallback to mock data if the DB connection fails
      console.warn("Falling back to mock data due to Supabase error.");
      loadMockData();
      // Still set error for debugging but don't break the UI
      setError(err.message || "Unknown error");
    } finally {
      setIsLoading(false);
    }
  };

  const loadMockData = () => {
    setAccounts(getAccountsForProfile(profileId));
    setTransactions(getTransactionsForProfile(profileId));
    setInvestments(getInvestmentsForProfile(profileId));
    setInsights(getInsightsForProfile(profileId));
    setStats({
      totalNetWorth: getTotalNetWorth(profileId),
      monthlyIncome: getMonthlyIncome(profileId),
      monthlyExpenses: getMonthlyExpenses(profileId),
      savingsRate: getMonthlyIncome(profileId) > 0 ? ((getMonthlyIncome(profileId) - getMonthlyExpenses(profileId)) / getMonthlyIncome(profileId)) * 100 : 0,
      netWorthChange: 4.2
    });
    setCategoryData(getCategoryBreakdown(profileId));
    setCashFlowData(getCashFlowData(profileId));
    setMonthlyComparison(getMonthlyComparison(profileId));
    setIsLoading(false);
  };

  const refreshData = () => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const isDummyUrl = !supabaseUrl || supabaseUrl.includes("your-supabase-project-url");
    
    if (USE_MOCK_DATA || isDummyUrl) {
      console.log("Using Mock Data (Supabase URL is missing or set to placeholder)");
      loadMockData();
    } else {
      fetchLiveSupabaseData().catch(() => {
        console.warn("Supabase fetch failed, falling back to mock data.");
        loadMockData();
      });
    }
  };

  // Run on mount or profile change
  useEffect(() => {
    refreshData();
  }, [profileId]);

  // Sync Google Sheets function
  const triggerGoogleSync = async () => {
    try {
      setIsSyncing(true);
      const res = await fetch("/api/sheets/sync", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync failed");
      
      // Successfully synced new rows to Supabase, refresh UI
      refreshData();
    } catch (err: any) {
      console.error(err);
      alert("Sync failed: " + err.message);
    } finally {
      setIsSyncing(false);
    }
  };

  return {
    isLoading,
    isSyncing,
    error,
    accounts,
    transactions,
    investments,
    insights,
    stats,
    categoryData,
    cashFlowData,
    monthlyComparison,
    refreshData,
    triggerGoogleSync
  };
}
