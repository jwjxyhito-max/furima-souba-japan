import { PARTNER_SHOPS, PR_BADGE } from "@/lib/amazon";

/**
 * 提携中古ショップ・買取・モールのボタン行（トップページ用）。
 * データは src/lib/amazon.ts の PARTNER_SHOPS。
 */
export default function PartnerShops() {
  return (
    <section>
      <h2 className="section-title">{PR_BADGE}中古で探す・売る選択肢</h2>
      <p className="supplies-lead">
        フリマ以外の提携中古ショップ・買取も相場チェックの比較先に。
      </p>
      <div className="partner-buttons">
        {PARTNER_SHOPS.map((shop) => (
          <a
            key={shop.name}
            href={shop.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="partner-button"
          >
            {shop.name} →
          </a>
        ))}
      </div>
    </section>
  );
}
