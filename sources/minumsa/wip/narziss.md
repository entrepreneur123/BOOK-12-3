# 나르치스와 골드문트(narziss) — 미완성 저장 (12-12, 조율 지시로 중지)

상태
- 원전 확인: Project Gutenberg #79173 = 독일어 『Narziß und Goldmund』, S. Fischer 1930(21.–30. Auflage), 원작 20장. sourceUrl https://gutenberg.pglaf.org/cache/epub/79173/pg79173.txt
- 구성: 14장(1~4장 = 원작 1~4장 수도원 시절, 앞 분량 약 41% 목표; 5=원5, 6=원6~7, 7=원8, 8=원9~10, 9=원11, 10=원12~13, 11=원14~15, 12=원16~17, 13=원18~19, 14=원20). 표는 `wip/narziss/brief_writer.md`.
- 초안(작업자 중지 시점, 검수 전): `wip/narziss/draft/ch01·02·03·05·06·08·09·10·11·12.js` — 4·7·13·14장 없음. 인용 142곳 중 불일치 3(고쳐야 함). notes(인물·풀이 후보)는 아직 안 나옴.
- 음악: 작업자가 6곡을 처리해 두었으나(`wip/narziss/music/nz_*.mp4`, 17MB) **발매 연도·권리 근거 기록(music_out.json)이 없음** → 근거를 다시 확인하기 전에는 app/music에 넣지 말 것.
- 화풍 후보 A(15세기 후반 독일 손채색 목판 삽화)·B(15세기 후기 고딕 제단 패널화, 금 바탕 없음): `wip/narziss/style_entry.json`(styles-v2.json에는 아직 안 넣음). index.html 연결 안 함, 배포 안 함.

다음 할 일
1. 4·7·13·14장 집필, 불일치 3 고치기(`assemble.py`로 모아 `verify_quotes.py <책> <원전>`), 분량 26,000~31,000자·read_ease ✓.
2. 독립 검수(원전 대조·처음 읽는 독자·고친 문장 재검수) → cast·gloss·after·take·intro·warn(살해·페스트·성애, 자살 대목 여부 확인).
3. 음악 6곡의 1925년 이전 발매 근거 확인·music.json 기록(다른 책과 같은 곡 금지) → app/music.
4. 그림 명세 nz01~14, `sources/narziss-figures.json`, `sources/ill/samples/narziss/README.md`, CLAUDE.md 3절 헤세 줄에 이 책.
5. book_gate --fast narziss·walk 네 기기 → index.html 연결 → 배포.
