# 『인간 실격』 견본 v2 — 다색 목판(신판화) ‘인쇄’ 재현 (2026-12-04 밤)

사용자 의견(원래 세션 전달): 참고 신판화 세 장(`../user_ref_shinhanga.webp`)을 보이며 “인간실격은 이런 느낌. 나머진 다 AI 느낌.” → 방향 A, 그림체 흉내가 아니라 목판 인쇄 자체를 재현.
**사용자가 확정하기 전에는 책에 넣거나 대량 생성하지 않는다.**

| 파일 | 장면(문단) |
|---|---|
| `ga.webp` | (가) 9장 「교바시의 이층」 4~5문단: 저녁 담배 가게, 요시코와 요조 |
| `na.webp` | (나) 11장 「여자가 없는 곳」 4문단: 큰 눈 내린 밤 긴자 뒷골목, 쪼그려 앉아 우는 요조 |
| `compare_ga.webp` | 참고 그림(오른쪽: 달밤 물가)과 (가) 나란히 |
| `compare_na.webp` | 참고 그림(가운데: 눈 내리는 산문)과 (나) 나란히 |

## 생성(Figma gpt-image-2.5-sunburst, 1536×1024, 작가 이름 없음)
프롬프트 요지: “Shin-hanga multicolor Japanese woodblock print, 1920s. Only a few large flat colour areas, each printed from its own carved block … Thin, even keyblock outlines in sumi ink. Bokashi gradation only as a straight band in the sky. (눈: evenly sized round white gofun dots; settled snow as plain flat white shapes with shallow blue-grey shadow shapes.) Large empty areas, very few objects, no small detail, no signboards. Figures small, faces only a flat skin-coloured shape with at most two tiny dots and a short line. No sun disc, no glow, no lens light, no rim light, no soft shading, no depth-of-field blur, no 3D volume, no realistic rendering, no anime, no digital painting look. Washi paper texture, faint woodgrain. No text, no signature, no seal, no border, no margin.” + 장면 한 단락(명세 nn0904·nn1104와 같은 내용, 대상 수를 줄임).

## 후처리 `scripts/medium_ningen.py` (목판 인쇄 시뮬레이터, OpenCV·NumPy만)
① 양방향 필터·평균 이동·중앙값으로 잔 묘사 지우기 → ② Lab k-평균 14판으로 색판 나누기, 작은 조각은 이웃 판에 합침 → ③ 하늘 판에만 아주 약한 세로 보카시 → ④ 판마다 다른 가로 나뭇결·바렌 얼룩·안료 알갱이 → ⑤ 밝은 판부터 어두운 판 순서로, 판마다 0~1px 어긋나게(판을 1px 넓게 새겨 틈은 안 벌어지고 겹침만) → 단순화한 원본을 45% 되살려 형태·하늘 그러데이션 유지 → ⑥ 판 경계와 밑그림 윤곽에서 가늘고 고른 먹선(키블록), 1px 어긋남 → ⑦ (나)에만 고훈 눈 점(크기 고른 둥근 흰 점) → ⑧ 크림색 화지 섬유. 여백·서명·도장 없음.
- `python3 scripts/medium_ningen.py <원본> <out.webp> [--snow 0.4]` (한 장 약 2초)
- 시험해 보고 버린 것: 판 8~10개 + 강한 단순화 → 형태가 무너지고 하늘에 딱딱한 띠, 사람이 검은 덩어리가 됨. 강한 보카시 띠 → 판 경계에 계단.

## 참고 그림과 나란히 놓고 본 남은 차이(‘AI 티’)
- 참고 판화는 종이 전체가 따뜻한 크림색이고 결이 더 거침. 견본은 아직 조금 차고 깨끗함.
- 참고의 눈 점은 하늘에 더 작고 촘촘하며, 쌓인 눈 면에 거의 그림자가 없음. 견본 (나)는 쌓인 눈에 회청 그림자 면이 조금 많음.
- (가) 벽·지붕에 평균 이동이 남긴 얼룩이 바렌 얼룩보다 조금 크고 불규칙함.
- (가) 하늘 판 경계(구름 모양)가 생성 원본의 매끈한 그러데이션에서 나와 실제 보카시 띠보다 덜 곧음.
- 인물: 얼굴은 거의 빈 살빛 면(참고처럼 인물이 작아 문제 적음). 대신 표정이 필요한 문단(예: 요시코의 웃음)은 몸짓으로만 전해짐.
- 좋아진 점(v1 대비): 간판·소품·돌바닥 같은 정보가 줄고 큰 색 면 몇 개로 정리, 둥근 빛 번짐·해 원반 없음, 키블록 먹선·나뭇결·화지가 보임.
