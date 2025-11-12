import 'dotenv/config';
import type { Pool as PgPool } from 'pg';
import { Pool } from 'pg';
import mysql from 'mysql2/promise';
import logger from './logger';

const connectionString = process.env.DATABASE_URL;
const configuredClient = (process.env.DB_CLIENT || '').toLowerCase();
const isMySql = configuredClient ? configuredClient === 'mysql' : Boolean(connectionString?.startsWith('mysql'));

if (!connectionString) {
  logger.warn('DATABASE_URL is not set. Database access will fail until configured.');
}

let pgPool: PgPool | null = null;
let mysqlPool: mysql.Pool | null = null;

if (connectionString) {
  if (isMySql) {
    mysqlPool = mysql.createPool({
      uri: connectionString,
      waitForConnections: true,
      connectionLimit: 10,
    });
  } else {
    pgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }
}

const formatQuery = (text: string) => (isMySql ? text.replace(/\$\d+/g, '?') : text);

export const query = async <T = unknown>(text: string, params: unknown[] = []) => {
  if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
  }

  if (isMySql) {
    if (!mysqlPool) {
      throw new Error('MySQL pool is not initialized');
    }
    const formatted = formatQuery(text);
    const [rows] = await mysqlPool.query<mysql.RowDataPacket[]>(formatted, params);
    return rows as T[];
  }

  if (!pgPool) {
    throw new Error('PostgreSQL pool is not initialized');
  }
  const result = await pgPool.query<T>(text, params);
  return result.rows;
};

const postgresStatements = [
  'CREATE EXTENSION IF NOT EXISTS pgcrypto;',
  `CREATE TABLE IF NOT EXISTS budgets (
      id SERIAL PRIMARY KEY,
      user_id UUID DEFAULT gen_random_uuid(),
      category TEXT NOT NULL,
      allocated NUMERIC NOT NULL,
      actual NUMERIC DEFAULT 0,
      percentage NUMERIC DEFAULT 0,
      status TEXT DEFAULT 'pending',
      notes TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );`,
  `CREATE TABLE IF NOT EXISTS investments (
      id SERIAL PRIMARY KEY,
      user_id UUID DEFAULT gen_random_uuid(),
      ticker TEXT UNIQUE,
      quantity NUMERIC NOT NULL,
      avg_price NUMERIC NOT NULL,
      current_price NUMERIC NOT NULL,
      sector TEXT,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );`,
  `CREATE TABLE IF NOT EXISTS finance_scores (
      id SERIAL PRIMARY KEY,
      user_id UUID DEFAULT gen_random_uuid(),
      month TEXT NOT NULL,
      savings_ratio NUMERIC,
      investment_consistency NUMERIC,
      spend_stability NUMERIC,
      score NUMERIC,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );`,
  `CREATE TABLE IF NOT EXISTS goals (
      id SERIAL PRIMARY KEY,
      user_id UUID DEFAULT gen_random_uuid(),
      name TEXT NOT NULL,
      target_amount NUMERIC NOT NULL,
      deadline DATE,
      suggested_monthly NUMERIC,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );`,
  `CREATE TABLE IF NOT EXISTS journal_entries (
      id SERIAL PRIMARY KEY,
      user_id UUID DEFAULT gen_random_uuid(),
      mood TEXT,
      entry TEXT NOT NULL,
      sentiment NUMERIC,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );`,
];

const mysqlStatements = [
  `CREATE TABLE IF NOT EXISTS budgets (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id CHAR(36) DEFAULT (UUID()),
      category VARCHAR(255) NOT NULL,
      allocated DECIMAL(12,2) NOT NULL,
      actual DECIMAL(12,2) DEFAULT 0,
      percentage DECIMAL(5,2) DEFAULT 0,
      status VARCHAR(32) DEFAULT 'pending',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS investments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id CHAR(36) DEFAULT (UUID()),
      ticker VARCHAR(50) UNIQUE,
      quantity DECIMAL(14,4) NOT NULL,
      avg_price DECIMAL(12,2) NOT NULL,
      current_price DECIMAL(12,2) NOT NULL,
      sector VARCHAR(100),
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS finance_scores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id CHAR(36) DEFAULT (UUID()),
      month VARCHAR(20) NOT NULL,
      savings_ratio DECIMAL(5,2),
      investment_consistency DECIMAL(5,2),
      spend_stability DECIMAL(5,2),
      score DECIMAL(5,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS goals (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id CHAR(36) DEFAULT (UUID()),
      name VARCHAR(255) NOT NULL,
      target_amount DECIMAL(12,2) NOT NULL,
      deadline DATE,
      suggested_monthly DECIMAL(12,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,
  `CREATE TABLE IF NOT EXISTS journal_entries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id CHAR(36) DEFAULT (UUID()),
      mood VARCHAR(50),
      entry TEXT NOT NULL,
      sentiment DECIMAL(5,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;`,
];

export const initDb = async () => {
  try {
    if (!connectionString) {
      throw new Error('DATABASE_URL missing');
    }

    const statements = isMySql ? mysqlStatements : postgresStatements;

    for (const statement of statements) {
      if (isMySql) {
        await mysqlPool!.query(statement);
      } else {
        await pgPool!.query(statement);
      }
    }

    logger.info('Database schema ready');
  } catch (error) {
    logger.error('Database initialization failed', error as Error);
    throw error;
  }
};

interface DbError extends Error {
  code?: string;
}

export const isUniqueViolation = (error: unknown) => {
  if (!error || typeof error !== 'object') return false;
  const dbError = error as DbError;
  return isMySql ? dbError.code === 'ER_DUP_ENTRY' : dbError.code === '23505';
};

export { isMySql };
