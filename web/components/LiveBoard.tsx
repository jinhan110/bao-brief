'use client';
import { useState } from 'react';
import { PLATFORMS, kst, type Platform, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

/** 열기 숫자를 읽기 쉽게: 1177376 → 117.7만, '1211.1万' → 1211.1만 */
function heat(h?: string | null) {
  if (!h) return '';
  const t = h.replace('万', '만');
  const n = Number(t.replace(/,/g, ''));
  if (Number.isFinite(n) && n >= 10000) return `${(n / 10000).toFixed(n >= 1e6 ? 0 : 1)}만`;
  return t;
}

export default function LiveBoard({ initial, rows = 10 }: { initial: Trend[]; rows?: number }) {
  const trends = useLiveTrends(initial);
  const available = PLATFORMS.filter((p) => trends.some((t) => t.platform === p.id));
  const [tab, setTab] = useState<Platform>(available[0]?.id ?? 'weibo');
  const list = trends.filter((t) => t.platform === tab).sort((a, b) => a.rank - b.rank).slice(0, rows);
  const at = list[0]?.collected_at;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="플랫폼" className="inline-flex rounded-full bg-mist p-1">
          {available.map((p) => (
            <button key={p.id} role="tab" aria-selected={tab === p.id} onClick={() => setTab(p.id)}
              className={`min-h-10 rounded-full px-5 text-sm transition-colors ${tab === p.id ? 'bg-paper font-semibold text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)]' : 'text-ink-2 hover:text-ink'}`}>
              {p.ko}
            </button>
          ))}
        </div>
        {at && <p className="text-sm text-ink-3">{kst(at)} 수집 · 각 플랫폼 원문 기준</p>}
      </div>
      <table role="tabpanel" className="mt-5 w-full border-collapse text-left text-[15px]">
        <thead>
          <tr className="border-y border-line text-xs text-ink-3">
            <th scope="col" className="w-14 py-2 font-medium">순위</th>
            <th scope="col" className="py-2 font-medium">키워드</th>
            <th scope="col" className="py-2 text-right font-medium">열기</th>
          </tr>
        </thead>
        <tbody>
          {list.map((t) => (
            <tr key={t.rank} className="group border-b border-line/70 transition-colors hover:bg-mist/70">
              <td className={`py-3.5 pl-2 font-bold tabular-nums ${t.rank <= 3 ? 'text-action' : 'text-ink-3'}`}>{t.rank}</td>
              <td className="py-3.5 pr-4">
                <a href={t.url} target="_blank" rel="noreferrer" className="inline-flex min-h-8 items-center font-medium group-hover:underline" lang={t.keyword_ko ? 'ko' : 'zh'}>{t.keyword_ko ?? t.keyword}</a>
                {t.keyword_ko && <span className="ml-2 hidden text-[13px] text-ink-3 md:inline" lang="zh">{t.keyword}</span>}
              </td>
              <td className="py-3.5 pr-2 text-right tabular-nums text-ink-2">{heat(t.heat)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
