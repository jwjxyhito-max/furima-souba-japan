/**
 * Amazonアソシエイト関連の定数とヘルパー。
 * トラッキングタグはここ1か所で管理し、専用IDへの差し替えはこの定数の変更だけで済むようにする。
 */
export const AMAZON_TRACKING_TAG = "jakusha-x-22";

/** ASINからアソシエイトリンク付きの商品URLを組み立てる */
export function amazonProductUrl(asin: string): string {
  return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_TRACKING_TAG}`;
}

export type Supply = {
  name: string;
  description: string;
  url: string;
};

/** コレクター向け保管サプライ（固定枠）。価格は表示しない */
export const SUPPLIES: Supply[] = [
  {
    name: "EYESRAIL Boxx Guardian ポケカ用BOXローダー",
    description:
      "未開封BOXをそのまま入れて守る透明ケース。UVカット・国内製造で、大切なBOXの保管とディスプレイに。",
    url: "https://link.amazon/B0hf8Q5lV",
  },
  {
    name: "sunista カードの鎧 マグネットローダー 35pt",
    description:
      "公式スリーブを付けたまま収納できるマグネットローダー。UVカット仕様、スタンド付きでそのまま飾れます。",
    url: amazonProductUrl("B0BM773TFJ"),
  },
  {
    name: "R LINE カドまるスリーブ インナー Ver.2 100枚",
    description:
      "四隅が丸くカードの角にフィットするインナースリーブ。ローダーに入れる前の下地保護の定番です。",
    url: amazonProductUrl("B0BJDSB59D"),
  },
  {
    name: "コミック忍者プレミアム 透明ブックカバー 新書版 100枚",
    description:
      "新書判コミック用の透明ブックカバー（厚口40ミクロン）。初版・特典付きの新刊を表紙を見せたまま守ります。",
    url: amazonProductUrl("B095XSQT9H"),
  },
  {
    name: "コミック忍者プレミアム 透明ブックカバー B6版 100枚",
    description:
      "B6判の青年コミック用（厚口40ミクロン）。初版で集めているB6判タイトルをまとめて保護できます。",
    url: amazonProductUrl("B095XSDBMP"),
  },
];
