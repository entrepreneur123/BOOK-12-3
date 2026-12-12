# 파르마의 수도원 2 — 진행 상태 (2026-12-12, 작업 중지로 저장)

된 것
- 원고 15장 초안(원작 14~28장 → 앱 1~15장): `sources/parma2-draft.json`의 `ch`. 작업자 6명이 원전(PG #796)을 장별로 전부 읽고 씀. 인용 216곳 verify 불일치 0. 약 48.0쪽(31,181자) — 상한(31,000자)보다 약 200자 넘음.
- 독립 검수 5명(원전 대조 4 + 처음 읽는 독자·통일성 1): 지적 72건(상 7·중 15·하 50 남짓, 중복 4건 합침) 중 67건 반영(`reviews`). 표기 통일: 서술문 카드 who ‘이야기꾼’, 라시 직함 14~22장 검찰총장 → 23장부터 법무 장관, coadjuteur = 부교구장. 21·24장 note는 세션이 다시 씀.
- 작업자 보고(새 인물·풀이 후보·생략 대목·애매한 곳): `reports`.
- 음악 4곡(로시니 「탄크레디」·「알제리의 이탈리아 여인」, 도니체티 「벨리사리오」·「연대의 딸」 서곡, 1904~1911 빅터 녹음, PD Mark): `app/music/pq_*.mp4`, `sources/music.json` `pq_*`·`_parma2` (커밋됨).

다음 할 일
1. 분량 약 200자 덜기(앞 1~4장의 군더더기 문장, 앞 분량은 38% 안팎이라 여유 있음) → 고친 문장만 다른 검수자가 원전과 다시 대조(재검수).
2. `app/book-parma2.js` 조립: parma1 구조 그대로, `vol:{n:2,of:2,prev:'parma1'}`, ch마다 `prev`(앞 장 본문 근거, 100자 이하; 1장은 1권 줄거리), intro·take·cover(q.fr)·scene 16개(장 수+1)·tracks/playlists(pq_* 4곡)·warn(감옥·독살·아이와 주인공들의 죽음).
3. cast: 돌아온 1권 인물(2권 설명으로: 콘티 장군 = 성채 사령관, 세자 → 라누체에르네스트 5세 등) + 새 인물(reports의 cast). gloss: reports 후보에서 겹침 빼고(시녀장·페트라르카·성무일도서·자유주의 중복) 원어·장절·연도 덜기(PLAYBOOK 11절 ⑫), 근거 `sources/parma2-gloss.json`. after(facts 근거 `sources/parma2-facts.json`).
4. 그림 명세 `sources/ill/spec/p201~p215.json`(문단마다, 시간대·빛·소품 상태 원문 근거), `parma-figures.json`에 2부 키(fabrice_prisoner·clelia_young_woman·farnese_tower_cell 등) 더하기, samples/parma/README 이어 쓰기.
5. book_gate --fast parma2 · walk 네 기기 · subset_fonts · site_check → index.html 연결 → 배포 → CLAUDE.md 저작권 줄(이미 있음)·PLAYBOOK 10절 현황표.
