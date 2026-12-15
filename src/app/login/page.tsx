import Link from "next/link";
import { login } from "@/lib/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; registered?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-xl font-bold">ログイン</h1>
      {params.registered && (
        <p className="text-sm text-green-700">
          登録が完了しました。ログインしてください。
        </p>
      )}
      {params.error && (
        <p className="text-sm text-red-600">
          メールアドレスまたはパスワードが違います。
        </p>
      )}
      <form action={login} className="space-y-3">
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
          パスワード
          <input
            name="password"
            type="password"
            required
            className="mt-1 w-full rounded border border-neutral-300 px-3 py-2"
          />
        </label>
        <button
          type="submit"
          className="w-full rounded bg-neutral-900 px-3 py-2 text-white"
        >
          ログイン
        </button>
      </form>
      <p className="text-sm">
        アカウントがない場合は
        <Link href="/register" className="underline">
          新規登録
        </Link>
        してください。
      </p>
    </div>
  );
}
