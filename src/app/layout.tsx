import type { Metadata } from "next";
import Link from "next/link";
import AccessCounter from "@/components/AccessCounter";
import "./globals.css";

const SITE_URL = "https://souba.jakusha-no-tatakai.com";
const SITE_TITLE = "フリマ相場ジャパン｜実際に売れている商品と実売相場データ";
const SITE_DESCRIPTION =
  "メルカリをはじめとするフリマで実際に売れている商品を、実売相場（成約価格）つきで毎日ピックアップして紹介するサイトです。";
const OG_IMAGE = `${SITE_URL}/images/op-premium-29th-1.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    url: "/",
    siteName: "フリマ相場ジャパン",
    locale: "ja_JP",
    images: [{ url: OG_IMAGE, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  verification: {
    google: "UT30JvepKL01871xksx4HxShdIaoq6dupmbJ-iAf2DA",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "フリマ相場ジャパン",
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: "ja",
};

const RELATED_SITES = [
  {
    name: "弱者には弱者の戦い方",
    url: "https://jakusha-no-tatakai.com/",
    desc: "漫画・トレカ相場の本館ブログ",
  },
  {
    name: "弱者には弱者の戦い方 別館",
    url: "https://bekkan.jakusha-no-tatakai.com/",
    desc: "速報・サブトピックの別館ブログ",
  },
  {
    name: "note（弱者には弱者の戦い方）",
    url: "https://note.com/aizen5092",
    desc: "相場コラムや活動記録のnote",
  },
  {
    name: "漫画特典ナビ",
    url: "https://manga-tokuten.jp/",
    desc: "漫画の書店別特典・初版情報ナビ",
  },
  {
    name: "トレカ抽選ナビ",
    url: "https://toreka-chusen-web.vercel.app/",
    desc: "ポケカ・ワンピ・遊戯王などの抽選・予約情報ナビ",
  },
] as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              <span className="logo-mark">¥</span>
              フリマ相場ジャパン
            </Link>
            <p className="tagline">相場は「売れた価格」で見る</p>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <nav className="footer-related" aria-label="関連サイト">
              <p className="footer-related-title">関連サイト</p>
              <ul className="footer-related-list">
                {RELATED_SITES.map((site) => (
                  <li key={site.url}>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="footer-related-name">{site.name}</span>
                      <span className="footer-related-desc">{site.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <AccessCounter />
            <p>
              フリマ相場ジャパン｜掲載価格・相場は取得時点の情報です。最新の価格はリンク先でご確認ください。
            </p>
            <p className="footer-pr">
              本サイトにはアフィリエイトリンクを含みます。
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
