/** 중국 플랫폼 이름 띠 — 두 줄이 서로 반대로 흐른다. (상표 로고 대신 이름 배지) */
const rowA: [string, string, string][] = [
  ['小红书', '샤오홍슈', '콘텐츠'], ['抖音', '도우인', '숏폼·라방'], ['天猫', '티몰', '커머스'], ['微博', '웨이보', '소셜'],
  ['京东', '징둥', '커머스'], ['微信', '위챗', '메신저·CRM'], ['拼多多', '핀둬둬', '커머스'], ['快手', '콰이쇼우', '숏폼·라방'],
  ['哔哩哔哩', '비리비리', '영상'], ['淘宝', '타오바오', '커머스'], ['视频号', '시핀하오', '숏폼·라방'],
];
const rowB: [string, string, string][] = [
  ['百度', '바이두', '검색'], ['巨量引擎', '쥐량인칭', '도우인 광고'], ['小红书聚光', '쥐광', '샤오홍슈 광고'], ['阿里妈妈', '알리마마', '티몰 광고'],
  ['腾讯广告', '텐센트 광고', '위챗 광고'], ['淘宝直播', '타오바오 라이브', '라방'], ['得物', '더우', '커머스'], ['知乎', '즈후', '지식 커뮤니티'],
  ['美团', '메이퇀', '로컬'], ['大众点评', '다중뎬핑', '로컬 리뷰'], ['唯品会', '웨이핀후이', '커머스'],
];

function Row({ items, reverse }: { items: [string, string, string][]; reverse?: boolean }) {
  const list = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map(([zh, ko, kind]) => (
        <li key={zh} className="flex h-[76px] items-center gap-4 rounded-2xl bg-paper px-6 ring-1 ring-black/[0.05]">
          <span lang="zh" className="whitespace-nowrap text-[24px] font-bold tracking-[-0.01em] text-ink">{zh}</span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-[14px] font-semibold text-ink-2">{ko}</span>
            <span className="whitespace-nowrap text-[12px] text-ink-3">{kind}</span>
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>{list(false)}{list(true)}</div>
    </div>
  );
}

export default function PlatformMarquee() {
  return (
    <div className="space-y-3" aria-label="운영·광고·라방이 가능한 중국 플랫폼">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
