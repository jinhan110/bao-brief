import type { Metadata } from 'next';
import { Check, Dash, Title } from '../../components/ui';
import { PageHead, NextStep, wrap } from '../../components/Blocks';
import { exams, faqs } from '../../lib/content';

export const metadata: Metadata = { title: '검진 항목' };
const cell = (i: number, n: number) => `${i === 0 ? 'pt-5' : 'pt-3'} ${i === n - 1 ? 'pb-5' : ''}`;

export default function Exams() {
  return (
    <>
      <PageHead title="세 가지를 검진합니다." sub="공개 데이터로 보는 기본 검진은 무료입니다. 더 깊이 확인해야 할 때는 정밀 검진으로 이어집니다." />
      <section aria-label="검진 항목표" className="py-20 sm:py-24">
        <div className={wrap}>
          {/* 모바일: 가로 스크롤 없이 과목별 목록 */}
          <div className="sm:hidden">
            <div className="flex justify-end gap-1 border-b border-line pb-3 text-center text-[13px] font-semibold">
              <span className="w-14">기본<span className="block font-normal text-ok">무료</span></span>
              <span className="w-14">정밀<span className="block font-normal text-ink-3">별도 견적</span></span>
            </div>
            {exams.map((g) => (
              <div key={g.subject} className="border-b border-line py-5">
                <h3 className="text-lg font-semibold">{g.subject}</h3>
                <ul className="mt-2">
                  {g.rows.map(([t, free]) => (
                    <li key={t} className="flex items-center gap-1 py-2">
                      <span className="flex-1 pr-2 text-[15px] leading-snug text-ink-2">{t}</span>
                      <span className="flex w-14 justify-center">{free ? <Check className="size-5 text-ok" /> : <Dash className="size-5 text-line" />}<span className="sr-only">기본 검진 {free ? '포함' : '미포함'}</span></span>
                      <span className="flex w-14 justify-center"><Check className="size-5 text-action" /><span className="sr-only">정밀 검진 포함</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="relative hidden sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="text-[15px]">
                  <th scope="col" className="w-[24%] pb-4 pr-4 font-semibold">검사 과목</th>
                  <th scope="col" className="pb-4 pr-4 font-semibold">검사 내용</th>
                  <th scope="col" className="w-28 pb-4 text-center font-semibold">기본 검진<span className="block text-[13px] font-normal text-ok">무료</span></th>
                  <th scope="col" className="w-28 pb-4 text-center font-semibold">정밀 검진<span className="block text-[13px] font-normal text-ink-3">별도 견적</span></th>
                </tr>
              </thead>
              {exams.map((g) => (
                <tbody key={g.subject} className="border-t border-line">
                  {g.rows.map(([t, free], i) => (
                    <tr key={t}>
                      {i === 0 && <th scope="rowgroup" rowSpan={g.rows.length} className="pt-5 pr-4 align-top text-lg font-semibold">{g.subject}</th>}
                      <td className={`pr-4 text-ink-2 ${cell(i, g.rows.length)}`}>{t}</td>
                      <td className={`text-center ${cell(i, g.rows.length)}`}>{free ? <Check className="mx-auto size-5 text-ok" /> : <Dash className="mx-auto size-5 text-line" />}<span className="sr-only">{free ? '포함' : '미포함'}</span></td>
                      <td className={`text-center ${cell(i, g.rows.length)}`}><Check className="mx-auto size-5 text-action" /><span className="sr-only">포함</span></td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
          <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['신청', '신청서로 2분'], ['1차 결과지', '공개 데이터 기준, 5영업일 안에'], ['결과 상담 30분', '판정과 먼저 할 조치 세 가지'], ['방문 컨설팅', '필요한 브랜드에 직접 찾아갑니다']].map(([t, d], i) => (
              <li key={t} className="rounded-[24px] bg-mist p-6"><p className="text-[15px] text-ink-3">{i + 1}단계</p><p className="mt-6 text-xl font-bold tracking-[-0.02em]">{t}</p><p className="mt-1 text-[15px] text-ink-2">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="faq-title" className="bg-mist py-20 sm:py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Title id="faq-title">자주 묻는 질문</Title>
          <div className="mt-12 border-t border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <svg viewBox="0 0 20 20" className="size-5 shrink-0 text-ink-3 transition-transform duration-300 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
                </summary>
                <p className="pb-6 text-[17px] leading-[1.65] text-ink-2">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <NextStep next={{ href: '/services/', label: '검진 다음, 서비스 보기' }} />
    </>
  );
}
