import { Router } from "express";
import { v4 as uuidv4 } from "uuid";
import { query } from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBudget } from "../middleware/validate.js";
import { createError } from "../middleware/errorHandler.js";

const router = Router();

// GET /api/budget
router.get("/", requireAuth, async (req, res, next) => {
  try {
    const result = await query(
      "SELECT id, monthly_limit, created_at, updated_at FROM budgets WHERE user_id = ?",
      [req.userId]
    );
    res.json(result.rows[0] || null);
  } catch (err) {
    next(err);
  }
});

// PUT /api/budget
router.put("/", requireAuth, async (req, res, next) => {
  try {
    const { monthly_limit } = req.body;
    const errors = validateBudget({ monthly_limit });
    if (errors.length > 0) return next(createError(errors[0], 400, "VALIDATION_ERROR"));

    const now = new Date().toISOString();
    const existing = await query("SELECT id FROM budgets WHERE user_id = ?", [req.userId]);

    if (existing.rows.length > 0) {
      await query(
        "UPDATE budgets SET monthly_limit=?, updated_at=? WHERE user_id=?",
        [Number(monthly_limit), now, req.userId]
      );
    } else {
      const id = uuidv4();
      await query(
        "INSERT INTO budgets (id, user_id, monthly_limit, created_at, updated_at) VALUES (?,?,?,?,?)",
        [id, req.userId, Number(monthly_limit), now, now]
      );
    }

    const result = await query(
      "SELECT id, monthly_limit, created_at, updated_at FROM budgets WHERE user_id=?",
      [req.userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/budget
router.delete("/", requireAuth, async (req, res, next) => {
  try {
    await query("DELETE FROM budgets WHERE user_id=?", [req.userId]);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
