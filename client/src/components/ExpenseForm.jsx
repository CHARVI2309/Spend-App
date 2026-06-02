/**
 * ExpenseForm — Add expense form using RTK Query mutation
 */

import { useState } from "react";
import { useAddExpenseMutation } from "../services/expensesApi";
import { useToast } from "../hooks/useToast";
import { todayISO } from "../utils/date";
import { InlineErrorBoundary } from "./ErrorBoundary";

const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"];

const CATEGORY_ICONS = {
  Food: "🍽", Transport: "🚗", Shopping: "🛍",
  Bills: "📄", Health: "💊", Entertainment: "🎬", Other: "📌",
};

function ExpenseFormInner() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(todayISO);
  const [notes, setNotes] = useState("");

  const [addExpense, { isLoading, error }] = useAddExpenseMutation();
  const toast = useToast();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addExpense({ description, amount: parseFloat(amount), category, date, notes: notes || undefined }).unwrap();
      setDescription("");
      setAmount("");
      setCategory("Food");
      setDate(todayISO());
      setNotes("");
      toast.success("Expense added successfully.");
    } catch {
      // Error displayed inline via RTK Query error state
    }
  }

  const errorMessage = error?.data?.error;

  return (
    <div className="card">
      <h2 className="card-title">Add expense</h2>

      {errorMessage && (
        <div className="error-banner" role="alert">
          {errorMessage}
        </div>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="description">Description</label>
          <input
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Coffee, groceries, electricity…"
            required
            maxLength={200}
            autoComplete="off"
          />
        </div>

        <div className="field">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="number"
            min="1"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_ICONS[c]} {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            max={todayISO()}
          />
        </div>

        <div className="field">
          <label htmlFor="notes">Notes <span className="field-optional">(optional)</span></label>
          <input
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add a note…"
            maxLength={500}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={isLoading}>
          {isLoading ? (
            <span className="btn-loading">
              <span className="spinner" aria-hidden="true" /> Adding…
            </span>
          ) : (
            "Add expense"
          )}
        </button>
      </form>
    </div>
  );
}

export default function ExpenseForm() {
  return (
    <InlineErrorBoundary>
      <ExpenseFormInner />
    </InlineErrorBoundary>
  );
}
