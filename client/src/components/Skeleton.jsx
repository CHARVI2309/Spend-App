/**
 * Skeleton loading components
 */

export function SkeletonCard({ lines = 3, className = "" }) {
  return (
    <div className={`card skeleton-card ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton-line"
          style={{ width: i === 0 ? "60%" : i === lines - 1 ? "40%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonExpenseItem() {
  return (
    <li className="expense-item skeleton-item" aria-hidden="true">
      <div className="skeleton-circle" />
      <div className="expense-body">
        <div className="skeleton-line" style={{ width: "50%" }} />
        <div className="skeleton-line" style={{ width: "30%", marginTop: "0.4rem" }} />
      </div>
      <div className="skeleton-line" style={{ width: "60px" }} />
    </li>
  );
}

export function SkeletonStats() {
  return (
    <div className="stats" aria-hidden="true">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="stat-card">
          <div className="skeleton-line" style={{ width: "50%", height: "12px" }} />
          <div className="skeleton-line" style={{ width: "70%", height: "28px", marginTop: "0.5rem" }} />
        </div>
      ))}
    </div>
  );
}
