/**
 * Database configuration
 * Uses SQLite locally (no setup needed) with automatic schema creation.
 * To switch to PostgreSQL/Supabase later, set DATABASE_URL in .env
 */

import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "..", "data", "spend.db");

// Open (or create) the SQLite database file
let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initSchema();
  }
  return db;
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      email       TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id          TEXT PRIMARY KEY,
      user_id     TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      description TEXT NOT NULL,
      amount      REAL NOT NULL CHECK (amount > 0),
      category    TEXT NOT NULL,
      date        TEXT NOT NULL,
      notes       TEXT,
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_expenses_user_id ON expenses(user_id);
    CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);

    CREATE TABLE IF NOT EXISTS budgets (
      id            TEXT PRIMARY KEY,
      user_id       TEXT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      monthly_limit REAL NOT NULL CHECK (monthly_limit > 0),
      created_at    TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

/**
 * Run a query — mimics the pg interface so routes need zero changes.
 * For SELECT returns { rows: [...] }
 * For INSERT/UPDATE/DELETE returns { rows: [...], rowCount: n }
 */
export function query(sql, params = []) {
  const database = getDb();

  // Translate $1, $2 ... placeholders to ? for SQLite
  const translated = sql.replace(/\$\d+/g, "?");

  try {
    const stmt = database.prepare(translated);
    const isSelect = translated.trim().toUpperCase().startsWith("SELECT");

    if (isSelect) {
      const rows = stmt.all(...params);
      return Promise.resolve({ rows, rowCount: rows.length });
    } else {
      const info = stmt.run(...params);
      // For RETURNING clauses, re-fetch the row
      const returningMatch = translated.match(/RETURNING\s+([\s\S]+)$/i);
      if (returningMatch) {
        // Extract the id from params or last insert
        const lastId = info.lastInsertRowid;
        // Try to find the row we just inserted/updated
        const tableName = translated.match(/(?:INTO|UPDATE|FROM)\s+(\w+)/i)?.[1];
        if (tableName) {
          const row = database.prepare(`SELECT * FROM ${tableName} WHERE rowid = ?`).get(lastId);
          return Promise.resolve({ rows: row ? [row] : [], rowCount: info.changes });
        }
      }
      return Promise.resolve({ rows: [], rowCount: info.changes });
    }
  } catch (err) {
    return Promise.reject(err);
  }
}

export async function testConnection() {
  try {
    getDb();
    console.log("[DB] SQLite database ready at:", DB_PATH);
    return true;
  } catch (err) {
    console.error("[DB] SQLite error:", err.message);
    return false;
  }
}

export default { query, testConnection };
