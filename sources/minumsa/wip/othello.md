# 『오셀로』 진행 상태 (2026-12-12, 글 줄 세션 — 사용자 요청으로 중지, 미완성 저장)

된 것
- `app/book-othello.js` 13장(제1막 = 1~4장), PG #1531(현대 철자판, 『햄릿』과 같은 묶음) 직접 번역. 인용 184곳 불일치 0, 31,209자 ≈ 48.0쪽, read_ease ✓(원문 20%·앞4장 원문 15%·앞4장 분량 41%).
- 독립 검수 4갈래(원전 대조 1~4장 상1·중5·하9, 5~8장 중7·하14, 9~13장 상2·중5·하11, 첫 독자 50건) → 작업자가 반영(변경 기록은 스크래치에 있었음, 저장소에는 없음). 책 수준(take·after·cast·gloss·warn) 반영.
- 음악 5곡 `ot_*`(1908~1914 빅터, PD Mark, -20 LUFS, 17.2MB, `sources/music.json` `_othello`), 책 데이터 tracks·scene bgm 연결.
- 근거 `sources/othello-gloss.json`·`othello-facts.json`(facts 4항목 웹 확인), CLAUDE.md 3절 저작권 줄.
- 그림 명세 `sources/ill/spec/ot01~13.json` 86컷(문단 전부), `sources/othello-figures.json`, `styles-v2.json` `othello`(A 1560~70년대 베네치아 밤 유화 / B 1820~40년대 영국 메조틴트) — 작업자가 중지 전에 썼고 **아직 검수 안 함**. `sources/ill/samples/othello/README.md`(후보 판단·겹침 확인 한 줄)는 못 씀.

다음 할 일
1. 고친 문장 재검수(쓴 사람이 아닌 검수자, 원전 대조) — 특히 바뀐 note(5장 ‘회의 뒤 동료 대화’, 8장 ‘캡처’ 소재가 싸 보이지 않는지).
2. 분량 31,209자 → 31,000자 안쪽으로 조금 덜기(48쪽 경계).
3. 명세 86컷 검수(문단 대조·이어짐·인종 희화 없음) + samples/othello/README.md.
4. index.html에 `<script src="book-othello.js">` 연결 → `book_gate.py --fast othello` 0 → walk 네 기기(폰은 연결 시험에서 오류 0 확인, 나머지 셋 미완) → subset_fonts·site_check → 커밋·푸시 → deploy_site.py → PLAYBOOK 10절 현황표 줄 → 조율 보고.
