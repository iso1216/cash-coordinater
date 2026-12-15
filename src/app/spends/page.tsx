import Link from "next/link";
import { listSpends } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function SpendsPage() {
  await requireSession();
  const { rows, total } = await listSpends();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">支出一覧</h1>
        <Link href="/spends/new" className="underline">
          支出を登録
        </Link>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-neutral-500">支出はまだありません。</p>
      ) : (
        <>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-300 text-left">
                <th className="py-2">使用者</th>
                <th className="py-2">名称</th>
                <th className="py-2 text-right">金額</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-neutral-200">
                  <td className="py-2">{r.userName}</td>
                  <td className="py-2">{r.name}</td>
                  <td className="py-2 text-right">
                    {r.cost.toLocaleString()}円
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-right font-bold">
            合計: {total.toLocaleString()}円
          </p>
        </>
      )}
    </div>
  );
}
