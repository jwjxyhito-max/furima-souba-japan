import {
amazonLinkOf,
mercariSearchUrl,
yahooShoppingSearchUrl,
type AmazonProduct,
} from "@/lib/amazon";

/**
* おすすめ商品コレクションのカード。
* 価格は表示せず、メルカリ検索（アンバサダー）とAmazonのリンクのみを置く。
* メルカリ導線をAmazonより上に配置する。カードは表記のセクション内に置く前提。
*/
export default function AmazonProductCard({
product,
from,
}: {
product: AmazonProduct;
from?: string;
}) {
return (
<div className="supply-card">
{product.image && (
<div className="supply-image-wrap">
{/* eslint-disable-next-line @next/next/no-img-element */}
<img
src={product.image}
alt={product.name}
loading="lazy"
decoding="async"
className="supply-image"
/>
</div>
)}
<h3 className="supply-name">{product.name}</h3>
<p className="supply-desc">{product.description}</p>
<a
href={mercariSearchUrl(product.mercariKeyword, from)}
target="_blank"
rel="noopener noreferrer sponsored"
className="mercari-link"
>
メルカリで探す →
</a>
{amazonLinkOf(product) && (
<a
href={amazonLinkOf(product) ?? undefined}
target="_blank"
rel="noopener noreferrer sponsored"
className="supply-link"
>
Amazonで見る →
</a>
)}
<a
href={yahooShoppingSearchUrl(product.yahooKeyword ?? product.mercariKeyword)}
target="_blank"
rel="noopener noreferrer sponsored"
className="supply-link"
>
Yahoo!ショッピングで見る →
</a>
</div>
);
}
