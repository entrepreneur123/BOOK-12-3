#!/usr/bin/env python3
"""원문 인용 검증 + 분량 계산 (책마다 같은 방식).
사용법: python3 scripts/verify_quotes.py [app/book-<id>.js [원전.txt]]   (인자 없으면 app/book-*.js 전부)
- 책 파일을 node로 읽어 데이터 구조 그대로 검사한다(정규식으로 JS를 긁지 않음).
- ⟦한국어|원문⟧ 의 원문과 인용 카드의 원문(q.de / q.en / q.ja / q.it / q.ru / q.fr)이 원전에 글자 그대로 있는지 확인
  (따옴표·작은따옴표·줄표·말줄임표·공백·대소문자 차이만 무시. 프랑스어의 « »·문장부호 앞 띄어쓰기(좁은 공백 포함)도 공백 차이로 봄). q 원문의 "…"는 생략 표시라 앞뒤 조각을 각각 대조.
- 원전을 주지 않으면 책 데이터의 sourceUrl(원전이 여럿이면 sourceUrls 배열, 차례로 이어 붙임) (Project Gutenberg·Gutenberg Australia·Faded Page(캐나다) 텍스트, zeno.org HTML, 일본어는 아오조라 문고 XHTML)을 내려받는다(캐시 ~/.cache/oraedoen-src/).
- 일본어(lang 'ja'): 아오조라 문고 XHTML에서 본문만 꺼내 후리가나(ruby)와 입력자 주를 떼고, 공백·줄바꿈은 모두 무시하고 대조한다.
- 위키문헌(sourceUrl이 *.wikisource.org/wiki/…, 예: 『죄와 벌』 러시아어 원문): 차례 문서의 위키 원문에서 하위 문서(장) 목록을 읽어
  장마다 action=raw로 받아(캐시 ~/.cache/oraedoen-src/) 머리 틀·각주·분류·다른 언어 링크·강세 부호를 떼고 이어 붙인다.
  판본과 추출 방법은 sources/crime-source.json에 적어 두었다.
- 한국어 글자 수로 쪽수(1쪽=650자, 공백 포함)와 읽는 시간(분당 500자)을 계산.
"""
import glob, json, os, re, subprocess, sys, unicodedata, urllib.error, urllib.request
PAGE, CPM = 650, 500

def norm(s):
    s = unicodedata.normalize("NFC", s).replace("…", " ")
    s = re.sub(r"[»«>›‹<\"“”„‚‘’'\-–—_=]", " ", s)   # = : Gutenberg 전사의 자간 강조 표시(=단어=, 토마스 만 #38692)
    s = re.sub(r"\s+", " ", s).strip().lower()
    # 프랑스어 조판(12-12, 마담 보바리): ; : ! ? 앞의 (좁은) 띄어쓰기는 판마다 다르니 문장부호 차이로 본다
    return re.sub(r" (?=[;:!?,.])", "", s)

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

UA = {"User-Agent": "OraedoenMunjang-verify/1.0 (quote check against public-domain source)"}

def fetch(url, cache=True):
    """주소 내용을 받는다. 위키문헌처럼 요청 수 제한이 있는 곳은 캐시에 두고 다시 쓰고, 제한에 걸리면 쉬었다 다시 한다."""
    import hashlib, time
    d = os.path.expanduser("~/.cache/oraedoen-src"); f = os.path.join(d, hashlib.sha1(url.encode()).hexdigest())
    if cache and os.path.exists(f): return open(f, "rb").read()
    for t in range(5):
        try:
            raw = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
            h = raw[:600].lower()   # 요청 제한 안내나 봇 확인 쪽(‘One moment, please...’, 200으로 옴)을 원전으로 저장하지 않는다
            if not (b"too many requests" in h or b"one moment, please" in h or (url.lower().endswith(".txt") and h.lstrip().startswith(b"<!doctype html"))): break
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503): raise
        time.sleep(10 * (t + 1))
    else: raise RuntimeError("받지 못함: " + url)
    if cache: os.makedirs(d, exist_ok=True); open(f, "wb").write(raw)
    return raw

