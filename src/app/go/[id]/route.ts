import { NextResponse } from "next/server";
import { getProduct, mercariDirectSearchUrl } from "@/lib/products";
import { mercariDirectSearchUrl as amazonMercariDirectSearchUrl } from "@/lib/amazon";
import { recordClick } from "@/lib/clicks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// アンバサダーリンクのクリック計測中継。
// 記録（日時・対象・遷移元ページ）してから、従来通りの
// メルカリ検索URL（afid付き）へ 302 で飛ばす。
// - /go/<商品ID>      … 商品ページ型（products.json の id）
// - /go/kw-<キーワード> … /osusume のキーワード検索リンク
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // リンク側に埋め込まれた遷移元ページ識別子（?from=/item/<id> 等）。
  // Referer に頼らずページ別集計するために使う。不正な値は無視して
  // Referer ベースの記録にフォールバックする。
  const fromRaw = new URL(request.url).searchParams.get("from") ?? "";
  const fromPage = /^\/[A-Za-z0-9/_-]*$/.test(fromRaw)
    ? fromRaw.slice(0, 200)
    : undefined;

  if (id.startsWith("kw-")) {
    const keyword = id.slice(3);
    if (!keyword) {
      return NextResponse.redirect(new URL("/", request.url), 302);
    }
    try {
      await recordClick(request, keyword, fromPage);
    } catch {
      // 記録に失敗しても遷移は止めない
    }
    return NextResponse.redirect(amazonMercariDirectSearchUrl(keyword), 302);
  }

  const product = getProduct(id);
  if (!product) {
    return NextResponse.redirect(new URL("/", request.url), 302);
  }
  try {
    await recordClick(request, product.id, fromPage);
  } catch {
    // 記録に失敗しても遷移は止めない
  }
  return NextResponse.redirect(mercariDirectSearchUrl(product), 302);
}
