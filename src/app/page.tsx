import Link from "next/link";
import EventsSection from "@/components/EventsSection";
import PrNotice from "@/components/PrNotice";
import ProductCard from "@/components/ProductCard";
import RankingList from "@/components/RankingList";
import SuppliesSection from "@/components/SuppliesSection";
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
          いま<span className="hero-accent">売れている商品</span>を、
          成約相場つきで毎日ピックアップ
        </h1>
        <p>
          出品価格ではなく「実際に売れた価格（成約相場）」を基準に、直近でコンスタントに売れている商品を選びました。各商品に成約相場の中央値を表示し、相場より安い出品は優先して紹介します。漫画・トレカ・ゲーム・家電まで、ジャンル横断で紹介します。
        </p>
      </section>

      <PrNotice />

      <div className="osusume-cta">
        <Link href="/osusume" className="osusume-button">
          おすすめ商品を見る →
        </Link>
      </div>

      <EventsSection />

      <section>
        <h2 className="section-title">【PR】買取・中古ショップまとめ</h2>
        <p className="supplies-lead">
          セカンドストリート／ゲオオンラインストア／ネットオフなど、提携中古ショップ・買取8件は「おすすめ商品」ページにまとめました。
        </p>
        <div className="osusume-cta">
          <Link href="/osusume#partner-shops" className="osusume-button">
            買取・中古ショップまとめを見る →
          </Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">カテゴリーから探す</h2>
        <div className="category-grid">
          {CATEGORIES.filter((cat) => countByCategory(cat.slug) > 0).map((cat) => (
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
          <h2 className="section-title">割安度ランキング</h2>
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

      <SuppliesSection />
    </>
  );
}
