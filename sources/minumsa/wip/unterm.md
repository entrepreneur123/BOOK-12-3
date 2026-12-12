# 『수레바퀴 아래서』(unterm, 접두어 ur) — 미완성 저장 (12-12, 조율 지시로 중지)

index.html에 연결하지 않았다(운영에 안 나감). 배포하지 않음.

## 된 것
- 원전: Project Gutenberg #49908(S. Fischer Berlin, ‘Fischers Bibliothek zeitgenössischer Romane’, 연도 표기 없음, 프락투어 전사). sourceUrl은 https://gutenberg.pglaf.org/cache/epub/49908/pg49908.txt 로. `^…^`(안티쿠아) 줄 4곳은 인용 금지.
- 원고 초안 12장(원작 1~2장 = 1~3장, 3~4장 = 4~7장, 5~7장 = 8~12장): `wip/unterm/ch01~12.json`, 인물 `cast1~3.json`, 풀이 `gloss1~3.json`, 그림 인물 고정 후보 `figures1~3.json`. 작업자 셋 집필, 원문 ⟦⟧·q.de 원전 대조 불일치 0(작업자 스크립트).
- 독립 검수 3갈래 끝(지어낸 사건 0, 상 0, 중·하 약 70건). 지적 반영을 작업자에게 맡긴 도중 중지 → **4~5장은 반영·줄임이 된 것으로 보이고(본문 약 2,000자), 1~3장·6~12장은 반영 전이거나 일부만** 반영. 다음 세션은 각 장을 검수 지적과 다시 대조할 것(검수 지침 `wip/unterm/BRIEF_review.md`로 다시 돌리면 됨).
- 그림 명세 `sources/ill/spec/ur01~12.json`(문단마다 한 컷, 시간대·소품 상태·원문 근거 src, 인물은 `{{hans}}` 등 토큰 — 고정 묘사 `sources/unterm-figures.json`을 만들어 토큰을 풀어야 함). 화풍 후보 `styles-v2.json` `unterm`(A 학교 벽걸이 색 석판화, B 가정 화보 펜·회색 워시, 겹침 확인함).
- 음악 6곡 처리·커밋 완료: `app/music/un_*.mp4`, `sources/music.json` `un_*`(1908~1917 발매, 내셔널 주크박스 PD Mark, 음반 번호를 당시 목록에서 확인, -20 LUFS). `wip/unterm/tracks_unterm.js`에 tracks·장면 배치 제안.

## 남은 일
1. 검수 지적 반영 마무리(중요: 1장 날짜 = ‘슈투트가르트로 떠나기 전날’, 에마 둘 구분(게슬러 딸 / 플라이크의 하일브론 조카), 12장 죽음은 원작의 세 가능성 그대로(사고 단정 금지), 8장 죽음 결심 뒤 ‘괴로운 생각이 잦아들었다’ 문장, 9장 note ‘절름발이’ → ‘다리 저는’).
2. 분량: 지금 본문 약 30,400자 → 4~12장을 장당 약 1,950자로 줄여 전체 47~48쪽(1~3장은 3,350~3,620자 유지, 앞 3장 ≥32.5%).
3. 바뀐 문장만 다른 검수자가 원전과 재검수.
4. `app/book-unterm.js` 조립: intro·take·warn(죽음 생각·물에 빠진 결말, 109)·cover(o 'Unterm Rad')·after(인용은 본문 ⟦⟧과 글자까지 같게)·scene 13개(장 수+1)·tracks·playlists. 바깥 사실(1904 NZZ 연재, 1905년 10월 S. 피셔에서 1906년 판권으로 출간, 헤세 1891 주 시험·마울브론, 1892년 3월 도주)은 `sources/unterm-facts.json`에 출처와 함께. 풀이 근거 `sources/unterm-gloss.json`.
5. `sources/unterm-figures.json` 만들고 명세 토큰 풀기, `sources/ill/samples/unterm/README.md`(화풍 후보·겹침 확인·민감 장면 규칙).
6. verify_quotes 0, read_ease ✓, book_gate --fast unterm 0, walk 네 기기 → index.html 연결, subset_fonts, site_check → 배포. CLAUDE.md 3절 헤세 줄에 이 책, PLAYBOOK 10절 현황표.
