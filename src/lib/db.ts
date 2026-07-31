import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "firm.db");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const globalForDb = globalThis as unknown as {
  __firmDb?: Database.Database;
};

export const db = globalForDb.__firmDb ?? new Database(dbPath);

if (process.env.NODE_ENV !== "production") {
  globalForDb.__firmDb = db;
}

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