def wiki_clean(t):
    """위키문헌 위키 원문 → 본문 글자만(머리 틀·각주·분류·다른 언어 링크·기울임 표시·강세 부호를 뗀다)."""
    t = re.sub(r"\{\{Отексте.*?\n\}\}", "", t, flags=re.S)
    t = re.sub(r"<ref[^>]*>.*?</ref>", "", t, flags=re.S)
    t = re.sub(r"\{\{poem\w*\|\|?(.*?)\|?\}\}", r"\1", t, flags=re.S)
    t = re.sub(r"\{\{[^{}]*\}\}", "", t)
    t = re.sub(r"\[\[(?:Категория|[a-z]{2,3}(?:-[a-z]+)?):[^\]]*\]\]", "", t)
    t = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"'{2,}", "", t); t = re.sub(r"<[^>]+>", "", t)
    return t.replace("\u0301", "").replace("↵", " ")

def wikisource(url):
    """차례 문서 주소 → 하위 문서(장)를 차례대로 받아 이은 본문."""
    import html
    from urllib.parse import unquote, quote, urlsplit
    u = urlsplit(url); title = unquote(u.path.split("/wiki/", 1)[1])
    raw = lambda tt: fetch(f"{u.scheme}://{u.netloc}/w/index.php?title={quote(tt.replace(' ', '_'))}&action=raw").decode("utf-8")
    idx = raw(title)
    parts = [x for x in re.findall(r"\[\[([^|\]]+)", idx) if x.replace("_", " ").startswith(title.replace("_", " ") + "/")]
    return "\n\n".join(wiki_clean(html.unescape(raw(x))) for x in parts)

def source(b, local=None):
    """원전 글자열. 로컬 파일(.html이면 아오조라 XHTML)이나 sourceUrl에서 읽는다.
    원전이 여럿인 책(예: 카프카 「변신」+「시골 의사」)은 sourceUrls:[…] 를 차례로 받아 이어 붙인다(12-11)."""
    if local:
        return one_source(b, local, local=True)
    urls = b.get("sourceUrls") or [b["sourceUrl"]]
    return "\n\n".join(one_source(b, u) for u in urls)

def zeno(raw):
    """zeno.org 문서(iso-8859-1 HTML) → 본문 글자만. 쪽 번호 표시 [307]를 뗀다(괴테 「스텔라」 1776, 12-12)."""
    import html
    t = raw.decode("cp1252", errors="replace")
    a = t.find('<div class="zenoCOMain"'); z = t.find('<div class="zenoCOFooter', max(a, 0))
    t = t[max(a, 0): z if z > 0 else len(t)]
    t = re.sub(r"(?s)<script.*?</script>|<style.*?</style>", "", t)
    t = re.sub(r"<br\s*/?>|</p>|</h\d>|</div>", "\n", t)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    return re.sub(r"\[\d+\]", "", t)

def one_source(b, name, local=False):
    if not local and "wikisource.org/wiki/" in name: return wikisource(name)
    raw = open(name, "rb").read() if local else fetch(name)   # 이름표(UA)를 붙여 받는다: Faded Page 등은 이름표 없는 요청을 막는다(403)
    if "zeno.org/" in name: return zeno(raw)
    if b.get("lang") == "ja" and re.search(r"\.html?$", name): return aozora(raw)
    if raw.startswith(b"\xff\xfe"): src = raw.decode("utf-16")
    else:
        try: src = raw.decode("utf-8", errors="strict")
        except UnicodeDecodeError: src = raw.decode("cp1252")   # Gutenberg Australia 일부 .txt는 Latin-1(예: 『카탈로니아 찬가』 0201111.txt)
    src = src.replace("\r\n", "\n")
    a, z = src.find("*** START"), src.find("*** END")
    return src[a if a >= 0 else 0: z if z > 0 else len(src)]

def load(path):
    js = "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));process.stdout.write(JSON.stringify(window.BOOK))"
    return json.loads(subprocess.check_output(["node", "-e", js, path]))

def check(path, local=None):
    b = load(path)
    nz = norm_ja if b.get("lang") == "ja" else norm
    ref = nz(source(b, local))
    orig = lambda q: q.get(b.get("lang") or "") or q.get("de") or q.get("en") or q.get("ja") or q.get("it") or q.get("ru") or q.get("fr") or ""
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
