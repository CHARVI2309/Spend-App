/**
 * Spend App — Express Server
 * Entry point: sets up middleware, routes, and error handling
 */

import "dotenv/config";
import express from "express";
import cors from "cors";
import { testConnection } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import expenseRoutes from "./routes/expenses.js";
import budgetRoutes from "./routes/budget.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const PORT = process.env.PORT || 5000;
const app = express();

// ─── Core Middleware ───────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true,
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Request logging in development
if (process.env.NODE_ENV === "development") {
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });
}

// ─── Routes ───────────────────────────────────────────────────────────────
app.get("/api/health", async (_req, res) => {
  const dbOk = await testConnection().catch(() => false);
  res.json({
    ok: true,
    db: dbOk,
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV,
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budget", budgetRoutes);

// ─── Error Handling ────────────────────────────────────────────────────────
// Must come AFTER routes
app.use(notFound);
app.use(errorHandler);

// ─── Start Server ──────────────────────────────────────────────────────────
async function start() {
  // Test DB connection on startup
  const dbConnected = await testConnection();

  if (!dbConnected) {
    console.warn(
      "\n⚠️  WARNING: Could not connect to PostgreSQL database.\n" +
      "   Make sure DATABASE_URL is set in server/.env\n" +
      "   See server/.env.example for setup instructions.\n"
    );
  }

  app.listen(PORT, () => {
    console.log(`\n🚀 Spend API running on http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`   DB: ${dbConnected ? "✅ Connected" : "❌ Not connected"}\n`);
  });
}

start().catch((err) => {
  console.error("[SERVER] Failed to start:", err.message);
  process.exit(1);
});
