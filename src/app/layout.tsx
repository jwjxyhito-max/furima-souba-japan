import type { Metadata } from "next";
import Link from "next/link";
import AccessCounter from "@/components/AccessCounter";
import "./globals.css";

export const metadata: Metadata = {
  title: "フリマ相場ジャパン｜相場より安い掘り出し物と実売相場データ",
  description:
    "メルカリをはじめとするフリマの実売相場（成約価格）を調べ、相場より安い掘り出し物を毎日ピックアップして紹介するサイトです。",
  verification: {
    google: "UT30JvepKL01871xksx4HxShdIaoq6dupmbJ-iAf2DA",
  },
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
