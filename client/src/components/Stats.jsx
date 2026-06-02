/**
 * Stats — Dashboard statistics panel
 * Uses useExpenseStats custom hook for computed values
 */

import { useExpenseStats } from "../hooks/useExpenseStats";
import { formatINR, formatINRCompact } from "../utils/currency";

export const CATEGORY_ICONS = {
  Food: "🍽",
  Transport: "🚗",
  Shopping: "🛍",
  Bills: "📄",
  Health: "💊",
  Entertainment: "🎬",
  Other: "📌",
};

export default function Stats({ expenses, budget }) {
  const { total, count, average, topCategory, byCategory, thisMonth } =
    useExpenseStats(expenses);

  const maxCat = Math.max(...Object.values(byCategory), 1);

  // Budget progress
  const budgetLimit = budget?.monthly_limit ? Number(budget.monthly_limit) : null;
  const budgetPct = budgetLimit ? Math.min((thisMonth / budgetLimit) * 100, 100) : null;
  const budgetOver = budgetLimit ? thisMonth > budgetLimit : false;

  return (
    <>
      {/* ── Stat Cards ── */}
      <div className="stats">
        <div className="stat-card">
          <div className="stat-label">Total spent</div>
          <div className="stat-value accent">{formatINR(total)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Transactions</div>
          <div className="stat-value">{count}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Average</div>
          <div className="stat-value">{formatINR(average)}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Top category</div>
          <div className="stat-value" style={{ fontSize: "1.1rem" }}>
            {topCategory ? (
              <span>
                {CATEGORY_ICONS[topCategory]} {topCategory}
              </span>
            ) : (
              "—"
            )}
          </div>
        </div>
      </div>

      {/* ── Budget Progress ── */}
      {budgetLimit && (
        <div className={`card budget-card ${budgetOver ? "budget-over" : ""}`}>
          <div className="budget-header">
            <div>
              <div className="card-title" style={{ marginBottom: "0.25rem" }}>
                {budgetOver ? "⚠️ Over budget" : "Monthly budget"}
              </div>
              <p className="budget-meta">
                {formatINR(thisMonth)} of {formatINR(budgetLimit)} this month
              </p>
            </div>
            <div className="budget-pct">
              <span className={budgetOver ? "text-danger" : ""}>{Math.round(budgetPct)}%</span>
            </div>
          </div>
          <div className="budget-track">
            <div
              className={`budget-fill ${budgetOver ? "budget-fill-danger" : ""}`}
              style={{ width: `${budgetPct}%` }}
            />
          </div>
          {budgetOver && (
            <p className="budget-warning-msg">
              You have exceeded your monthly budget by{" "}
              {formatINR(thisMonth - budgetLimit)}.
            </p>
          )}
        </div>
      )}

      {/* ── Category Breakdown ── */}
      {Object.keys(byCategory).length > 0 && (
        <div className="card" style={{ marginBottom: "2rem" }}>
          <div className="card-title">Spending by category</div>
          <div className="category-bars">
            {Object.entries(byCategory)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, amt]) => (
                <div key={cat} className="category-row">
                  <span className="cat-icon-label">
                    <span aria-hidden="true">{CATEGORY_ICONS[cat] || "📌"}</span>
                    <span>{cat}</span>
                  </span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${(amt / maxCat) * 100}%` }}
                    />
                  </div>
                  <span className="cat-amount">{formatINRCompact(amt)}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
