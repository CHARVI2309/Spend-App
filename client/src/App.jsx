/**
 * App — Root component
 * Handles auth check on startup and routes to auth or dashboard
 */

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "./features/auth/authSlice";
import { useGetMeQuery } from "./services/authApi";
import { useTheme } from "./hooks/useTheme";
import AuthPage from "./components/AuthPage";
import Dashboard from "./pages/Dashboard";
import ErrorBoundary from "./components/ErrorBoundary";
import ToastContainer from "./components/ToastContainer";

function AppContent() {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  // Apply theme on mount
  useTheme();

  // Attempt to restore session if token exists
  const { isLoading } = useGetMeQuery(undefined, {
    skip: !localStorage.getItem("spend-token"),
  });

  if (isLoading) {
    return (
      <div className="app-loading" role="status" aria-label="Loading">
        <div className="loading-spinner" aria-hidden="true" />
        <p className="loading-text">Loading…</p>
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <AuthPage />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
      <ToastContainer />
    </ErrorBoundary>
  );
}
