import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { PR_BADGE, amazonProductsByCategory } from "@/lib/amazon";

/**
* コレクター向け保管サプライの固定セクション（トップページ下部）。
* 商品データは src/lib/amazon.ts のコレクションから「コレクター用品」を表示する。
* 価格は表示せず、リンクカードのみを置く。表記を明示する。
*/
export default function SuppliesSection() {
const supplies = amazonProductsByCategory("collector");
return (
<section className="supplies">
<h2 className="section-title">{PR_BADGE}コレクターの保管サプライ</h2>
<p className="supplies-lead">
相場を調べて買ったあとは、状態を守る保管が大事です。カードや初版コミックの保管に使える定番サプライをまとめました（本セクションのリンクはアフィリエイトリンクです。価格はリンク先でご確認ください）。
</p>
<div className="supplies-grid">
{supplies.map((item) => (
<AmazonProductCard key={item.name} product={item} from="/" />
))}
</div>
<p className="supplies-more">
<Link href="/osusume">
おすすめ商品の一覧を見る（日用品・新刊コミックも） →
</Link>
</p>
</section>
);
}
