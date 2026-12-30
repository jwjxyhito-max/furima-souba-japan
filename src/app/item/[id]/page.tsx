import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonPriceButton from "@/components/AmazonPriceButton";
import PrNotice from "@/components/PrNotice";
import {
  categoryLabel,
  discountRate,
  formatPrice,
  getProduct,
  isMarketPage,
  mercariSearchUrl,
  products,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return {};
  const title = `${product.title}｜フリマ相場ジャパン`;
  const description = isMarketPage(product)
    ? `${product.title}の成約相場（中心 ${formatPrice(product.marketMedian)}）と、メルカリで販売中の出品一覧へのリンクです。`
    : `${product.title}の出品価格 ${formatPrice(product.price)} と成約相場（中央値 ${formatPrice(product.marketMedian)}）の比較です。`;
  const path = `/item/${product.id}`;
  const image = product.images?.[0];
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
      ...(image ? { images: [{ url: image, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const rate = discountRate(product);
  const sold = product.status === "sold";
  const market = isMarketPage(product);

  return (
    <article className="item">
      <p className="breadcrumb">
        <Link href="/">トップ</Link> ＞{" "}
        <Link href={`/category/${product.category}`}>
          {categoryLabel(product.category)}
        </Link>
      </p>

      <h1 className="item-title">{product.title}</h1>
      <PrNotice />

      <div className="item-images">
        {product.images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`${product.title} 画像${i + 1}`}
            className="item-image"
          />
        ))}
      </div>

      {market ? (
        <div className="item-price-box">
          <div>
            <p className="price-label">成約の中心価格</p>
            <p className="item-price">{formatPrice(product.marketMedian)}</p>
          </div>
          <div>
            <p className="price-label">成約レンジ</p>
            <p className="item-median">
              {product.marketLow ? formatPrice(product.marketLow) : "—"}〜
              {product.marketHigh ? formatPrice(product.marketHigh) : "—"}
            </p>
          </div>
          <div>
            <span className="badge badge-fair badge-large">相場データ</span>
          </div>
        </div>
      ) : (
        <div className="item-price-box">
          <div>
            <p className="price-label">{sold ? "成約価格" : "出品価格"}</p>
            <p className="item-price">{formatPrice(product.price)}</p>
          </div>
          <div>
            <p className="price-label">成約相場の中央値</p>
            <p className="item-median">{formatPrice(product.marketMedian)}</p>
          </div>
          <div>
            {sold ? (
              <span className="badge badge-sold badge-large">成約済み</span>
            ) : rate >= 10 ? (
              <span className="badge badge-hot badge-large">
                相場より{rate}%安い
              </span>
            ) : rate >= 3 ? (
              <span className="badge badge-deal badge-large">
                相場より{rate}%安い
              </span>
            ) : (
              <span className="badge badge-fair badge-large">相場水準</span>
            )}
          </div>
        </div>
      )}

      {product.amazonAsin && <AmazonPriceButton asin={product.amazonAsin} />}

      {product.category === "tcg" && (
        <section className="item-note">
          <h2>買取価格と見比べる</h2>
          <p>
            フリマで売る前に、買取店の公表価格も確認できます。姉妹サイト{" "}
            <a
              href="https://kaitori-navi-wine.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              トレカ買取価格DB
            </a>
            では、ポケモンカード・遊戯王・ワンピースカードの買取価格を店舗別に比較できます。NARUTOカードの相場は{" "}
            <a
              href="https://kaitori-navi-wine.vercel.app/naruto.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              NARUTO旧カード相場
            </a>
            にまとめています。
          </p>
        </section>
      )}

      {product.category === "manga" && (
        <section className="item-note">
          <h2>書店特典と見比べる</h2>
          <p>
            同じ漫画でも書店によって付く特典が違います。姉妹サイト{" "}
            <a
              href="https://manga-tokuten.jp/"
              target="_blank"
              rel="noopener noreferrer"
            >
              漫画特典ナビ
            </a>
            で書店別の特典・初版情報を確認できます。
          </p>
        </section>
      )}

      <section className="item-note">
        <h2>カナの見立て</h2>
        <p>{product.sellerNote}</p>
        <p className="item-meta">
          カテゴリー：{categoryLabel(product.category)}／掲載日：
          {product.listedAt}
        </p>
      </section>

      <section className="item-links">
        <h2>この商品を見る</h2>
        {market && (
          <a
            href={mercariSearchUrl(product, `/item/${product.id}`)}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="buy-button"
          >
            メルカリで販売中を見る →
          </a>
        )}
        {product.links.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="buy-button"
          >
            {link.label}
          </a>
        ))}
        <p className="links-note">
          ※価格・在庫は変動します。リンク先の最新情報をご確認ください。
        </p>
      </section>
    </article>
  );
}
