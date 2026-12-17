"""
바오 브리프 핫리스트 수집기

웨이보·도우인·바이두·비리비리의 공개 핫리스트 페이지를 브라우저(Playwright)로 열어
화면에 보이는 순위·키워드·열기만 읽고, (선택) 한국어로 번역해 Supabase에 저장한다.

실행:  python collector.py            # 전체 플랫폼 수집 후 저장
       python collector.py --dry-run  # 저장하지 않고 결과만 출력
       python collector.py --only weibo,baidu

필요한 환경변수 (.env.example 참고):
  SUPABASE_URL, SUPABASE_SERVICE_KEY   저장용 (dry-run이면 없어도 됨)
  ANTHROPIC_API_KEY                    한국어 번역용 (없으면 번역 없이 저장)
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from urllib.parse import quote

import httpx

TOP_N = 30
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0 Safari/537.36"
)


@dataclass
class Trend:
    platform: str
    rank: int
    keyword: str
    heat: str | None
    url: str
    keyword_ko: str | None = None
    collected_at: str = ""


# ---------------------------------------------------------------- 파서 (테스트 가능하도록 분리)

HEAT_LINE = re.compile(r"^([\d.]+万)热度$")


def parse_douyin_text(text: str) -> list[tuple[str, str]]:
    """도우인 핫리스트 페이지의 화면 텍스트에서 (키워드, 열기) 목록을 뽑는다.
    '抖音热榜' 이후, 'xxx万热度' 줄 바로 위의 줄이 키워드다. 열기 없는 고정 항목은 건너뛴다."""
    if "抖音热榜" not in text:
        return []
    body = text.split("抖音热榜", 1)[1]
    lines = [l.strip() for l in body.splitlines() if l.strip()]
    out: list[tuple[str, str]] = []
    for i, line in enumerate(lines):
        m = HEAT_LINE.match(line)
        if m and i > 0 and not lines[i - 1].isdigit():
            out.append((lines[i - 1], m.group(1)))
    return out


def parse_weibo_rows(rows: list[dict]) -> list[tuple[str, str | None]]:
    """웨이보 표의 행 {rank, word, heat}에서 순위 숫자가 있는 행만 남긴다 (고정·광고 행 제외)."""
    out = []
    for r in rows:
        if not str(r.get("rank", "")).strip().isdigit() or not r.get("word"):
            continue
        heat = re.search(r"\d+", r.get("heat") or "")
        out.append((r["word"].strip(), heat.group(0) if heat else None))
    return out


def parse_baidu_sdata(html: str) -> list[tuple[str, str | None, str | None]]:
    """바이두 핫리스트 HTML에 들어 있는 <!--s-data:{...}--> JSON에서 (키워드, 열기, 링크)를 뽑는다."""
    m = re.search(r"<!--s-data:(.*?)-->", html, re.S)
    if not m:
        return []
    data = json.loads(m.group(1))
    items = []
    for card in data.get("data", {}).get("cards", []):
        for c in card.get("content", []):
            if c.get("isTop"):
                continue
            items.append((c.get("word") or c.get("query"), str(c.get("hotScore") or "") or None, c.get("url") or c.get("rawUrl")))
    return [i for i in items if i[0]]


# ---------------------------------------------------------------- 플랫폼별 수집

def collect_weibo(page) -> list[Trend]:
    page.goto("https://s.weibo.com/top/summary", wait_until="domcontentloaded", timeout=45000)
    page.wait_for_selector("#pl_top_realtimehot tbody tr", timeout=30000)
    rows = page.eval_on_selector_all(
        "#pl_top_realtimehot tbody tr",
        """trs => trs.map(tr => ({
            rank: tr.querySelector('td.td-01')?.innerText || '',
            word: tr.querySelector('td.td-02 a')?.innerText || '',
            heat: tr.querySelector('td.td-02 span')?.innerText || ''
        }))""",
    )
    return [
        Trend("weibo", i, w, h, "https://s.weibo.com/weibo?q=" + quote(f"#{w}#"))
        for i, (w, h) in enumerate(parse_weibo_rows(rows)[:TOP_N], 1)
    ]


def collect_douyin(page) -> list[Trend]:
    page.goto("https://www.douyin.com/hot", wait_until="domcontentloaded", timeout=45000)
    page.wait_for_function("document.body.innerText.includes('万热度')", timeout=30000)
    pairs = parse_douyin_text(page.inner_text("body"))
    return [
        Trend("douyin", i, w, h, "https://www.douyin.com/search/" + quote(w))
        for i, (w, h) in enumerate(pairs[:TOP_N], 1)
    ]


def parse_baidu_api(data: dict) -> list[tuple[str, str | None, str | None]]:
    """top.baidu.com/api/board JSON에서 (키워드, 열기, 링크)를 뽑는다. 카드 안에 content가 한 겹 더 있을 수 있다."""
    items = []
    for card in (data.get("data") or {}).get("cards", []):
        rows = card.get("content") or []
        if rows and isinstance(rows[0], dict) and isinstance(rows[0].get("content"), list):
            rows = [r for grp in rows for r in grp["content"]]
        for c in rows:
            if c.get("isTop"):
                continue
            items.append((c.get("word") or c.get("query"), str(c.get("hotScore") or "") or None, c.get("url") or c.get("rawUrl")))
    return [i for i in items if i[0]]


def collect_baidu(page) -> list[Trend]:
    items: list = []
    # 1) 공개 JSON (화면보다 가볍고 해외 접속에서도 잘 열린다)
    try:
        r = page.request.get("https://top.baidu.com/api/board?platform=wise&tab=realtime", timeout=20000)
        if r.ok:
            items = parse_baidu_api(r.json())
    except Exception as e:  # noqa: BLE001
        print(f"[baidu] API 실패, 화면으로 전환: {e}")
    if not items:
        page.goto("https://top.baidu.com/board?tab=realtime", wait_until="domcontentloaded", timeout=45000)
        items = parse_baidu_sdata(page.content())
    if not items:  # JSON이 없으면 화면 요소에서 읽는다
        page.wait_for_selector("[class*='category-wrap']", timeout=20000)
        items = page.eval_on_selector_all(
            "[class*='category-wrap']",
            """els => els.map(e => [
                e.querySelector("[class*='c-single-text-ellipsis']")?.innerText?.trim(),
                e.querySelector("[class*='hot-index']")?.innerText?.trim() || null,
                null])""",
        )
        items = [tuple(i) for i in items if i[0]]
    return [
        Trend("baidu", i, w, h, url or "https://www.baidu.com/s?wd=" + quote(w))
        for i, (w, h, url) in enumerate(items[:TOP_N], 1)
    ]


def collect_bilibili(page) -> list[Trend]:
    page.goto("https://www.bilibili.com/v/popular/all", wait_until="domcontentloaded", timeout=45000)
    page.wait_for_selector(".video-card", timeout=30000)
    cards = page.eval_on_selector_all(
        ".video-card",
        """els => els.map(e => ({
            title: (e.querySelector('.video-name')?.innerText || e.querySelector('[title]')?.getAttribute('title') || '').trim(),
            href: e.querySelector('a')?.href || '',
            play: e.querySelector('.play-text')?.innerText?.trim() || null
        }))""",
    )
    cards = [c for c in cards if c["title"] and c["href"]]
    return [Trend("bilibili", i, c["title"], c["play"], c["href"]) for i, c in enumerate(cards[:TOP_N], 1)]


COLLECTORS = {"weibo": collect_weibo, "douyin": collect_douyin, "baidu": collect_baidu, "bilibili": collect_bilibili}


# ---------------------------------------------------------------- 번역 · 저장

def translate(trends: list[Trend]) -> None:
    """키워드를 짧은 한국어 문구로 번역한다. ANTHROPIC_API_KEY가 없으면 건너뛴다."""
    key = os.getenv("ANTHROPIC_API_KEY")
    if not key or not trends:
        return
    import anthropic

    client = anthropic.Anthropic(api_key=key)
    words = [t.keyword for t in trends]
    prompt = (
        "다음은 중국 SNS 핫리스트 키워드 목록이다. 각 항목을 한국 독자가 바로 이해할 수 있는 "
        "짧은 한국어 문구(40자 이내)로 옮겨라. 인명은 한국식 표기, 사실을 덧붙이지 말 것. "
        "입력과 같은 순서의 JSON 문자열 배열만 출력하라.\n\n" + json.dumps(words, ensure_ascii=False)
    )
    msg = client.messages.create(
        model=os.getenv("TRANSLATE_MODEL", "claude-haiku-5-5"),
        max_tokens=4000,
        messages=[{"role": "user", "content": prompt}],
    )
    text = "".join(b.text for b in msg.content if getattr(b, "type", "") == "text")
    try:
        ko = json.loads(text[text.index("[") : text.rindex("]") + 1])
    except ValueError:
        print("번역 결과를 읽지 못해 원문만 저장합니다.", file=sys.stderr)
        return
    for t, k in zip(trends, ko):
        t.keyword_ko = str(k)[:80] if k else None


def save(trends: list[Trend]) -> None:
    url, key = os.environ["SUPABASE_URL"], os.environ["SUPABASE_SERVICE_KEY"]
    r = httpx.post(
        f"{url}/rest/v1/trends",
        headers={"apikey": key, "Authorization": f"Bearer {key}", "Content-Type": "application/json", "Prefer": "return=minimal"},
        json=[asdict(t) for t in trends],
        timeout=30,
    )
    r.raise_for_status()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--only", default=",".join(COLLECTORS))
    args = ap.parse_args()

    from playwright.sync_api import sync_playwright

    all_trends: list[Trend] = []
    failed: list[str] = []
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx = browser.new_context(user_agent=UA, locale="zh-CN", viewport={"width": 1366, "height": 900})
        for name in args.only.split(","):
            page = ctx.new_page()
            try:
                got = COLLECTORS[name](page)
                stamp = datetime.now(timezone.utc).isoformat(timespec="seconds")
                for t in got:
                    t.collected_at = stamp  # 같은 플랫폼 한 묶음은 같은 시각
                print(f"[{name}] {len(got)}건")
                if not got:
                    failed.append(name)
                all_trends += got
            except Exception as e:  # 한 플랫폼이 실패해도 나머지는 저장
                failed.append(name)
                print(f"[{name}] 실패: {e}", file=sys.stderr)
            finally:
                page.close()
        browser.close()

    translate(all_trends)

    if args.dry_run:
        for t in all_trends:
            print(t.platform, t.rank, t.keyword, "|", t.keyword_ko, "|", t.heat)
    elif all_trends:
        save(all_trends)
        print(f"저장 완료: {len(all_trends)}건")
    return 1 if failed and not all_trends else 0


if __name__ == "__main__":
    sys.exit(main())
