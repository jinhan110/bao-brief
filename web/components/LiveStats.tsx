'use client';
import { PLATFORMS, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

/** 꾸민 실적 대신, 직접 수집하는 데이터의 실제 숫자 */
export default function LiveStats({ initial }: { initial: Trend[] }) {
  const trends = useLiveTrends(initial);
  const platforms = PLATFORMS.filter((p) => trends.some((t) => t.platform === p.id)).length;
  const stats = [
    { n: platforms, unit: '곳', label: '지금 읽고 있는 중국 플랫폼' },
    { n: trends.length, unit: '개', label: '최근 수집한 실시간 키워드' },
    { n: 30, unit: '분', label: '마다 원문에서 새로 수집' },
    { n: 5, unit: '영업일', label: '안에 1차 검진 결과지' },
  ];
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line/60 ring-1 ring-line/60 md:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className="bg-paper px-6 py-7 sm:px-8 sm:py-9">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="text-[clamp(40px,5vw,60px)] font-bold leading-none tracking-[-0.035em]"><span data-count={s.n}>{s.n}</span></span>
            <span className="ml-1 text-[18px] font-semibold text-ink-3">{s.unit}</span>
          </dd>
          <p aria-hidden="true" className="mt-3 text-[14px] leading-[1.5] text-ink-3">{s.label}</p>
        </div>
      ))}
    </dl>
  );
}
