import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { query } from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";
import { validateExpense } from "../middleware/validate.js";
import { createError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/expenses
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const { category, search, from, to } = req.query;

    let sql = `SELECT id, description, amount, category, date, notes, created_at, updated_at
               FROM expenses WHERE user_id = ?`;
    const params = [req.userId];

    if (category && category !== "All") {
      sql += " AND category = ?";
      params.push(category);
    }
    if (search) {
      sql += " AND (description LIKE ? OR category LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }
    if (from) { sql += " AND date >= ?"; params.push(from); }
    if (to)   { sql += " AND date <= ?"; params.push(to); }

    sql += " ORDER BY date DESC, created_at DESC LIMIT 500";

    const result = await query(sql, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// POST /api/expenses
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const { description, amount, category, date, notes } = req.body;
    const errors = validateExpense({ description, amount, category, date });
    if (errors.length > 0) return next(createError(errors[0], 400, "VALIDATION_ERROR"));

    const id = uuidv4();
    const now = new Date().toISOString();
    const amt = Number(amount);

    await query(
      `INSERT INTO expenses (id, user_id, description, amount, category, date, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, req.userId, description.trim(), amt, category, date, notes?.trim() || null, now, now]
    );

    res.status(201).json({ id, description: description.trim(), amount: amt, category, date, notes: notes?.trim() || null, created_at: now, updated_at: now });
  } catch (err) {
    next(err);
  }
});

// PUT /api/expenses/:id
router.put("/:id", requireAuth, async (req, res, next) => {
  try {
    const { description, amount, category, date, notes } = req.body;
    const errors = validateExpense({ description, amount, category, date });
    if (errors.length > 0) return next(createError(errors[0], 400, "VALIDATION_ERROR"));

    const now = new Date().toISOString();
    const result = await query(
      `UPDATE expenses SET description=?, amount=?, category=?, date=?, notes=?, updated_at=?
       WHERE id=? AND user_id=?`,
      [description.trim(), Number(amount), category, date, notes?.trim() || null, now, req.params.id, req.userId]
    );

    if (result.rowCount === 0) return next(createError("Expense not found.", 404, "NOT_FOUND"));

    const updated = await query("SELECT * FROM expenses WHERE id=?", [req.params.id]);
    res.json(updated.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/expenses/:id
router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const result = await query(
      "DELETE FROM expenses WHERE id=? AND user_id=?",
      [req.params.id, req.userId]
    );
    if (result.rowCount === 0) return next(createError("Expense not found.", 404, "NOT_FOUND"));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
