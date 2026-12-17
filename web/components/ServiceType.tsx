'use client';
import { useEffect, useRef } from 'react';

const items = [
  ['DT·채널 검진', '가격 붕괴, 저가 판매처, 상표·점포 명의, 재고'],
  ['인플루언서 검진', '단가가 합리적인지, 팔로워와 반응이 진짜인지'],
  ['라방·매출 검진', '방송 후 환불률, 허위 매출 집계 여부'],
  ['플래그십 운영', '티몰·도우인·샤오홍슈 공식점 운영 대행'],
  ['콘텐츠·광고', '트렌드 문법에 맞춘 제작과 광고 투입'],
  ['오프라인 진출', '백화점·몰·편의점·팝업·유통 파트너'],
  ['부서별 중국 브리핑', '경영진부터 CS까지, 같은 중국을 보게'],
];

/** 서비스를 거대한 글자 목록으로. 화면 가운데에 온 줄이 진해진다. */
export default function ServiceType() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rows = Array.from(ref.current?.querySelectorAll<HTMLElement>('.svc-row') ?? []);
    let raf = 0;
    const tick = () => {
      const mid = innerHeight * 0.5;
      let best: HTMLElement | null = null, bd = Infinity;
      rows.forEach((r) => { const b = r.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - mid); if (d < bd) { bd = d; best = r; } });
      rows.forEach((r) => r.classList.toggle('is-lit', r === best && bd < innerHeight * 0.35));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <ol ref={ref} className="border-t border-line/70">
      {items.map(([t, d], i) => (
        <li key={t} className="border-b border-line/70">
          <a href="/services/" className="svc-row group grid items-baseline gap-x-8 gap-y-1 py-6 sm:grid-cols-[3rem_1fr_minmax(0,22rem)] sm:py-8">
            <span className="text-[13px] font-semibold tabular-nums text-ink-3">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-[clamp(34px,6.2vw,76px)] font-extrabold leading-[1.02] tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2">{t}</span>
            <span className="text-[15px] leading-[1.55] text-ink-3">{d}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
