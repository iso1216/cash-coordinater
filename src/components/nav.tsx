import Link from "next/link";
import { auth, signOut } from "@/lib/auth";

export async function Nav() {
  const session = await auth();
  return (
    <header className="border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-4 px-4 py-3 text-sm">
        <Link href="/" className="font-bold">
          会計管理アプリ
        </Link>
        {session?.user ? (
          <>
            <Link href="/goods">商品</Link>
            <Link href="/orders">注文</Link>
            <Link href="/orders/confirm">日別集計</Link>
            <Link href="/spends">支出</Link>
            <span className="ml-auto text-neutral-500">
              {session.user.name ?? session.user.email}
            </span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <button type="submit" className="underline">
                ログアウト
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="ml-auto">
              ログイン
            </Link>
            <Link href="/register">新規登録</Link>
          </>
        )}
      </nav>
    </header>
  );
}
