#!/usr/bin/env python3
"""원문 인용 검증 + 분량 계산.
사용법: python3 scripts/verify_quotes.py app/book-demian.js [원전.txt]
원전을 주지 않으면 Project Gutenberg #41907(『데미안』 독일어 원문)을 내려받는다.
- ⟦한국어|원문⟧ 의 원문과 q.de 가 원전에 글자 그대로 있는지 확인(문장부호·따옴표·대소문자 차이만 무시).
- 한국어 본문 글자 수로 쪽수(1쪽=650자, 공백 포함)와 읽는 시간(분당 500자)을 계산.
"""
import re, sys, unicodedata, urllib.request
SRC_URL = "https://gutenberg.pglaf.org/cache/epub/41907/pg41907.txt"
PAGE, CPM = 650, 500

def norm(s):
    s = unicodedata.normalize("NFC", s).replace("…", " ")
    s = re.sub(r"[»«>›‹<\"“”„‚‘’'\-–—]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()

def main():
    book = re.sub(r"/\*.*?\*/", "", open(sys.argv[1], encoding="utf-8").read(), flags=re.S)
    src = open(sys.argv[2], encoding="utf-8").read() if len(sys.argv) > 2 else \
        urllib.request.urlopen(SRC_URL, timeout=60).read().decode("utf-8")
    ref = norm(src[src.find("*** START"):src.find("*** END")])
    segs = re.findall(r"⟦[^|⟧]+\|([^⟧]+)⟧", book) + re.findall(r"de:'([^']+)'", book)
    # q.de 의 "…"는 생략 표시: 생략된 앞뒤 조각을 각각 대조한다
    bad = [s for s in segs if any(norm(x) and norm(x) not in ref for x in s.split("…"))]
    for s in bad:
        print("원전과 다름:", s[:140])
    # 분량: 장 본문(p)만, 원문 제거
    body = book[book.find("ch:["):]
    paras = re.findall(r"^ '(.*)'(?:,|\],)$", body, re.M)
    ko = "".join(re.sub(r"\|[^⟧]+⟧", "", p).replace("⟦", "") for p in paras)
    notes = "".join(re.findall(r"note:'([^']+)'", book))
    quotes = "".join(re.findall(r"q:\{ko:'([^']+)'", book))
    n = len(ko); total = n + len(notes) + len(quotes)
    print(f"인용 {len(segs)}개 중 불일치 {len(bad)}개")
    print(f"본문 {n:,}자 + 해설 {len(notes):,}자 + 인용 카드 {len(quotes):,}자 = {total:,}자")
    print(f"→ 약 {total/PAGE:.1f}쪽 (1쪽 {PAGE}자, 공백 포함, 삽화 제외) · 읽는 시간 약 {round(total/CPM)}분")
    sys.exit(1 if bad else 0)

main()
