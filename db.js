const Database = require("better-sqlite3");

const db = new Database("links.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS links (
    code TEXT UNIQUE NOT NULL,
    url TEXT NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    last_clicked TEXT
  )
`).run();

console.log("SQLite database connected!");

module.exports = db;