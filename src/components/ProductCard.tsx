import Link from "next/link";
import {
  categoryLabel,
  discountRate,
  formatPrice,
  type Product,
} from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const rate = discountRate(product);
  const sold = product.status === "sold";

  return (
    <Link href={`/item/${product.id}`} className="card">
      <div className="card-image-wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.images[0]}
          alt={product.title}
          className="card-image"
          loading="lazy"
        />
        {sold ? (
          <span className="badge badge-sold">成約済み</span>
        ) : rate >= 10 ? (
          <span className="badge badge-hot">相場より{rate}%安い</span>
        ) : rate >= 3 ? (
          <span className="badge badge-deal">相場より{rate}%安い</span>
        ) : (
          <span className="badge badge-fair">相場圏内</span>
        )}
      </div>
      <div className="card-body">
        <span className="card-category">{categoryLabel(product.category)}</span>
        <h3 className="card-title">{product.title}</h3>
        <p className="card-price">{formatPrice(product.price)}</p>
        <p className="card-median">
          成約相場の中央値 {formatPrice(product.marketMedian)}
        </p>
      </div>
    </Link>
  );
}
