/** 심볼: 검진 그래프(맥박선)가 지나가는 둥근 사각형 + 워드마크 */
export function Mark({ className = 'size-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <rect width="28" height="28" rx="8" fill="currentColor" />
      <polyline points="5,15 9.5,15 12,9 15.8,20 18.3,13 23,13" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="mark-pulse" />
    </svg>
  );
}

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Mark className="size-7 text-ember" />
      <span className="text-[16px] font-extrabold tracking-[0.06em]">BAO BRIEF</span>
    </span>
  );
}
