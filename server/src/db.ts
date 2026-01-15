import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';

let db: Database;

export const initDb = async () => {
  if (db) return db;

  db = await open({
    filename: ':memory:', // In-memory for Vercel/Serverless
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      name TEXT,
      isVerified INTEGER DEFAULT 0,
      joinedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS items (
      id TEXT PRIMARY KEY,
      sellerId TEXT,
      title TEXT,
      description TEXT,
      price INTEGER,
      category TEXT,
      condition TEXT,
      images TEXT, -- JSON string
      status TEXT,
      createdAt TEXT,
      FOREIGN KEY(sellerId) REFERENCES users(id)
    );
  `);

  console.log('Database initialized');
  return db;
};

export const getDb = () => {
  if (!db) throw new Error('Database not initialized');
  return db;
};
