import Link from "next/link";
import { createOrder } from "@/lib/actions";
import { listGoods } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function NewOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireSession();
  const params = await searchParams;
  const rows = await listGoods();
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">注文を登録</h1>
      {params.error === "empty" && (
        <p className="text-sm text-red-600">
          個数が1つ以上入った商品が必要です。
        </p>
      )}
      {rows.length === 0 ? (
        <p className="text-sm">
          先に
          <Link href="/goods/new" className="underline">
            商品を登録
          </Link>
          してください。
        </p>
      ) : (
        <form action={createOrder} className="space-y-3">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-300 text-left">
                <th className="py-2">商品名</th>
                <th className="py-2 text-right">金額</th>
                <th className="py-2 text-right">個数</th>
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
                    <input
                      name={`num_${g.id}`}
                      type="number"
                      min={0}
                      step={1}
                      defaultValue={0}
                      className="w-20 rounded border border-neutral-300 px-2 py-1 text-right"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button
            type="submit"
            className="rounded bg-neutral-900 px-4 py-2 text-white"
          >
            注文を登録する
          </button>
        </form>
      )}
    </div>
  );
}
