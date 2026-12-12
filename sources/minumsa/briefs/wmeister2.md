# 책: 『빌헬름 마이스터의 수업시대 2』 (요한 볼프강 폰 괴테, 1795~96) — 민음사 세계문학전집 24번 (5차 글 줄)

- 책 id `wmeister2`, 그림 접두어 `w2`, `lang:'de'`, `langName:'독일어'`, 인용 카드 원문 키 `q.de`. `vol:{n:2,of:2,prev:'wmeister1'}`이고 1권(`app/book-wmeister1.js`)의 `vol`에는 이미 `next:'wmeister2'`가 있다.
- 범위: 1권이 원작 제1~5권이었으니 2권은 **제6~8권**(PG #2340 「Bekenntnisse einer schönen Seele」, #2341, #2342). 시작 전에 1권 책 데이터·`sources/wmeister1-*.json`·`sources/wmeister-figures.json`(2권 공용 인물·장소·소품)을 읽고 **인물 이름·호칭·용어를 1권과 똑같이** 쓴다.
- 앞부분이 친절해야 한다(관문 read_ease): 2권만 펼친 독자를 위해 1장 첫머리에 1권까지의 줄거리를 편집부 글로 짧게(`prev`), 제6권 「아름다운 영혼의 고백」은 화자가 바뀌는 액자 글이라는 것을 이야기 안에서 알려 준다.
- 1권에서 숨겨 둔 정체(미뇽·하프 타는 노인의 내력, 탑의 결사, 펠릭스의 부모)는 2권에서 원작이 밝히는 자리에서만 밝힌다. `cast`의 첫 등장 장(ch)을 정확히.
- 그림 명세: 1권과 같은 화풍을 함께 쓴다(styles-v2.json `wmeister`, 1권 세션 추천 A). `make_prompts.py` PREFIX에 `'w2': 'wmeister'`를 더한다.
- 음악(다른 책 곡 금지, **1925년까지 발매된 녹음**, 기악): `sources/music.json` `_wmeister1._candidates_book2`의 후보부터 확인하고, 1권 곡은 다시 써도 된다(같은 작품의 권). 두 권 합계 30MB 안.
