"use client";

import { useEffect, useState } from "react";

type Counts = {
  today: number;
  yesterday: number;
  total: number;
};

export default function AccessCounter() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    let cancelled = false;
    // ページ表示時に1回だけビーコン送信し、更新後のカウントを受け取る
    fetch("/api/counter", { method: "POST", keepalive: true })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) setCounts(data as Counts);
      })
      .catch(() => {
        // 取得に失敗した場合は何も表示しない（ページ自体は壊さない）
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!counts) return null;

  return (
    <p className="access-counter" aria-label="アクセスカウンター">
      今日 <strong>{counts.today.toLocaleString("ja-JP")}</strong>
      <span className="counter-sep">／</span>
      昨日 <strong>{counts.yesterday.toLocaleString("ja-JP")}</strong>
      <span className="counter-sep">／</span>
      累計 <strong>{counts.total.toLocaleString("ja-JP")}</strong>
    </p>
  );
}
