import SampleReport from '../components/SampleReport';
import HeroForm from '../components/HeroForm';
import LiveTicker from '../components/LiveTicker';
import LiveStats from '../components/LiveStats';
import ServiceType from '../components/ServiceType';
import ScrollFillText from '../components/ScrollFillText';
import Signals from '../components/Signals';
import { Chevron } from '../components/ui';
import { wrap } from '../components/Blocks';
import { getLatestTrends } from '../lib/trends';

const more = [
  { href: '/why/', no: '01', title: '왜 검진인가', desc: 'DT에 의존하면 재고와 상표에 끌려다닙니다. 자가 문진표로 지금 상태부터.' },
  { href: '/teams/', no: '02', title: '전 부서의 중국', desc: '모든 부서가 중국을 이해할 때, 성공할 확률이 올라갑니다.' },
  { href: '/exams/', no: '03', title: '검진 항목', desc: 'DT·채널, 인플루언서, 라방·매출. 무엇을 어떻게 보는지.' },
  { href: '/trends/', no: '04', title: '중국 트렌드', desc: '트렌드를 읽어 마케팅으로. 우리 브랜드가 올라탈 자리.' },
];

export default async function Home() {
  const trends = await getLatestTrends();
  return (
    <>
      {/* 히어로: 커서를 따라다니는 빛 */}
      <section data-spotlight className="hero-dark relative overflow-hidden bg-night pb-24 pt-16 text-white md:-mt-[76px] md:pt-44">
        <Signals initial={trends} />
        <div className={`${wrap} relative z-[1] text-center`}>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white/80 ring-1 ring-white/[0.1]">
            <span className="live-dot size-2 rounded-full bg-ember" aria-hidden="true" />
            중국 현지 플랫폼 실시간 수집 중
          </p>
          <h1 className="animate-rise mx-auto mt-7 max-w-[13em] text-balance text-[clamp(30px,7.4vw,96px)] font-extrabold leading-[1.08] tracking-[-0.045em] [animation-delay:80ms]">
            중국에서 <span className="text-ember">터지기</span> 전에,<br /><span className="text-white/45">먼저</span> 검진하세요.
          </h1>
          <p className="animate-rise mx-auto mt-7 max-w-[34em] text-balance text-[clamp(17px,2vw,21px)] leading-[1.6] text-white/70 [animation-delay:160ms]">
            좋은 신호(爆款)는 먼저 올라타고, 나쁜 신호는 터지기 전에 막아야 합니다. 대리상 의존, 무너지는 가격, 재고와 상표, 광고비까지 중국 현지 데이터로 무료 검진해 드립니다.
          </p>
          <div className="animate-rise mt-10 [animation-delay:240ms]"><HeroForm /></div>
          <div className="mx-auto mt-20 max-w-[960px]"><SampleReport /></div>
        </div>
      </section>

      {/* 흐르는 실시간 키워드 */}
      <section aria-labelledby="ticker-title" className="border-b border-line/60 bg-mist pb-10">
        <div className={`${wrap} mb-5 flex items-center justify-between gap-4`}>
          <h2 id="ticker-title" className="text-[14px] font-semibold text-ink-2">지금 중국에서 뜨는 키워드</h2>
          <a href="/trends/" className="inline-flex min-h-11 items-center gap-1 text-[14px] text-link hover:underline">트렌드 읽기 <Chevron /></a>
        </div>
        <LiveTicker initial={trends} />
      </section>

      {/* 실제 숫자 */}
      <section className="py-24 sm:py-32">
        <div className={wrap}>
          <div data-reveal className="mb-12 max-w-[40rem]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-action">LOCAL DATA, NOT SECOND-HAND</p>
            <h2 className="mt-3 text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">2차 기사가 아니라, 중국 현지 원문으로 봅니다.</h2>
          </div>
          <LiveStats initial={trends} />
        </div>
      </section>

      {/* 스크롤하면 차오르는 핵심 메시지 */}
      <section aria-label="핵심 메시지" className="bg-mist py-28 sm:py-40">
        <div className={wrap}>
          <p className="text-[13px] font-semibold tracking-[0.2em] text-action">爆 — BEFORE IT BLOWS UP</p>
          <ScrollFillText
            text="매일 수많은 글이 올라오고, 그중 몇 개만 터집니다. 터지고 나서 보면 늦습니다."
            className="mt-6 max-w-[18em] text-balance text-[clamp(34px,5.6vw,72px)] font-extrabold leading-[1.18] tracking-[-0.04em]" />
          <a href="/trends/" className="mt-10 inline-flex min-h-11 items-center gap-1 text-[17px] text-link hover:underline">지금 뜨는 신호 보기 <Chevron /></a>
        </div>
      </section>

      {/* 대형 서비스 목록 */}
      <section aria-labelledby="svc-title" className="py-24 sm:py-32">
        <div className={wrap}>
          <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="svc-title" className="text-balance text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">검진하고, <span className="text-ghost">처방합니다.</span></h2>
            <a href="/services/" className="inline-flex min-h-11 items-center gap-1 text-[17px] text-link hover:underline">서비스 전체 보기 <Chevron /></a>
          </div>
          <ServiceType />
        </div>
      </section>

      {/* 더 알아보기 */}
      <section aria-labelledby="more-title" className="bg-mist py-24 sm:py-28">
        <div className={wrap}>
          <h2 id="more-title" data-reveal className="text-[clamp(28px,3.6vw,44px)] font-bold tracking-[-0.03em]">더 알아보기</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {more.map((m, i) => (
              <li key={m.href} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }}>
                <a href={m.href} data-spotlight className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-paper p-8 ring-1 ring-black/[0.04] transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(60,20,0,0.3)] sm:p-10">
                  <span className="text-[13px] font-semibold tabular-nums text-ink-3">{m.no}</span>
                  <span className="mb-8 mt-10 block">
                    <span className="block text-[28px] font-bold tracking-[-0.025em]">{m.title}</span>
                    <span className="mt-2 block text-[16px] leading-[1.6] text-ink-2">{m.desc}</span>
                  </span>
                  <span className="mt-auto inline-flex size-10 items-center justify-center rounded-full bg-mist text-ink transition-colors group-hover:bg-action group-hover:text-white" aria-hidden="true"><Chevron className="size-4" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
