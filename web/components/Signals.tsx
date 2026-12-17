'use client';
import { useEffect, useRef } from 'react';
import { PLATFORMS, type Trend } from '../lib/trends';
import { useLiveTrends } from './useLiveTrends';

// 브랜드 배경에 띄우기엔 거북한 헤드라인은 거른다 (선정·폭력·사망 등)
const BLOCK = /性|乳|裸|死|杀|尸|毒|奸|童|血|暴|枪|色情|自杀|谣言|遗体|坠亡|身亡/;

type Word = { t: string; tag: string; hot: boolean };
const toWords = (rows: Trend[]): Word[] =>
  rows.filter((r) => r.keyword && !BLOCK.test(r.keyword))
    .map((r) => ({ t: r.keyword.replace(/[\u2600-\u27bf\u{1f300}-\u{1faff}]/gu, '').trim(), tag: `${PLATFORMS.find((p) => p.id === r.platform)?.zh ?? ''} 热搜 #${r.rank}`, hot: r.rank === 1 }))
    .filter((w) => w.t);

/** 검은 배경 위로 흘러가는 실제 중국 핫리스트 키워드. 커서 근처의 키워드만 밝게 '읽히고' 출처·순위가 보인다. */
export default function Signals({ initial, className = '' }: { initial: Trend[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const trends = useLiveTrends(initial);
  const words = useRef<Word[]>(toWords(initial));
  useEffect(() => { const w = toWords(trends); if (w.length) words.current = w; }, [trends]);

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext('2d'); if (!ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const host = cv.parentElement as HTMLElement;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    type It = { i: number; x: number; y: number; z: number; s: number; v: number };
    let items: It[] = [], cw = 0, ch = 0, px = -9999, py = -9999, visible = true, raf = 0;
    const size = () => {
      const r = cv.getBoundingClientRect(); cw = r.width; ch = r.height;
      cv.width = cw * dpr; cv.height = ch * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(40, (cw * ch) / 30000)); items = [];
      for (let i = 0; i < n; i++) {
        const z = Math.pow(Math.random(), 1.3);
        items.push({ i, x: Math.random() * cw * 1.3, y: 24 + Math.random() * (ch - 48), z, s: 12 + 16 * (1 - z) * (1 - z), v: 0.1 + 0.45 * (1 - z) });
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, cw, ch);
      const W = words.current; if (!W.length) return;
      for (const it of items) {
        const w = W[it.i % W.length];
        ctx.font = `400 ${it.s}px "Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif`;
        if (!reduce) { it.x -= it.v; if (it.x < -ctx.measureText(w.t).width - 20) { it.x = cw + 20; it.y = 24 + Math.random() * (ch - 48); it.i += items.length; } }
        const tw = ctx.measureText(w.t).width;
        const dx = Math.max(it.x - px, 0, px - (it.x + tw)), near = Math.max(0, 1 - Math.hypot(dx, it.y - py) / 150);
        const a = 0.08 + 0.2 * (1 - it.z) + 0.7 * near;
        ctx.fillStyle = w.hot || near > 0.5 ? `rgba(255,90,31,${Math.min(1, a * (w.hot && near < 0.5 ? 0.8 : 1))})` : `rgba(200,200,206,${a})`;
        ctx.fillText(w.t, it.x, it.y);
        if (near > 0.6) {
          ctx.font = '600 11px Inter, "Noto Sans SC", sans-serif';
          ctx.fillStyle = `rgba(255,90,31,${(near - 0.6) * 2.5})`;
          ctx.fillText(w.tag, it.x, it.y + 16);
        }
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; if (reduce) draw(); };
    const onLeave = () => { px = py = -9999; if (reduce) draw(); };
    const onResize = () => { size(); if (reduce) draw(); };
    size(); draw();
    addEventListener('resize', onResize); host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave);
    const io = new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !reduce) draw(); });
    io.observe(host);
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onResize); host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
