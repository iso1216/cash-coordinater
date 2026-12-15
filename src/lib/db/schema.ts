import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

// 旧Laravel版のテーブル対応:
//   users  -> users（再登録前提。パスワードハッシュは引き継がない）
//   goods  -> goods（name / cost）
//   cash   -> checkouts（注文のまとまり。旧版では会計1回分を表す行）
//   order  -> order_items（num_of / goods_id / cash_id）
//   spends -> spends（user_name / name / cost）
// Post機能と未完成だったCash画面は移植しない。

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const goods = pgTable("goods", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  cost: integer("cost").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const checkouts = pgTable("checkouts", {
  id: serial("id").primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  numOf: integer("num_of").notNull(),
  goodsId: integer("goods_id")
    .notNull()
    .references(() => goods.id),
  checkoutId: integer("checkout_id")
    .notNull()
    .references(() => checkouts.id),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const spends = pgTable("spends", {
  id: serial("id").primaryKey(),
  userName: text("user_name").notNull(),
  name: text("name").notNull(),
  cost: integer("cost").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
