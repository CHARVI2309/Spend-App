/**
 * Currency formatting utilities (Indian Rupees)
 */

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const inrCompact = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatINR(amount) {
  return inrFormatter.format(amount);
}

export function formatINRCompact(amount) {
  if (amount === 0) return "₹0";
  if (amount < 1000) return formatINR(amount);
  return inrCompact.format(amount);
}
