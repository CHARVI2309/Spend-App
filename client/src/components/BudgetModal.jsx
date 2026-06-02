/**
 * BudgetModal — Set or update monthly budget
 */

import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeBudgetModal, selectBudgetModalOpen } from "../features/ui/uiSlice";
import { useGetBudgetQuery, useSetBudgetMutation, useClearBudgetMutation } from "../services/budgetApi";
import { useToast } from "../hooks/useToast";
import { formatINR } from "../utils/currency";

export default function BudgetModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectBudgetModalOpen);
  const { data: budget } = useGetBudgetQuery(undefined, { skip: !isOpen });
  const [setBudget, { isLoading: isSetting }] = useSetBudgetMutation();
  const [clearBudget, { isLoading: isClearing }] = useClearBudgetMutation();
  const toast = useToast();

  const [amount, setAmount] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setAmount(budget?.monthly_limit?.toString() || "");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, budget]);

  if (!isOpen) return null;

  async function handleSave(e) {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!val || val <= 0) {
      toast.error("Please enter a valid budget amount.");
      return;
    }
    try {
      await setBudget({ monthly_limit: val }).unwrap();
      toast.success(`Monthly budget set to ${formatINR(val)}.`);
      dispatch(closeBudgetModal());
    } catch (err) {
      toast.error(err?.data?.error || "Failed to save budget. Please try again.");
    }
  }

  async function handleClear() {
    try {
      await clearBudget().unwrap();
      toast.info("Monthly budget removed.");
      dispatch(closeBudgetModal());
    } catch (err) {
      toast.error(err?.data?.error || "Failed to clear budget.");
    }
  }

  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) dispatch(closeBudgetModal());
  }

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="budget-modal-title"
    >
      <div className="modal-card card">
        <h2 id="budget-modal-title" className="card-title">Set monthly budget</h2>
        <p className="modal-subtitle">
          Track how much you&apos;re spending against a monthly limit.
        </p>

        <form className="form" onSubmit={handleSave}>
          <div className="field">
            <label htmlFor="budget-amount">Monthly limit (₹)</label>
            <input
              ref={inputRef}
              id="budget-amount"
              type="number"
              min="1"
              step="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 50000"
              required
            />
          </div>

          <div className="modal-actions">
            <button
              type="submit"
              className="btn-primary"
              disabled={isSetting}
            >
              {isSetting ? "Saving…" : "Save budget"}
            </button>
            {budget && (
              <button
                type="button"
                className="btn-danger"
                onClick={handleClear}
                disabled={isClearing}
              >
                {isClearing ? "Removing…" : "Remove budget"}
              </button>
            )}
            <button
              type="button"
              className="btn-ghost"
              onClick={() => dispatch(closeBudgetModal())}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
