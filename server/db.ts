import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve(process.cwd(), 'server', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'adoreit.db');
export const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    front TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS saas_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('receita', 'assinatura', 'despesa')),
    amount REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'confirmado',
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Seed initial SaaS demo data if empty
const countRow = db.prepare('SELECT COUNT(*) as total FROM saas_transactions').get() as { total: number };
if (countRow.total === 0) {
  const insert = db.prepare(
    'INSERT INTO saas_transactions (title, category, type, amount, status) VALUES (?, ?, ?, ?, ?)'
  );
  insert.run('Assinatura Plano Pro — Studio Alpha', 'SaaS Recorrente', 'assinatura', 297.0, 'confirmado');
  insert.run('Venda PDV #1042 — Loja Centro', 'Vendas', 'receita', 1480.0, 'confirmado');
  insert.run('Assinatura Plano Growth — Café & Co.', 'SaaS Recorrente', 'assinatura', 497.0, 'confirmado');
  insert.run('Infraestrutura Cloud & Backups', 'Operação', 'despesa', 320.0, 'confirmado');
  insert.run('Venda PDV #1043 — TechSupply', 'Vendas', 'receita', 2150.0, 'confirmado');
}
