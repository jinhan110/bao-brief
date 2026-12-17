import type { Metadata } from 'next';
import { Title, Chevron } from '../../components/ui';
import { PageHead, NextStep, wrap } from '../../components/Blocks';
import { services } from '../../lib/content';

export const metadata: Metadata = { title: '서비스' };

export default function Services() {
  return (
    <>
      <PageHead title="검진 다음은, 처방입니다." sub="검진에서 찾은 문제를 직접 운영으로 풀어 드립니다. 온라인에서 오프라인까지, 그리고 회사 안의 중국 이해까지." />
      <section aria-label="서비스 목록" className="py-20 sm:py-24">
        <ul className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {services.map((s) => (
            <li key={s.name} className="rounded-[28px] bg-mist p-8"><p className="text-[22px] font-bold tracking-[-0.02em]">{s.name}</p><p className="mt-3 text-[15px] leading-[1.6] text-ink-2">{s.desc}</p></li>
          ))}
          <li className="rounded-[28px] bg-ink p-8 text-white sm:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div>
              <p className="text-[22px] font-bold tracking-[-0.02em]">부서별 중국 브리핑</p>
              <p className="mt-3 text-[15px] leading-[1.6] text-white/75">경영진부터 CS까지, 각 부서가 알아야 할 중국을 그 부서의 언어로 설명합니다.</p>
            </div>
            <a href="/teams/" className="mt-4 inline-flex shrink-0 items-center gap-1 text-[15px] text-[#2997ff] hover:underline lg:mt-0">왜 전 부서인가 <Chevron /></a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="about-title" className="bg-mist py-20 sm:py-28">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div>
            <Title id="about-title" left sub="중국에서 플랫폼 운영, 인플루언서 캠페인, 라이브커머스, 유통을 직접 해 왔습니다. 그래서 보고서의 숫자와 실제 결제·환불의 숫자가 어디서 달라지는지 압니다.">현장을 뛰어 본 사람이 검진합니다.</Title>
            <p className="mt-8 rounded-[20px] border border-dashed border-ink-3/50 p-5 text-[15px] text-ink-3">[경력·실적: 공개 가능한 브랜드 카테고리, 팀 규모, 성과 수치를 채워 주세요]</p>
          </div>
          <div className="space-y-3">
            {[['원문과 데이터로만 판정합니다', '모든 판정에 근거 링크와 수집 시각을 답니다.'], ['비밀을 지킵니다', '받은 자료는 검진에만 쓰고 공개하지 않습니다.'], ['단정하지 않습니다', '확인된 사실과 가능성을 구분해 씁니다.']].map(([t, d]) => (
              <div key={t} className="rounded-[24px] bg-paper p-6"><p className="text-lg font-semibold">{t}</p><p className="mt-1 text-[15px] text-ink-2">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <NextStep title="처방은 검진에서 시작합니다." next={{ href: '/trends/', label: '오늘의 중국 트렌드 보기' }} />
    </>
  );
}
