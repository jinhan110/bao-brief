'use client';
import { useEffect, useState } from 'react';
import { PLATFORMS, type Platform, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

const ago = (iso?: string) => {
  if (!iso) return '';
  const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 1) return '방금';
  if (m < 60) return `${m}분 전`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}시간 전` : `${Math.floor(h / 24)}일 전`;
};
const hhmm = (iso?: string) => (iso ? new Date(iso).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Seoul' }) : '');

/** 중국 4대 플랫폼 실시간 핫리스트 Top 10 — 첫 화면 바로 아래의 '증거' */
export default function LiveChart({ initial }: { initial: Trend[] }) {
  const trends = useLiveTrends(initial);
  const [tab, setTab] = useState<Platform>('weibo');
  const [, tick] = useState(0);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 60000); return () => clearInterval(id); }, []);

  const latest = trends.reduce<string | undefined>((a, t) => (!a || t.collected_at > a ? t.collected_at : a), undefined);
  const cols = PLATFORMS.map((p) => ({ ...p, rows: trends.filter((t) => t.platform === p.id).sort((a, b) => a.rank - b.rank).slice(0, 10) }))
    .filter((c) => c.rows.length);
  if (!cols.length) return null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-white/55">
        <span className="inline-flex items-center gap-2 font-semibold text-white/85">
          <span className="live-dot size-2 rounded-full bg-ember" aria-hidden="true" />LIVE
        </span>
        <span>{hhmm(latest)} 수집 · {ago(latest)}</span>
        <span className="hidden sm:inline">30분마다 자동 갱신</span>
      </div>

      {/* 휴대폰: 플랫폼 탭 */}
      <div role="tablist" aria-label="플랫폼" className="mt-6 flex gap-2 overflow-x-auto md:hidden">
        {cols.map((c) => (
          <button key={c.id} role="tab" aria-selected={tab === c.id} onClick={() => setTab(c.id)}
            className={`h-10 shrink-0 rounded-full px-4 text-[14px] font-semibold transition-colors ${tab === c.id ? 'bg-white text-ink' : 'bg-white/[0.06] text-white/70 ring-1 ring-white/10'}`}>
            {c.ko}
          </button>
        ))}
      </div>

      <div className={`mt-6 grid gap-4 md:mt-8 md:grid-cols-2 ${cols.length === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-4'}`}>
        {cols.map((c) => (
          <section key={c.id} aria-label={`${c.ko} 실시간 순위`}
            className={`${tab === c.id ? 'block' : 'hidden'} min-w-0 rounded-[24px] bg-white/[0.04] p-5 ring-1 ring-white/[0.08] md:block`}>
            <header className="mb-3 flex items-baseline justify-between">
              <h3 className="text-[17px] font-bold text-white">{c.ko} <span className="ml-1 text-[13px] font-medium text-white/40">{c.zh}</span></h3>
              <span className="text-[12px] text-white/40">TOP 10</span>
            </header>
            <ol>
              {c.rows.map((t) => {
                const top = t.rank <= 3;
                return (
                  <li key={`${c.id}-${t.rank}`}>
                    <a href={t.url} target="_blank" rel="noreferrer"
                      className="group flex min-h-11 items-start gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-white/[0.06]">
                      <span className={`w-6 shrink-0 text-right font-[Inter,sans-serif] tabular-nums ${top ? 'text-[18px] font-extrabold text-ember' : 'pt-0.5 text-[14px] font-semibold text-white/35'}`}>{t.rank}</span>
                      <span className="min-w-0 flex-1">
                        <span lang="zh" className={`line-clamp-2 break-all ${top ? 'text-[15px] font-semibold text-white' : 'text-[14px] text-white/80'} group-hover:text-white`}>{t.keyword}</span>
                        {t.keyword_ko && <span lang="ko" className="block truncate text-[12px] text-white/45">{t.keyword_ko}</span>}
                      </span>
                      {t.heat && <span className="hidden shrink-0 pt-0.5 text-[11px] tabular-nums text-white/30 sm:inline">{t.heat}</span>}
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
