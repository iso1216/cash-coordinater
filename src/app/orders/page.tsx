import Link from "next/link";
import { listCheckoutTotals } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  await requireSession();
  const rows = await listCheckoutTotals();
  const grandTotal = rows.reduce((sum, r) => sum + r.total, 0);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">注文一覧</h1>
        <Link href="/orders/new" className="underline">
          注文を登録
        </Link>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-neutral-500">注文はまだありません。</p>
      ) : (
        <>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-300 text-left">
                <th className="py-2">会計ID</th>
                <th className="py-2">日時</th>
                <th className="py-2 text-right">合計</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.checkoutId} className="border-b border-neutral-200">
                  <td className="py-2">{r.checkoutId}</td>
                  <td className="py-2">
                    {r.createdAt.toLocaleString("ja-JP")}
                  </td>
                  <td className="py-2 text-right">
                    {r.total.toLocaleString()}円
                  </td>
                  <td className="py-2 text-right">
                    <Link
                      href={`/orders/${r.checkoutId}`}
                      className="underline"
                    >
                      詳細
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-right font-bold">
            総合計: {grandTotal.toLocaleString()}円
          </p>
        </>
      )}
    </div>
  );
}
