'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * 사이트 전체 인터랙션 (한 곳에서 이벤트 위임으로 처리)
 * - 따라오는 커서 링 (마우스가 있는 기기에서만)
 * - [data-magnetic]  커서 쪽으로 살짝 끌려오는 요소
 * - [data-tilt]      커서 위치에 따라 3D로 기우는 카드
 * - [data-spotlight] 커서 위치를 --mx/--my로 넘겨 빛이 따라다니게
 * - [data-reveal]    화면에 들어오면 떠오르며 나타남 (--d 로 지연)
 * - [data-count]     화면에 들어오면 숫자가 올라감
 * 모두 '동작 줄이기' 설정이면 꺼진다.
 */
export default function Motion() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    document.documentElement.classList.add('js');

    // 스크롤 등장
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      if (el.dataset.count !== undefined) countUp(el, reduce);
      io.unobserve(el);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    const watch = () => document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in), [data-count]:not(.is-in)').forEach((el) => io.observe(el));
    watch();
    const mo = new MutationObserver(watch);
    mo.observe(document.body, { childList: true, subtree: true });

    if (reduce || !fine) return () => { io.disconnect(); mo.disconnect(); };

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0, hot = false, shown = false;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${hot ? 1.8 : 1})`;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; document.documentElement.classList.add('cursor-on'); }
      const t = e.target as HTMLElement;
      hot = !!t.closest('a, button, [role=tab], label, summary, input, select, textarea');

      const sp = t.closest<HTMLElement>('[data-spotlight]');
      if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty('--mx', `${e.clientX - r.left}px`); sp.style.setProperty('--my', `${e.clientY - r.top}px`); }

      const m = t.closest<HTMLElement>('[data-magnetic]');
      if (magnet && magnet !== m) { magnet.style.transform = ''; }
      magnet = m;
      if (m) { const r = m.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); m.style.transform = `translate(${dx * 0.22}px, ${dy * 0.3}px)`; }

      const tl = t.closest<HTMLElement>('[data-tilt]');
      if (tilt && tilt !== tl) tilt.style.transform = '';
      tilt = tl;
      if (tl) { const r = tl.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; tl.style.transform = `perspective(1400px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`; tl.style.setProperty('--gx', `${(px + 0.5) * 100}%`); tl.style.setProperty('--gy', `${(py + 0.5) * 100}%`); }
    };
    const onLeave = () => { document.documentElement.classList.remove('cursor-on'); shown = false; };
    const onDown = () => ring.current?.classList.add('is-down');
    const onUp = () => ring.current?.classList.remove('is-down');
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    addEventListener('pointerdown', onDown); addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); mo.disconnect();
      removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave);
      removeEventListener('pointerdown', onDown); removeEventListener('pointerup', onUp);
    };
  }, [path]);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

function countUp(el: HTMLElement, reduce: boolean) {
  const to = Number(el.dataset.count || el.textContent || 0);
  if (reduce || !Number.isFinite(to)) { el.textContent = to.toLocaleString('ko-KR'); return; }
  const t0 = performance.now(), dur = 1400;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    el.textContent = Math.round(to * e).toLocaleString('ko-KR');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
