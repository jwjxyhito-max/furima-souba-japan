import { NextResponse } from "next/server";
import { jstDate, readClicks } from "@/lib/clicks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// クリック集計の閲覧用API（カナ側の日別・対象別集計はここを見る）
// GET /api/clicks           … 全期間サマリ＋日別（byProduct / byPage 付き）
// GET /api/clicks?date=YYYY-MM-DD … その日だけ
// GET /api/clicks?recent=50 … 直近ログ件数を変更（既定50、最大200）
export async function GET(request: Request) {
  const url = new URL(request.url);
  const dateParam = url.searchParams.get("date");
  const recentParam = Number(url.searchParams.get("recent") ?? "50");
  const recentN = Number.isFinite(recentParam)
    ? Math.min(Math.max(recentParam, 0), 200)
    : 50;

  const data = await readClicks();
  const todayKey = jstDate(0);
  const yesterdayKey = jstDate(-1);

  const days = dateParam
    ? { [dateParam]: data.days[dateParam] ?? { total: 0, byProduct: {}, byPage: {} } }
    : data.days;

  // 対象別 全期間合計（多い順）
  const byProductTotal: Record<string, number> = {};
  for (const day of Object.values(data.days)) {
    for (const [id, n] of Object.entries(day.byProduct)) {
      byProductTotal[id] = (byProductTotal[id] ?? 0) + n;
    }
  }

  return NextResponse.json(
    {
      total: data.total,
      today: data.days[todayKey]?.total ?? 0,
      yesterday: data.days[yesterdayKey]?.total ?? 0,
      days,
      byProductTotal,
      recent: recentN > 0 ? data.recent.slice(-recentN).reverse() : [],
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
