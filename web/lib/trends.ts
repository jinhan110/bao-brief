import sample from '../data/sample-trends.json';

export type Platform = 'weibo' | 'douyin' | 'baidu' | 'bilibili';
export type Trend = {
  platform: Platform;
  rank: number;
  keyword: string;
  keyword_ko: string | null;
  heat: string | null;
  url: string;
  collected_at: string;
};

export const PLATFORMS: { id: Platform; ko: string; zh: string }[] = [
  { id: 'weibo', ko: '웨이보', zh: '微博' },
  { id: 'douyin', ko: '도우인', zh: '抖音' },
  { id: 'baidu', ko: '바이두', zh: '百度' },
  { id: 'bilibili', ko: '비리비리', zh: '哔哩哔哩' },
];

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const isLive = Boolean(URL && KEY);

/** 최신 수집분을 가져온다. Supabase 설정이 없으면 샘플 데이터를 쓴다. */
export async function getLatestTrends(): Promise<Trend[]> {
  if (!URL || !KEY) return sample as Trend[];
  try {
    const res = await fetch(`${URL}/rest/v1/latest_trends?select=*&order=platform.asc,rank.asc`, {
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(String(res.status));
    const rows = (await res.json()) as Trend[];
    return rows.length ? rows : (sample as Trend[]);
  } catch {
    return sample as Trend[];
  }
}

export type Lead = {
  company: string; name: string; title?: string; email: string; phone?: string;
  brand?: string; category?: string; stage?: string; operation?: string; monthly_sales?: string;
  modules: string[]; concern?: string; consent: boolean;
};

/** 무료 진단 신청을 leads 표에 넣는다 (RLS: insert만 허용, 점수는 DB가 매김). */
export async function submitLead(lead: Lead): Promise<'ok' | 'demo' | 'error'> {
  if (!URL || !KEY) return 'demo';
  const res = await fetch(`${URL}/rest/v1/leads`, {
    method: 'POST',
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(lead),
  });
  return res.ok ? 'ok' : 'error';
}

/** "2026-12-16T09:30:00Z" → "12.16 18:30" (한국 시간) */
export function kst(iso: string) {
  const d = new Date(new Date(iso).getTime() + 9 * 3600 * 1000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCMonth() + 1)}.${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}
