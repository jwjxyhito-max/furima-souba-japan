import Link from "next/link";
import PrNotice from "@/components/PrNotice";
import ProductCard from "@/components/ProductCard";
import RankingList from "@/components/RankingList";
import {
  CATEGORIES,
  countByCategory,
  dealRanking,
  products,
  todaysPicks,
} from "@/lib/products";

export default function HomePage() {
  const picks = todaysPicks(6);
  const ranking = dealRanking(5);
  const recent = products.slice(0, 6);

  return (
    <>
      <section className="hero">
        <h1>
          相場より安い<span className="hero-accent">掘り出し物</span>を、
          毎日ピックアップ
        </h1>
        <p>
          出品価格ではなく「実際に売れた価格（成約相場）」と比べて、割安な商品だけを選びました。漫画・トレカ・ゲーム・ブランド・家電まで、ジャンル横断で紹介します。
        </p>
      </section>

      <PrNotice />

      <section>
        <h2 className="section-title">カテゴリーから探す</h2>
        <div className="category-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="category-chip"
              style={{ "--cat-color": cat.color } as React.CSSProperties}
            >
              <span className="category-chip-label">{cat.label}</span>
              <span className="category-chip-count">
                {countByCategory(cat.slug)}件
              </span>
            </Link>
          ))}
        </div>
      </section>

      {ranking.length > 0 && (
        <section>
          <h2 className="section-title">掘り出し度ランキング</h2>
          <RankingList products={ranking} />
        </section>
      )}

      <section>
        <h2 className="section-title">今日のピックアップ</h2>
        {picks.length > 0 ? (
          <div className="card-grid">
            {picks.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <p className="empty">本日のピックアップは準備中です。</p>
        )}
      </section>

      <section>
        <h2 className="section-title">新着・成約実績</h2>
        <div className="card-grid">
          {recent.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
