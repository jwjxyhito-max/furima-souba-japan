import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "フリマ相場ジャパン｜相場より安い掘り出し物と実売相場データ",
  description:
    "メルカリをはじめとするフリマの実売相場（成約価格）を調べ、相場より安い掘り出し物を毎日ピックアップして紹介するサイトです。",
};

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
              フリマ相場ジャパン
            </Link>
            <p className="tagline">相場は「売れた価格」で見る</p>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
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
