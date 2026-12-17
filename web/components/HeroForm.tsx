'use client';
import { useState, type FormEvent } from 'react';
import { submitLead } from '../lib/trends';
import { KakaoLink } from './Kakao';

export default function HeroForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'demo' | 'error'>('idle');
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('busy');
    setState(await submitLead({
      company: String(f.get('company')).trim(), name: String(f.get('name')).trim(), email: String(f.get('email')).trim(),
      modules: ['dt', 'influencer', 'live'], consent: f.get('consent') === 'on', concern: '첫 화면 간편 신청',
    }).catch(() => 'error' as const));
  }
  if (state === 'ok' || state === 'demo')
    return (
      <div role="status" className="mx-auto max-w-[46rem] rounded-2xl bg-white/[0.06] p-5 text-center ring-1 ring-white/[0.1]">
        <p className="font-bold text-[#4cd97b]">수검 신청이 접수됐어요.</p>
        <p className="mt-1 text-white/70">영업일 1일 안에 연락드리고, 1차 결과지는 5영업일 안에 보내 드립니다. 신청서 페이지에서 더 자세히 적어 주시면 결과지가 정확해져요.</p>
        <KakaoLink className="mt-4" label="급하시면 카톡으로 바로 문의" />
        {state === 'demo' && <p className="mt-1 text-xs text-white/50">미리보기라 실제로 저장되지는 않아요.</p>}
      </div>
    );
  const field = 'h-12 w-full rounded-full bg-transparent px-5 text-[16px] text-white placeholder:text-white/40 caret-ember focus:outline-none sm:h-14';
  return (
    <form onSubmit={onSubmit} aria-label="무료 검진 간편 신청" className="mx-auto max-w-[50rem] text-left">
      <div className="grid gap-1 rounded-[28px] bg-white/[0.06] p-1.5 shadow-[0_20px_60px_-24px_rgba(255,90,31,0.35)] ring-1 ring-white/[0.12] backdrop-blur-md transition-shadow focus-within:ring-2 focus-within:ring-ember/50 sm:grid-cols-[1fr_1fr_1.3fr_auto] sm:items-center sm:rounded-full">
        <div className="border-b border-white/[0.1] sm:border-b-0 sm:border-r sm:border-white/[0.1]"><label htmlFor="h-company" className="sr-only">회사명</label><input id="h-company" name="company" required autoComplete="organization" placeholder="회사명" className={field} /></div>
        <div className="border-b border-white/[0.1] sm:border-b-0 sm:border-r sm:border-white/[0.1]"><label htmlFor="h-name" className="sr-only">이름</label><input id="h-name" name="name" required autoComplete="name" placeholder="이름" className={field} /></div>
        <div><label htmlFor="h-email" className="sr-only">회사 이메일</label><input id="h-email" name="email" type="email" required autoComplete="email" placeholder="회사 이메일" className={field} /></div>
        <span data-magnetic className="w-full sm:w-auto">
          <button type="submit" disabled={state === 'busy'} className="h-12 w-full rounded-full bg-ember px-7 text-[16px] font-semibold text-[#1a0a03] transition-colors hover:bg-[#ff7a45] disabled:opacity-60 sm:h-14">
            {state === 'busy' ? '보내는 중…' : '무료 검진 신청'}
          </button>
        </span>
      </div>
      <label className="mt-2 flex min-h-11 cursor-pointer items-center justify-center gap-2 text-[13px] text-white/60">
        <input type="checkbox" name="consent" required className="size-5 accent-[#ff5a1f]" />
        <span>검진·연락을 위한 개인정보 수집·이용에 동의합니다</span>
      </label>
      {state === 'error' && <p role="alert" className="mt-2 text-center text-sm text-[#ff8a80]">신청이 실패했어요. 잠시 후 다시 시도해 주세요.</p>}
    </form>
  );
}
