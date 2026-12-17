"""새 진단 신청(A·B 등급, N=간편 신청)을 텔레그램 봇, 또는 Slack·Discord 웹훅으로 알린다.
텔레그램: TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID / 웹훅: LEAD_WEBHOOK_URL. 둘 다 없으면 아무것도 하지 않는다."""
import os, sys
import httpx

url, key, hook = os.getenv("SUPABASE_URL"), os.getenv("SUPABASE_SERVICE_KEY"), os.getenv("LEAD_WEBHOOK_URL")
tg_token, tg_chat = os.getenv("TELEGRAM_BOT_TOKEN"), os.getenv("TELEGRAM_CHAT_ID")
if not (url and key and (hook or (tg_token and tg_chat))):
    sys.exit(0)
h = {"apikey": key, "Authorization": f"Bearer {key}"}
rows = httpx.get(f"{url}/rest/v1/leads", headers=h, timeout=20,
                 params={"select": "*", "notified": "eq.false", "order": "score.desc"}).json()
for r in rows:
    if r["tier"] in ("A", "B", "N"):
        mods = {"dt": "DT·채널", "influencer": "인플루언서", "live": "라방"}
        label = "간편 신청 · 추가 정보 필요" if r["tier"] == "N" else f"{r['tier']}등급 {r['score']}점"
        text = (f"[{label}] 무료 진단 신청 — {r['company']} / {r['name']} {r.get('title') or ''}\n"
                f"{r.get('category')} · {r.get('stage')} · {r.get('operation')} · 월 {r.get('monthly_sales')}\n"
                f"진단: {', '.join(mods.get(m, m) for m in r.get('modules') or [])}\n"
                f"고민: {(r.get('concern') or '')[:200]}\n연락: {r['email']} {r.get('phone') or ''}")
        if tg_token and tg_chat:
            httpx.post(f"https://api.telegram.org/bot{tg_token}/sendMessage",
                       json={"chat_id": tg_chat, "text": text}, timeout=20)
        if hook:
            httpx.post(hook, json={"text": text, "content": text}, timeout=20)  # Slack은 text, Discord는 content
    httpx.patch(f"{url}/rest/v1/leads", headers={**h, "Content-Type": "application/json"},
                params={"id": f"eq.{r['id']}"}, json={"notified": True}, timeout=20)
print(f"{len(rows)}건 처리")
