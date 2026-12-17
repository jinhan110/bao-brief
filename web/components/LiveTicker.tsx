'use client';
import { PLATFORMS, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

/** 지금 중국에서 뜨는 키워드가 옆으로 흐르는 띠 (마우스를 올리면 멈춤) */
export default function LiveTicker({ initial }: { initial: Trend[] }) {
  const trends = useLiveTrends(initial);
  const items = PLATFORMS.flatMap((p) => trends.filter((t) => t.platform === p.id).sort((a, b) => a.rank - b.rank).slice(0, 5).map((t) => ({ ...t, ko: p.ko })));
  if (!items.length) return null;
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={`${t.platform}-${t.rank}-${i}`}>
          <a href={t.url} target="_blank" rel="noreferrer" tabIndex={hidden ? -1 : 0}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-paper px-4 text-[14px] ring-1 ring-black/[0.06] transition-colors hover:ring-action/40">
            <span className="text-[12px] font-semibold text-ink-3">{t.ko} {t.rank}</span>
            <span className="max-w-[18rem] truncate font-medium" lang={t.keyword_ko ? 'ko' : 'zh'}>{t.keyword_ko ?? t.keyword}</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden" aria-label="지금 중국에서 뜨는 키워드">
      <div className="marquee-track">{row(false)}{row(true)}</div>
    </div>
  );
}
