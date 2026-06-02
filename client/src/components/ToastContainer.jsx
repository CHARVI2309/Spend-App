/**
 * ToastContainer — Displays toast notifications from Redux state
 */

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectToasts, removeToast } from "../features/ui/uiSlice";

function Toast({ id, message, type, duration }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => dispatch(removeToast(id)), duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, dispatch]);

  return (
    <div
      className={`toast toast-${type}`}
      role="alert"
      aria-live="polite"
    >
      <span className="toast-icon">
        {type === "success" && "✓"}
        {type === "error" && "✕"}
        {type === "warning" && "⚠"}
        {type === "info" && "ℹ"}
      </span>
      <span className="toast-message">{message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={() => dispatch(removeToast(id))}
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useSelector(selectToasts);

  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="region" aria-label="Notifications">
      {toasts.map((t) => (
        <Toast key={t.id} {...t} />
      ))}
    </div>
  );
}
