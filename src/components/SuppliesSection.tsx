import { SUPPLIES} from "@/lib/amazon";

/**
* コレクター向け保管サプライの固定セクション。
* 価格は表示せず、リンクカードのみを置く。表記を明示する。
*/
export default function SuppliesSection() {
return (
<section className="supplies">
<h2 className="section-title">コレクターの保管サプライ</h2>
<p className="supplies-lead">
相場を調べて買ったあとは、状態を守る保管が大事です。カードや初版コミックの保管に使える定番サプライをまとめました（本セクションのリンクはアフィリエイトリンクです。価格はリンク先でご確認ください）。
</p>
<div className="supplies-grid">
{SUPPLIES.map((item) => (
<a
key={item.url}
href={item.url}
target="_blank"
rel="noopener noreferrer sponsored"
className="supply-card"
>
<h3 className="supply-name">{item.name}</h3>
<p className="supply-desc">{item.description}</p>
<span className="supply-link">Amazonで見る →</span>
</a>
))}
</div>
</section>
);
}
