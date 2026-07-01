import {
  mockMonthlyData,
  mockRecentTransactions,
  mockReportSummary,
  type MonthlyChartData,
  type RecentTransaction,
  type ReportSummaryItem,
} from "./_mocks/data";
import { mockResolve } from "./_internal/mockDelay";

export type { MonthlyChartData, RecentTransaction, ReportSummaryItem };

export async function getMonthlyChartData(): Promise<MonthlyChartData[]> {
  // TODO: aggregate from Supabase purchases/sales tables
  return mockResolve(mockMonthlyData);
}

export async function getRecentTransactions(): Promise<RecentTransaction[]> {
  // TODO: const { data, error } = await getSupabase().from("transactions").select("*").limit(5);
  return mockResolve(mockRecentTransactions);
}

export async function getReportSummary(): Promise<ReportSummaryItem[]> {
  // TODO: compute from Supabase aggregated queries
  return mockResolve(mockReportSummary);
}
