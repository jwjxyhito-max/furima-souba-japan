import type { Metadata} from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import PrNotice from "@/components/PrNotice";
import {
AMAZON_CATEGORIES,
AMAZON_PRODUCTS,
PR_BADGE,
amazonProductsByCategory,
} from "@/lib/amazon";

export const metadata: Metadata = {
title: "おすすめ商品｜フリマ相場ジャパン",
description:
"コレクター用品・日用品・新刊コミックなど、運営者が選んだおすすめ商品のコレクションです。価格はリンク先（Amazon・メルカリ・Yahoo!ショッピング）でご確認ください。",
};

export default function OsusumePage() {
return (
<>
<section className="hero">
<h1>おすすめ商品</h1>
<p>
コレクター用品から日用品・季節もの、新刊コミックまで、運営者が選んだ商品をカテゴリ別にまとめています。気になる商品があれば、こちらにどんどん追加していきます（現在{AMAZON_PRODUCTS.length}件）。
</p>
</section>

<PrNotice />

{AMAZON_CATEGORIES.map((cat) => {
const items = amazonProductsByCategory(cat.slug);
if (items.length === 0) return null;
return (
<section key={cat.slug}>
<h2 className="section-title">{PR_BADGE}{cat.label}</h2>
<p className="supplies-lead">{cat.blurb}</p>
<div className="supplies-grid">
{items.map((item) => (
<AmazonProductCard key={item.name} product={item} />
))}
</div>
</section>
);
})}

<p className="supplies-lead">
※本ページのリンクはアフィリエイトリンクです。価格・在庫は変動するため、リンク先でご確認ください。
</p>
</>
);
}
