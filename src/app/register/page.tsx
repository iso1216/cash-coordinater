import Link from "next/link";
import { register } from "@/lib/actions";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-xl font-bold">新規登録</h1>
      {params.error === "exists" && (
        <p className="text-sm text-red-600">
          そのメールアドレスは既に登録されています。
        </p>
      )}
      {params.error === "invalid" && (
        <p className="text-sm text-red-600">
          入力を確認してください（パスワードは8文字以上）。
        </p>
      )}
      <form action={register} className="space-y-3">
        <label className="block text-sm">
          名前
          <input
            name="name"
            required
            maxLength={255}
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          メールアドレス
          <input
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          パスワード（8文字以上）
          <input
            name="password"
            type="password"
            required
            minLength={8}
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
      <p className="text-sm">
        既にアカウントがある場合は
        <Link href="/login" className="underline">
          ログイン
        </Link>
        してください。
      </p>
    </div>
  );
}
