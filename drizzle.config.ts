import { defineConfig } from "drizzle-kit";

// Neon等の本番PostgreSQLへスキーマを反映するときに使う（DATABASE_URL必須）。
// ローカル開発（PGlite）ではアプリ起動時にテーブルが自動作成されるため不要。
export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});
