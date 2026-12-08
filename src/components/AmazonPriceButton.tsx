import { amazonProductUrl } from "@/lib/amazon";

/**
 * 「Amazonで新品価格をチェック」ボタン。
 * ASINが割り当てられている商品でのみ表示する想定で、呼び出し側で出し分ける。
 * Amazon価格は変動するため、価格そのものは表示せずリンクのみを置く。
 */
export default function AmazonPriceButton({ asin }: { asin: string }) {
  return (
    <div className="amazon-check">
      <a
        href={amazonProductUrl(asin)}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="amazon-button"
      >
        Amazonで新品価格をチェック
      </a>
      <p className="amazon-note">
        ※中古の相場と比べて、新品で買う方がお得な場合もあります。価格はリンク先でご確認ください。
      </p>
    </div>
  );
}
