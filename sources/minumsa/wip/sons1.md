# 『아들과 연인 1』(sons1) — 미완성 저장 (2026-12-12, 조율의 작업 중지 요청)

세션 session_01CHbyEqp1T4eq9CfcPBZJxC(글 줄). index.html에 연결하지 않았고 배포하지 않았다.

## 된 것
- 음악 5곡 처리·기록 완료(커밋됨): `app/music/sl_sally|sl_cherry|sl_drink|sl_sweetlow|sl_home.mp4`, `sources/music.json`(1906~1922 빅터·콜럼비아 발매, 원반 딱지·빅터 목록으로 발매 확인, -20 LUFS·실피크 ≤ -1 dBTP, 12.8MB). 2권 몫 남김. 장면 배정(scene[i].bgm)은 아직.
- 인물·장소·소품 고정 묘사 `sources/sons-figures.json`(1·2권 공용, 원전 행 번호 근거).
- 원고 **초안**(검증 전): `sources/minumsa/wip/sons1-draft/ch_a~d.py` — 작성 작업자가 12장(원작 1장 2개, 2장 2개, 3장 1개, 4장 2개, 5장 2개, 6장 2개 정도)을 쓰던 중 멈춤. 책 파일 `app/book-sons1.js`는 아직 없음. cast·gloss·after·intro·warn·facts 미작성. 원문 인용 대조(verify_quotes)·read_ease·독립 검수 모두 안 함 → **그대로 쓰지 말고 원전과 대조해야 함**. 작성 지침 `sons1-draft/writer_brief.md`.
- 1권 범위: 민음사 59번 목차를 공개 자료로 확인하지 못함(리디 목차 칸 비어 있음) → 원작 제1부(I~VI장)로 잡음, 책 소개에 밝힐 것.
- 원전: Project Gutenberg #217(판 표기 없음), `https://gutenberg.pglaf.org/cache/epub/217/pg217.txt`.

## 다음 할 일
1. 초안을 `app/book-sons1.js`로 모으고 cast·gloss(근거 `sources/sons1-gloss.json`)·after·intro·take·warn(여성긴급전화 1366)·facts(`sources/sons1-facts.json`)를 채움. scene 13개(장 수+1), bgm에 sl_* 배정, tracks·playlists.
2. `verify_quotes.py` 불일치 0, `read_ease.py` ✓(앞 3장 분량 ≥32.5%, 원문 ≤30%/35%), 분량 26,000~31,000자.
3. 쓴 사람이 아닌 검수자 독립 대조(원전·처음 읽는 독자) → 반영 → 고친 문장 재검수.
4. 그림 명세 `sources/ill/spec/sl01~12.json`, 화풍 후보 README(`sources/ill/samples/sons1/`; A 1870~80년대 영국 사회 사실주의 유화 — 보바리 A·초상 B와 갈라 쓸 것, B 1870~90년대 영국 시골집 수채(점묘·흰 불투명 물감) — 노인과 바다 A·베르테르 B와 다름), `styles-v2.json` `sons` 항목.
5. CLAUDE.md 3절 저작권 줄(로렌스 1930년 사망: 한국·영국·EU·미국 만료), PLAYBOOK 10절 현황표.
6. 관문 `book_gate.py --fast sons1`·walk 네 기기 통과 뒤 index.html 연결·배포.
