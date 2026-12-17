export type Verdict = '정상' | '주의' | '위험';

const chip: Record<Verdict, string> = { 정상: 'bg-ok-bg text-ok', 주의: 'bg-warn-bg text-warn', 위험: 'bg-risk-bg text-risk' };

export function Chip({ v }: { v: Verdict }) {
  return <span className={`inline-flex h-7 min-w-12 items-center justify-center rounded-full px-3 text-[13px] font-semibold ${chip[v]}`}>{v}</span>;
}

export function Check({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" /></svg>
  );
}

export function Dash({ className = 'size-5' }: { className?: string }) {
  return <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 10h8" /></svg>;
}

export function Chevron({ className = 'size-3.5' }: { className?: string }) {
  return <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 2.5L8 6l-3.5 3.5" /></svg>;
}

/** 애플식 섹션 제목: 크고 가운데. */
export function Title({ id, children, sub, left = false }: { id?: string; children: React.ReactNode; sub?: React.ReactNode; left?: boolean }) {
  return (
    <div className={left ? 'max-w-[40rem]' : 'mx-auto max-w-[46rem] text-center'}>
      <h2 id={id} className="text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.12] tracking-[-0.025em]">{children}</h2>
      {sub && <p className="mt-5 text-[clamp(17px,1.6vw,21px)] leading-[1.55] text-ink-3">{sub}</p>}
    </div>
  );
}
