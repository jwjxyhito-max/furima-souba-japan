/**
 * Amazonアソシエイト関連の定数・商品データとヘルパー。
 * トラッキングタグはここ1か所で管理し、専用IDへの差し替えはこの定数の変更だけで済むようにする。
 *
 * 商品の追加方法:
 * AMAZON_PRODUCTS に { name, description, category, asin } を1件追加するだけ。
 * ASINではなく共有用URL（link.amazon の短縮リンク等）を使いたい場合は asin の代わりに url を指定する。
 * 価格は変動するため、サイト上には一切表示しない（リンクのみ）。
 */
export const AMAZON_TRACKING_TAG = "jakusha-souba-22";

/** 見出し用のPR表記バッジ */
export const PR_BADGE = "【PR】";

/** メルカリ アンバサダーのアフィリエイトID */
export const MERCARI_AFID = "8894724555";

/**
 * クリック計測用の中継URL。
 * サイト内の /go/kw-<キーワード> を経由してからメルカリへ飛ばすことで、
 * サイト経由のクリックを日時・キーワード・遷移元ページ付きで記録する。
 */
export function mercariSearchUrl(keyword: string, from?: string): string {
  const base = `/go/kw-${encodeURIComponent(keyword)}`;
  return from ? `${base}?from=${encodeURIComponent(from)}` : base;
}

/** 実際に飛ばす先（中継ルート側でのみ使う。afid・遷移先は従来通り） */
export function mercariDirectSearchUrl(keyword: string): string {
  return `https://jp.mercari.com/search?keyword=${encodeURIComponent(keyword)}&afid=${MERCARI_AFID}`;
}

/** ASINからアソシエイトリンク付きの商品URLを組み立てる */
export function amazonProductUrl(asin: string): string {
  return `https://www.amazon.co.jp/dp/${asin}?tag=${AMAZON_TRACKING_TAG}`;
}

/** ValueCommerce（NAINS AFFILIATE）フリマ相場ジャパンのサイトIDとYahoo!ショッピング用MyLink pid */
export const VC_SID = "3792065";
export const VC_YAHOO_PID = "892769874";

/** 任意のURLをValueCommerce経由リンクに包む */
export function vcReferralUrl(targetUrl: string, pid: string = VC_YAHOO_PID): string {
  return `https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=${VC_SID}&pid=${pid}&vc_url=${encodeURIComponent(targetUrl)}`;
}

/** キーワードからYahoo!ショッピング検索のVC経由リンクを組み立てる */
export function yahooShoppingSearchUrl(keyword: string): string {
  return vcReferralUrl(
    `https://shopping.yahoo.co.jp/search?p=${encodeURIComponent(keyword)}`,
  );
}

export type PartnerShop = {
  name: string;
  /** ひとこと紹介 */
  blurb: string;
  /** VC経由リンク（MyLink全文。pidは ~/workspace/market-navi/vc-links-2026-12-09.md が正） */
  url: string;
};

/**
 * 提携済みの中古ショップ・買取・モール（2026-12-09 ValueCommerceで提携）。
 * /osusume の「中古で探す・売る選択肢」コーナーに表示する。
 */
export const PARTNER_SHOPS: PartnerShop[] = [
  {
    name: "ネットオフ",
    blurb: "中古本・コミック・CD・DVD・ゲームの通販。漫画の相場比較に。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770770&vc_url=https%3A%2F%2Fwww.netoff.co.jp%2F",
  },
  {
    name: "ジャンクワールド",
    blurb: "中古パソコン専門店。購入額の11%が成果報酬になる高還元ショップ。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770765",
  },
  {
    name: "METALBOX",
    blurb: "フィギュア・ホビーの通販。ホビー系の相場チェックに。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770769&vc_url=https%3A%2F%2Fwww.metal-box.jp%2F",
  },
  {
    name: "Qoo10",
    blurb: "eBay系の総合モール。新品の価格比較先として。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770767&vc_url=https%3A%2F%2Fwww.qoo10.jp%2F",
  },
  {
    name: "もったいない本舗（買取）",
    blurb: "本・CD・DVD・ゲームの宅配買取。売るときの選択肢に。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770766&vc_url=http%3A%2F%2Fwww.mottainaihonpo.com%2F",
  },
  {
    name: "LYPプレミアム",
    blurb: "Yahoo!ショッピング・ヤフオクの特典が付くLINEヤフーの有料会員。登録で成果報酬あり。",
    url: "https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=3792065&pid=892770768",
  },
];

export type AmazonCategorySlug = "collector" | "daily" | "manga" | "premium";

export type AmazonCategory = {
  slug: AmazonCategorySlug;
  label: string;
  blurb: string;
};

/** おすすめ商品のカテゴリ（表示順） */
export const AMAZON_CATEGORIES: AmazonCategory[] = [
  {
    slug: "collector",
    label: "コレクター用品",
    blurb:
      "相場を調べて買ったあとは、状態を守る保管が大事です。カードや初版コミックの保管に使える定番サプライをまとめました。",
  },
  {
    slug: "daily",
    label: "日用品・季節もの",
    blurb:
      "季節の変わり目に揃えておきたい日用品の定番をまとめました。まとめ買いや備蓄に向いたものを中心に選んでいます。",
  },
  {
    slug: "manga",
    label: "新刊コミック",
    blurb:
      "発売されたばかり・発売間近の注目コミック新刊です。初版や書店特典を狙う方は発売日チェックを。",
  },
  {
    slug: "premium",
    label: "家電・時計・高単価",
    blurb:
      "1万円以上の、長く使う家電や時計を集めました。高額な買い物ほど、新品価格とフリマの中古相場を見比べてから決めるのがおすすめです。",
  },
];

export type AmazonProduct = {
  name: string;
  /** ひとこと紹介 */
  description: string;
  category: AmazonCategorySlug;
  /** メルカリ検索リンク用のキーワード */
  mercariKeyword: string;
  /** Yahoo!ショッピング検索用のキーワード（省略時は mercariKeyword を使う） */
  yahooKeyword?: string;
  /** AmazonのASIN。指定するとアソシエイトリンクを自動生成する */
  asin?: string;
  /** 短縮リンク等のURL直指定（asinより優先） */
  url?: string;
  /** 商品画像の正規URL（漫画はhanmoto書影、家電等はメーカー公式画像）。無い商品は文字のみ表示 */
  image?: string;
};

/** 商品のアソシエイトリンクURLを返す（Amazonで扱いが無い商品は null） */
export function amazonLinkOf(product: AmazonProduct): string | null {
  if (product.url) return product.url;
  if (product.asin) return amazonProductUrl(product.asin);
  return null;
}

