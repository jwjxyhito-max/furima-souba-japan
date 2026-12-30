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
 * （2026-12-30 更新）
 */
export const SALE_EVENTS: SaleEvent[] = [
  {
    id: "mercari-cho-mercari-ichi-2027-02",
    title: "超メルカリ市",
    platform: "mercari",
    startAt: "2027-02-25T08:00:00+09:00",
    endAt: "2027-03-16T23:59:59+09:00",
    description:
      "メルカリ最大級のアプリイベントの次回開催（メルカリShops公式の販促カレンダーで告知）。土日限定のお買い物クーポン（購入金額の10%ポイント還元、上限400ポイント）や、1等10,000ポイントの毎日くじなどが予定され、エントリーは2月18日10:00開始予定。期間中はメルカリ全体の露出が増えるため、出品・購入とも狙い目。",
    url: "https://jp-news.mercari.com/mercari-shops/info/54021",
  },
  {
    id: "amazon-nenmatsu-point-matsuri-2026",
    title: "Amazon 年末ポイント祭り",
    platform: "amazon",
    startAt: "2026-12-17T09:00:00+09:00",
    endAt: "2026-12-30T23:59:59+09:00",
    description:
      "年末のポイント還元キャンペーン。「ポイントDEAL」バッジの付いた対象商品はポイント還元が高めで、週末には「ダブルポイント」バッジ対象商品のポイントが最大2倍になる企画も重なる（1注文7,000円以上などの条件あり）。初売り前の買い回りに。",
    url: "https://www.amazon.co.jp/b?node=206531287051",
  },
  {
    id: "amazon-hatsuuri-2027-01",
    title: "Amazon 初売り",
    platform: "amazon",
    startAt: "2027-01-03T09:00:00+09:00",
    endAt: "2027-01-07T23:59:59+09:00",
    description:
      "Amazonの年始セール（2026年12月27日にアマゾンジャパンが公式発表）。テーマは「いい一年を、笑顔で始めよう。」で、レビュー星3.5以上の商品を中心にAmazonデバイス・家電・日用品・ファッション・食品などがセール価格に。福袋の発売やプレミアムブランドセールも実施。ポイントアップキャンペーンはエントリー（12月29日0:00開始）のうえ期間中に合計10,000円（税込）以上購入で最大5,000ポイント還元。",
    url: "https://www.amazon.co.jp/hatsuuri",
  },
  {
    id: "yahoo-auctions-toreca-campaign-2027-01",
    title: "Yahoo!オークション「トレカキャンペーン」",
    platform: "yahoo",
    startAt: "2027-01-08T12:00:00+09:00",
    endAt: "2027-01-29T11:59:00+09:00",
    description:
      "Yahoo!オークションのトレカ出品キャンペーン（公式トピックスで告知）。キャンペーンページからエントリーして対象カテゴリ（ポケモンカードゲーム、遊戯王OCG、ドラゴンボールスーパーカードゲーム フュージョンワールド、ONE PIECEカードゲーム、Magic: The Gathering）のトレカを出品し、落札されると落札システム利用料が0円になる。今回は鑑定付き以外の出品も対象で、トレカを売る側は手数料負担なしで出品できる期間。",
    url: "https://auctions.yahoo.co.jp/recommend/topics/20261225/0001/",
  },
  {
    id: "yahoo-shopping-bakugai-week-2027-01",
    title: "Yahoo!ショッピング「爆買WEEK」",
    platform: "yahoo",
    startAt: "2027-01-29T00:00:00+09:00",
    endAt: "2027-01-31T23:59:59+09:00",
    description:
      "対象ストアでの期間中の合計購入金額に応じてPayPayポイントを上乗せ付与。5,000円〜19,999円で+4%、2万円以上で+7%（付与上限3,500円相当、要エントリー）。超PayPay祭の次の大型企画。",
    url: "https://shopping.yahoo.co.jp/promotion/campaign/guide/",
  },
  {
    id: "yahoo-shopping-brand-week-2027-02",
    title: "Yahoo!ショッピング「ヤフショ Brand Week」",
    platform: "yahoo",
    startAt: "2027-02-09T12:00:00+09:00",
    endAt: "2027-02-15T23:59:59+09:00",
    description:
      "対象ストア限定のブランド企画。ポイントキャンペーンは要エントリーで、対象商品を1点以上購入で+5%、1注文10,000円以上でもう+5%（各付与上限あり）。対象ストアで使えるクーポン（5,000円以上で500円OFF、50,000円以上で2,000円OFFなど）も配布される。キャンペーンページは2月9日12:00公開予定。",
    url: "https://shopping.yahoo.co.jp/promotion/campaign/guide/",
  },
];
