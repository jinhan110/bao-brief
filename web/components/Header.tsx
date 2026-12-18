'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { NAV } from '../lib/nav';
import Logo from './Logo';
import { KakaoHeader } from './Kakao';

export default function Header() {
  const path = usePathname() || '/';
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const nav = navRef.current;
    const on = nav?.querySelector<HTMLElement>('[aria-current=page]');
    if (nav && on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2;
  }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <header className="sticky top-0 z-40 lg:px-6 lg:pt-3">
      <div className={`mx-auto flex min-h-16 flex-wrap items-center justify-between gap-x-2 px-4 pt-2 min-[375px]:px-5 sm:gap-x-6 transition-[max-width,width,background-color,box-shadow,border-radius,padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-8 lg:flex-nowrap lg:pt-0
        ${scrolled
          ? 'max-w-[1120px] bg-night/85 text-white shadow-[0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl backdrop-saturate-150 lg:min-h-14 lg:w-fit lg:max-w-[1120px] lg:rounded-full lg:px-3 lg:pl-5 lg:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] lg:ring-1 lg:ring-white/[0.08]'
          : `max-w-[1120px] bg-night/85 text-white backdrop-blur-xl ${path === '/' ? 'lg:bg-transparent lg:backdrop-blur-none' : ''}`}`}>
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a href="https://bao.ai.kr/" aria-label="BAO LABS 홈으로" title="BAO LABS 홈"
            className="hidden size-9 items-center justify-center rounded-full text-white/60 min-[375px]:inline-flex ring-1 ring-white/15 transition-colors hover:bg-white/10 hover:text-white xl:size-auto xl:h-9 xl:px-0 xl:ring-0 xl:hover:bg-transparent">
            <svg viewBox="0 0 20 20" className="size-[18px] xl:hidden" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 9.5 10 4l6.5 5.5M5.5 8v7.5h9V8" /></svg>
            <span className="hidden items-baseline gap-[0.28em] font-[Inter,sans-serif] text-[15px] leading-none xl:inline-flex" aria-hidden="true"><b className="font-extrabold text-white/80">BÀO</b><b className="font-bold text-white/45">LABS</b></span>
          </a>
          <span className="hidden text-white/25 xl:inline" aria-hidden="true">/</span>
          <a href="/" aria-label="BAO BRIEF 홈" data-magnetic className="shrink-0 py-2"><Logo /></a>
        </div>
        <nav ref={navRef} aria-label="주 메뉴" className="nav-fade relative order-3 -mx-4 w-[calc(100%+2rem)] min-[375px]:-mx-5 min-[375px]:w-[calc(100%+2.5rem)] overflow-x-auto px-5 lg:order-none lg:mx-0 lg:w-auto lg:overflow-visible lg:px-0">
          <ul className="flex items-center gap-1 whitespace-nowrap text-[14px] text-white/75">
            <li className="min-[375px]:hidden"><a href="https://bao.ai.kr/" className="inline-flex min-h-11 items-center rounded-full px-3.5 text-white/60 hover:text-white">BAO LABS 홈</a></li>
            {NAV.map((n) => {
              const on = path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <a href={n.href} aria-current={on ? 'page' : undefined}
                    className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:bg-white/[0.08] hover:text-white ${on ? 'font-semibold text-white' : ''}`}>
                    {n.label}
                    {on && <span className="absolute inset-x-3.5 bottom-1.5 h-[2px] rounded-full bg-ember" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <KakaoHeader />
        <a href="/apply/" data-magnetic className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-ember hover:text-white">
          무료 검진 <span aria-hidden="true">→</span>
        </a>
        </div>
      </div>
    </header>
  );
}
