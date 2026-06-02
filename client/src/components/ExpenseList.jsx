/**
 * ExpenseList — Displays, searches, and filters expenses
 * Uses RTK Query for delete mutation with optimistic updates
 */

import { useMemo, useState } from "react";
import { useDeleteExpenseMutation } from "../services/expensesApi";
import { useDebounce } from "../hooks/useDebounce";
import { useToast } from "../hooks/useToast";
import { formatINR } from "../utils/currency";
import { formatDate } from "../utils/date";
import { CATEGORY_ICONS } from "./Stats";
import { SkeletonExpenseItem } from "./Skeleton";

const CATEGORIES = ["All", "Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"];

export default function ExpenseList({ expenses = [], isLoading, error }) {
  const [filterCategory, setFilterCategory] = useState("All");
  const [searchRaw, setSearchRaw] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const search = useDebounce(searchRaw, 300);
  const toast = useToast();

  const [deleteExpense] = useDeleteExpenseMutation();

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const matchCat = filterCategory === "All" || e.category === filterCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        e.description.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [expenses, filterCategory, search]);

  async function handleDelete(id, description) {
    setDeletingId(id);
    try {
      await deleteExpense(id).unwrap();
      toast.success(`"${description}" deleted.`);
    } catch (err) {
      toast.error(err?.data?.error || "Failed to delete expense. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }

  if (isLoading) {
    return (
      <div className="card">
        <h2 className="card-title">Recent expenses</h2>
        <ul className="expense-list">
          {[1, 2, 3, 4].map((i) => <SkeletonExpenseItem key={i} />)}
        </ul>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <h2 className="card-title">Recent expenses</h2>
        <div className="error-banner" role="alert">
          {error?.data?.error || "Something went wrong, please retry in some time or connect with admin."}
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">
        Recent expenses
        {expenses.length > 0 && (
          <span className="expense-count">{expenses.length}</span>
        )}
      </h2>

      <div className="toolbar">
        <input
          type="search"
          className="search-input"
          placeholder="Search expenses…"
          value={searchRaw}
          onChange={(e) => setSearchRaw(e.target.value)}
          aria-label="Search expenses"
        />
        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon" aria-hidden="true">◎</div>
          <p>
            {expenses.length === 0
              ? "No expenses yet. Add your first one."
              : "No results match your search."}
          </p>
        </div>
      ) : (
        <ul className="expense-list" aria-label="Expense list">
          {filtered.map((e) => (
            <li
              key={e.id}
              className={`expense-item ${deletingId === e.id ? "expense-item-deleting" : ""}`}
            >
              <div className="expense-icon" aria-hidden="true">
                {CATEGORY_ICONS[e.category] || "📌"}
              </div>
              <div className="expense-body">
                <div className="expense-title">{e.description}</div>
                <div className="expense-meta">
                  {e.category} · {formatDate(e.date)}
                  {e.notes && <span className="expense-notes"> · {e.notes}</span>}
                </div>
              </div>
              <span className="expense-amount">{formatINR(Number(e.amount))}</span>
              <button
                type="button"
                className="btn-delete"
                onClick={() => handleDelete(e.id, e.description)}
                disabled={deletingId === e.id}
                aria-label={`Delete ${e.description}`}
                title="Delete"
              >
                {deletingId === e.id ? (
                  <span className="spinner spinner-small" aria-hidden="true" />
                ) : (
                  "✕"
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
