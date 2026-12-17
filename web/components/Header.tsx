'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { NAV } from '../lib/nav';


export default function Header() {
  const path = usePathname() || '/';
  const navRef = useRef<HTMLElement>(null);
  // 모바일에서 가로로 넘치는 메뉴: 현재 페이지 항목이 보이도록 메뉴만 옆으로 스크롤
  useEffect(() => {
    const nav = navRef.current;
    const on = nav?.querySelector<HTMLElement>('[aria-current=page]');
    if (nav && on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2;
  }, [path]);
  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/80 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex min-h-14 max-w-[1080px] flex-wrap items-center justify-between gap-x-4 px-5 pt-2 sm:px-8 md:flex-nowrap md:pt-0">
        <a href="/" className="shrink-0 text-[17px] font-bold tracking-[0.04em]">BAO BRIEF</a>
        <nav ref={navRef} aria-label="주 메뉴" className="relative order-3 -mx-5 w-[calc(100%+2.5rem)] overflow-x-auto px-5 md:order-none md:mx-0 md:w-auto md:overflow-visible md:px-0">
          <ul className="flex items-center gap-6 whitespace-nowrap text-[13px] text-ink-2 md:gap-8">
            {NAV.map((n) => {
              const on = path.startsWith(n.href);
              return (
                <li key={n.href}>
                  <a href={n.href} aria-current={on ? 'page' : undefined} className={`inline-flex min-h-11 items-center hover:text-ink ${on ? 'font-semibold text-ink' : ''}`}>{n.label}</a>
                </li>
              );
            })}
          </ul>
        </nav>
        <a href="/apply/" className="inline-flex h-8 shrink-0 items-center rounded-full bg-action px-4 text-[13px] font-semibold text-white hover:bg-action-dark">무료 검진</a>
      </div>
    </header>
  );
}
