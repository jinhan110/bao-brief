import { type Verdict } from './ui';

type Row = {
  item: string; result: string; ref: string; v: Verdict;
  bar?: { value: number; okFrom: number; okTo: number };   // 0~100 눈금: 결과 위치와 정상 범위
  pair?: [string, string];                                  // 예/아니오형: [정상 값, 이 회사 값]
};

/** 예시 수검자(가상 브랜드)의 검사 결과 */
const rows: Row[] = [
  { item: '판매가 유지율', result: '62%', ref: '85% 이상', v: '위험', bar: { value: 62, okFrom: 85, okTo: 100 } },
  { item: '공식점 밖 저가 판매처', result: '47곳', ref: '10곳 이하', v: '위험', bar: { value: 78, okFrom: 0, okTo: 17 } },
  { item: '공식점·중국 상표 명의', result: 'DT', ref: '브랜드', v: '위험', pair: ['브랜드', 'DT'] },
  { item: '매출 원본 데이터 접근', result: '없음', ref: '백오피스 조회', v: '주의', pair: ['있음', '없음'] },
  { item: 'DT 보유 재고 회전', result: '5.2개월', ref: '3개월 이하', v: '주의', bar: { value: 58, okFrom: 0, okTo: 33 } },
  { item: '인플루언서 단가', result: '138%', ref: '공식 견적의 110% 이하', v: '주의', bar: { value: 69, okFrom: 0, okTo: 55 } },
  { item: '라방 후 환불률', result: '31%', ref: '15% 이하', v: '위험', bar: { value: 62, okFrom: 0, okTo: 30 } },
  { item: '공식몰 리뷰 평점', result: '4.8', ref: '4.5 이상', v: '정상', bar: { value: 92, okFrom: 80, okTo: 100 } },
];

// 검은 히어로 위에 놓이는 다크 결과지: 판정 색도 어두운 배경용으로 밝게
const tone: Record<Verdict, string> = { 위험: 'text-[#ff6b5e]', 주의: 'text-[#ffb340]', 정상: 'text-[#4cd97b]' };
const chipTone: Record<Verdict, string> = { 위험: 'bg-[#ff6b5e]/15 text-[#ff8a80]', 주의: 'bg-[#ffb340]/15 text-[#ffc266]', 정상: 'bg-[#4cd97b]/15 text-[#6fe39a]' };
function Chip({ v }: { v: Verdict }) {
  return <span className={`inline-flex h-7 min-w-12 items-center justify-center rounded-full px-3 text-[13px] font-semibold ${chipTone[v]}`}>{v}</span>;
}
const count = (v: Verdict) => rows.filter((r) => r.v === v).length;

function Bar({ value, okFrom, okTo, i }: { value: number; okFrom: number; okTo: number; i: number }) {
  return (
    <div className="relative h-1.5 rounded-full bg-white/[0.08]" aria-hidden="true">
      <div className="absolute inset-y-0 rounded-full bg-[#4cd97b]/35" style={{ left: `${okFrom}%`, width: `${okTo - okFrom}%` }} />
      <div className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 animate-marker rounded-full border-2 border-[#141417] bg-white shadow-[0_0_10px_rgba(255,255,255,0.35)]"
        style={{ left: `${value}%`, animationDelay: `${600 + i * 90}ms` }} />
    </div>
  );
}

function Pair({ pair, v }: { pair: [string, string]; v: Verdict }) {
  return (
    <div className="flex gap-1.5 text-[12px] font-semibold" aria-hidden="true">
      <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-white/55">기준 {pair[0]}</span>
      <span className={`rounded-md px-2 py-0.5 ${chipTone[v]}`}>현재 {pair[1]}</span>
    </div>
  );
}

export default function SampleReport() {
  return (
    <section aria-labelledby="sample-title" data-tilt
      className="relative animate-rise overflow-hidden rounded-[32px] bg-[#141417]/90 text-left text-white ring-1 ring-white/[0.08] shadow-[0_40px_100px_-40px_rgba(255,90,31,0.35)] backdrop-blur-sm [animation-delay:200ms]">
      <div className="scanline" aria-hidden="true" />

      {/* 머리: 결과지 제목 + 종합 판정 */}
      <div className="grid gap-6 border-b border-white/[0.08] px-6 pb-6 pt-7 sm:grid-cols-[1fr_auto] sm:items-end sm:px-9 sm:pt-9">
        <div>
          <p className="text-[12px] font-semibold tracking-[0.12em] text-white/50">CHINA BUSINESS CHECKUP · 예시</p>
          <h2 id="sample-title" className="mt-2 text-[24px] font-bold tracking-[-0.02em] sm:text-[26px]">A 브랜드 중국 사업 검진 결과</h2>
          <p className="mt-1.5 text-[14px] text-white/50">가상 브랜드 · 스킨케어 · DT 총판 독점 3년차</p>
        </div>
        <div className="flex items-center gap-5 sm:gap-6">
          {(['위험', '주의', '정상'] as Verdict[]).map((v) => (
            <div key={v} className="text-center">
              <p className={`text-[30px] font-bold leading-none tracking-[-0.02em] ${tone[v]}`}>{count(v)}</p>
              <p className="mt-1.5 text-[12px] font-medium text-white/50">{v}</p>
            </div>
          ))}
          <div className="ml-1 hidden h-12 w-px bg-white/10 sm:block" />
          <div>
            <p className="text-[12px] font-medium text-white/50">종합 판정</p>
            <p className="mt-1 text-[17px] font-bold text-[#ff6b5e]">정밀검진 권고</p>
          </div>
        </div>
      </div>

      {/* 표 머리 (넓은 화면) */}
      <div className="hidden grid-cols-[1.3fr_1.2fr_7rem_4.5rem] gap-x-6 px-9 pt-4 text-[12px] font-medium text-white/50 sm:grid">
        <span>검사 항목 · 참고치</span><span>결과 위치</span><span className="text-right">결과</span><span className="text-right">판정</span>
      </div>

      <ul className="px-6 pb-2 sm:px-9">
        {rows.map((r, i) => (
          <li key={r.item}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 border-b border-white/[0.06] py-4 last:border-0 sm:grid-cols-[1.3fr_1.2fr_7rem_4.5rem] sm:gap-x-6">
            <div className="min-w-0">
              <p className="font-semibold">{r.item}</p>
              <p className="mt-0.5 text-[13px] text-white/50">참고치 {r.ref}</p>
            </div>
            <div className="order-3 col-span-2 sm:order-none sm:col-span-1">
              {r.bar ? <Bar {...r.bar} i={i} /> : r.pair ? <Pair pair={r.pair} v={r.v} /> : null}
            </div>
            <div className="flex items-center justify-end gap-3 sm:contents">
              <p className={`text-right text-[20px] font-bold tracking-[-0.01em] ${tone[r.v]}`}>{r.result}</p>
              <div className="flex justify-end"><Chip v={r.v} /></div>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-t border-white/[0.08] bg-white/[0.03] px-6 py-5 sm:px-9">
        <p className="text-[12px] font-semibold tracking-[0.08em] text-white/50">소견</p>
        <p className="mt-1.5 text-[15px] leading-[1.7] text-white/70">
          판매는 유지되는 것처럼 보고되지만, 정가 유지율과 환불률로 보면 실제 매출과 가격은 무너지는 중일 가능성이 높습니다. 점포·상표가 DT 명의이고 재고가 쌓여 있어 협상력이 약합니다.
        </p>
      </div>
    </section>
  );
}
