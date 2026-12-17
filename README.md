# BAO BRIEF (爆 Brief)

한국 브랜드의 중국 사업을 무료로 진단해 주는 홈페이지. 중국 현지 플랫폼(웨이보·도우인·바이두·비리비리) 실시간 핫리스트를 보여주고, DT·인플루언서·라방 무료 진단 신청을 받아 자동으로 점수를 매긴다.

```
GitHub Actions (30분마다, 무료)  →  Supabase DB (무료)  →  Cloudflare Pages 홈페이지 (무료)
   핫리스트 수집 + 새 신청 알림       trends · leads            실시간 보드 + 진단 신청 폼
```

| 폴더 | 내용 |
| --- | --- |
| `web/` | Next.js 15 + Tailwind 정적 홈페이지 |
| `collector/` | 핫리스트 수집기(`collector.py`), 신청 알림(`notify_leads.py`), 파서 테스트 |
| `collector/server/` | 플랜 B: 자체 서버용 Dockerfile·cron (GitHub Actions에서 중국 사이트가 막힐 때만) |
| `.github/workflows/collect.yml` | 30분마다 수집·알림 실행 |
| `supabase/schema.sql` | 표(trends, leads, subscribers), 뷰, 권한, 리드 점수 규칙 |
| `DESIGN.md` | 디자인 규칙 |

Supabase를 연결하지 않으면 홈페이지는 `web/data/sample-trends.json`(2026-12-16 수집본)으로 보이고, 진단 신청은 저장되지 않는다.

## 비용

초기 비용은 도메인 값뿐이다 (연 몇만 원).

| 구성 | 플랜 | 확인한 조건 |
| --- | --- | --- |
| 홈페이지 | Cloudflare Pages Free | 대역폭 무제한, 월 500회 빌드. 상업용 사이트도 가능 |
| DB | Supabase Free | 1주일 동안 DB 활동이 적으면 일시정지됨. 수집기가 30분마다 쓰므로 계속 활성 상태로 유지됨 |
| 수집·알림 | GitHub Actions | 공개 저장소는 표준 러너 무료·무제한. 비공개 저장소는 월 무료 한도가 있어 2시간 간격으로 줄여야 함 |

Vercel 무료(Hobby) 플랜은 상업적 사용이 금지라 쓰지 않는다.

저장소를 **공개**로 해도 괜찮다. 키와 비밀번호는 코드가 아니라 GitHub Secrets와 Cloudflare 환경변수에만 들어가고, 진단 신청 내용은 DB에만 저장된다.

---

## 배포 순서 (처음 한 번, 약 1시간)

### 1. Supabase
1. supabase.com 가입 → New project (리전: Northeast Asia (Seoul) 또는 Tokyo)
2. **SQL Editor**에 `supabase/schema.sql` 전체를 붙여넣고 Run
3. **Project Settings > API**에서 복사: Project URL, `anon` 키(홈페이지용), `service_role` 키(수집기용, 절대 공개 금지)

### 2. GitHub
1. 새 저장소 `bao-brief` 생성 (공개 권장, 이유는 위 비용 표 참고) → 이 폴더 전체를 올린다
   ```bash
   git init && git add . && git commit -m "first"
   git remote add origin https://github.com/<계정>/bao-brief.git && git push -u origin main
   ```
2. 저장소 **Settings > Secrets and variables > Actions > New repository secret**에 추가
   - `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`
   - (선택) `ANTHROPIC_API_KEY`: 키워드 한국어 번역
   - (선택) 새 진단 신청 알림 — 텔레그램: `TELEGRAM_BOT_TOKEN`(텔레그램 @BotFather에서 봇 생성 시 발급), `TELEGRAM_CHAT_ID`(봇에게 메시지를 보낸 뒤 `https://api.telegram.org/bot<토큰>/getUpdates`에서 확인) / 또는 Slack·Discord: `LEAD_WEBHOOK_URL`
3. **Actions** 탭 → `collect` → **Run workflow**로 첫 실행. 로그에서 플랫폼별 건수를 확인한다.
   - 0건이거나 실패한 플랫폼이 있으면, 해당 사이트가 해외(미국) 접속을 막았거나 화면 구조가 바뀐 것이다. 그 플랫폼 함수만 고치거나, `collector/server/`의 플랜 B(홍콩·서울 서버)로 옮긴다.
   - 비공개 저장소라면 `collect.yml`의 cron을 `'0 */2 * * *'`로 바꾼다.

### 3. Cloudflare Pages
1. dash.cloudflare.com 가입 → **Workers & Pages > Create > Pages > Connect to Git** → `bao-brief`
2. 빌드 설정
   - Framework preset: Next.js (Static HTML Export)
   - Root directory: `web`
   - Build command: `npm run build`
   - Build output directory: `out`
   - 환경변수: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NODE_VERSION` = `20`
3. Save and Deploy → `<프로젝트>.pages.dev` 주소가 생긴다. 이후 GitHub에 올릴 때마다 자동 배포된다.

### 4. 도메인
가비아 등에서 산 도메인을 Cloudflare Pages 프로젝트 **Custom domains**에 연결한다.

### 5. 진단 신청 관리
- Supabase **Table Editor > leads**에서 `score` 높은 순으로 본다.
- 등급: A(70점 이상, 바로 연락) · B(45점 이상, 진단 후 연락) · C(자료 발송) · N(첫 화면 간편 신청 — 진출 단계·운영 방식·매출 정보가 없음. 영업일 1일 안에 연락해 정보를 채운다)
- 진행 상황은 `status` 칸을 new → diagnosing → sent → meeting → won/lost로 바꿔 관리한다.
- 점수 규칙은 `supabase/schema.sql`의 `score_lead` 함수에서 바꾼다.

---

## 공개 전 체크리스트
- [ ] 겸업·경업금지 조항 확인
- [ ] 푸터의 [회사명], [이름], 사업자등록번호, 문의 이메일
- [ ] 회사 소개의 [경력·실적] 자리
- [ ] 개인정보처리방침·이용약관 페이지 (진단 신청에서 이름·이메일·연락처를 받으므로 필수)
- [ ] 각 플랫폼 약관 확인. 홈페이지에는 키워드·순위·열기·원문 링크만 표시
- [ ] 수집기 일주일 안정 운영 확인

## 로컬에서 보기
```bash
cd web && npm install && npm run dev        # http://localhost:3000
pip install -r collector/requirements.txt && python -m playwright install chromium
python collector/collector.py --dry-run     # 저장 없이 수집 결과만
python -m pytest collector/tests            # 파서 테스트
```
