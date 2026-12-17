import type { Metadata } from 'next';
import LiveBoard from '../../components/LiveBoard';
import LiveTicker from '../../components/LiveTicker';
import { Title, Chevron } from '../../components/ui';
import { PageHead, NextStep, wrap } from '../../components/Blocks';
import { getLatestTrends } from '../../lib/trends';
import { trendReads, trendReadsAt, trendAvoid } from '../../lib/content';

export const metadata: Metadata = { title: '중국 트렌드' };

const steps = [
  ['모읍니다', '웨이보·도우인·바이두의 인기 검색어를 2차 기사가 아닌 플랫폼 원문에서 직접 수집합니다.'],
  ['고릅니다', '브랜드와 닿는 것만 남깁니다. 정치·재난처럼 올라타면 안 되는 이슈는 따로 표시합니다.'],
  ['읽습니다', '왜 뜨는지, 사람들이 어떤 말로 반응하는지, 우리 카테고리와 어디서 만나는지 해석합니다.'],
  ['실행합니다', '읽은 내용을 콘텐츠, 광고, 인플루언서 브리프, 라방 기획으로 바로 옮깁니다.'],
];

export default async function Trends() {
  const trends = await getLatestTrends();
  return (
    <>
      <PageHead
        title="트렌드를 읽으면, 마케팅이 보입니다."
        sub="순위표만 보면 뉴스입니다. 누가, 왜, 어떤 말로 반응하는지 읽어야 우리 브랜드가 들어갈 자리가 보입니다."
      />

      <section aria-label="지금 뜨는 키워드" className="border-b border-line/60 bg-mist pb-10"><LiveTicker initial={trends} /></section>

      <section aria-labelledby="how-title" className="py-20 sm:py-24">
        <div className={wrap}>
          <Title id="how-title" sub="매일 쏟아지는 수백 개의 키워드 가운데, 브랜드가 쓸 수 있는 몇 개를 골라 행동으로 바꿉니다.">이렇게 읽습니다.</Title>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} data-reveal style={{ ['--d' as string]: `${i * 90}ms` }} className="rounded-[24px] bg-mist p-6">
                <p className="text-[15px] text-ink-3">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-6 text-xl font-bold tracking-[-0.02em]">{t}</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="reads-title" className="bg-mist py-20 sm:py-28">
        <div className={wrap}>
          <Title id="reads-title" sub={<>실제 수집한 키워드로 읽어 본 예시입니다. <span className="whitespace-nowrap">({trendReadsAt})</span></>}>
            어제의 키워드, 오늘의 마케팅.
          </Title>
          <ul className="mt-14 grid gap-4 lg:grid-cols-2">
            {trendReads.map((r, i) => (
              <li key={r.field} data-reveal style={{ ['--d' as string]: `${(i % 2) * 100}ms` }} className="flex flex-col rounded-[28px] bg-paper p-7 ring-1 ring-black/[0.04] sm:p-8">
                <p className="inline-flex w-fit rounded-full bg-mist px-3 py-1 text-[13px] font-semibold text-ink-2">{r.field}</p>
                <ul className="mt-5 space-y-3">
                  {r.signals.map((s) => (
                    <li key={s.zh}>
                      <p className="text-[19px] font-semibold leading-[1.4] tracking-[-0.01em]">{s.ko}</p>
                      <p className="mt-0.5 text-[13px] text-ink-3"><span lang="zh">{s.zh}</span> · {s.src}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-[13px] font-semibold text-ink-3">읽기</p>
                  <p className="mt-1 text-[15px] leading-[1.65] text-ink-2">{r.read}</p>
                </div>
                <div className="mt-5">
                  <p className="text-[13px] font-semibold text-action">마케팅으로</p>
                  <ul className="mt-2 space-y-1.5">
                    {r.act.map((a) => (
                      <li key={a} className="flex gap-2 text-[15px] leading-[1.55]"><Chevron className="mt-[5px] size-3.5 shrink-0 text-action" />{a}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-4 rounded-[28px] bg-paper p-7 ring-1 ring-black/[0.04] sm:p-8 md:flex md:items-start md:gap-12">
            <div className="md:w-[38%]">
              <p className="inline-flex w-fit rounded-full bg-risk-bg px-3 py-1 text-[13px] font-semibold text-risk">올라타면 안 되는 트렌드</p>
              <p className="mt-4 text-[15px] leading-[1.65] text-ink-2">순위가 높아도 브랜드가 언급하면 역풍을 맞는 이슈가 있습니다. 같은 날 상위권에 있었지만 저희는 이렇게 제외합니다.</p>
            </div>
            <ul className="mt-6 flex-1 divide-y divide-line border-y border-line md:mt-0">
              {trendAvoid.map((a) => (
                <li key={a.zh} className="flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-semibold">{a.ko}</span>
                    <span className="mt-0.5 block text-[13px] text-ink-3"><span lang="zh">{a.zh}</span> · {a.src}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-mist px-3 py-1 text-[13px] text-ink-2">{a.why} · 제외</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-[13px] text-ink-3">해석은 공개 검색어를 바탕으로 한 예시이며, 실제 브리프에서는 원문 반응과 카테고리 데이터를 함께 확인합니다.</p>
        </div>
      </section>

      <section aria-labelledby="live-title" className="py-20 sm:py-24">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <Title id="live-title" sub="키워드를 누르면 원문으로 이동합니다.">지금, 중국에서 뜨는 것.</Title>
          <div data-reveal className="mt-12"><LiveBoard initial={trends} rows={10} /></div>
        </div>
      </section>

      <section aria-labelledby="brief-title" className="bg-ink py-20 text-white sm:py-24">
        <div className={`${wrap} grid gap-10 md:grid-cols-2 md:items-center`}>
          <div>
            <h2 id="brief-title" className="text-balance text-[clamp(30px,4vw,48px)] font-bold leading-[1.15] tracking-[-0.025em]">우리 브랜드 기준으로, 매일 아침.</h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-white/75">카테고리와 경쟁 브랜드에 맞춰 골라 읽은 트렌드 브리프를 마케팅·MD·디자인 등 전 부서가 같은 시간에 받아봅니다.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[['콘텐츠 제작', '트렌드 문법에 맞춘 숏폼·이미지'], ['광고 투입', '반응이 오른 키워드에 맞춘 소재와 타이밍'], ['인플루언서 브리프', '지금 통하는 말투와 포맷'], ['라방 기획', '그날의 화제로 여는 오프닝과 구성']].map(([t, d]) => (
              <li key={t} className="rounded-[20px] bg-white/[0.08] p-5"><p className="font-semibold">{t}</p><p className="mt-1 text-[14px] text-white/70">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <NextStep title="우리 브랜드는 어떤 트렌드에 올라타야 할까요?" next={{ href: '/services/', label: '마케팅 서비스 보기' }} />
    </>
  );
}
