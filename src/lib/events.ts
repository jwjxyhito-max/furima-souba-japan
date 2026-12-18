/**
 * セール・イベント情報のデータとヘルパー。
 *
 * 更新方法（日次自動チェック用）:
 * - イベントの追加・変更・削除は、このファイルの SALE_EVENTS 配列を書き換えるだけ。
 * - 1イベント = 1オブジェクト。フィールドは下の SaleEvent 型のとおり。
 * - startAt / endAt は JST の ISO 8601 文字列（例: "2026-12-12T00:00:00+09:00"）。
 * - 終了したイベントは表示側（EventsSection）が自動で隠すので、配列に残っていても
 *   実害はないが、古いものは定期的に削除すること。
 * - 入れるのは公式発表で裏が取れたイベントのみ（未発表・推測の日程は入れない）。
 * - url は公式ページのURLをそのまま入れる。
 */

import { vcReferralUrl } from "@/lib/amazon";

export type EventPlatform = "mercari" | "amazon" | "yahoo" | "other";

export type SaleEvent = {
  /** 一意なID（英数字とハイフン） */
  id: string;
  /** イベント名 */
  title: string;
  platform: EventPlatform;
  /** 開始日時（JST, ISO 8601） */
  startAt: string;
  /** 終了日時（JST, ISO 8601） */
  endAt: string;
  /** ひとこと〜数行の概要 */
  description: string;
  /** 公式ページURL */
  url: string;
};

export const PLATFORM_LABELS: Record<EventPlatform, string> = {
  mercari: "メルカリ",
  amazon: "Amazon",
  yahoo: "ヤフー",
  other: "その他",
};

export type EventStatus = "upcoming" | "live" | "ended";

/** イベントのリンク先URLを返す（Yahoo!はValueCommerce経由にする） */
export function eventUrlOf(ev: SaleEvent): string {
  if (ev.platform === "yahoo") return vcReferralUrl(ev.url);
  return ev.url;
}

/** イベントの状態を返す */
export function eventStatus(ev: SaleEvent, now: Date = new Date()): EventStatus {
  const start = new Date(ev.startAt).getTime();
  const end = new Date(ev.endAt).getTime();
  const t = now.getTime();
  if (t < start) return "upcoming";
  if (t > end) return "ended";
  return "live";
}

/**
 * 表示対象のイベントを返す（終了したものは除外）。
 * 開催中を先に、開催予定を開始日が近い順に並べる。
 */
export function visibleEvents(now: Date = new Date()): SaleEvent[] {
  return SALE_EVENTS.map((ev) => ({ ev, status: eventStatus(ev, now) }))
    .filter((x) => x.status !== "ended")
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "live" ? -1 : 1;
      return (
        new Date(a.ev.startAt).getTime() - new Date(b.ev.startAt).getTime()
      );
    })
    .map((x) => x.ev);
}

/** "12/12（土）" のような日付表記（JST） */
export function formatEventDate(iso: string): string {
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).formatToParts(d);
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  return `${month}/${day}（${weekday}）`;
}

/** 開催までの日数（開催予定のときのみ意味を持つ） */
export function daysUntilStart(ev: SaleEvent, now: Date = new Date()): number {
  const startJst = new Date(ev.startAt).getTime();
  return Math.ceil((startJst - now.getTime()) / (24 * 60 * 60 * 1000));
}

/**
 * セール・イベント一覧。公式発表で確認できたものだけを入れる。
 * （2026-12-08 時点の初期データ）
 */
export const SALE_EVENTS: SaleEvent[] = [
  {
    id: "amazon-christmas-sale-2026",
    title: "Amazon クリスマスSale",
    platform: "amazon",
    startAt: "2026-12-17T09:00:00+09:00",
    endAt: "2026-12-23T23:59:59+09:00",
    description:
      "クリスマスプレゼント向けのおもちゃやコスメ、年末年始向けの食料品・日用品・ガジェットなどがお買い得価格に。ブラックフライデーで買い逃した商品の再チェックにも。",
    url: "https://www.amazon.co.jp/events/monthlydealevent",
  },
  {
    id: "mercari-cho-mercari-ichi-2026-11",
    title: "超メルカリ市",
    platform: "mercari",
    startAt: "2026-11-26T08:00:00+09:00",
    endAt: "2026-12-15T23:59:59+09:00",
    description:
      "年に2回の大型キャンペーン。期間中の購入で使える土日限定クーポン（購入金額10%ポイント還元、上限P400）や毎日くじ、出品→1週間以内に売れると販売手数料の50%分をポイント還元（各回上限800P）など。エントリーは12/13まで。",
    url: "https://campaign.jp.mercari.com/pages/202611mercariichi_all-476d/index.html",
  },
  {
    id: "mercari-cho-mercari-ichi-vol3",
    title: "超メルカリ市 第3弾（土日限定）",
    platform: "mercari",
    startAt: "2026-12-12T00:00:00+09:00",
    endAt: "2026-12-13T23:59:59+09:00",
    description:
      "超メルカリ市の最終週末。土日限定お買い物クーポン（10%ポイント還元、上限P400）が使えるほか、この土日に出品して1週間以内に売れると販売手数料の50%分がポイント還元（上限800P）。出品の山場はここ。",
    url: "https://campaign.jp.mercari.com/pages/202611mercariichi_all-476d/index.html",
  },
  {
    id: "yahoo-shopping-cho-paypay-2026-12",
    title: "Yahoo!ショッピング「超PayPay祭」",
    platform: "yahoo",
    startAt: "2026-12-18T00:00:00+09:00",
    endAt: "2026-12-21T01:59:59+09:00",
    description:
      "「今年最後のビッグセール」。条件を満たすと最大21%のPayPayポイント付与、50%OFF以上を含む1万点以上のセール商品、最大1,500円OFFクーポンなど。超目玉商品の事前公開とクーポン配布は12/14正午から。",
    url: "https://shopping.yahoo.co.jp/promotion/sale/ppf/",
  },
];
