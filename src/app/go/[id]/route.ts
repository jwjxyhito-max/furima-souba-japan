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

  if (id.startsWith("kw-")) {
    const keyword = id.slice(3);
    if (!keyword) {
      return NextResponse.redirect(new URL("/", request.url), 302);
    }
    try {
      await recordClick(request, keyword);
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
    await recordClick(request, product.id);
  } catch {
    // 記録に失敗しても遷移は止めない
  }
  return NextResponse.redirect(mercariDirectSearchUrl(product), 302);
}
