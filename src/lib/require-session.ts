import { redirect } from "next/navigation";
import { auth } from "./auth";

// 旧版は goods / order / spends とも auth ミドルウェア配下（ログイン必須）。
// データの本人絞り込みは旧版になかったため、共有データとして扱う。
export async function requireSession() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session.user;
}
