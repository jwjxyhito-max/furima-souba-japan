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
};

export const CATEGORIES = [
  { slug: "manga", label: "漫画" },
  { slug: "tcg", label: "トレカ" },
  { slug: "game", label: "ゲーム" },
  { slug: "brand", label: "ブランド" },
  { slug: "fashion", label: "ファッション・時計" },
  { slug: "electronics", label: "家電" },
  { slug: "hobby", label: "ホビー" },
  { slug: "other", label: "その他" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? "その他";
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
