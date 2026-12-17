import { SITE } from '../lib/site';

/** 말풍선 아이콘 (카카오 로고가 아닌 일반 말풍선) */
const Bubble = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="currentColor" d="M12 3.5c-5 0-9 3.1-9 7 0 2.5 1.7 4.7 4.2 6l-.9 3.3c-.1.4.3.7.6.5l3.9-2.6c.4 0 .8.1 1.2.1 5 0 9-3.1 9-7s-4-7.3-9-7.3Z" />
  </svg>
);

/** 문장 안이나 결과 화면에 넣는 카톡 상담 버튼 */
export function KakaoLink({ className = '', label = '카카오톡으로 바로 문의' }: { className?: string; label?: string }) {
  if (!SITE.kakao) return null;
  return (
    <a href={SITE.kakao} target="_blank" rel="noopener noreferrer"
      className={`inline-flex h-11 items-center gap-2 rounded-full bg-[#FEE500] px-5 text-[15px] font-semibold text-[#191919] transition-[filter] hover:brightness-95 ${className}`}>
      <Bubble />{label}<span className="sr-only"> (새 창)</span>
    </a>
  );
}

/** 모든 페이지 오른쪽 아래에 떠 있는 카톡 상담 버튼 */
export default function KakaoFloat() {
  if (!SITE.kakao) return null;
  return (
    <a href={SITE.kakao} target="_blank" rel="noopener noreferrer" data-magnetic
      aria-label="카카오톡으로 상담하기 (새 창)"
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      className="fixed right-4 z-30 inline-flex size-13 justify-center items-center gap-2 rounded-full bg-[#FEE500] text-[15px] font-semibold text-[#191919] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)] ring-1 ring-black/5 transition-[filter] hover:brightness-95 sm:right-6 sm:size-auto sm:h-14 sm:px-5">
      <Bubble className="size-6" /><span className="hidden sm:inline">카톡 상담</span>
    </a>
  );
}

/** 헤더의 '무료 검진' 버튼 옆 카톡 상담 버튼 (모바일은 아이콘만) */
export function KakaoHeader() {
  if (!SITE.kakao) return null;
  return (
    <a href={SITE.kakao} target="_blank" rel="noopener noreferrer" data-magnetic aria-label="카카오톡으로 상담하기 (새 창)"
      className="inline-flex size-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#FEE500] text-[13px] font-semibold text-[#191919] transition-[filter] hover:brightness-95 sm:size-auto sm:h-9 sm:px-3.5">
      <Bubble className="size-[18px]" /><span className="hidden sm:inline">카톡 상담</span>
    </a>
  );
}
