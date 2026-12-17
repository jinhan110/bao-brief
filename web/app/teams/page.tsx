import type { Metadata } from 'next';
import { NextStep, wrap } from '../../components/Blocks';
import { departments } from '../../lib/content';

export const metadata: Metadata = { title: '전 부서의 중국' };

export default function Teams() {
  return (
    <>
      <section aria-labelledby="teams-title" className="bg-ink pb-20 pt-16 text-white sm:pb-28 sm:pt-24">
        <div className={wrap}>
          <div className="mx-auto max-w-[46rem] text-center">
            <h1 id="teams-title" className="text-balance text-[clamp(36px,6vw,68px)] font-bold leading-[1.08] tracking-[-0.03em]">모든 부서가 중국을 이해할 때, 성공할 확률이 올라갑니다.</h1>
            <p className="mt-6 text-balance text-[clamp(17px,1.8vw,22px)] leading-[1.5] text-white/75">중국 사업은 중국팀 혼자 하는 일이 아닙니다. 제품을 만드는 팀부터 숫자를 보는 팀까지 같은 중국을 보고 공감해야, 중국 소비자에게 닿는 결정이 나옵니다.</p>
          </div>
          <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {departments.map(([d, need]) => (
              <li key={d} className="rounded-[24px] bg-white/[0.08] p-6"><p className="text-lg font-semibold">{d}</p><p className="mt-2 text-[15px] leading-[1.55] text-white/75">{need}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="brief-title" className="py-20 sm:py-28">
        <div className={`${wrap} grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-start md:gap-14`}>
          <h2 id="brief-title" className="text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.12] tracking-[-0.025em]">부서별 중국 브리핑</h2>
          <div className="space-y-6 text-[17px] leading-[1.65] text-ink-2">
            <p>경영진부터 CS까지, 각 부서가 알아야 할 중국을 그 부서의 언어로 설명합니다. 회사 전체가 같은 중국을 보게 만드는 것이 목표입니다.</p>
            <ul className="divide-y divide-line border-y border-line">
              {[['전사 워크숍', '중국 시장 구조와 우리 브랜드의 위치를 전 직원이 함께 봅니다.'], ['부서별 맞춤 브리핑', '부서마다 결정해야 할 것에 필요한 중국만 골라 설명합니다.'], ['매일 아침 트렌드 브리프', '중국에서 뜨는 것을 한국어로, 전 부서가 같은 시간에 받아봅니다.']].map(([t, d]) => (
                <li key={t} className="py-4"><p className="font-semibold text-ink">{t}</p><p className="mt-1 text-[15px]">{d}</p></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <NextStep title="우리 회사의 중국 이해도부터 점검해 보세요." next={{ href: '/services/', label: '서비스 보기' }} />
    </>
  );
}
