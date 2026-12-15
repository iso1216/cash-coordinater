import Link from "next/link";
import { notFound } from "next/navigation";
import { listOrderDetail } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSession();
  const { id } = await params;
  const checkoutId = Number(id);
  if (!Number.isInteger(checkoutId)) notFound();
  const rows = await listOrderDetail(checkoutId);
  if (rows.length === 0) notFound();
  const total = rows.reduce((sum, r) => sum + r.numOf * r.cost, 0);
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">注文詳細（会計ID: {checkoutId}）</h1>
      <p className="text-sm text-neutral-500">
        {rows[0].createdAt.toLocaleString("ja-JP")}
      </p>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-neutral-300 text-left">
            <th className="py-2">商品名</th>
            <th className="py-2 text-right">金額</th>
            <th className="py-2 text-right">個数</th>
            <th className="py-2 text-right">小計</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-neutral-200">
              <td className="py-2">{r.goodsName}</td>
              <td className="py-2 text-right">{r.cost.toLocaleString()}円</td>
              <td className="py-2 text-right">{r.numOf}</td>
              <td className="py-2 text-right">
                {(r.numOf * r.cost).toLocaleString()}円
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-right font-bold">合計: {total.toLocaleString()}円</p>
      <Link href="/orders" className="text-sm underline">
        注文一覧に戻る
      </Link>
    </div>
  );
}