/** おすすめ商品コレクション。ここに足すだけでサイトに貯まっていく */
export const AMAZON_PRODUCTS: AmazonProduct[] = [
  // ---- コレクター用品 ----
  {
    name: "EYESRAIL Boxx Guardian ポケカ用BOXローダー",
    image: "https://www.eyesrail.com/cdn/shop/products/RS2.jpg?v=1708566139",
    description:
      "未開封BOXをそのまま入れて守る透明ケース。UVカット・国内製造で、大切なBOXの保管とディスプレイに。",
    category: "collector",
    mercariKeyword: "Boxx Guardian BOXローダー",
    url: "https://link.amazon/B021hgRzq",
  },
  {
    name: "sunista カードの鎧 マグネットローダー 35pt",
    image: "https://yoroi-tcgsupply.jp/cdn/shop/files/2_9006d4af-296a-4e8d-a7ca-7d64bb2983a8.png?v=1752995404",
    description:
      "公式スリーブを付けたまま収納できるマグネットローダー。UVカット仕様、スタンド付きでそのまま飾れます。",
    category: "collector",
    mercariKeyword: "カードの鎧 マグネットローダー",
    url: "https://link.amazon/B07LPVN3A",
  },
  {
    name: "R LINE カドまるスリーブ インナー Ver.2 100枚",
    description:
      "四隅が丸くカードの角にフィットするインナースリーブ。ローダーに入れる前の下地保護の定番です。",
    category: "collector",
    mercariKeyword: "カドまるスリーブ",
    url: "https://link.amazon/B0dRzBGOs",
  },
  {
    name: "コミック忍者プレミアム 透明ブックカバー 新書版 100枚",
    description:
      "新書判コミック用の透明ブックカバー（厚口40ミクロン）。初版・特典付きの新刊を表紙を見せたまま守ります。",
    category: "collector",
    mercariKeyword: "コミック忍者 ブックカバー 新書",
    url: "https://link.amazon/B0fAW2VTf",
  },
  {
    name: "コミック忍者プレミアム 透明ブックカバー B6版 100枚",
    description:
      "B6判の青年コミック用（厚口40ミクロン）。初版で集めているB6判タイトルをまとめて保護できます。",
    category: "collector",
    mercariKeyword: "コミック忍者 ブックカバー B6",
    url: "https://link.amazon/B041jSPWx",
  },
  {
    name: "LIUDU カードファイル 9ポケット 360枚収納 ブラック",
    description:
      "9ポケットで最大360枚を収納できるカードバインダー。PP素材の表紙と落下防止の弾性バンド付きで、集めたトレカの整理・保管の定番です。",
    category: "collector",
    mercariKeyword: "カードファイル 9ポケット 360枚",
    asin: "B097PP98DG",
  },
  {
    name: "Ultra Pro トップローダー＆カードスリーブ バンドル 200ct",
    image: "https://ultrapro.com/cdn/shop/products/83665_AW12120_TL-Sleeves_200ct_side.png?crop=center&height=1200&v=1778057420&width=1200",
    description:
      "3×4インチのトップローダーとカードスリーブが各200枚入った、コレクター定番ブランドUltra Proのセット（型番83665）。貴重なカードの保管・発送時の保護にまとめて揃えられます。",
    category: "collector",
    mercariKeyword: "Ultra Pro トップローダー 200",
    asin: "B08B9LWQ36",
  },
  {
    name: "Ultra Pro 9ポケット シルバーシリーズ ページプロテクター 100枚",
    image: "https://ultrapro.com/cdn/shop/files/81442.jpg-Edited.png?crop=center&height=1200&v=1795745280&width=1200",
    description:
      "3リングバインダーに入れて使う9ポケットのリフィルページ100枚入り。無酸・非PVCのアーカイブセーフ素材で、集めたトレカをページ単位で整理・保管する定番です。",
    category: "collector",
    mercariKeyword: "Ultra Pro 9ポケット ページ 100枚",
    asin: "B07M93F5RP",
  },
  {
    name: "エポック社 カードスリーブ レギュラーサイズ ソフト 110枚入",
    description:
      "レギュラーサイズ（66×92mm）のカードを1枚ずつ守るソフトスリーブ110枚入り。透明度が高く、ポケカなどの保管・発送時の下地保護の定番です。",
    category: "collector",
    mercariKeyword: "エポック カードスリーブ レギュラー",
    asin: "B00297UAHK",
  },
  {
    name: "KMC カードバリアー ハイパーマット ブラック",
    description:
      "背面エンボス加工でシャッフルしやすく、傷が付きにくいマットスリーブ。対戦で使うデッキの保護に選ばれ続ける、KMCの定番シリーズです。",
    category: "collector",
    mercariKeyword: "KMC ハイパーマット ブラック",
    asin: "B00CJ7415M",
  },
  {
    name: "KMC パーフェクトサイズ インナースリーブ 100枚 5パック",
    description:
      "標準サイズのカードにぴったり収まる薄型インナースリーブ（64×89mm）100枚入りの5パックセット。ハイパーマット等の外側スリーブと二重で使う、KMCの定番下地保護です。",
    category: "collector",
    mercariKeyword: "KMC パーフェクトサイズ インナースリーブ",
    asin: "B09DLBCWVP",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ サファイア 100枚 AT-11028",
    description:
      "背面がマットな質感でシャッフルしやすい、厚さ120μmの定番スリーブ100枚入り（63×88mm）。TCGplayerのサプライ売れ筋でも上位のDragon Shield製で、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット サファイア",
    asin: "B07DXLNYH4",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ ブラック 100枚 AT-11002",
    description:
      "背面マットでシャッフルしやすく、裏面が不透明な黒で透けにくい定番スリーブ100枚入り（63×88mm、厚さ120μm）。TCGplayerの2026年12月サプライ売れ筋でも上位のDragon Shield製で、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット ブラック",
    asin: "B00WX57O7M",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ ゴールド 100枚 AT-11006",
    description:
      "背面マットでシャッフルしやすく、メタリックなゴールドの背面が目を引く定番スリーブ100枚入り（63×88mm、厚さ120μm）。Dragon Shield製で、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット ゴールド",
    asin: "B07B8RJDXT",
  },
  {
    name: "Cardboard Gold プレミアム トップローダー 250枚 3×4インチ",
    description:
      "1985年創業の老舗Cardboard Gold製、標準サイズ（3×4インチ）カード用の硬質トップローダー250枚セット。35pt対応の超透明PVCで、まとめ買いして発送・保管に使うコレクターの消耗サプライです。",
    category: "collector",
    mercariKeyword: "トップローダー 250枚 Cardboard Gold",
    asin: "B00IWTTKLQ",
  },
  {
    name: "Cardboard Gold カードセイバー1 セミリジッドホルダー 200枚",
    description:
      "PSAの提出ガイドでも指定される、鑑定提出用のセミリジッド（半硬質）ホルダー200枚入り。トップローダーより薄くしなる素材で、貴重なカードを鑑定に出すときの定番サプライです。",
    category: "collector",
    mercariKeyword: "カードセイバー1 Cardboard Gold",
    asin: "B00THQ4O1Y",
  },
  {
    name: "やのまん カードプロテクター オーバーガードZ 50枚入（68×93mm）",
    description:
      "スタンダードサイズ（68×93mm）対応の超硬質オーバースリーブ50枚入り。キャラクタースリーブの上から被せて絵柄とカードをまとめて守る、やのまんの定番です。Amazon売れ筋ランキングでもトレーディングカード用スリーブ上位のロングセラーです。",
    category: "collector",
    mercariKeyword: "やのまん オーバーガードZ",
    asin: "B003CP0AQE",
  },
  {
    name: "やのまん カードプロテクター インナーガードJr. 100枚入（59×86mm）",
    description:
      "スモールサイズ（59×86mm）のカードにぴったり収まる薄型インナースリーブ100枚入り。遊戯王など小さめカードの下地保護の定番で、オーバーガードZと合わせて使うコレクターも多い、やのまんのロングセラーです。",
    category: "collector",
    mercariKeyword: "やのまん インナーガードJr",
    asin: "B003CP0AQO",
  },
  {
    name: "Ultra Pro ONE-Touch マグネットローダー 35pt ブラックボーダー 5個パック",
    description:
      "スライドヒンジとマグネットで開閉する、標準サイズカード（35ptまで）用の硬質ホルダー5個パック。UVカット・ダイヤモンドコーナー仕様で、大切な1枚をそのまま飾って守るUltra Proの定番です。",
    category: "collector",
    mercariKeyword: "Ultra Pro ONE-Touch 35pt マグネットローダー",
    asin: "B07PJ1L5G5",
  },
  {
    name: "Ultra Pro Eclipse 9ポケット PROバインダー ジェットブラック（E-15219）",
    description:
      "サイドローディング式9ポケットで最大360枚を収納できる固定ページ式バインダー。無酸・非PVCのアーカイブセーフ素材で、エラスティックストラップ留め。セットで集めたトレカをそのまま見せて保管する定番です。",
    category: "collector",
    mercariKeyword: "Ultra Pro Eclipse PROバインダー 9ポケット",
    asin: "B07W65T6VT",
  },
  {
    name: "EOMMOE マグネットローダー 35pt ローダー5個+スタンド5個セット（インナースリーブ付き）",
    description:
      "インナースリーブ付きの35pt対応マグネットローダー5個と、角度を付けられるディスプレイスタンド5個のセット。UVカット仕様で、大切な1枚をそのまま立てて飾れます。",
    category: "collector",
    mercariKeyword: "EOMMOE マグネットローダー 35pt",
    asin: "B09SP2CYJ6",
  },
  {
    name: "やのまん カードプロテクター ハードX ブラック 80枚入（66×92mm）",
    description:
      "硬厚素材とエンボス加工でシャッフルしやすく、背面が透けない2重カラー仕様のカラースリーブ80枚入り。スタンダードサイズ（63×88mm）対応で、対戦用デッキの保護に選ばれるやのまんの定番です。",
    category: "collector",
    mercariKeyword: "やのまん ハードX ブラック",
    asin: "B0DX7JH6HC",
  },
  {
    name: "やのまん カードプロテクター オーバーガードZ Jr. 50枚入（64×91mm）",
    description:
      "スモールサイズ（59×86mm）カード用スリーブの上から被せる、最硬クラスのオーバースリーブ50枚入り。インナーガードJr.と合わせて使う、遊戯王など小さめカードの保護の定番です。",
    category: "collector",
    mercariKeyword: "やのまん オーバーガードZ Jr",
    asin: "B0CDGSQ527",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ ブルー 100枚 AT-11003",
    description:
      "背面マットでシャッフルしやすく、厚さ120μmの定番スリーブ100枚入り（63×88mm）。既存のサファイア・ブラック・ゴールドと並ぶDragon Shieldの定番カラーで、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット ブルー",
    asin: "B00WX57OKY",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ マゼンタ 100枚 AT-11026",
    description:
      "背面マットでシャッフルしやすく、鮮やかなマゼンタの背面が目を引く定番スリーブ100枚入り（63×88mm、厚さ120μm）。Dragon Shield製で、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット マゼンタ",
    asin: "B078SVTDQ9",
  },
  {
    name: "Ultimate Guard Katana スリーブ スタンダードサイズ ブラック 100枚（UGD010112）",
    description:
      "日本製のプレミアムスリーブKatanaのスタンダードサイズ（66×91mm）100枚入り。シャッフルしやすさと耐久性で対戦プレイヤーに選ばれる定番で、ヨドバシ等のスリーブ売れ筋でも常連です。背面は不透明なブラックで透けにくいのも特徴です。",
    category: "collector",
    mercariKeyword: "Katana スリーブ ブラック 100枚",
    asin: "B00J5H1DNM",
  },
  {
    name: "ドラゴンシールド マットデュアルスリーブ 標準サイズ Valor 100枚 AT-15059",
    description:
      "内側が黒の二層構造で裏面が完全に透けないMatte Dualシリーズの100枚入り（63×88mm）。背面マットでシャッフルしやすく、両面カードを使うデッキでも安心なDragon Shieldの定番です。公式カタログでAT-15059＝Valorと確認できるモデルです。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マットデュアル Valor",
    asin: "B0C7HN3XL9",
  },
  {
    name: "ドラゴンシールド マットスリーブ 標準サイズ ジェット 100枚 AT-11024",
    description:
      "背面マットでシャッフルしやすく、星空のような黒の背面が特徴の定番スリーブ100枚入り（63×88mm、厚さ120μm）。ヨドバシでも型番11024＝ジェットとして掲載されるDragon Shield製で、対戦用デッキの保護に。",
    category: "collector",
    mercariKeyword: "ドラゴンシールド マット ジェット",
    asin: "B073G88D1M",
  },
  // ---- 日用品・季節もの ----
  {
    name: "パナソニック eneloop 単3形 4本パック",
    image: "https://panasonicjp.scene7.com/is/image/panasonicjp/BK-3MCD_4H%E3%83%91%E3%83%83%E3%82%B1%E3%83%BC%E3%82%B8",
    description:
      "繰り返し使える充電池の定番。リモコンやゲームのコントローラーの入れ替え用に、災害時の備蓄用に、1セットあると安心です。",
    category: "daily",
    mercariKeyword: "エネループ 単3 4本",
    url: "https://link.amazon/B03lyoMri",
  },
  {
    name: "ニベア クリーム 大缶 169g",
    image: "https://www.kao-kirei.com/content/dam/sites/kao/www-kao-kirei-com/jp/ja/item/khg/nivea/25991616/GG01.jpg",
    description:
      "顔・体・手と全身に使える保湿クリームの定番。大容量で家族でシェアでき、乾燥が気になる季節の必需品です。",
    category: "daily",
    mercariKeyword: "ニベア クリーム 大缶 169g",
    url: "https://link.amazon/B0i7PVuhk",
  },
  {
    name: "バブ たくらみ シトラス&ウッディの香り 20錠入",
    image: "https://www.kao-kirei.com/content/dam/sites/kao/www-kao-kirei-com/jp/ja/item/khg/bub/25439759/GG01.jpg",
    description:
      "炭酸の泡で温浴効果を高める医薬部外品の入浴剤。寒い日や年末の疲れを、湯船でリセットしたい日に。",
    category: "daily",
    mercariKeyword: "バブ たくらみ 20錠",
    url: "https://link.amazon/B088Wkh85",
  },
  {
    name: "サーモス 真空断熱タンブラー 420ml JDE-420 S",
    image: "https://www.thermos.jp/info/news_file/file/20160216_jde_product.jpg",
    description:
      "真空断熱で温かい飲み物が冷めにくく、結露もしにくいタンブラー。食洗機対応で、在宅ワークのデスク用に1つあると快適です。",
    category: "daily",
    mercariKeyword: "サーモス タンブラー 420ml",
    url: "https://link.amazon/B0aa5uSZa",
  },
  {
    name: "ユニ・チャーム 超立体マスク 大きめ 30枚入",
    description:
      "ノーズフィットつきでスキマを作りにくい立体マスク。日本製の30枚入りで、風邪・インフルシーズンの家族分の備えに。",
    category: "daily",
    mercariKeyword: "超立体マスク 大きめ 30枚",
    url: "https://link.amazon/B0iHJEtoy",
  },
  {
    name: "レック 激落ちくん 大容量 カットタイプ 120個入",
    description:
      "水だけで汚れを落とすメラミンスポンジの大容量パック。年末の大掃除に、キッチン・浴室・洗面台の頑固な汚れ用に。",
    category: "daily",
    mercariKeyword: "激落ちくん 120個",
    url: "https://link.amazon/B08tDX6xt",
  },
  {
    name: "い・ろ・は・す 2L ×8本（Amazon限定）",
    image: "https://www.coca-cola.com/content/dam/onexp/jp/ja/brands/ilohas/product_i-lohas_1-v2.png",
    description:
      "Amazon限定のケース販売。普段の飲み水にも、備蓄のローリングストックにも回せます。重い水は通販のまとめ買いが正解です。",
    category: "daily",
    mercariKeyword: "いろはす 2L 8本",
    url: "https://link.amazon/B06aQeTQz",
  },
  {
    name: "東和産業 激速ふとん圧縮パック L",
    description:
      "スティック掃除機で圧縮できる布団圧縮袋。来客用布団の保管や、年末のクローゼット整理にどうぞ。",
    category: "daily",
    mercariKeyword: "激速ふとん圧縮パック",
    url: "https://link.amazon/B06eODOEz",
  },
  {
    name: "Himawari Style 卓上加湿器 USB 350ml",
    description:
      "USB給電の小型超音波式加湿器。静音設計・空焚き防止機能つきで、デスクや枕元の乾燥対策に1台。",
    category: "daily",
    mercariKeyword: "卓上加湿器 USB 350ml",
    url: "https://link.amazon/B0d8NZmFI",
  },
  {
    name: "ICSselection 5年保存水 2L×6本",
    description:
      "製造から5年保存できる備蓄用ミネラルウォーター。防災備蓄の見直しに、普段の水と分けて1ケース備えておく安心を。",
    category: "daily",
    mercariKeyword: "5年保存水 2L 6本",
    url: "https://link.amazon/B0aX1c0ne",
  },
  {
    name: "サントリー 天然水 ラベルレス 2L×9本（南アルプス）",
    description:
      "ミネラルウォーターの定番、サントリー天然水のラベルレスケース販売。ラベルがない分ゴミ捨てが楽で、普段の飲み水にも備蓄のローリングストックにも回せます。",
    category: "daily",
    mercariKeyword: "サントリー 天然水 2L 9本",
    asin: "B09G9YRX1P",
  },
  {
    name: "アタックZERO ドラム式専用 詰め替え 2100g",
    description:
      "ドラム式専用の濃縮液体洗剤の大容量詰め替え。生乾き臭や洗剤残りを抑える洗浄力で、まとめ買い需要の高い洗濯洗剤の定番です。",
    category: "daily",
    mercariKeyword: "アタックZERO ドラム式 詰め替え",
    asin: "B0CWLBNBQQ",
  },
  {
    name: "ボールド ジェルボール 4in1 プレミアムブロッサム 詰め替え 110個",
    description:
      "1粒入れるだけで洗浄・柔軟・消臭・香り付けまで済むジェルボール洗剤の大容量110個入り。詰め替えのまとめ買い需要が高い、P&Gの定番です。",
    category: "daily",
    mercariKeyword: "ボールド ジェルボール 110個",
    asin: "B0DC6BRP13",
  },
  {
    name: "アリエール ジェルボール4D 詰め替え 99個",
    description:
      "計量いらずで1粒入れるだけのジェルボール洗剤の大容量99個入り詰め替え。炭酸機能でハジける洗浄力が売りの、まとめ買い需要が高いP&Gの定番です。",
    category: "daily",
    mercariKeyword: "アリエール ジェルボール 99個",
    asin: "B0B77846LX",
  },
  {
    name: "キュキュット CLEAR泡スプレー 無香性 つめかえ用 1250ml（デカラクサイズ）",
    description:
      "スプレーして流すだけで、ミゾやスキマの脂汚れまでこすらず洗える食器用洗剤の大容量つめかえ1250ml。水筒やタッパーの洗いにくい汚れ用に、まとめ買い需要が高い花王の定番です。",
    category: "daily",
    mercariKeyword: "キュキュット CLEAR泡スプレー 詰め替え",
    asin: "B0BT71QCP3",
  },
  {
    name: "レノア ハピネス 夢ふわタッチ シャインマスカット 詰め替え 1,620mL",
    description:
      "植物由来エッセンシャルオイル配合の柔軟剤、ナチュラルシリーズのシャインマスカットの香りの詰め替え1,620mL。約4.3か月分使える大容量で、まとめ買い需要が高いP&Gの定番です。",
    category: "daily",
    mercariKeyword: "レノア ハピネス シャインマスカット 詰め替え",
    asin: "B0CQ4GKBVS",
  },
  {
    name: "ワイドハイター EXパワー 液体 詰め替え用 880ml×3個",
    description:
      "洗剤だけでは落ちないニオイの元まで分解する、色柄物にも使える酸素系漂白剤の詰め替え880ml×3個セット。部屋干し臭や蓄積臭対策に、まとめ買い需要が高い花王の定番です。",
    category: "daily",
    mercariKeyword: "ワイドハイター EXパワー 詰め替え 880ml",
    asin: "B08GKLMKWW",
  },
  {
    name: "ライオン NANOX one PRO 詰め替え用 1010g 2個セット",
    description:
      "ニオイ・汚れ・黄ばみまで1本で断つ高濃度コンプリートジェルの詰め替え1010g×2個セット。すすぎ1回対応の濃縮タイプで、まとめ買い需要が高いライオンの定番洗濯洗剤です。",
    category: "daily",
    mercariKeyword: "NANOX one PRO 詰め替え 1010g",
    asin: "B0GNJD6GYM",
  },
  {
    name: "ネピア 鼻セレブ ティシュ 400枚（200組）×10箱（Amazon.co.jp限定）",
    description:
      "トリプル保湿と植物由来スクワラン配合でしっとりした肌ざわりの保湿ティシュ、200組×10箱のハーフケース販売（Amazon.co.jp限定）。風邪・花粉シーズンに鼻まわりが荒れやすい方のまとめ買い需要が高い、ネピアの定番です。",
    category: "daily",
    mercariKeyword: "鼻セレブ ティシュ 10箱",
    asin: "B0CK4RHJ9M",
  },
  {
    name: "ジョンソン パイプユニッシュ 800g×3本 手袋付き",
    description:
      "排水口に注いで15〜30分置いて流すだけの塩素系パイプクリーナー、800g×3本にお掃除用手袋が付いたセット。年末の大掃除で浴室・洗面所・台所の排水口をまとめてケアする、まとめ買い需要が高いジョンソンの定番です。",
    category: "daily",
    mercariKeyword: "パイプユニッシュ 800g 3本",
    asin: "B0823LJC5B",
  },
  {
    name: "スコッティ フラワーボックス 長持ちティシュー 500枚（250組） 20箱",
    description:
      "1箱500枚（250組）の長持ちタイプが20箱入ったコンパクトケース品。箱の取り替え回数が減らせるため、ティシュの消費が多い家庭のまとめ買い需要が高い、日本製紙クレシアの定番です。",
    category: "daily",
    mercariKeyword: "スコッティ フラワーボックス 長持ち 20箱",
    asin: "B0D1KH3MZ4",
  },
  {
    name: "ライオン ルックプラス バスタブクレンジング 銀イオンプラス 詰め替え 2000ml ハーバルグリーンの香り",
    description:
      "浴槽にスプレーして60秒待って流すだけ、こすらず洗える浴槽洗剤の詰め替えウルトラジャンボ2000ml。銀イオンプラス配合でピンク汚れも防ぐ、年末の大掃除にも回せるライオンの定番です。",
    category: "daily",
    mercariKeyword: "ルックプラス バスタブクレンジング 詰め替え 2000ml",
    asin: "B0C1N1NHTM",
  },
  {
    name: "スコッティ フラワーパック 3倍長持ち トイレットペーパー ダブル 75m 12ロール",
    description:
      "1ロール75mで通常の約3倍長持ちし、12ロールで36ロール分の長さになるトイレットペーパー。交換の手間と収納スペースを減らせる、まとめ買い需要が高い日本製紙クレシアの定番です。",
    category: "daily",
    mercariKeyword: "スコッティ 3倍長持ち トイレットペーパー 12ロール",
    asin: "B085GDK3FH",
  },
  {
    name: "ファブリーズ 消臭+除菌 PREMIUM 清潔なランドリーの香り 詰め替え 超特大 1240mL",
    description:
      "消臭＋除菌成分最高レベル配合の布用消臭スプレー、つめかえ用4回分の超特大1240mL。洗いにくい寝具や衣類のニオイ対策に毎日使うものだからこそ、まとめ買い需要が高いP&Gの定番です。",
    category: "daily",
    mercariKeyword: "ファブリーズ プレミアム 詰め替え 1240mL",
    asin: "B0F3D2PSFP",
  },
  {
    name: "ウタマロクリーナー 詰替 350ml Amazon限定お得3袋セット",
    description:
      "キッチン・浴室・トイレ・床まで水拭きできる場所に1本で使える中性住宅用クリーナーの詰替350ml×3袋セット（Amazon限定）。年末の大掃除で家中をまとめて掃除する時期に買い置きが効く、まとめ買い需要が高い東邦の定番です。",
    category: "daily",
    mercariKeyword: "ウタマロクリーナー 詰め替え 350ml",
    asin: "B0DLBF5QYL",
  },
  {
    name: "カビキラー カビ取り剤 本体1000g＋付け替え用1000g お掃除手袋付き",
    description:
      "特大サイズ1000gの本体と付け替え用1000gに、お掃除用手袋が付いたセット。強力浸透成分でゴムパッキンの黒カビまで効くジョンソンの定番で、年末の大掃除で浴室をまとめてケアする時期に買い置きが効く、まとめ買い需要が高いセットです。",
    category: "daily",
    mercariKeyword: "カビキラー 1000g 本体 付け替え",
    asin: "B08HM7PW6M",
  },
  // ---- 新刊コミック ----
  {
    name: "WIND BREAKER (28)（少年マガジンKC）",
    image: "https://img.hanmoto.com/bd/img/9784065457184_600.jpg",
    description:
      "2026年12月9日発売の最新刊。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "WIND BREAKER 28巻",
    url: "https://link.amazon/B0dNwPmG6",
  },
  {
    name: "薫る花は凛と咲く (25)（少年マガジンKC）",
    image: "https://img.hanmoto.com/bd/img/9784065461822_600.jpg",
    description:
      "2026年12月9日発売。アニメ化で人気が大きく広がった青春ラブコメの最新刊。対象書店では描き下ろしイラストカード特典も。",
    category: "manga",
    mercariKeyword: "薫る花は凛と咲く 25巻",
    url: "https://link.amazon/B03QxBGkU",
  },
  {
    name: "ゆびさきと恋々 (15) 通常版（KCデザート）",
    image: "https://img.hanmoto.com/bd/img/9784065460627_600.jpg",
    description:
      "2026年12月11日発売の通常版。紙の単行本で揃えている方は発売日に。同日発売の特装版（トラベルPASSノート付き）もあります。",
    category: "manga",
    mercariKeyword: "ゆびさきと恋々 15巻",
    url: "https://link.amazon/B04OQe7Ju",
  },
  {
    name: "ONE PIECE (116)（ジャンプコミックス）",
    image: "https://img.hanmoto.com/bd/img/9784088852348_600.jpg",
    description:
      "2026年12月4日発売の最新刊。巻タイトルは「世界の王」で、イム様がエルバフに降臨する注目の巻です。初版で揃える方はお早めに。",
    category: "manga",
    mercariKeyword: "ONE PIECE 116巻",
    asin: "4088852346",
  },
  {
    name: "生徒会にも穴はある！ (14)（KCデラックス）",
    description:
      "2026年12月16日発売の最新刊。TVアニメ放送中で累計300万部を突破した人気作です。対象書店ではボイス特典付きイラストカードの配布も。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "生徒会にも穴はある 14巻",
    asin: "4065462207",
  },
  {
    name: "カグラバチ (13)（ジャンプコミックス）",
    description:
      "2026年12月28日発売予定の最新刊。TVアニメ化も決まった人気作で、斉廷戦争編に入る注目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "カグラバチ 13巻",
    asin: "4088853199",
  },
  {
    name: "ダンダダン (27)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。TVアニメ第3期が2027年放送予定で、原作・アニメ両方が動き出す時期の注目巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ダンダダン 27巻",
    asin: "408885408X",
  },
  {
    name: "ブルーピリオド (20)（アフタヌーンKC）",
    description:
      "2026年12月22日発売予定の最新刊。マンガ大賞2020受賞、TVアニメ化・実写映画化もされた美術系青春漫画で、同日には初の公式画集も発売されます。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ブルーピリオド 20巻",
    asin: "4065460433",
  },
  {
    name: "ダーウィン事変 (12)（アフタヌーンKC）",
    description:
      "2026年12月22日発売予定の最新刊。マンガ大賞2022受賞、TVアニメ化もされた話題作で、同日にブルーピリオド20巻と並ぶアフタヌーンKCの注目巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ダーウィン事変 12巻",
    asin: "4065461243",
  },
  {
    name: "出禁のモグラ (14)（モーニングKC）",
    description:
      "2026年12月22日発売予定の最新刊。江口夏実の人気作で、同日にはエコバッグ付き限定版も発売されます。通常版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "出禁のモグラ 14巻",
    asin: "406546174X",
  },
  {
    name: "アオアシ ブラザーフット (4)（ビッグコミックス）",
    image: "https://img.hanmoto.com/bd/img/9784098642014_600.jpg",
    description:
      "2026年12月28日発売予定の最新刊。『アオアシ』のスピンオフで、葦人の兄・瞬がAC愛媛ユースで公式戦に挑む注目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "アオアシ ブラザーフット 4巻",
    asin: "4098642018",
  },
  {
    name: "SAKAMOTO DAYS (30)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。週刊少年ジャンプでの連載が完結し、最終31巻へつながる注目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "SAKAMOTO DAYS 30巻",
    asin: "4088853180",
  },
  {
    name: "忘却バッテリー (25)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。TVアニメ第2期が2027年4月から放送予定で、放送前に原作を追うタイミングの巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "忘却バッテリー 25巻",
    asin: "4088853067",
  },
  {
    name: "青の祓魔師 (35)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。前巻から約8か月ぶりの新刊で、最終章へ向かう注目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "青の祓魔師 35巻",
    asin: "4088853253",
  },
  {
    name: "キン肉マン (95)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。週プレNEWSで連載が続く長寿人気作の節目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "キン肉マン 95巻",
    asin: "4088853075",
  },
  {
    name: "ダークギャザリング (21)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。TVアニメ第2期の2027年放送も決まったオカルトホラーの注目巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ダークギャザリング 21巻",
    asin: "4088852737",
  },
  {
    name: "ふつうの軽音部 (13)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。2026年12月にTVアニメ化（2027年7月放送）が発表されたばかりの、ジャンプ＋発の軽音部青春漫画です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ふつうの軽音部 13巻",
    asin: "4088853059",
  },
  {
    name: "ケントゥリア (11)（ジャンプコミックス）",
    image: "https://img.hanmoto.com/bd/img/9784088854151_600.jpg",
    description:
      "2027年1月4日発売予定の最新刊。少年ジャンプ＋で連載中のダークファンタジーで、奴隷船から始まる物語の注目の巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ケントゥリア 11巻",
    asin: "4088854152",
  },
  {
    name: "僕とロボコ (29)（ジャンプコミックス）",
    description:
      "2027年1月4日発売予定の最新刊。週刊少年ジャンプ連載のギャグ漫画で、今巻は表紙パロディも話題です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "僕とロボコ 29巻",
    asin: "4088853318",
  },
  {
    name: "ひらやすみ (11)（ビッグコミックス）",
    description:
      "2026年12月28日発売予定の最終巻。累計180万部突破、2027年1月からTVアニメも始まる人気作の完結巻です。対象書店では全巻収納BOXの配布キャンペーンも。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "ひらやすみ 11巻",
    asin: "4098641968",
  },
  {
    name: "マリッジトキシン (20)（ジャンプコミックス）",
    image: "https://img.hanmoto.com/bd/img/9784088853390_600.jpg",
    description:
      "2027年1月4日発売予定の最新刊。TVアニメ第2期が翌1月5日から放送開始で、原作とアニメが同時に動き出すタイミングの注目巻です。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "マリッジトキシン 20巻",
    asin: "4088853393",
  },
  {
    name: "グレイキースの魔界語訳録 (1)（ジャンプコミックス）",
    image: "https://img.hanmoto.com/bd/img/9784088853307_600.jpg",
    description:
      "2027年1月4日発売予定の第1巻。『キメツ学園！』の帆上夏希が週刊少年ジャンプで連載する新作で、帯には『鬼滅の刃』の吾峠呼世晴の推薦コメントも。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "グレイキースの魔界語訳録 1巻",
    asin: "408885330X",
  },
  {
    name: "WIND BREAKER (29)（少年マガジンKC）",
    description:
      "2027年1月7日発売予定の最新刊。第28巻との2か月連続刊行の巻で、対象書店では描き下ろしイラストカード特典、初版限定でステッカー封入も。初版で揃える方は発売日チェックを。",
    category: "manga",
    mercariKeyword: "WIND BREAKER 29巻",
    asin: "4065465117",
  },
  // ---- 家電・時計・高単価 ----
  {
    name: "HOKUTO 防湿庫・ドライボックス HS-51L（51L）",
    description:
      "湿度を自動で一定に保つ電子防湿庫の定番。カメラ・レンズはもちろん、高額なトレカや腕時計の保管にも使われています。",
    category: "premium",
    mercariKeyword: "HOKUTO 防湿庫 HS-51L",
    asin: "B07FM3M3Z3",
  },
  {
    name: "カシオ G-SHOCK GA-2100-1A1JF",
    image: "https://www.casio.com/content/dam/casio/product-info/locales/jp/ja/timepiece/product/watch/G/GA/GA2/GA-2100-1A1/assets/GA-2100-1A1.png.transform/main-visual-sp/image.png",
    description:
      "「カシオーク」の愛称で人気の八角形ベゼルモデル。薄型・軽量で普段使いしやすく、フリマでも相場が安定している定番の1本です。",
    category: "premium",
    mercariKeyword: "G-SHOCK GA-2100-1A1JF",
    asin: "B07VCHDWVR",
  },
  {
    name: "パナソニック ヘアドライヤー ナノケア EH-NA0J-A（ディープネイビー）",
    image: "https://panasonic.jp/content/dam/panasonic/jp/ja/hair/products/EH-NA0J/img/EH-NA0J_products_ogimage_2307.jpg",
    description:
      "高浸透ナノイー＆ミネラル搭載のパナソニック最上位ドライヤー。大風量で速く乾き、髪の仕上がりで選ばれ続けるロングセラーです。",
    category: "premium",
    mercariKeyword: "パナソニック ナノケア EH-NA0J",
    asin: "B0B72L6K9P",
  },
  {
    name: "フィリップス ソニッケアー ダイヤモンドクリーン9000 HX9911/14（Amazon限定）",
    description:
      "毎分約31,000ストロークの音波振動で歯垢を落とす上位電動歯ブラシ。アプリ連携対応、トラベルケース付きのAmazon限定モデルです。",
    category: "premium",
    mercariKeyword: "ソニッケアー ダイヤモンドクリーン HX9911",
    asin: "B0FL843V6R",
  },
  {
    name: "SwitchBot ロボット掃除機 K10+",
    image: "https://cdn.shopify.com/s/files/1/0522/2458/9999/files/K10__01_V3_2x_2f0f944c-797c-41c6-a850-97751c037217.png?v=1766460243",
    description:
      "直径約25cmの超小型ボディでソファの下にも入れるロボット掃除機。自動ゴミ収集ステーション付きで、ゴミ捨ては約90日に1回で済みます。",
    category: "premium",
    mercariKeyword: "SwitchBot ロボット掃除機 K10+",
    asin: "B0BYZ4FFLJ",
  },
  {
    name: "パナソニック 衣類乾燥除湿機 F-YHVX120-W（ハイブリッド方式）",
    image: "https://panasonicjp.scene7.com/is/image/panasonicjp/F-YHVX120_%E6%A8%99%E6%BA%96%E3%83%95%E3%83%AA?wid=1200&hei=630",
    description:
      "ナノイーX搭載のハイブリッド方式除湿機。部屋干しの衣類をカラッと乾かし、梅雨どきにフリマ相場も動きやすい人気機種です。",
    category: "premium",
    mercariKeyword: "パナソニック 除湿機 F-YHVX120",
    asin: "B09VX9JXQD",
  },
  {
    name: "象印 スチーム式加湿器 EE-DC50-WA（4.0L）",
    image: "https://www.zojirushi.co.jp/syohin/assets/img/life/humidifier/ee-dc/ogp.png",
    description:
      "沸とうさせた清潔な蒸気で加湿するポット型加湿器。フィルター不要でお手入れが楽な、冬の乾燥対策の定番モデルです。",
    category: "premium",
    mercariKeyword: "象印 スチーム式加湿器 EE-DC50",
    asin: "B09F5Y8VQX",
  },
  {
    name: "キヤノン PowerShot SX740 HS ブラック",
    image: "https://personal.canon.jp/-/media/Project/Canon/CanonJP/Personal/product/compact-digital-camera/powershot/sx740hs/image/powershotsx740hs-750x370.jpg?sc_lang=ja-JP&hash=C6F13459D07BB45DF3B229EF29E35D61",
    description:
      "光学40倍ズームと4K動画に対応した高倍率コンデジ。BCNの月間売れ筋ランキングで首位に立つ人気モデルで、運動会や旅行の望遠撮影に。フリマでも中古相場が安定しています。",
    category: "premium",
    mercariKeyword: "PowerShot SX740 HS",
    asin: "B07G2LG3XZ",
  },
  {
    name: "富士フイルム instax mini Evo ブラック",
    image: "https://asset.fujifilm.com/www/jp/files/2021-11/b6f452c58f26048ea6b6793e3f08c688/thumb_minievo_overview_01_0.jpg",
    description:
      "撮った写真を選んで印刷できるハイブリッドチェキ。スマホプリンターとしても使え、100通りのエフェクトで楽しめる、チェキ売れ筋の定番モデルです。",
    category: "premium",
    mercariKeyword: "instax mini Evo ブラック",
    asin: "B0C85H3GTH",
  },
  {
    name: "KODAK PIXPRO FZ55 ブラック",
    image: "https://kodakpixpro.com/cameras/friendly-zoom/fz55/images/hero-slider/slide01.png",
    description:
      "約106gの超軽量ボディに光学5倍ズームを搭載した手頃なコンデジ。BCNランキング上位の常連で、初めてのデジカメや持ち歩き用のサブ機に選ばれています。",
    category: "premium",
    mercariKeyword: "PIXPRO FZ55",
    asin: "B09ZRN1N3Z",
  },
  {
    name: "パナソニック LUMIX DC-TZ99-K ブラック",
    image: "https://panasonicjp.scene7.com/is/image/panasonicjp/TZ99_K_slant_on?fmt=png-alpha&wid=1200&hei=630",
    description:
      "LEICAレンズの光学30倍ズームを搭載した旅行向けコンデジ。4K PHOTOや自撮りしやすいチルト液晶つきで、BCNランキングでも上位に入る売れ筋です。",
    category: "premium",
    mercariKeyword: "LUMIX TZ99",
    asin: "B0G81RRXJ4",
  },
  {
    name: "キヤノン EOS R50 RF-S18-45 IS STM レンズキット ブラック",
    image: "https://personal.canon.jp/-/media/Project/Canon/CanonJP/Personal/product/camera/eos/r50/image/eosr50.jpg?sc_lang=ja-JP&hash=2D15234FF3EC5AF69F2546D573271C03",
    description:
      "本体約375gの軽量ボディに被写体検出AFを搭載した、ミラーレス入門の定番キット。価格.comの売れ筋でも上位で、初めてのレンズ交換式カメラに選ばれています。",
    category: "premium",
    mercariKeyword: "EOS R50 レンズキット",
    asin: "B0CBPLD41C",
  },
  {
    name: "ソニー α7C II ボディ シルバー（ILCE-7CM2 S）",
    description:
      "有効約3300万画素のフルサイズセンサーを小型ボディに収めた人気モデル。価格.comのミラーレス売れ筋でも上位の、写真も動画も本格派の1台です。",
    category: "premium",
    mercariKeyword: "α7C II ILCE-7CM2",
    asin: "B0CGW8Q4JM",
  },
  {
    name: "シャープ 加湿空気清浄機 KC-T50-W（プラズマクラスター7000）",
    image: "https://jp.sharp/kuusei/products/kct50/images/ogp.jpg",
    description:
      "空気清浄23畳・加湿14畳まで対応のプラズマクラスター7000搭載モデル。価格.comの加湿空気清浄機売れ筋でも上位の定番で、冬の乾燥対策と空気清浄を1台で済ませたい方に。",
    category: "premium",
    mercariKeyword: "シャープ 加湿空気清浄機 KC-T50",
    asin: "B0DP2KSZDK",
  },
  {
    name: "象印マホービン 炊飯器 5.5合 極め炊き NW-VE10-BA",
    image: "https://www.zojirushi.co.jp/syohin/assets/img/rice/ricecooker/nw-ve/ogp.png",
    description:
      "豪熱沸とうIHで芯までふっくら炊き上げる、5.5合炊きのIH炊飯ジャー。Amazonの炊飯器売れ筋でも上位に入る定番で、30時間までおいしく保温できます。",
    category: "premium",
    mercariKeyword: "象印 炊飯器 NW-VE10",
    asin: "B0C9T4Z4WC",
  },
  {
    name: "ソニー ワイヤレスヘッドホン WH-1000XM5 ブラック",
    image: "https://www.sony.jp/products/picture/WH-1000XM5.jpg",
    description:
      "ノイズキャンセリング性能で長くトップクラスを走るソニーのフラッグシップ。最大30時間再生・マルチポイント対応で、価格.comのヘッドホン売れ筋でも上位の定番です。後継機が出た分、フリマ相場との見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "WH-1000XM5 ブラック",
    asin: "B09Z2QYYD1",
  },
  {
    name: "ダイソン Dyson V12 Detect Slim Absolute",
    description:
      "LEDライトで見えないホコリを浮かび上がらせる、ダイソン最軽量クラスのコードレス掃除機。最長60分運転・液晶ディスプレイ付きで、年末の大掃除の買い替え候補としてフリマ相場も動きやすい1台です。",
    category: "premium",
    mercariKeyword: "Dyson V12 Detect Slim Absolute",
    asin: "B0HJVKRSRY",
  },
  {
    name: "カシオ G-SHOCK DW-5600UE-1JF",
    description:
      "初代のスクエア形を受け継ぐ5600シリーズの基本モデル。20気圧防水・耐衝撃構造で電池寿命は約5年。ヨドバシでも1万円超で売れる定番で、フリマでも相場が安定している入門の1本です。",
    category: "premium",
    mercariKeyword: "G-SHOCK DW-5600UE-1JF",
    asin: "B0CP24Y77K",
  },
  {
    name: "Anker Soundcore Liberty 4 Pro ミッドナイトブラック",
    image: "https://www.ankerjapan.com/cdn/shop/files/A3954-BLACK_1200x1200.jpg?v=1726730609",
    description:
      "ウルトラノイズキャンセリング3.5とハイレゾ対応の完全ワイヤレスイヤホン（型番A3954）。価格.comでも売れ筋の1万円超モデルで、ケース込み最大40時間再生、フリマ相場との見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "Soundcore Liberty 4 Pro",
    asin: "B0D7ZLPSJG",
  },
  {
    name: "パナソニック 炊飯器 SR-UNX101-W おどり炊き ライス＆クッカー 5.5合",
    description:
      "大火力IHの「おどり炊き」でふっくら炊き上げる5.5合炊き。炊飯も調理も1台でこなすIoT対応のライス＆クッカーで、アプリからレシピ追加もできるパナソニックの人気モデルです。",
    category: "premium",
    mercariKeyword: "パナソニック 炊飯器 SR-UNX101",
    asin: "B09923D7FB",
  },
  {
    name: "Apple AirPods Pro 3",
    description:
      "前世代比で最大2倍のアクティブノイズキャンセリングに、心拍センサーやライブ翻訳まで載せたAppleの最新フラッグシップイヤホン（USB-C MagSafeケース）。2025年9月発売で、セール時の価格変動も大きく、フリマ相場との見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "AirPods Pro 3",
    asin: "B0FQFQDN6K",
  },
  {
    name: "ソニー ワイヤレスヘッドホン WH-1000XM6 ブラック",
    description:
      "新プロセッサーQN3と12個のマイクで世界最高クラスのノイズキャンセリングをうたう、ソニーの最新フラッグシップ。最大30時間再生・折りたたみ対応で、先代XM5とのフリマ相場の見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "WH-1000XM6 ブラック",
    asin: "B0F77PMC1P",
  },
  {
    name: "カシオ G-SHOCK GMW-B5000D-1JF",
    description:
      "初代スクエアをフルメタル化した電波ソーラー＋Bluetooth搭載モデル。ITmediaのG-SHOCK売れ筋ランキングでも上位の定番で、フリマでも相場が安定している大人の1本です。",
    category: "premium",
    mercariKeyword: "G-SHOCK GMW-B5000D-1JF",
    asin: "B07BL17CFT",
  },
  {
    name: "カシオ G-SHOCK GA-B2100-1A1JF",
    description:
      "八角形ベゼルの「カシオーク」にBluetoothとタフソーラーを載せた上位モデル。電池交換の手間がなくスマホ連携もできる、1万円超の定番人気モデルで、フリマでも相場が安定しています。",
    category: "premium",
    mercariKeyword: "G-SHOCK GA-B2100-1A1JF",
    asin: "B09YGL9NPG",
  },
  {
    name: "ソニー ワイヤレスノイズキャンセリングイヤホン WF-1000XM5",
    description:
      "統合プロセッサーV2とQN2eで高いノイズキャンセリングを実現した完全ワイヤレスイヤホン。価格.comやBCNの売れ筋でも上位の定番で、後継機が出た分、フリマ相場との見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "WF-1000XM5",
    asin: "B0CBKQZXT7",
  },
  {
    name: "Anker Soundcore Liberty 5 ミッドナイトブラック（A3957）",
    description:
      "ウルトラノイズキャンセリング3.0とハイレゾ対応の完全ワイヤレスイヤホン（型番A3957）。ケース込み最大48時間再生で、Amazonのイヤホン売れ筋でも上位の1万円超モデル。フリマ相場との見比べがいがある1台です。",
    category: "premium",
    mercariKeyword: "Soundcore Liberty 5",
    asin: "B0DRVB48LJ",
  },
  {
    name: "BALMUDA The Toaster ショコラ K11A-CW",
    description:
      "5ccの水を使うスチームと精密な温度制御で、外はカリッと中はもっちり焼き上げるバルミューダの定番トースター（K11Aのショコラ）。マイベストのスチームトースター比較でも上位の人気モデルで、フリマでも中古相場が動きやすい1台です。",
    category: "premium",
    mercariKeyword: "BALMUDA The Toaster K11A",
    asin: "B0CJM54NK3",
  },
  {
    name: "シチズン Q&Q 腕時計 デジタル 電波ソーラー MHS5-200",
    description:
      "電波受信で時刻を自動修正し、ソーラー充電で電池交換の手間が少ないデジタルウォッチ。メタルバンド・10気圧防水・LEDライト付きで、ITmediaの電波ソーラー腕時計おすすめでも紹介される実売1万円超のコスパモデルです。フリマでも相場が安定しています。",
    category: "premium",
    mercariKeyword: "シチズン Q&Q MHS5-200 電波ソーラー",
    asin: "B003O8FW6C",
  },
  {
    name: "シチズン エコ・ドライブ AW1231-07E",
    description:
      "光で発電するエコ・ドライブ搭載で電池交換の手間が少ないアナログウォッチ。40mmケースに黒の文字盤とレザーバンドを合わせたスペシャルエディションモデルで、フリマでも相場が安定している1本です。",
    category: "premium",
    mercariKeyword: "シチズン エコドライブ AW1231-07E",
    asin: "B00R7PT2UA",
  },
];

/** カテゴリ別の商品一覧を返す */
export function amazonProductsByCategory(
  slug: AmazonCategorySlug,
): AmazonProduct[] {
  return AMAZON_PRODUCTS.filter((p) => p.category === slug);
}
