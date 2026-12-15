"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth, signIn } from "./auth";
import { db, ensureDbReady } from "./db";
import { checkouts, goods, orderItems, spends, users } from "./db/schema";

async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  await ensureDbReady();
  return session.user;
}

// 旧版のバリデーション: name required|string|max:255、cost required|integer
const goodsSchema = z.object({
  name: z.string().trim().min(1).max(255),
  cost: z.coerce.number().int(),
});

export async function createGoods(formData: FormData) {
  await requireUser();
  const parsed = goodsSchema.safeParse({
    name: formData.get("name"),
    cost: formData.get("cost"),
  });
  if (!parsed.success) redirect("/goods/new?error=invalid");
  await db.insert(goods).values(parsed.data);
  revalidatePath("/goods");
  redirect("/goods");
}

export async function updateGoods(id: number, formData: FormData) {
  await requireUser();
  const parsed = goodsSchema.safeParse({
    name: formData.get("name"),
    cost: formData.get("cost"),
  });
  if (!parsed.success) redirect(`/goods/${id}/edit?error=invalid`);
  await db
    .update(goods)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(goods.id, id));
  revalidatePath("/goods");
  redirect("/goods");
}

// 旧版OrderController::store 相当:
// 商品ごとの個数（0は無視）が1つでもあれば会計（checkouts）を1行作り、
// 個数が入った商品分だけ注文明細を登録する。
export async function createOrder(formData: FormData) {
  await requireUser();
  const allGoods = await db.select({ id: goods.id }).from(goods);
  const items = allGoods
    .map((g) => ({
      goodsId: g.id,
      numOf: Number(formData.get(`num_${g.id}`) ?? 0),
    }))
    .filter((i) => Number.isInteger(i.numOf) && i.numOf > 0);
  if (items.length === 0) redirect("/orders/new?error=empty");
  const [checkout] = await db.insert(checkouts).values({}).returning({
    id: checkouts.id,
  });
  await db.insert(orderItems).values(
    items.map((i) => ({ ...i, checkoutId: checkout.id })),
  );
  revalidatePath("/orders");
  redirect("/orders");
}

// 旧版のバリデーション: user_name / name required|string|max:255、cost required|integer
const spendsSchema = z.object({
  userName: z.string().trim().min(1).max(255),
  name: z.string().trim().min(1).max(255),
  cost: z.coerce.number().int(),
});

export async function createSpends(formData: FormData) {
  await requireUser();
  const parsed = spendsSchema.safeParse({
    userName: formData.get("user_name"),
    name: formData.get("name"),
    cost: formData.get("cost"),
  });
  if (!parsed.success) redirect("/spends/new?error=invalid");
  await db.insert(spends).values(parsed.data);
  revalidatePath("/spends");
  redirect("/spends");
}

const registerSchema = z.object({
  name: z.string().trim().min(1).max(255),
  email: z.email(),
  password: z.string().min(8),
});

export async function register(formData: FormData) {
  await ensureDbReady();
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/register?error=invalid");
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, parsed.data.email))
    .limit(1);
  if (existing) redirect("/register?error=exists");
  await db.insert(users).values({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash: await bcrypt.hash(parsed.data.password, 10),
  });
  redirect("/login?registered=1");
}

export async function login(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    });
  } catch (error) {
    // signIn成功時のリダイレクト例外はそのまま投げる
    if (
      error instanceof Error &&
      "digest" in error &&
      String((error as { digest?: unknown }).digest).startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    redirect("/login?error=invalid");
  }
}
