import Link from "next/link";
import {
  categoryColor,
  categoryLabel,
  discountRate,
  formatPrice,
  isMarketPage,
  type Product,
} from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const rate = discountRate(product);
  const sold = product.status === "sold";
  const diff = product.marketMedian - product.price;
  const market = isMarketPage(product);

  return (
    <Link
      href={`/item/${product.id}`}
      className="card"
      style={{ "--cat-color": categoryColor(product.category) } as React.CSSProperties}
    >
      <div className="card-image-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.title}
          className="card-image"
          loading="lazy"
        />
        {market ? (
          <span className="badge badge-fair">相場データ</span>
        ) : sold ? (
          <span className="badge badge-sold">成約済み</span>
        ) : rate >= 10 ? (
          <span className="badge badge-hot">相場より{rate}%安い</span>
        ) : rate >= 3 ? (
          <span className="badge badge-deal">相場より{rate}%安い</span>
        ) : (
          <span className="badge badge-fair">相場水準</span>
        )}
      </div>
      <div className="card-body">
        <span className="card-category">{categoryLabel(product.category)}</span>
        <h3 className="card-title">{product.title}</h3>
        {market ? (
          <div className="card-price-row">
            <p className="card-price">
              {product.marketLow ? formatPrice(product.marketLow) : "—"}〜
              {product.marketHigh ? formatPrice(product.marketHigh) : "—"}
            </p>
            <p className="card-median">
              成約の中心価格 {formatPrice(product.marketMedian)}
            </p>
          </div>
        ) : (
          <div className="card-price-row">
            <p className="card-price">{formatPrice(product.price)}</p>
            <p className="card-median">
              成約相場の中央値 {formatPrice(product.marketMedian)}
            </p>
            {!sold && diff > 0 && (
              <p className="card-diff">相場より{formatPrice(diff)}お得</p>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
