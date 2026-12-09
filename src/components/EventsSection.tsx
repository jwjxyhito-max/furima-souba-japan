"use client";

import { useEffect, useState } from "react";
import {
  PLATFORM_LABELS,
  daysUntilStart,
  eventStatus,
  eventUrlOf,
  formatEventDate,
  visibleEvents,
  type SaleEvent,
} from "@/lib/events";

/**
 * セール・イベント情報セクション（トップページ）。
 * データは src/lib/events.ts の SALE_EVENTS。
 * 終了したイベントは閲覧時点の時刻で判定して自動で隠す。
 */
export default function EventsSection() {
  const [events, setEvents] = useState<SaleEvent[] | null>(null);

  useEffect(() => {
    setEvents(visibleEvents(new Date()));
  }, []);

  // 初回レンダー（SSR）ではちらつき防止のため何も出さない
  if (!events || events.length === 0) return null;

  const now = new Date();

  return (
    <section className="events">
      <h2 className="section-title">セール・イベント情報</h2>
      <div className="events-list">
        {events.map((ev) => {
          const status = eventStatus(ev, now);
          return (
            <a
              key={ev.id}
              href={eventUrlOf(ev)}
              target="_blank"
              rel={ev.platform === "yahoo" ? "noopener noreferrer sponsored" : "noopener noreferrer"}
              className="event-card"
            >
              <div className="event-head">
                <span
                  className={`event-platform event-platform-${ev.platform}`}
                >
                  {PLATFORM_LABELS[ev.platform]}
                </span>
                {status === "live" ? (
                  <span className="event-status event-status-live">
                    開催中
                  </span>
                ) : (
                  <span className="event-status event-status-upcoming">
                    {daysUntilStart(ev, now) <= 0
                      ? "まもなく開始"
                      : `あと${daysUntilStart(ev, now)}日`}
                  </span>
                )}
                <span className="event-period">
                  {formatEventDate(ev.startAt)} 〜 {formatEventDate(ev.endAt)}
                </span>
              </div>
              <h3 className="event-title">{ev.title}</h3>
              <p className="event-desc">{ev.description}</p>
              <span className="event-link">公式ページで見る →</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
