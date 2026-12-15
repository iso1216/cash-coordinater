import { notFound } from "next/navigation";
import { updateGoods } from "@/lib/actions";
import { getGoods } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function EditGoodsPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await requireSession();
  const { id } = await params;
  const goodsId = Number(id);
  if (!Number.isInteger(goodsId)) notFound();
  const row = await getGoods(goodsId);
  if (!row) notFound();
  const query = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-xl font-bold">商品を編集</h1>
      {query.error && (
        <p className="text-sm text-red-600">入力を確認してください。</p>
      )}
      <form action={updateGoods.bind(null, goodsId)} className="space-y-3">
        <label className="block text-sm">
          商品名
          <input
            name="name"
            required
            maxLength={255}
            defaultValue={row.name}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          金額（円）
          <input
            name="cost"
            type="number"
            step={1}
            required
            defaultValue={row.cost}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded bg-neutral-900 px-3 py-2 text-white"
        >
          更新する
        </button>
      </form>
    </div>
  );
}
