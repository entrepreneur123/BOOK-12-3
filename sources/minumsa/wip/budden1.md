# 부덴브로크 가의 사람들 1 (budden1) — 미완성 저장 (12-12, 조율 요청으로 중지)

상태
- 확인: 원전 PG #34811(Deutsche Buch-Gemeinschaft 판, S. Fischer Copyright 1909 한 권본), 민음사 1권 = 원작 1~6부(알라딘 목차), 원전에 도시 이름 ‘Lübeck’ 0번. CLAUDE.md 저작권 줄 넣음.
- 음악 끝: 멘델스존 4곡(bd_spring·bd_consol·bd_scherzo·bd_prelude, 1916~1923 빅터 발매, 1925 목록 확인), app/music/에 처리본, sources/music.json에 출처·md5. bd_spring은 18648 음반과 1917 녹음 매트릭스 대응을 목록만으로 확인 못 함(기록에 적음).
- 원작 1~6부 장면 요약(영어, 인용 후보 1,070곳 원전 대조 0 불일치): wip/budden1/t1~t6.md. 지침: brief_digest.md, brief_write.md(13장 구성·분량·표기·이름표).
- 원고: 작가 6갈래를 띄웠다가 중지. 남은 초안은 wip/budden1/ch10.json·ch11.json(5부, 검증·검수 전)뿐.
- index.html 연결 안 함, 배포 안 함.

다음 할 일
1. brief_write.md대로 1~9·12~13장 쓰기(ch10·11 초안은 verify_quotes·독립 검수부터).
2. app/book-budden1.js 조립(intro·take·cover·cast·gloss·after·scene 14개·tracks 4곡·vol{n:1,of:2,next:'budden2'}), verify_quotes 0·read_ease ✓.
3. 독립 검수(원전 대조·처음 읽는 독자·고친 문장 재검수), 인물·풀이·after 근거 sources/budden1-*.json.
4. 그림 명세 sources/ill/spec/bd01~13.json, sources/budden-figures.json, 화풍 README(styles-v2 겹침 확인).
5. book_gate --fast budden1 · walk 네 기기 → index.html 연결 → 배포.
