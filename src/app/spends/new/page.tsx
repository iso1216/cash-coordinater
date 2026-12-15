import { createSpends } from "@/lib/actions";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

export default async function NewSpendsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireSession();
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-xl font-bold">支出を登録</h1>
      {params.error && (
        <p className="text-sm text-red-600">入力を確認してください。</p>
      )}
      <form action={createSpends} className="space-y-3">
        <label className="block text-sm">
          使用者
          <input
            name="user_name"
            required
            maxLength={255}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          名称
          <input
            name="name"
            required
            maxLength={255}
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
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded bg-neutral-900 px-3 py-2 text-white"
        >
          登録する
        </button>
      </form>
    </div>
  );
}
