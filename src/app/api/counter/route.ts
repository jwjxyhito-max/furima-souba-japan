import { get, put } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BLOB_PATH = "counter/counts.json";
const KEEP_DAYS = 62;

type CountsData = {
  total: number;
  days: Record<string, number>;
};

const BOT_UA =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|whatsapp|telegram|discord|skype|linkedinbot|twitterbot|yandex|baidu|duckduckbot|sogou|exabot|ia_archiver|curl|wget|python|go-http|okhttp|headless|phantom|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake|vercelbot|semrush|ahrefs|mj12|dotbot/i;

function jstDate(offsetDays = 0): string {
  const now = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

async function readCounts(): Promise<CountsData> {
  try {
    const result = await get(BLOB_PATH, { access: "private" });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return { total: 0, days: {} };
    }
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text) as CountsData;
    return {
      total: typeof parsed.total === "number" ? parsed.total : 0,
      days: parsed.days && typeof parsed.days === "object" ? parsed.days : {},
    };
  } catch {
    return { total: 0, days: {} };
  }
}

async function writeCounts(data: CountsData): Promise<void> {
  // 古い日別キーを間引く（累計は total に保持）
  const keys = Object.keys(data.days).sort();
  while (keys.length > KEEP_DAYS) {
    const old = keys.shift();
    if (old) delete data.days[old];
  }
  await put(BLOB_PATH, JSON.stringify(data), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}

function summarize(data: CountsData) {
  const todayKey = jstDate(0);
  const yesterdayKey = jstDate(-1);
  return {
    today: data.days[todayKey] ?? 0,
    yesterday: data.days[yesterdayKey] ?? 0,
    total: data.total,
  };
}

export async function GET() {
  const data = await readCounts();
  return NextResponse.json(summarize(data), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  // 機械的なアクセスは数えない（表示だけ返す）
  if (!ua || BOT_UA.test(ua)) {
    const data = await readCounts();
    return NextResponse.json(summarize(data), {
      headers: { "Cache-Control": "no-store" },
    });
  }

  const data = await readCounts();
  const todayKey = jstDate(0);
  data.days[todayKey] = (data.days[todayKey] ?? 0) + 1;
  data.total += 1;
  try {
    await writeCounts(data);
  } catch {
    // 保存に失敗しても表示は壊さない
  }
  return NextResponse.json(summarize(data), {
    headers: { "Cache-Control": "no-store" },
  });
}
