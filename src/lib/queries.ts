import { asc, desc, eq, sql } from "drizzle-orm";
import { db, ensureDbReady } from "./db";
import { checkouts, goods, orderItems, spends } from "./db/schema";

export async function listGoods() {
  await ensureDbReady();
  return db.select().from(goods).orderBy(asc(goods.id));
}

export async function getGoods(id: number) {
  await ensureDbReady();
  const [row] = await db.select().from(goods).where(eq(goods.id, id)).limit(1);
  return row ?? null;
}

// 旧版OrderController::index / confirm 相当:
// 会計（checkout）ごとに sum(num_of * cost) を集計する。
export async function listCheckoutTotals() {
  await ensureDbReady();
  return db
    .select({
      checkoutId: checkouts.id,
      createdAt: checkouts.createdAt,
      total: sql<number>`coalesce(sum(${orderItems.numOf} * ${goods.cost}), 0)::int`,
    })
    .from(checkouts)
    .leftJoin(orderItems, eq(orderItems.checkoutId, checkouts.id))
    .leftJoin(goods, eq(goods.id, orderItems.goodsId))
    .groupBy(checkouts.id, checkouts.createdAt)
    .orderBy(desc(checkouts.id));
}

// 旧版OrderController::detail 相当
export async function listOrderDetail(checkoutId: number) {
  await ensureDbReady();
  return db
    .select({
      id: orderItems.id,
      numOf: orderItems.numOf,
      goodsName: goods.name,
      cost: goods.cost,
      createdAt: checkouts.createdAt,
    })
    .from(orderItems)
    .innerJoin(goods, eq(goods.id, orderItems.goodsId))
    .innerJoin(checkouts, eq(checkouts.id, orderItems.checkoutId))
    .where(eq(orderItems.checkoutId, checkoutId))
    .orderBy(asc(orderItems.id));
}

export async function listSpends() {
  await ensureDbReady();
  const rows = await db.select().from(spends).orderBy(asc(spends.id));
  const total = rows.reduce((sum, r) => sum + r.cost, 0);
  return { rows, total };
}
