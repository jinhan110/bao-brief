// 공개 설정만 내보낸다 (anon 키는 원래 브라우저에 공개되는 값, 쓰기는 RLS로 막혀 있음).
// bao.ai.kr(BAO LABS) 첫 화면이 같은 실시간 키워드를 읽어 가는 데 쓴다.
export const dynamic = 'force-static';
export function GET() {
  return Response.json({ url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? null, key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? null });
}
