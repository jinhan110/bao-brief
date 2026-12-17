import { Chip, type Verdict } from './ui';

type Row = { item: string; result: string; ref: string; v: Verdict; bar?: { value: number; okFrom: number; okTo: number } };

/** 예시 수검자(가상)의 검사 결과. bar는 0~100 눈금 위 결과 위치와 정상 범위. */
const rows: Row[] = [
  { item: '판매가 유지율 (정가 대비)', result: '62%', ref: '85% 이상', v: '위험', bar: { value: 62, okFrom: 85, okTo: 100 } },
  { item: '공식점 밖 저가 판매처', result: '47곳', ref: '10곳 이하', v: '위험', bar: { value: 78, okFrom: 0, okTo: 17 } },
  { item: '매출 원본 데이터 접근', result: '없음', ref: '백오피스 조회 가능', v: '주의' },
  { item: '공식점·중국 상표 명의', result: 'DT', ref: '브랜드', v: '위험' },
  { item: 'DT 보유 재고 회전', result: '5.2개월', ref: '3개월 이하', v: '주의', bar: { value: 58, okFrom: 0, okTo: 33 } },
  { item: '인플루언서 단가 (공식 견적 대비)', result: '138%', ref: '110% 이하', v: '주의', bar: { value: 69, okFrom: 0, okTo: 55 } },
  { item: '라방 후 환불률', result: '31%', ref: '15% 이하', v: '위험', bar: { value: 62, okFrom: 0, okTo: 30 } },
];

function Bar({ value, okFrom, okTo, delay }: { value: number; okFrom: number; okTo: number; delay: number }) {
  return (
    <div className="relative mt-2.5 h-1.5 rounded-full bg-mist" aria-hidden="true">
      <div className="absolute inset-y-0 rounded-full bg-[#34c759]/35" style={{ left: `${okFrom}%`, width: `${okTo - okFrom}%` }} />
      <div className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 animate-marker rounded-full border-2 border-white bg-ink shadow-[0_1px_4px_rgba(0,0,0,0.25)]" style={{ left: `${value}%`, animationDelay: `${delay}ms` }} />
    </div>
  );
}

export default function SampleReport() {
  return (
    <section aria-labelledby="sample-title" className="animate-rise overflow-hidden rounded-[28px] bg-paper text-left shadow-[0_2px_8px_rgba(0,0,0,0.04),0_30px_60px_-30px_rgba(0,0,0,0.25)] [animation-delay:200ms]">
      <div className="flex flex-wrap items-end justify-between gap-4 px-6 pb-5 pt-6 sm:px-8 sm:pt-8">
        <div>
          <h2 id="sample-title" className="text-[22px] font-bold tracking-[-0.02em]">A 브랜드 중국 사업 검진 결과</h2>
          <p className="mt-1 text-sm text-ink-3">스킨케어 · DT 총판 독점 3년 · 2026년 12월 17일 · 예시(가상 브랜드)</p>
        </div>
        <p className="flex items-center gap-2 text-sm font-semibold text-risk"><Chip v="위험" /> 정밀검진 권고</p>
      </div>
      <ul className="divide-y divide-line/70 border-t border-line/70">
        {rows.map((r, i) => (
          <li key={r.item} className="grid grid-cols-[1fr_auto] items-start gap-x-4 px-6 py-4 sm:grid-cols-[1fr_9rem_6rem_4.5rem] sm:items-center sm:px-8">
            <div>
              <p className="font-medium">{r.item}</p>
              {r.bar && <Bar {...r.bar} delay={500 + i * 90} />}
            </div>
            <p className="hidden text-sm text-ink-3 sm:block">참고치 {r.ref}</p>
            <p className={`text-right text-lg font-bold sm:text-right ${r.v === '위험' ? 'text-risk' : r.v === '주의' ? 'text-warn' : ''}`}>{r.result}</p>
            <p className="col-span-2 text-xs text-ink-3 sm:hidden">참고치 {r.ref} · {r.v}</p>
            <div className="hidden justify-end sm:flex"><Chip v={r.v} /></div>
          </li>
        ))}
      </ul>
      <p className="border-t border-line/70 bg-mist/60 px-6 py-4 text-sm leading-[1.65] text-ink-2 sm:px-8">
        판매는 유지되는 것처럼 보고되지만, 정가 유지율과 환불률로 보면 실제 매출과 가격은 무너지는 중일 가능성이 높습니다. 점포·상표가 DT 명의이고 재고가 쌓여 있어 협상력이 약합니다.
      </p>
    </section>
  );
}
