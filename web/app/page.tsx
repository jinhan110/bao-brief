import SampleReport from '../components/SampleReport';
import HeroForm from '../components/HeroForm';
import LiveChart from '../components/LiveChart';
import LiveStats from '../components/LiveStats';
import ServiceType from '../components/ServiceType';
import Signals from '../components/Signals';
import { Chevron } from '../components/ui';
import { wrap } from '../components/Blocks';
import { getLatestTrends } from '../lib/trends';

const pains = [
  { title: '대리상(DT) 보고만 믿고 있습니다', desc: '재고, 상표, 가격 결정권이 대리상에게 넘어가면 끌려다닙니다. 공식 데이터로 직접 확인해야 합니다.' },
  { title: '티몰 가격이 계속 내려갑니다', desc: '판매는 유지되는 것 같아도 정가 유지율과 환불률을 보면 가격이 무너지는 중일 수 있습니다.' },
  { title: '광고비는 느는데 매출은 그대로입니다', desc: '어느 채널, 어느 인플루언서에서 돈이 새는지 플랫폼별로 나눠 봐야 보입니다.' },
  { title: '라방·왕훙 효과를 모르겠습니다', desc: '라방 후 환불률, 인플루언서 단가, 리뷰 평점까지 숫자로 보면 다음 판단이 쉬워집니다.' },
];

const steps = [
  { title: '1분 신청', desc: '회사명, 이름, 이메일만 남기시면 됩니다.', tag: '무료' },
  { title: '현지 데이터 수집', desc: '공식몰·대리상 판매가, 리뷰, 라방, 인플루언서 데이터를 중국 플랫폼 원문에서 모읍니다.', tag: '무료' },
  { title: '1차 결과지', desc: '5영업일 안에 항목별 판정과 소견을 담은 결과지를 보내 드립니다.', tag: '무료' },
  { title: '정밀 검진·처방', desc: '원하실 때만 진행합니다. 범위에 맞춰 견적을 드립니다.', tag: '별도 견적' },
];

const faqs = [
  { q: '무료 검진은 정말 무료인가요?', a: '네. 신청부터 1차 결과지까지 비용이 들지 않습니다. 더 깊은 분석이 필요하면 정밀 검진을 별도 견적으로 안내해 드리고, 진행 여부는 직접 정하시면 됩니다.' },
  { q: '결과는 언제 받을 수 있나요?', a: '영업일 기준 1일 안에 연락드리고, 1차 결과지는 5영업일 안에 보내 드립니다.' },
  { q: '대리상(DT)과 계약 중인데 받아도 되나요?', a: '네. 검진은 중국 플랫폼에 공개된 데이터로 진행하므로 대리상에게 따로 자료를 요청하지 않아도 됩니다.' },
  { q: '보내 드린 정보는 어디에 쓰이나요?', a: '검진과 연락에만 씁니다. 신청 내용은 외부에 공개하지 않습니다.' },
  { q: '어떤 브랜드가 받으면 좋나요?', a: '이미 중국에서 판매 중이거나 진출을 준비하는 한국 브랜드라면 모두 대상입니다. 특히 대리상·총판에 운영을 맡겼거나, 티몰·도우인 성과가 기대에 못 미칠 때 도움이 됩니다.' },
  { q: '검진 후 꼭 계약해야 하나요?', a: '아니요. 결과지만 받아 보셔도 됩니다.' },
];

