/**
 * Dashboard — Main app page after authentication
 * Uses RTK Query for data fetching with automatic cache management
 */

import { useDispatch } from "react-redux";
import { useAuth } from "../hooks/useAuth";
import { useGetExpensesQuery } from "../services/expensesApi";
import { useGetBudgetQuery } from "../services/budgetApi";
import { openBudgetModal } from "../features/ui/uiSlice";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import MonthlyChart from "../components/MonthlyChart";
import Stats from "../components/Stats";
import BudgetModal from "../components/BudgetModal";
import ThemePicker from "../components/ThemePicker";
import { SkeletonStats } from "../components/Skeleton";
import { InlineErrorBoundary } from "../components/ErrorBoundary";

export default function Dashboard() {
  const { user, logout, justSignedUp, dismissWelcomeBanner } = useAuth();
  const dispatch = useDispatch();

  const { data: expenses = [], isLoading, error } = useGetExpensesQuery();
  const { data: budget } = useGetBudgetQuery();

  const welcomeText = justSignedUp
    ? `Welcome to Spend, ${user?.name}! Your account is ready.`
    : `Welcome back, ${user?.name}!`;

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div>
          <h1 className="logo">
            Spend<span>.</span>
          </h1>
          <p className="welcome-banner">{welcomeText}</p>
          <p className="tagline">Track spending. Stay minimal.</p>
        </div>
        <div className="header-actions">
          <ThemePicker />
          <button
            type="button"
            className="btn-budget"
            onClick={() => dispatch(openBudgetModal())}
            title="Set monthly budget"
          >
            💰 Budget
          </button>
          <button type="button" className="btn-logout" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      {/* Welcome Toast */}
      {justSignedUp && (
        <div className="welcome-toast" role="status" aria-live="polite">
          <span>🎉 You&apos;re all set! Start by adding your first expense below.</span>
          <button
            type="button"
            className="toast-dismiss"
            onClick={dismissWelcomeBanner}
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}

      {/* Stats & Chart */}
      <InlineErrorBoundary>
        {isLoading ? (
          <SkeletonStats />
        ) : error ? (
          <div className="error-banner" role="alert">
            {error?.data?.error || "Something went wrong, please retry in some time or connect with admin."}
          </div>
        ) : (
          <Stats expenses={expenses} budget={budget} />
        )}
      </InlineErrorBoundary>

      <InlineErrorBoundary>
        <MonthlyChart expenses={expenses} />
      </InlineErrorBoundary>

      {/* Form & List */}
      <div className="layout">
        <ExpenseForm />
        <ExpenseList expenses={expenses} isLoading={isLoading} error={error} />
      </div>

      {/* Budget Modal */}
      <BudgetModal />
    </div>
  );
}
