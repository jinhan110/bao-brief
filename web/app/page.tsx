import SampleReport from '../components/SampleReport';
import HeroForm from '../components/HeroForm';
import { Chevron } from '../components/ui';
import { wrap } from '../components/Blocks';

const more = [
  { href: '/why/', title: '왜 검진인가', desc: 'DT에 의존하면 재고와 상표에 끌려다닙니다. 자가 문진표로 지금 상태를 체크해 보세요.' },
  { href: '/teams/', title: '전 부서의 중국', desc: '모든 부서가 중국을 이해할 때, 성공할 확률이 올라갑니다.', dark: true },
  { href: '/exams/', title: '검진 항목', desc: 'DT·채널, 인플루언서, 라방·매출. 무엇을 어떻게 보는지.' },
  { href: '/services/', title: '서비스', desc: '검진 다음은 처방입니다. 온라인에서 오프라인까지.' },
  { href: '/trends/', title: '중국 트렌드', desc: '트렌드를 읽어 마케팅으로. 우리 브랜드가 올라탈 자리를 찾습니다.' },
];

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-mist pb-20 pt-16 sm:pt-24">
        <div className={`${wrap} text-center`}>
          <h1 className="mx-auto max-w-[14em] text-balance text-[clamp(40px,7vw,80px)] font-bold leading-[1.06] tracking-[-0.035em]">
            중국 사업도<br />정기 검진이 필요합니다.
          </h1>
          <p className="mx-auto mt-6 max-w-[34em] text-[clamp(18px,2vw,24px)] leading-[1.5] text-ink-2">
            세무는 세무법인에, 법률은 법무법인에 맡기면서 중국 사업은 DT 보고만 믿고 계신가요? 가격, 재고, 상표, 광고비까지 무료로 검진해 드립니다.
          </p>
          <div className="mt-10"><HeroForm /></div>
          <div className="mx-auto mt-16 max-w-[920px]"><SampleReport /></div>
        </div>
      </section>

      <section aria-label="더 알아보기" className="py-20 sm:py-24">
        <ul className={`${wrap} grid gap-4 sm:grid-cols-2 lg:grid-cols-3`}>
          {more.map((m, i) => (
            <li key={m.href} className={i === 1 ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <a href={m.href} className={`group flex h-full min-h-48 flex-col justify-between rounded-[28px] p-8 transition-colors ${m.dark ? 'bg-ink text-white hover:bg-[#2c2c2e]' : 'bg-mist hover:bg-[#ececf0]'}`}>
                <span>
                  <span className="block text-[24px] font-bold tracking-[-0.02em]">{m.title}</span>
                  <span className={`mt-2 block text-[15px] leading-[1.6] ${m.dark ? 'text-white/75' : 'text-ink-2'}`}>{m.desc}</span>
                </span>
                <span className={`mt-8 inline-flex items-center gap-1 text-[15px] ${m.dark ? 'text-[#2997ff]' : 'text-link'}`}>자세히 보기 <Chevron /></span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
