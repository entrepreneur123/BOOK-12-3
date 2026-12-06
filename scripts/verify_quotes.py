#!/usr/bin/env python3
"""원문 인용 검증 + 분량 계산 (책마다 같은 방식).
사용법: python3 scripts/verify_quotes.py [app/book-<id>.js [원전.txt]]   (인자 없으면 app/book-*.js 전부)
- 책 파일을 node로 읽어 데이터 구조 그대로 검사한다(정규식으로 JS를 긁지 않음).
- ⟦한국어|원문⟧ 의 원문과 인용 카드의 원문(q.de / q.en / q.ja / q.it / q.ru)이 원전에 글자 그대로 있는지 확인
  (따옴표·작은따옴표·줄표·말줄임표·공백·대소문자 차이만 무시). q 원문의 "…"는 생략 표시라 앞뒤 조각을 각각 대조.
- 원전을 주지 않으면 책 데이터의 sourceUrl(Project Gutenberg, 일본어는 아오조라 문고 XHTML)을 내려받는다.
- 일본어(lang 'ja'): 아오조라 문고 XHTML에서 본문만 꺼내 후리가나(ruby)와 입력자 주를 떼고, 공백·줄바꿈은 모두 무시하고 대조한다.
- 한국어 글자 수로 쪽수(1쪽=650자, 공백 포함)와 읽는 시간(분당 500자)을 계산.
"""
import glob, json, os, re, subprocess, sys, unicodedata, urllib.request
PAGE, CPM = 650, 500

def norm(s):
    s = unicodedata.normalize("NFC", s).replace("…", " ")
    s = re.sub(r"[»«>›‹<\"“”„‚‘’'\-–—_]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()

def norm_ja(s):
    """일본어: 공백·줄바꿈을 모두 없애고 대조(문장부호는 그대로 둔다. 말줄임표만 생략 표시와 겹치지 않게 뺀다)."""
    return re.sub(r"\s+", "", unicodedata.normalize("NFC", s).replace("…", ""))

def aozora(raw):
    """아오조라 문고 XHTML(Shift_JIS) → 본문 글자만. 후리가나는 떼고 밑글자만 남긴다."""
    t = raw.decode("shift_jis", errors="replace")
    a, z = t.find('<div class="main_text">'), t.find('<div class="bibliographical_information">')
    t = t[a if a >= 0 else 0: z if z > 0 else len(t)]
    t = re.sub(r"<rp>.*?</rp>|<rt>.*?</rt>", "", t, flags=re.S)
    t = re.sub(r"<br\s*/?>", "\n", t)
    t = re.sub(r"<[^>]+>", "", t)
    t = re.sub(r"［＃[^］]*］", "", t)
    import html
    return html.unescape(t)

def source(b, local=None):
    """원전 글자열. 로컬 파일(.html이면 아오조라 XHTML)이나 sourceUrl에서 읽는다."""
    name = local or b["sourceUrl"]
    raw = open(local, "rb").read() if local else urllib.request.urlopen(b["sourceUrl"], timeout=60).read()
    if b.get("lang") == "ja" and re.search(r"\.html?$", name): return aozora(raw)
    src = raw.decode("utf-8")
    a, z = src.find("*** START"), src.find("*** END")
    return src[a if a >= 0 else 0: z if z > 0 else len(src)]

def load(path):
    js = "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));process.stdout.write(JSON.stringify(window.BOOK))"
    return json.loads(subprocess.check_output(["node", "-e", js, path]))

def check(path, local=None):
    b = load(path)
    nz = norm_ja if b.get("lang") == "ja" else norm
    ref = nz(source(b, local))
    orig = lambda q: q.get("de") or q.get("en") or q.get("ja") or q.get("it") or q.get("ru") or ""
    segs, bad_br = [], []
    for c in b["ch"]:
        for p in c["p"]:
            if p.count("⟦") != p.count("⟧"): bad_br.append(p[:60])
            # 핵심 문장 표시 ⟪…⟫ 는 ⟦⟧ 바깥에서만 감싼다(안에서 열리거나 닫히면 원문 대조가 깨진다)
            if p.count("⟪") != p.count("⟫") or re.search(r"⟦[^⟧]*[⟪⟫]", p) or re.search(r"⟪[^⟫]*⟪", p): bad_br.append(p[:60])
            segs += re.findall(r"⟦[^|⟧]+\|([^⟧]+)⟧", p)
    segs += [orig(x["q"]) for x in [b["cover"]] + b["ch"] if orig(x.get("q", {}))]
    # 일본어 원문은 ‘……’을 본문 부호로 쓰므로 생략 표시는 ‘(…)’·‘…’ 어느 쪽이든 조각으로 나눠 대조한다
    bad = [s for s in segs if any(nz(x) and nz(x) not in ref for x in re.split(r"…+", s))]
    for s in bad: print("원전과 다름:", s[:140])
    for s in bad_br: print("괄호 짝이 안 맞음:", s)
    ko = "".join(re.sub(r"⟪!?|[⟦⟫]", "", re.sub(r"\|[^⟧]+⟧", "", p)) for c in b["ch"] for p in c["p"])
    notes = "".join(c.get("note", "") for c in b["ch"])
    quotes = "".join(c["q"]["ko"] for c in b["ch"])
    n = len(ko); total = n + len(notes) + len(quotes)
    print(f"『{b['title']}』 인용 {len(segs)}개 중 불일치 {len(bad)}개")
    print(f"본문 {n:,}자 + 해설 {len(notes):,}자 + 인용 카드 {len(quotes):,}자 = {total:,}자")
    print(f"→ 약 {total/PAGE:.1f}쪽 (1쪽 {PAGE}자, 공백 포함, 삽화 제외) · 읽는 시간 약 {round(total/CPM)}분")
    return not (bad or bad_br)

if __name__ == "__main__":
    if len(sys.argv) > 1:
        ok = check(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
    else:
        root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        ok = all([check(f) for f in sorted(glob.glob(os.path.join(root, "app", "book-*.js")))])
    sys.exit(0 if ok else 1)
