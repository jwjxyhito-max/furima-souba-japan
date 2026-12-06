import Link from "next/link";
import {
  categoryLabel,
  discountRate,
  formatPrice,
  type Product,
} from "@/lib/products";

export default function RankingList({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <ol className="ranking-list">
      {products.map((p, i) => {
        const rate = discountRate(p);
        return (
          <li key={p.id}>
            <Link href={`/item/${p.id}`} className="ranking-item">
              <span className="ranking-rank">{i + 1}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.images[0]}
                alt={p.title}
                className="ranking-thumb"
                loading="lazy"
              />
              <div className="ranking-body">
                <p className="ranking-title">{p.title}</p>
                <p className="ranking-meta">
                  {categoryLabel(p.category)}／成約相場の中央値{" "}
                  {formatPrice(p.marketMedian)}
                </p>
              </div>
              <div className="ranking-price">
                <p className="ranking-price-value">{formatPrice(p.price)}</p>
                <span className="ranking-off">{rate}%安い</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
