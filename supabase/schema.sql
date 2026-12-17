-- 바오 브리프 DB 스키마 (Supabase SQL Editor에 붙여넣고 Run)

-- 1) 핫리스트 수집 기록: 수집할 때마다 플랫폼별로 한 묶음(같은 collected_at)씩 쌓인다
create table if not exists public.trends (
  id           bigserial primary key,
  platform     text not null check (platform in ('weibo','douyin','baidu','bilibili')),
  rank         int  not null,
  keyword      text not null,          -- 중국어 원문
  keyword_ko   text,                   -- 한국어 번역 (수집기가 채움, 없으면 null)
  heat         text,                   -- 플랫폼이 보여주는 열기 수치 그대로
  url          text not null,          -- 원문 링크
  collected_at timestamptz not null default now()
);
create index if not exists trends_platform_time on public.trends (platform, collected_at desc);

-- 2) 플랫폼별 가장 최근 묶음만 보여주는 뷰 (홈페이지가 읽는 곳)
create or replace view public.latest_trends with (security_invoker = on) as
select t.platform, t.rank, t.keyword, t.keyword_ko, t.heat, t.url, t.collected_at
from public.trends t
join (select platform, max(collected_at) as mx from public.trends group by platform) m
  on m.platform = t.platform and m.mx = t.collected_at;

-- 3) 구독자: 홈페이지에서 넣기만 할 수 있고, 읽기는 관리자(서비스 키)만
create table if not exists public.subscribers (
  id         bigserial primary key,
  email      text not null unique check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  source     text default 'homepage',
  created_at timestamptz not null default now()
);

-- 4) 권한 (RLS)
alter table public.trends enable row level security;
alter table public.subscribers enable row level security;

drop policy if exists "anyone can read trends" on public.trends;
create policy "anyone can read trends" on public.trends for select to anon, authenticated using (true);

drop policy if exists "anyone can subscribe" on public.subscribers;
create policy "anyone can subscribe" on public.subscribers for insert to anon, authenticated with check (true);
-- 쓰기(trends insert)는 수집기의 service_role 키만 가능 (RLS 우회). 서비스 키는 절대 홈페이지에 넣지 않는다.

grant select on public.latest_trends to anon, authenticated;

-- 5) (선택) 90일 지난 기록 정리 — Supabase Cron 등에서 하루 한 번 실행
-- delete from public.trends where collected_at < now() - interval '90 days';

-- =====================================================================
-- 6) 무료 진단 신청 (리드) + 자동 점수화
-- =====================================================================
create table if not exists public.leads (
  id            bigserial primary key,
  created_at    timestamptz not null default now(),
  company       text not null,
  name          text not null,
  title         text,                 -- 직책
  email         text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone         text,
  brand         text,                 -- 브랜드·대표 제품
  category      text,                 -- 뷰티 / 패션 / F&B / 생활용품 / 기타
  stage         text,                 -- 진출 단계
  operation     text,                 -- 현재 운영 방식
  monthly_sales text,                 -- 월 중국 매출 구간
  modules       text[] default '{}',  -- 'dt' | 'influencer' | 'live'
  concern       text,
  consent       boolean not null default false,
  score         int,
  tier          text,                 -- A(즉시 연락) / B(진단 후 연락) / C(자료 발송) / N(간편 신청, 추가 정보 필요 → 1영업일 안에 연락)
  status        text not null default 'new',   -- new / diagnosing / sent / meeting / won / lost
  notified      boolean not null default false
);

create or replace function public.score_lead() returns trigger language plpgsql as $$
declare s int := 0;
begin
  s := s + case new.stage
    when '운영 중인데 성과가 기대에 못 미침' then 30
    when '6개월 안에 진출 예정' then 20
    when '운영 중이고 점검이 필요함' then 20
    when '검토 중' then 5 else 0 end;
  s := s + case new.operation
    when 'DT(대리상·총판)' then 20
    when '운영대행사(TP)' then 15
    when '직접 운영' then 10
    when '혼합' then 15 else 0 end;
  s := s + case new.monthly_sales
    when '1억 원 이상' then 25
    when '3천만~1억 원' then 20
    when '1천만~3천만 원' then 10
    when '1천만 원 미만' then 5 else 0 end;
  s := s + case
    when new.title ~* '(대표|ceo|사장|이사|본부장|director|founder)' then 15
    when new.title ~* '(팀장|매니저|manager|lead)' then 8 else 0 end;
  s := s + 5 * coalesce(array_length(new.modules, 1), 0);
  s := s + case when new.category in ('뷰티','패션','F&B','생활용품') then 10 else 0 end;
  new.score := s;
  -- 첫 화면 간편 신청처럼 진출 단계·운영 방식·매출을 하나도 모르면 등급 대신 N(추가 정보 필요)
  if new.stage is null and new.operation is null and new.monthly_sales is null then
    new.tier := 'N';
  else
    new.tier := case when s >= 70 then 'A' when s >= 45 then 'B' else 'C' end;
  end if;
  return new;
end $$;

drop trigger if exists leads_score on public.leads;
create trigger leads_score before insert or update of stage, operation, monthly_sales, title, modules, category
  on public.leads for each row execute function public.score_lead();

alter table public.leads enable row level security;
drop policy if exists "anyone can request diagnosis" on public.leads;
create policy "anyone can request diagnosis" on public.leads for insert to anon, authenticated
  with check (consent = true and status = 'new' and notified = false);
-- 읽기·수정은 Supabase 대시보드 또는 service_role 키로만

-- =====================================================================
-- 7) API 권한 (새 프로젝트에서 "새 표에 API 권한 자동 부여"를 끈 경우에도 동작하도록 명시)
-- =====================================================================
grant usage on schema public to anon, authenticated, service_role;
grant select on public.trends to anon, authenticated;
grant insert on public.subscribers, public.leads to anon, authenticated;
grant usage on sequence public.subscribers_id_seq, public.leads_id_seq to anon, authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
-- 공개 역할에는 읽기/넣기 외 권한을 주지 않는다 (Supabase 기본값으로 붙는 truncate 등 제거)
revoke truncate, references, trigger on all tables in schema public from anon, authenticated;
