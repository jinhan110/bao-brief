'use client';
import { useState } from 'react';
import { Chip, type Verdict } from './ui';

const items = [
  '중국 판매 데이터를 DT가 만든 요약 엑셀로만 받는다',
  '티몰·도우인 공식점이나 계정이 DT 명의로 되어 있다',
  '중국 상표를 DT가 등록했거나, 아직 등록하지 않았다',
  'DT가 쌓인 재고를 이유로 추가 발주나 할인 판매를 요구한다',
  '핀둬둬·타오바오에서 우리 제품이 정가보다 훨씬 싸게 팔린다',
  '라방 매출 보고는 큰데, 정산이나 재주문은 그만큼이 아니다',
  '인플루언서 단가를 다른 견적과 비교해 본 적이 없다',
  'DT를 바꾸고 싶어도 무엇부터 해야 할지 모르겠다',
];

export default function SelfCheck() {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  const n = on.filter(Boolean).length;
  const v: Verdict = n >= 4 ? '위험' : n >= 2 ? '주의' : '정상';
  const msg = n === 0 ? '해당하는 항목을 체크해 보세요.' : v === '위험' ? '정밀검진을 권합니다. DT에 끌려다니고 있을 가능성이 높습니다.' : v === '주의' ? '무료 검진으로 원인을 확인해 보세요.' : '지금은 큰 신호가 없어요. 정기적으로 점검하세요.';
  return (
    <fieldset>
      <legend className="sr-only">자가 문진표</legend>
      <ul className="divide-y divide-line/70 overflow-hidden rounded-[22px] bg-paper">
        {items.map((t, i) => (
          <li key={t}>
            <label className="flex min-h-14 cursor-pointer items-center gap-4 px-5 py-3.5 hover:bg-mist/60">
              <input type="checkbox" checked={on[i]} onChange={() => setOn((o) => o.map((x, j) => (j === i ? !x : x)))} className="size-5 shrink-0 accent-action" />
              <span className={on[i] ? 'font-medium' : 'text-ink-2'}>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-paper px-5 py-4" aria-live="polite">
        <p className="flex items-center gap-3">
          <span className="text-3xl font-bold tracking-[-0.02em]">{n}<span className="text-base font-medium text-ink-3"> / {items.length}</span></span>
          {n > 0 && <Chip v={v} />}
          <span className="text-sm text-ink-2">{msg}</span>
        </p>
        <a href="/apply/" className="inline-flex h-11 items-center rounded-full bg-action px-5 font-semibold text-white hover:bg-action-dark">무료 검진 신청</a>
      </div>
    </fieldset>
  );
}
