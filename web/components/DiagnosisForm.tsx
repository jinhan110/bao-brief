'use client';
import { useState, type FormEvent } from 'react';
import { submitLead } from '../lib/trends';
import { KakaoLink } from './Kakao';

const CATEGORIES = ['뷰티', '패션', 'F&B', '생활용품', '기타'];
const STAGES = ['검토 중', '6개월 안에 진출 예정', '운영 중이고 점검이 필요함', '운영 중인데 성과가 기대에 못 미침'];
const OPERATIONS = ['DT(대리상·총판)', '운영대행사(TP)', '직접 운영', '혼합', '아직 없음'];
const SALES = ['아직 없음', '1천만 원 미만', '1천만~3천만 원', '3천만~1억 원', '1억 원 이상'];
const MODULES = [
  { id: 'dt', label: 'DT·채널 검진', note: '가격, 판매처, 데이터, 계정, 계약' },
  { id: 'influencer', label: '인플루언서 협업 검진', note: '단가, 팔로워 품질, 실제 집행' },
  { id: 'live', label: '라방 협업·매출 검진', note: '비용 구조, 매출 진위, 환불률' },
];

const field = 'h-12 w-full rounded-xl border border-line bg-paper px-4 text-[17px] text-ink placeholder:text-ink-3/80 outline-none focus:border-action focus:shadow-[0_0_0_3px_rgba(194,65,12,0.12)]';
const label = 'mb-2 block text-sm font-medium text-ink';

export default function DiagnosisForm() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'demo' | 'error'>('idle');
  const [mods, setMods] = useState<string[]>(['dt']);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => (f.get(k) as string)?.trim() || undefined;
    setState('busy');
    const r = await submitLead({
      company: v('company')!, name: v('name')!, title: v('title'), email: v('email')!, phone: v('phone'),
      brand: v('brand'), category: v('category'), stage: v('stage'), operation: v('operation'),
      monthly_sales: v('monthly_sales'), modules: mods, concern: v('concern'), consent: f.get('consent') === 'on',
    }).catch(() => 'error' as const);
    setState(r);
  }

  if (state === 'ok' || state === 'demo')
    return (
      <div role="status" className="rounded-2xl bg-ok-bg p-6">
        <p className="text-xl font-bold text-ok">수검 신청이 접수됐어요.</p>
        <p className="mt-2 text-ink-2">영업일 기준 1일 안에 연락드리고, 공개 데이터로 본 1차 결과지는 5영업일 안에 보내 드립니다.</p>
        <KakaoLink className="mt-4" label="급하시면 카톡으로 바로 문의" />
        {state === 'demo' && <p className="mt-2 text-xs text-ink-3">미리보기 화면이라 실제로 저장되지는 않아요.</p>}
      </div>
    );

  const toggle = (id: string) => setMods((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));

  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className={label}>받고 싶은 검진 (복수 선택)</legend>
        <div className="grid gap-2 md:grid-cols-3">
          {MODULES.map((m) => (
            <label key={m.id} className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border-2 px-4 py-3 ${mods.includes(m.id) ? 'border-action bg-paper' : 'border-line bg-paper hover:border-ink-3'}`}>
              <input type="checkbox" className="mt-1 size-4 accent-action" checked={mods.includes(m.id)} onChange={() => toggle(m.id)} />
              <span><span className="block font-semibold">{m.label}</span><span className="block text-xs text-ink-3">{m.note}</span></span>
            </label>
          ))}
        </div>
      </fieldset>

      <div><label htmlFor="company" className={label}>회사명 *</label><input id="company" name="company" required className={field} autoComplete="organization" /></div>
      <div><label htmlFor="brand" className={label}>브랜드·대표 제품</label><input id="brand" name="brand" className={field} placeholder="예: OO 선크림" /></div>
      <div><label htmlFor="name" className={label}>이름 *</label><input id="name" name="name" required className={field} autoComplete="name" /></div>
      <div><label htmlFor="title" className={label}>직책</label><input id="title" name="title" className={field} placeholder="예: 대표, 해외사업팀장" /></div>
      <div><label htmlFor="email" className={label}>회사 이메일 *</label><input id="email" name="email" type="email" required className={field} autoComplete="email" /></div>
      <div><label htmlFor="phone" className={label}>연락처</label><input id="phone" name="phone" type="tel" className={field} autoComplete="tel" /></div>

      {([['category', '카테고리', CATEGORIES], ['stage', '중국 진출 단계', STAGES], ['operation', '현재 운영 방식', OPERATIONS], ['monthly_sales', '월 중국 매출 (대략)', SALES]] as const).map(([id, l, opts]) => (
        <div key={id}>
          <label htmlFor={id} className={label}>{l}</label>
          <select id={id} name={id} defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>선택해 주세요</option>
            {opts.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      ))}

      <div className="sm:col-span-2">
        <label htmlFor="concern" className={label}>지금 가장 걱정되는 점</label>
        <textarea id="concern" name="concern" rows={4} className={`${field} h-auto py-3`} placeholder="예: 티몰 가격이 계속 내려가는데 DT는 재고 소진 탓만 합니다." />
      </div>

      <div className="sm:col-span-2 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label className="flex items-start gap-3 text-sm text-ink-2">
          <input type="checkbox" name="consent" required className="mt-0.5 size-4 accent-action" />
          <span>진단과 연락을 위한 개인정보 수집·이용에 동의합니다. <a href="#" className="underline">개인정보처리방침</a></span>
        </label>
        <button type="submit" disabled={state === 'busy' || mods.length === 0} className="h-12 shrink-0 rounded-full bg-action px-8 text-[17px] font-semibold text-white hover:bg-action-dark disabled:opacity-60">
          {state === 'busy' ? '보내는 중…' : '수검 신청서 제출'}
        </button>
      </div>
      {state === 'error' && <p role="alert" className="sm:col-span-2 text-sm text-risk">신청이 실패했어요. 잠시 후 다시 시도하거나 이메일로 연락 주세요.</p>}
    </form>
  );
}
