import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'osint.db');
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS searches (
    id TEXT PRIMARY KEY,
    entity TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    summary TEXT
  );

  CREATE TABLE IF NOT EXISTS records (
    id TEXT PRIMARY KEY,
    searchId TEXT NOT NULL,
    title TEXT,
    url TEXT,
    source TEXT,
    type TEXT,
    description TEXT,
    confidence REAL,
    riskScore REAL,
    timestamp DATETIME,
    raw TEXT,
    FOREIGN KEY (searchId) REFERENCES searches(id)
  );
`);

export default db;
