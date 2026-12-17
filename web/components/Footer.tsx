import { NAV } from '../lib/nav';
import { SITE } from '../lib/site';
import Logo from './Logo';
import { KakaoLink } from './Kakao';

export default function Footer() {
  const info = [SITE.company, SITE.ceo && `대표 ${SITE.ceo}`, SITE.bizNo && `사업자등록번호 ${SITE.bizNo}`, SITE.email && `문의 ${SITE.email}`].filter(Boolean);
  return (
    <footer className="border-t border-line/70 bg-paper">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[22rem] text-[15px] leading-[1.6] text-ink-3">중국 사업을 정기 검진합니다. 중국 현지 데이터로 읽고, 현장 경험으로 처방합니다.</p>
          <div className="mt-6 flex flex-wrap gap-2">
          <a href="/apply/" className="inline-flex h-11 items-center rounded-full bg-action px-5 text-[15px] font-semibold text-white hover:bg-action-dark">무료 검진 신청</a>
          <KakaoLink label="카톡 상담" />
          </div>
        </div>
        <nav aria-label="사이트 지도" className="grid grid-cols-2 content-start gap-x-10 gap-y-0 text-[15px] text-ink-2 sm:grid-cols-3 md:justify-self-end">
          {NAV.map((n) => <a key={n.href} href={n.href} className="inline-flex min-h-11 items-center hover:text-ink">{n.label}</a>)}
          <a href="/apply/" className="inline-flex min-h-11 items-center hover:text-ink">무료 검진 신청</a>
        </nav>
      </div>
      <div className="border-t border-line/70">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-5 py-2 text-[12px] text-ink-3 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>{info.length ? info.join(' · ') : `© 2026 ${SITE.name}`} · <a href="https://bao.ai.kr/" className="hover:text-ink">A BAO LABS service</a></p>
          <ul className="flex gap-5">
            <li><a href="#" className="inline-flex min-h-11 items-center hover:text-ink">이용약관</a></li>
            <li><a href="#" className="inline-flex min-h-11 items-center font-semibold hover:text-ink">개인정보처리방침</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
