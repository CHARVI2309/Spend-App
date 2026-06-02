/**
 * MonthlyChart — SVG bar chart for monthly expense totals
 * Uses useExpenseStats hook for computed monthly data
 */

import { useMemo } from "react";
import { useExpenseStats } from "../hooks/useExpenseStats";
import { formatINR, formatINRCompact } from "../utils/currency";

const CHART_HEIGHT = 180;
const BAR_GAP = 12;
const PAD = { top: 16, right: 8, bottom: 36, left: 48 };

export default function MonthlyChart({ expenses }) {
  const { monthlyTotals: data } = useExpenseStats(expenses);

  const maxTotal = Math.max(...data.map((d) => d.total), 1);

  const barWidth = 40;
  const chartWidth =
    PAD.left + PAD.right + data.length * barWidth + (data.length - 1) * BAR_GAP;
  const innerHeight = CHART_HEIGHT - PAD.top - PAD.bottom;

  const yTicks = useMemo(() => {
    const steps = 4;
    return Array.from({ length: steps + 1 }, (_, i) => (maxTotal / steps) * i);
  }, [maxTotal]);

  return (
    <div className="card monthly-chart-card">
      <h2 className="card-title">Monthly expenses</h2>
      <p className="chart-subtitle">Last 6 months · amounts in ₹</p>

      {data.every((d) => d.total === 0) ? (
        <div className="chart-empty">
          <p>No expenses in the last 6 months yet.</p>
        </div>
      ) : (
        <div className="chart-wrap">
          <svg
            viewBox={`0 0 ${chartWidth} ${CHART_HEIGHT}`}
            className="monthly-chart-svg"
            role="img"
            aria-label="Bar chart of monthly expenses for the last six months"
          >
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
            </defs>

            {yTicks.map((tick) => {
              const y = PAD.top + innerHeight - (tick / maxTotal) * innerHeight;
              return (
                <g key={tick}>
                  <line
                    x1={PAD.left}
                    y1={y}
                    x2={chartWidth - PAD.right}
                    y2={y}
                    className="chart-grid-line"
                  />
                  <text
                    x={PAD.left - 8}
                    y={y + 4}
                    className="chart-axis-label"
                    textAnchor="end"
                  >
                    {formatINRCompact(tick)}
                  </text>
                </g>
              );
            })}

            {data.map((month, i) => {
              const barH = (month.total / maxTotal) * innerHeight;
              const x = PAD.left + i * (barWidth + BAR_GAP);
              const y = PAD.top + innerHeight - barH;

              return (
                <g key={month.key}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={Math.max(barH, month.total > 0 ? 4 : 0)}
                    rx={6}
                    className="chart-bar"
                  >
                    <title>
                      {month.label} {month.year}: {formatINR(month.total)}
                    </title>
                  </rect>
                  {month.total > 0 && (
                    <text
                      x={x + barWidth / 2}
                      y={y - 6}
                      className="chart-bar-value"
                      textAnchor="middle"
                    >
                      {formatINRCompact(month.total)}
                    </text>
                  )}
                  <text
                    x={x + barWidth / 2}
                    y={CHART_HEIGHT - 10}
                    className="chart-month-label"
                    textAnchor="middle"
                  >
                    {month.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}