export default async function Home() {
  const trends = await getLatestTrends();
  return (
    <>
      {/* 히어로: 커서를 따라다니는 빛 */}
      <section data-spotlight className="hero-dark relative overflow-hidden bg-night pb-20 pt-16 text-white lg:-mt-[76px] lg:pt-44">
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
        </div>
      </section>

      {/* 1. 증거: 실시간 중국 차트 */}
      <section aria-labelledby="chart-title" className="relative bg-night pb-24 pt-6 text-white sm:pb-32">
        <div className={wrap}>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.2em] text-ember">CHINA HOT LIST</p>
              <h2 id="chart-title" className="mt-3 text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">지금 중국에서 <span className="text-ember">터지고</span> 있는 것.</h2>
              <p className="mt-4 max-w-[34em] text-[16px] leading-[1.6] text-white/60">2차 기사가 아니라 웨이보·도우인·바이두·비리비리 원문 핫리스트를 30분마다 직접 모읍니다.</p>
            </div>
            <a href="/trends/" className="inline-flex min-h-11 items-center gap-1 text-[16px] text-white/80 hover:text-white">트렌드 읽기 <Chevron /></a>
          </div>
          <div className="mt-10"><LiveChart initial={trends} /></div>
        </div>
      </section>

      {/* 2. 공감 */}
      <section aria-labelledby="pain-title" className="py-24 sm:py-32">
        <div className={wrap}>
          <div data-reveal className="max-w-[40rem]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-action">SYMPTOMS</p>
            <h2 id="pain-title" className="mt-3 text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">이런 증상이 있다면, <span className="text-ghost">검진할 때입니다.</span></h2>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {pains.map((p, i) => (
              <li key={p.title} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }} className="rounded-[28px] bg-mist p-8 sm:p-10">
                <span className="text-[13px] font-semibold tabular-nums text-action">0{i + 1}</span>
                <h3 className="mt-6 text-[24px] font-bold leading-[1.3] tracking-[-0.025em]">“{p.title}”</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-ink-2">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. 방법 */}
      <section aria-labelledby="how-title" className="bg-mist py-24 sm:py-32">
        <div className={wrap}>
          <div data-reveal className="max-w-[40rem]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-action">HOW IT WORKS</p>
            <h2 id="how-title" className="mt-3 text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">신청부터 결과지까지, <span className="text-ghost">네 단계.</span></h2>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-4">
            {steps.map((st, i) => (
              <li key={st.title} data-reveal style={{ ['--d' as string]: `${i * 80}ms` }} className="relative rounded-[24px] bg-paper p-7 ring-1 ring-black/[0.04]">
                <span className="font-[Inter,sans-serif] text-[40px] font-extrabold leading-none tracking-[-0.04em] text-ink/10">0{i + 1}</span>
                <h3 className="mt-6 text-[19px] font-bold tracking-[-0.02em]">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{st.desc}</p>
                <span className={`mt-5 inline-block rounded-full px-3 py-1 text-[12px] font-semibold ${i < 3 ? 'bg-action/10 text-action' : 'bg-ink/[0.06] text-ink-2'}`}>{st.tag}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. 증거: 결과지 + 수집 규모 */}
      <section aria-labelledby="proof-title" className="relative overflow-hidden bg-night py-24 text-white sm:py-32">
        <div className={wrap}>
          <div data-reveal className="mx-auto max-w-[40rem] text-center">
            <p className="text-[13px] font-semibold tracking-[0.2em] text-ember">SAMPLE REPORT</p>
            <h2 id="proof-title" className="mt-3 text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">결과지는 이렇게 나옵니다.</h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-white/60">항목마다 참고치와 비교해 정상·주의·위험으로 판정하고, 소견을 붙여 드립니다.</p>
          </div>
          <div className="mx-auto mt-14 max-w-[960px]"><SampleReport /></div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className={wrap}>
          <div data-reveal className="mb-10 max-w-[40rem]">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-action">LOCAL DATA, NOT SECOND-HAND</p>
            <h2 className="mt-3 text-balance text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.15] tracking-[-0.03em]">중국 현지 원문으로 봅니다.</h2>
          </div>
          <LiveStats initial={trends} />
        </div>
      </section>

      {/* 5. 서비스 */}
      <section aria-labelledby="svc-title" className="bg-mist py-24 sm:py-32">
        <div className={wrap}>
          <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="svc-title" className="text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">검진하고, <span className="text-ghost">처방합니다.</span></h2>
            <a href="/services/" className="inline-flex min-h-11 items-center gap-1 text-[17px] text-link hover:underline">서비스 전체 보기 <Chevron /></a>
          </div>
          <ServiceType />
        </div>
      </section>

      {/* 6. 자주 묻는 질문 */}
      <section aria-labelledby="faq-title" className="py-24 sm:py-32">
        <div className="mx-auto max-w-[880px] px-5 sm:px-8">
          <h2 id="faq-title" data-reveal className="text-balance text-[clamp(30px,4.6vw,56px)] font-bold leading-[1.1] tracking-[-0.03em]">자주 묻는 질문</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="faq group">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold tracking-[-0.015em]">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-ink-2 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                  </span>
                </summary>
                <p className="pb-6 pr-12 text-[16px] leading-[1.7] text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 마지막 행동 */}
      <section aria-labelledby="cta-title" className="hero-dark relative overflow-hidden bg-night py-28 text-center text-white sm:py-36">
        <div className={`${wrap} relative z-[1]`}>
          <h2 id="cta-title" className="text-balance text-[clamp(32px,6vw,72px)] font-extrabold leading-[1.08] tracking-[-0.04em]">터지기 전에, <span className="text-ember">지금</span> 검진하세요.</h2>
          <p className="mx-auto mt-5 max-w-[30em] text-[17px] leading-[1.6] text-white/65">1차 결과지까지 무료입니다. 영업일 1일 안에 연락드립니다.</p>
          <div className="mt-10"><HeroForm /></div>
        </div>
      </section>
    </>
  );
}
