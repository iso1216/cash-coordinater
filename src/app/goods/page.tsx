import Link from "next/link";
import { listGoods } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function GoodsPage() {
  await requireSession();
  const rows = await listGoods();
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">商品一覧</h1>
        <Link href="/goods/new" className="underline">
          商品を登録
        </Link>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-neutral-500">商品はまだありません。</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-300 text-left">
              <th className="py-2">商品名</th>
              <th className="py-2 text-right">金額</th>
              <th className="py-2" />
            </tr>
          </thead>
          <tbody>
            {rows.map((g) => (
              <tr key={g.id} className="border-b border-neutral-200">
                <td className="py-2">{g.name}</td>
                <td className="py-2 text-right">
                  {g.cost.toLocaleString()}円
                </td>
                <td className="py-2 text-right">
                  <Link href={`/goods/${g.id}/edit`} className="underline">
                    編集
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
