/**
 * Input validation helpers
 */

/**
 * Validate expense fields
 */
export function validateExpense(body) {
  const { description, amount, category, date } = body;
  const errors = [];

  if (!description?.trim()) errors.push("Description is required.");
  if (description?.trim().length > 200) errors.push("Description must be 200 characters or less.");

  if (amount == null || amount === "") errors.push("Amount is required.");
  const parsed = Number(amount);
  if (Number.isNaN(parsed) || parsed <= 0) errors.push("Amount must be a positive number.");
  if (parsed > 10_000_000) errors.push("Amount is too large.");

  const VALID_CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"];
  if (!category) errors.push("Category is required.");
  if (category && !VALID_CATEGORIES.includes(category)) errors.push(`Category must be one of: ${VALID_CATEGORIES.join(", ")}.`);

  if (!date) errors.push("Date is required.");
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) errors.push("Date must be in YYYY-MM-DD format.");

  return errors;
}

/**
 * Validate auth signup fields
 */
export function validateSignup(body) {
  const { name, email, password } = body;
  const errors = [];

  if (!name?.trim()) errors.push("Name is required.");
  if (name?.trim().length > 100) errors.push("Name must be 100 characters or less.");

  if (!email?.trim()) errors.push("Email is required.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.push("Please enter a valid email address.");

  if (!password) errors.push("Password is required.");
  if (password && password.length < 6) errors.push("Password must be at least 6 characters.");
  if (password && password.length > 128) errors.push("Password is too long.");

  return errors;
}

/**
 * Validate budget
 */
export function validateBudget(body) {
  const { monthly_limit } = body;
  const errors = [];

  if (monthly_limit == null) errors.push("Monthly limit is required.");
  const parsed = Number(monthly_limit);
  if (Number.isNaN(parsed) || parsed <= 0) errors.push("Monthly limit must be a positive number.");
  if (parsed > 100_000_000) errors.push("Monthly limit is too large.");

  return errors;
}
