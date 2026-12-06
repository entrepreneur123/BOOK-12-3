# 『죄와 벌』 화풍 견본 (2026-12-06, 죄와 벌 1권 세션) — 1·2권 공통

> **결정(2026-12-06, 사용자가 2권 세션에):** “화풍은 너가 하고싶은걸로 하고 1,2 화풍통일해서 진행하고 배포해” → 세션 추천 **B(19세기 판화 삽화)**로 두 권 모두 고정. 프롬프트 `styles-v2.json`의 `crime.B`(`_use`), 후처리 `scripts/medium_crime.py --mode etch`. 아래 ‘남은 AI 티’의 고칠 점(먼 곳은 선 몇 줄, 얼굴은 거친 선 몇 개, 행인 2~3명, 돔·첨탑 금지)을 프롬프트에 넣었다.

순서(PLAYBOOK 11절 ①): 서양(러시아) → 1865년 여름의 페테르부르크(가난한 하숙·술집·건설 먼지) → 가난·열병·죄의식의 심리극 → 그 시대 러시아의 옛 그림 전통에서 두 갈래.
다른 네 권(독일 낭만주의 유화·사전트풍 유화·벵골 수채 워시·신판화 목판)과 겹치지 않게 했다. A는 유화지만 밝은 사교계(개츠비)나 안개 낀 풍경(데미안)이 아니라 **가난한 도시의 무광 풍속화**, B는 네 권에 없는 **먹 한 색의 인쇄 삽화**다.
**사용자가 고른 뒤에만 책 전체를 그린다**(그 전에는 책에 넣지 않음). 인물이 나오는 그림이라 대량 생성 전 확인이 필요하다.

| 파일 | 갈래 | 문단(원작) |
|---|---|---|
| `A_peredvizhniki_c10100.webp` | A 이동파(페레드비시니키) 사실주의 유화 | 1부 1장 첫 장면: 7월 초 무더운 저녁, 다락방을 나와 거리로 걷는 라스콜니코프. 원문 «жара … духота, толкотня, всюду известка, леса, кирпич, пыль», 큰 짐마차와 «огромною ломовою лошадью», 높고 둥근 낡은 모자 |
| `B_engraving_c10100.webp` | B 1860~80년대 화보 잡지·책 삽화(에칭·목판 인쇄, 먹 한 색) | 같은 문단 |
| `A_peredvizhniki_c10200.webp` | A | 1부 2장: 술집에서 마르멜라도프가 라스콜니코프에게 이야기한다. 원문 «человек лет уже за пятьдесят, среднего роста и плотного сложения, с проседью и с большою лысиной, с отекшим … желтым, даже зеленоватым лицом», «старый, совершенно оборванный черный фрак», 카운터의 «мальчишка лет четырнадцати», «крошеные огурцы, черные сухари и резанная кусочками рыба» |
| `B_engraving_c10200.webp` | B | 같은 문단 |
| `compare_A_vs_perov.webp` | 비교 | A 견본 두 장과 페로프 〈므이티시의 차 마시기〉(1862)·〈트로이카〉(1866), 둘 다 트레티야코프 미술관 |
| `compare_B_vs_boklevsky.webp` | 비교 | B 견본과 표트르 보클렙스키의 『죄와 벌』 인물화 〈라주미힌〉(위키미디어 공용 기록 1880년) |

비교 원화는 위키미디어 공용의 퍼블릭 도메인 파일(페로프 1882년 사망, 보클렙스키 1897년 사망)을 견본 폴더의 비교 그림에만 썼다. 앱에는 넣지 않는다.

## 생성
Figma `generate_image`(gpt-image-2.5-sunburst, 1536x1024, 요금제 안의 한도, 4장만). 화풍 문단 + `Scene:` 장면.
- A: “oil painting … in the manner of the Russian Peredvizhniki (Perov, Yaroshenko, Kramskoi): sober critical realism of poor city life, thin, slightly dry, matte oil over a brown-grey ground, modest brushwork, muted dusty earth palette of yellow ochre, raw umber, olive and grey-green … overcast, flat, stifling light … faces painted plainly with a few strokes … not handsome or pretty …”
- B: “black-and-white illustration as printed in a Russian illustrated weekly or a book of the 1860s–1880s: etching and wood-engraving style … built entirely from hand-cut lines, parallel hatching and cross-hatching, rough nervous contours, deep solid blacks, bare paper left white … no grey wash, no colour, no smooth gradients … plain simplified faces of a few lines …”
- 공통 금지: cinematic rim light, glow, halos, HDR, shallow depth-of-field, sharp fine detail everywhere, oversaturated colour, digital smoothness, manga/comic, clean vector lines, text/signature/frame. “Draw only the people and things named.”
- 인물 고정 묘사(원문 근거): 라스콜니코프 «замечательно хорош собою, с прекрасными темными глазами, темно-рус, ростом выше среднего, тонок и строен», 누더기 옷, «высокая, круглая» 모자(1부 1장). 마르멜라도프는 위 표의 원문. 이 묘사를 본 작업에서도 글자 그대로 되풀이한다.

