import { mkdirSync } from "node:fs";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import * as schema from "./schema";

// DATABASE_URL があれば Neon PostgreSQL、なければローカルの組み込み
// PostgreSQL（PGlite、.data/pglite に保存）を使う。
// 公開時は Neon の接続文字列を DATABASE_URL に設定するだけで切り替わる。

type Db = ReturnType<typeof drizzlePglite<typeof schema>>;

const globalForDb = globalThis as unknown as {
  __cashDb?: Db;
  __cashDbReady?: Promise<void>;
};

function createDb(): Db {
  const url = process.env.DATABASE_URL;
  if (url) {
    return drizzleNeon(neon(url), { schema }) as unknown as Db;
  }
  mkdirSync(".data", { recursive: true });
  const client = new PGlite(".data/pglite");
  return drizzlePglite(client, { schema });
}

export const db: Db = globalForDb.__cashDb ?? createDb();
globalForDb.__cashDb = db;

// ローカル（PGlite）のときだけ、テーブルが無ければ作成する。
// Neon側は `npm run db:push` でスキーマを反映する運用（README参照）。
export function ensureDbReady(): Promise<void> {
  if (process.env.DATABASE_URL) return Promise.resolve();
  globalForDb.__cashDbReady ??= (async () => {
    const client = (db as unknown as { $client: PGlite }).$client;
    await client.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id serial PRIMARY KEY,
        name text NOT NULL,
        email text NOT NULL UNIQUE,
        password_hash text NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE IF NOT EXISTS goods (
        id serial PRIMARY KEY,
        name text NOT NULL,
        cost integer NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE IF NOT EXISTS checkouts (
        id serial PRIMARY KEY,
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE IF NOT EXISTS order_items (
        id serial PRIMARY KEY,
        num_of integer NOT NULL,
        goods_id integer NOT NULL REFERENCES goods(id),
        checkout_id integer NOT NULL REFERENCES checkouts(id),
        created_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE TABLE IF NOT EXISTS spends (
        id serial PRIMARY KEY,
        user_name text NOT NULL,
        name text NOT NULL,
        cost integer NOT NULL,
        created_at timestamptz NOT NULL DEFAULT now()
      );
    `);
  })();
  return globalForDb.__cashDbReady;
}
