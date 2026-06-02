/**
 * useExpenseStats — Computes derived statistics from expense list
 * Memoized for performance
 */

import { useMemo } from "react";

export function useExpenseStats(expenses = []) {
  return useMemo(() => {
    if (!expenses.length) {
      return {
        total: 0,
        count: 0,
        average: 0,
        topCategory: null,
        byCategory: {},
        thisMonth: 0,
        lastMonth: 0,
        monthlyTotals: [],
      };
    }

    const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
    const count = expenses.length;
    const average = count ? total / count : 0;

    // By category
    const byCategory = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {});

    const topCategory =
      Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

    // This month / last month
    const now = new Date();
    const thisMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthKey = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, "0")}`;

    const thisMonth = expenses
      .filter((e) => e.date?.slice(0, 7) === thisMonthKey)
      .reduce((s, e) => s + Number(e.amount), 0);

    const lastMonth = expenses
      .filter((e) => e.date?.slice(0, 7) === lastMonthKey)
      .reduce((s, e) => s + Number(e.amount), 0);

    // Last 6 monthly totals
    const monthlyTotals = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const total_m = expenses
        .filter((e) => e.date?.slice(0, 7) === key)
        .reduce((s, e) => s + Number(e.amount), 0);
      monthlyTotals.push({
        key,
        label: d.toLocaleDateString("en-IN", { month: "short" }),
        year: d.getFullYear(),
        total: total_m,
      });
    }

    return {
      total,
      count,
      average,
      topCategory,
      byCategory,
      thisMonth,
      lastMonth,
      monthlyTotals,
    };
  }, [expenses]);
}
