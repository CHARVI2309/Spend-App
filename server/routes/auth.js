import { Router } from "express";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { query } from "../config/db.js";
import { requireAuth, signToken } from "../middleware/auth.js";
import { validateSignup } from "../middleware/validate.js";
import { createError } from "../middleware/errorHandler.js";

const router = Router();

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, created_at: user.created_at };
}

// POST /api/auth/signup
router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const errors = validateSignup({ name, email, password });
    if (errors.length > 0) return next(createError(errors[0], 400, "VALIDATION_ERROR"));

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await query("SELECT id FROM users WHERE email = ?", [normalizedEmail]);
    if (existing.rows.length > 0) {
      return next(createError("An account with this email already exists.", 409, "EMAIL_EXISTS"));
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const id = uuidv4();
    const now = new Date().toISOString();

    await query(
      "INSERT INTO users (id, name, email, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
      [id, name.trim(), normalizedEmail, passwordHash, now, now]
    );

    const user = { id, name: name.trim(), email: normalizedEmail, created_at: now };
    const token = signToken(id);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email?.trim() || !password) {
      return next(createError("Email and password are required.", 400, "VALIDATION_ERROR"));
    }

    const normalizedEmail = email.trim().toLowerCase();
    const result = await query(
      "SELECT id, name, email, password_hash, created_at FROM users WHERE email = ?",
      [normalizedEmail]
    );

    const user = result.rows[0];
    const passwordMatch = user
      ? await bcrypt.compare(password, user.password_hash)
      : await bcrypt.compare(password, "$2a$10$invalidhashfortimingequalitycheck");

    if (!user || !passwordMatch) {
      return next(createError("Invalid email or password.", 401, "INVALID_CREDENTIALS"));
    }

    const token = signToken(user.id);
    res.json({ token, user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get("/me", requireAuth, async (req, res, next) => {
  try {
    const result = await query(
      "SELECT id, name, email, created_at FROM users WHERE id = ?",
      [req.userId]
    );
    if (!result.rows[0]) return next(createError("User not found.", 404, "USER_NOT_FOUND"));
    res.json({ user: publicUser(result.rows[0]) });
  } catch (err) {
    next(err);
  }
});

export default router;
