import productsData from "../../data/products.json";

export type ProductLink = {
  platform: string;
  url: string;
  label: string;
};

export type ProductStatus = "active" | "sold";

export type Product = {
  id: string;
  title: string;
  category: string;
  price: number;
  marketMedian: number;
  images: string[];
  links: ProductLink[];
  sellerNote: string;
  listedAt: string;
  status: ProductStatus;
  /** Amazonの同一商品が確認できた場合のみ設定する。設定がある商品だけ「Amazonで新品価格をチェック」ボタンを表示する */
  amazonAsin?: string;
  /**
   * 商品ページ型（2026-12-09〜の新形式）: 設定がある場合、リンクは個別出品ではなく
   * メルカリの「販売中のみ」検索（アンバサダー付き）になり、価格表示は相場データになる。
   */
  mercariKeyword?: string;
  /** 成約レンジの下限・上限（商品ページ型で表示） */
  marketLow?: number;
  marketHigh?: number;
};

/** 商品ページ型かどうか */
export function isMarketPage(product: Product): boolean {
  return Boolean(product.mercariKeyword);
}

const MERCARI_AFID = "8894724555";

/**
 * クリック計測用の中継URL。
 * サイト内の /go/<商品ID> を経由してからメルカリへ飛ばすことで、
 * サイト経由のクリックを日時・商品ID・遷移元ページ付きで記録する。
 */
export function mercariSearchUrl(product: Product, from?: string): string {
  const base = `/go/${product.id}`;
  return from ? `${base}?from=${encodeURIComponent(from)}` : base;
}

/** 実際に飛ばす先（中継ルート側でのみ使う。afid・遷移先は従来通り） */
export function mercariDirectSearchUrl(product: Product): string {
  const keyword = encodeURIComponent(product.mercariKeyword ?? product.title);
  return `https://jp.mercari.com/search?keyword=${keyword}&status=on_sale&afid=${MERCARI_AFID}`;
}

export const CATEGORIES = [
  { slug: "manga", label: "漫画", color: "#7c4dff" },
  { slug: "tcg", label: "トレカ", color: "#e4572e" },
  { slug: "game", label: "ゲーム", color: "#1d8a4e" },
  { slug: "brand", label: "ブランド", color: "#b8860b" },
  { slug: "fashion", label: "ファッション・時計", color: "#c2185b" },
  { slug: "electronics", label: "家電", color: "#0277bd" },
  { slug: "hobby", label: "ホビー", color: "#00897b" },
  { slug: "other", label: "その他", color: "#607d8b" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? "その他";
}

export function categoryColor(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.color ?? "#607d8b";
}

export const products: Product[] = (productsData as Product[]).slice();

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function countByCategory(slug: string): number {
  return products.filter((p) => p.category === slug).length;
}

/** 相場中央値に対する割引率（%）。正の値 = 相場より安い */
export function discountRate(product: Product): number {
  if (!product.marketMedian) return 0;
  return Math.round(
    ((product.marketMedian - product.price) / product.marketMedian) * 100
  );
}

export function formatPrice(value: number): string {
  return `¥${value.toLocaleString("ja-JP")}`;
}

/** 今日のピックアップ: 販売中を割引率の高い順に */
export function todaysPicks(limit = 6): Product[] {
  return products
    .filter((p) => p.status === "active")
    .sort((a, b) => discountRate(b) - discountRate(a))
    .slice(0, limit);
}

/** 割安度ランキング: 販売中かつ相場より安いものを割引率の高い順に */
export function dealRanking(limit = 5): Product[] {
  return products
    .filter((p) => p.status === "active" && discountRate(p) > 0)
    .sort((a, b) => discountRate(b) - discountRate(a))
    .slice(0, limit);
}