## 후처리 `scripts/medium_crime.py` (흐림으로 덮지 않음, OpenCV만)
- `--mode oil`: 채도를 조금 빼고 푸른 기를 눌러 황토·올리브 쪽으로 → 가장 어두운 곳을 갈색 바탕색으로 들어 올림 → 캔버스 결 → 아주 옅은 균열 → 가장자리를 조금 어둡게(바랜 바니시). 캔버스·균열 함수는 `medium_demian.py`에서 빌림.
- `--mode etch`: 회색조 → 매끈한 중간 회색을 줄여 선·먹 면으로(국소 대비) → 누런 넝마 종이(섬유 결)·따뜻한 검정 먹 → 고르지 않은 인쇄 압력, 판 가장자리의 옅은 판 색, 여우 반점 몇 개.

## 본문 대조
- 두 장면 모두 원문에 있는 것만 넣으려 했으나 생성기가 더한 것이 있다: A·B의 1부 1장 그림에 **원문에 없는 먼 돔(이삭 성당처럼 보임)·첨탑**, 비계 위의 일꾼들, 벽돌을 싣은 짐마차(원문은 무엇을 싣었는지 말하지 않음). 본 작업에서는 “no domes, no spires, no landmarks”를 넣고, 짐은 비워 두게 한다.
- A 1부 2장: 탁자 위 접시(오이·빵·생선)는 원문에서 카운터에 놓인 것인데 탁자에도 그렸다. 본 작업에서 고친다.
- B 1부 2장: 카운터 뒤 소년·안주 접시·술병은 원문대로.

## 실제 원화와 나란히 놓고 본 남은 ‘AI 티’
- A 술집: 실제 페로프보다 **어둡고 렘브란트식 명암이 짙다**(페로프는 고른 낮빛, 또렷한 윤곽, 얇은 칠, 인물 사이가 넓다). 옷 해진 데가 너무 많이 그려졌다(넝마를 ‘연출’한 느낌). → 본 작업 프롬프트: “even, grey daylight or dull lamplight, clear drawing of contours, fewer rags, space between figures”.
- A 거리: 원화보다 디테일이 구석구석 고르다(벽돌·사람·비계가 모두 같은 밀도). 원화는 앞 인물 몇에 힘을 주고 하늘·벽을 넓은 빈 칠로 둔다.
- B 거리: 빗금은 실제 판화와 비슷하지만 **빛이 사진처럼 깊은 원근**이고, 먼 곳까지 선이 촘촘하다. 실제 화보 판화는 먼 곳을 몇 줄로 끝낸다.
- B 술집: 판화 결은 좋다. 다만 라스콜니코프의 얼굴이 매끈하고 ‘잘생긴 AI 얼굴’에 가깝다(원문도 «замечательно хорош собою»라 잘생긴 것은 맞지만, 보클렙스키의 인물처럼 선 몇 개로 줄여야 한다). → “face of a few rough lines, no smooth tonal modelling on the face”.
- 공통: 생성기가 장면에 없는 사람(행인·일꾼·술꾼)을 많이 넣는 버릇 → “only two or three passers-by, mostly empty background”.

## 고를 것
- **A 이동파 유화**: 무겁고 숨 막히는 색(황토·올리브·흙빛)이 원작의 더위·누런 벽지·가난을 그대로 전한다. 폰의 작은 그림 띠에서도 장면이 잘 읽힌다. 다만 다른 유화 책(데미안·개츠비)과 ‘유화’라는 점은 같다.
- **B 19세기 판화 삽화**: 도스토옙스키가 연재하던 시대의 잡지 인쇄물 같은 먹 한 색. 네 권 어디에도 없는 매체라 가장 개성적이고, 열병·악몽 장면의 검은 면이 강하다. 흰 앱 화면과도 잘 어울린다. 다만 색이 없어 장마다 바뀌는 장 빛깔(`scene.t`)은 종이색 위의 먹으로만 느껴진다.
- 세션 추천: **B**(책 컨셉 — 1866년 잡지 『러시아 통보』 연재 소설 — 과 가장 맞고, 다른 책과 가장 다르다). 고르면 `styles-v2.json`에 `crime`을 더하고 `scripts/medium_crime.py --mode etch`로 고정한다.
