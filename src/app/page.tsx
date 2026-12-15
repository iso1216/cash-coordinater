import Link from "next/link";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await auth();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">会計管理アプリ</h1>
      <p>商品を追加し、注文・支出の管理が行えるアプリケーションです。</p>
      {session?.user ? (
        <ul className="list-inside list-disc space-y-1">
          <li>
            <Link href="/goods" className="underline">
              商品一覧・登録・編集
            </Link>
          </li>
          <li>
            <Link href="/orders" className="underline">
              注文一覧・登録
            </Link>
          </li>
          <li>
            <Link href="/orders/confirm" className="underline">
              日別集計
            </Link>
          </li>
          <li>
            <Link href="/spends" className="underline">
              支出一覧・登録
            </Link>
          </li>
        </ul>
      ) : (
        <p>
          利用するには
          <Link href="/login" className="underline">
            ログイン
          </Link>
          してください。アカウントがない場合は
          <Link href="/register" className="underline">
            新規登録
          </Link>
          できます。
        </p>
      )}
    </div>
  );
}
