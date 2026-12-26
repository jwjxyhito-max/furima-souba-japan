import { get, put } from "@vercel/blob";

// アンバサダーリンクのクリック記録。アクセスカウンター（counter/）とは
// 別の名前空間 clicks/ で Vercel Blob（private）に集計＋直近ログを保存し、
// Vercelのステートレス環境でも永続化する。
export const CLICKS_BLOB_PATH = "clicks/data.json";
const KEEP_DAYS = 365;
const RECENT_CAP = 1000;

export type ClickDay = {
  total: number;
  byProduct: Record<string, number>;
  byPage: Record<string, number>;
};

export type ClickRecord = {
  ts: string; // ISO (UTC)
  date: string; // JST YYYY-MM-DD
  id: string; // 商品ID（商品ページ型）または検索キーワード（/osusume）
  page: string; // 遷移元ページのパス
};

export type ClicksData = {
  total: number;
  days: Record<string, ClickDay>;
  recent: ClickRecord[];
};

export const BOT_UA =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|pinterest|whatsapp|telegram|discord|skype|linkedinbot|twitterbot|yandex|baidu|duckduckbot|sogou|exabot|ia_archiver|curl|wget|python|go-http|okhttp|headless|phantom|lighthouse|pagespeed|gtmetrix|pingdom|uptimerobot|statuscake|vercelbot|semrush|ahrefs|mj12|dotbot/i;

export function jstDate(offsetDays = 0): string {
  const now = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function emptyClicks(): ClicksData {
  return { total: 0, days: {}, recent: [] };
}

export async function readClicks(): Promise<ClicksData> {
  try {
    const result = await get(CLICKS_BLOB_PATH, { access: "private" });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return emptyClicks();
    }
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text) as Partial<ClicksData>;
    return {
      total: typeof parsed.total === "number" ? parsed.total : 0,
      days:
        parsed.days && typeof parsed.days === "object" ? parsed.days : {},
      recent: Array.isArray(parsed.recent) ? parsed.recent : [],
    };
  } catch {
    return emptyClicks();
  }
}

export async function writeClicks(data: ClicksData): Promise<void> {
  const keys = Object.keys(data.days).sort();
  while (keys.length > KEEP_DAYS) {
    const old = keys.shift();
    if (old) delete data.days[old];
  }
  if (data.recent.length > RECENT_CAP) {
    data.recent = data.recent.slice(-RECENT_CAP);
  }
  await put(CLICKS_BLOB_PATH, JSON.stringify(data), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
    cacheControlMaxAge: 0,
  });
}

export function refererPage(request: Request): string {
  const ref = request.headers.get("referer") ?? "";
  if (!ref) return "(direct)";
  try {
    const u = new URL(ref);
    return u.pathname || "/";
  } catch {
    return "(unknown)";
  }
}

export async function recordClick(
  request: Request,
  targetId: string,
  pageOverride?: string,
): Promise<void> {
  const ua = request.headers.get("user-agent") ?? "";
  if (!ua || BOT_UA.test(ua)) return; // 機械的アクセスは数えない
  const page = pageOverride?.trim()
    ? pageOverride.trim().slice(0, 200)
    : refererPage(request);
  const date = jstDate(0);
  const data = await readClicks();
  const day: ClickDay = data.days[date] ?? {
    total: 0,
    byProduct: {},
    byPage: {},
  };
  day.total += 1;
  day.byProduct[targetId] = (day.byProduct[targetId] ?? 0) + 1;
  day.byPage[page] = (day.byPage[page] ?? 0) + 1;
  data.days[date] = day;
  data.total += 1;
  data.recent.push({
    ts: new Date().toISOString(),
    date,
    id: targetId,
    page,
  });
  await writeClicks(data);
}
