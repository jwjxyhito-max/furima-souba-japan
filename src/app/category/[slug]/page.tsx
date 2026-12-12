import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrNotice from "@/components/PrNotice";
import ProductCard from "@/components/ProductCard";
import {
  CATEGORIES,
  categoryLabel,
  getByCategory,
} from "@/lib/products";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = categoryLabel(slug);
  const title = `${label}の相場・売れている商品｜フリマ相場ジャパン`;
  const description = `${label}カテゴリーのフリマ実売相場と、実際に売れている商品のピックアップです。`;
  const path = `/category/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      siteName: "フリマ相場ジャパン",
      locale: "ja_JP",
      images: [
        {
          url: "https://souba.jakusha-no-tatakai.com/images/op-premium-29th-1.jpg",
          alt: "フリマ相場ジャパン",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://souba.jakusha-no-tatakai.com/images/op-premium-29th-1.jpg"],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!CATEGORIES.some((c) => c.slug === slug)) notFound();

  const items = getByCategory(slug);

  return (
    <>
      <h1 className="page-title">{categoryLabel(slug)}の売れている商品</h1>
      <PrNotice />
      {items.length > 0 ? (
        <div className="card-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="empty">
          このカテゴリーのピックアップはまだありません。毎日4〜5件ずつ追加しています。
        </p>
      )}
    </>
  );
}
