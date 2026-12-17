import type { Metadata } from 'next';
import SelfCheck from '../../components/SelfCheck';
import { Title } from '../../components/ui';
import { PageHead, NextStep, wrap } from '../../components/Blocks';
import { experts } from '../../lib/content';

export const metadata: Metadata = { title: '왜 검진인가' };

export default function Why() {
  return (
    <>
      <PageHead title="전문가에게 맡기는 게 당연한 일들이 있습니다." sub="이해관계가 없는 전문가가 정기적으로 점검해야 숫자가 정직해집니다. 그런데 적지 않은 매출이 걸린 중국 사업은, 이해관계가 걸린 DT의 보고만으로 판단하고 있습니다." />
      <section aria-label="전문가 비교" className="py-20 sm:py-24">
        <ul className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-5`}>
          {experts.map(([a, b]) => (
            <li key={a} className="rounded-[28px] bg-mist p-7"><p className="text-[15px] text-ink-3">{a}</p><p className="mt-10 text-2xl font-bold tracking-[-0.02em]">{b}</p></li>
          ))}
          <li className="rounded-[28px] bg-ink p-7 text-white sm:col-span-2 lg:col-span-1"><p className="text-[15px] text-white/70">중국 사업</p><p className="mt-10 text-2xl font-bold tracking-[0.03em]">BAO BRIEF</p></li>
        </ul>
      </section>
      <section aria-labelledby="check-title" className="bg-mist py-20 sm:py-28">
        <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-start`}>
          <div className="lg:sticky lg:top-24">
            <Title id="check-title" left sub="DT가 선매입한 재고가 쌓이면 할인 판매나 추가 발주를 요구받고, 중국 상표와 공식점이 DT 명의라면 파트너를 바꾸는 순간 점포와 리뷰, 팔로워를 잃습니다. 그래서 불리한 조건도 받아들이게 됩니다.">
              DT에 의존하면,<br />재고와 상표에 끌려다닙니다.
            </Title>
            <p className="mt-6 text-[17px] text-ink-2">지금 우리 회사는 어떤지 체크해 보세요.</p>
          </div>
          <SelfCheck />
        </div>
      </section>
      <NextStep next={{ href: '/exams/', label: '무엇을 검진하는지 보기' }} />
    </>
  );
}
