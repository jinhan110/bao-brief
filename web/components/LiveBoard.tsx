'use client';
import { useState } from 'react';
import { PLATFORMS, kst, type Platform, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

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
      <table role="tabpanel" className="mt-4 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-y border-line text-xs text-ink-3">
            <th scope="col" className="w-14 py-2 font-medium">순위</th>
            <th scope="col" className="py-2 font-medium">키워드</th>
            <th scope="col" className="py-2 text-right font-medium">열기</th>
          </tr>
        </thead>
        <tbody>
          {list.map((t) => (
            <tr key={t.rank} className="border-b border-line">
              <td className={`py-2.5 font-bold ${t.rank <= 3 ? 'text-action' : 'text-ink-3'}`}>{t.rank}</td>
              <td className="py-2.5 pr-4">
                <a href={t.url} target="_blank" rel="noreferrer" className="font-medium hover:underline">{t.keyword_ko ?? t.keyword}</a>
                <span className="ml-2 hidden text-xs text-ink-3 md:inline" lang="zh">{t.keyword}</span>
              </td>
              <td className="py-2.5 text-right text-ink-2">{t.heat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
