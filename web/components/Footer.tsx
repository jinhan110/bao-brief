import { NAV } from '../lib/nav';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto max-w-[1080px] px-5 py-8 text-[12px] leading-[1.7] text-ink-3 sm:px-8">
        <ul className="flex flex-wrap gap-x-6 gap-y-1 border-b border-line pb-4">
          {NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-ink">{n.label}</a></li>)}
          <li><a href="/apply/" className="hover:text-ink">무료 검진 신청</a></li>
        </ul>
        <div className="flex flex-col justify-between gap-3 pt-4 md:flex-row">
          <div>
            <p className="font-semibold tracking-[0.04em] text-ink-2">BAO BRIEF</p>
            <p>[회사명] · 대표 [이름] · 사업자등록번호 [000-00-00000] · 문의 [이메일 주소]</p>
          </div>
          <ul className="flex flex-wrap gap-5">
            <li><a href="#" className="hover:text-ink">이용약관</a></li>
            <li><a href="#" className="font-semibold hover:text-ink">개인정보처리방침</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
