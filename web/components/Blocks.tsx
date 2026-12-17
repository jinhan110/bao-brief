import { Chevron } from './ui';

/** 각 페이지 맨 위: 회색 띠 위의 큰 제목 */
export function PageHead({ title, sub }: { title: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <section data-spotlight className="overflow-hidden bg-mist pb-16 pt-16 text-center sm:pb-20 md:-mt-[76px] md:pt-44">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <h1 className="animate-rise mx-auto max-w-[16em] text-balance text-[clamp(38px,6.4vw,76px)] font-extrabold leading-[1.04] tracking-[-0.04em]">{title}</h1>
        {sub && <p className="animate-rise [animation-delay:120ms] mx-auto mt-6 max-w-[36em] text-balance text-[clamp(17px,1.8vw,22px)] leading-[1.5] text-ink-2">{sub}</p>}
      </div>
    </section>
  );
}

/** 각 페이지 맨 아래: 신청으로 이어지는 띠 */
export function NextStep({ title = '우리 회사도 검진받아 보세요.', next }: { title?: string; next?: { href: string; label: string } }) {
  return (
    <section data-spotlight className="overflow-hidden bg-mist py-24 text-center sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <p data-reveal className="text-balance text-[clamp(28px,3.8vw,46px)] font-bold leading-[1.2] tracking-[-0.025em]">{title}</p>
        <p className="mt-3 text-[17px] text-ink-3">공개 데이터로 본 1차 결과지는 무료, 5영업일 안에 보내 드립니다.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a href="/apply/" data-magnetic className="inline-flex h-12 items-center rounded-full bg-action px-7 text-[17px] font-semibold text-white hover:bg-action-dark">무료 검진 신청</a>
          {next && <a href={next.href} className="inline-flex min-h-11 items-center gap-1 text-[17px] text-link hover:underline">{next.label} <Chevron /></a>}
        </div>
      </div>
    </section>
  );
}

export const wrap = 'mx-auto max-w-[1120px] px-5 sm:px-8';
