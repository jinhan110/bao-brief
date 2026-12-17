'use client';
import { useEffect, useRef } from 'react';

/** 스크롤할수록 글자가 회색에서 검정으로 한 단어씩 차오르는 문장 */
export default function ScrollFillText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-w]'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { spans.forEach((s) => (s.style.color = '')); el.classList.add('fill-done'); return; }
    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect();
      // 문장 윗부분이 화면 85% 지점에 오면 시작, 문장 아랫부분이 화면 45%에 오면 다 채워짐
      const start = innerHeight * 0.85, end = innerHeight * 0.45;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const n = p * spans.length;
      spans.forEach((s, i) => { const k = Math.min(1, Math.max(0, n - i)); s.style.opacity = String(0.18 + 0.82 * k); });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [text]);
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true"><span data-w className="transition-opacity duration-200" style={{ opacity: 0.18 }}>{w}</span>{i < words.length - 1 ? ' ' : ''}</span>
      ))}
    </p>
  );
}
