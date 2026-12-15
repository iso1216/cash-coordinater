import { listCheckoutTotals } from "@/lib/queries";
import { requireSession } from "@/lib/require-session";

export const dynamic = "force-dynamic";

// 旧版OrderController::confirm 相当: 会計を日ごとに集計する。
export default async function OrdersConfirmPage() {
  await requireSession();
  const rows = await listCheckoutTotals();
  const byDay = new Map<string, number>();
  for (const r of rows) {
    const day = r.createdAt.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    byDay.set(day, (byDay.get(day) ?? 0) + r.total);
  }
  const days = [...byDay.entries()];
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">日別集計</h1>
      {days.length === 0 ? (
        <p className="text-sm text-neutral-500">注文はまだありません。</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-300 text-left">
              <th className="py-2">日付</th>
              <th className="py-2 text-right">合計</th>
            </tr>
          </thead>
          <tbody>
            {days.map(([day, total]) => (
              <tr key={day} className="border-b border-neutral-200">
                <td className="py-2">{day}</td>
                <td className="py-2 text-right">{total.toLocaleString()}円</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
