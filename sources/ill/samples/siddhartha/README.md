# 『싯다르타』 화풍 견본 (2026-12-04 밤)

사용자 결정(커밋 ddc6e81, CLAUDE.md 5절): 책마다 그 나라·시대·장르의 옛 그림 전통으로. 싯다르타 = 벵골 화파 워시 + 파하리(캉그라) 세밀화.
고른 결과가 오기 전에는 책에 넣지 않는다. 앞서 확정 화풍(F+유화)으로 그리던 65컷은 이 결정으로 쓰지 않고 멈췄다(저장소에 넣지 않음).

## 견본 4장 (생성: Figma `gpt-image-2.5-sunburst` 1536x1024 → `scripts/medium_siddhartha.py` → 1280 webp)
| 파일 | 갈래 | 문단 |
|---|---|---|
| A0100.webp | A 벵골 화파 워시 (`--mode wash`) | 1장 0문단: 강가 나룻배 곁 무화과나무 그늘의 싯다르타와 고빈다 (얼굴이 보이는 장면) |
| A0501.webp | A 벵골 화파 워시 | 5장 1문단: 새벽, 대나무 뗏목으로 강을 건네주는 뱃사공과 사마나 (강·새벽 분위기) |
| B0100.webp | B 파하리 세밀화 (`--mode gouache`) | 1장 0문단 |
| B0501.webp | B 파하리 세밀화 | 5장 1문단 |

## 프롬프트(앞부분 = 화풍, 뒤 = 장면. 장면 문장은 두 갈래가 같다)
- A: "A painting in the manner of the Bengal School of the early 1900s (Abanindranath Tagore, Nandalal Bose): watercolour and thin tempera on paper in the Japanese-influenced wash technique — washed under water again and again, colours soft, misty, muted …; very fine sepia and dark-red brush outlines visible through the washes; simple flat shapes, no cast shadows; low-saturation dusty ochre, faded indigo, sage, pale rose, warm grey; paper grain. Faces: small serene long oval faces, long almond eyes of a few fine lines, lowered lids, no volume shading. Figures small in the landscape. Avoid: photographic look, cinematic rim light, lens blur/shallow depth of field, HDR, glossy skin, shiny eyes, oversaturation, 3D, excessive detail."
- B: "A Pahari miniature painting of the Kangra school, about 1780-1820: opaque watercolour (gouache) on burnished paper; fine rhythmic dark-brown single-hair-brush outlines; flat gentle mineral colour, no cast shadows; shallow tilted stylised space, stacked rounded hills, rows of feathery trees, river as pale blue with fine wavy lines; small figures in graceful profile with the large Kangra almond eye; slightly faded pigment and paper. No decorative border. (같은 금지 문구)"
- 장면 문장은 `sources/ill/spec/sd01.json`의 sd0100, `sd05.json`의 sd0501과 같은 내용(인물 고정 묘사는 `sources/ill/spec/sd_chars.txt`, 원문 Gutenberg #2499 근거).
- Figma generate_image는 참고 그림을 받지 않아 원화를 화풍 참고로 넣지 못했다(글로만 지시).

## 후처리 `scripts/medium_siddhartha.py` (무료, OpenCV, 흐림으로 덮지 않음)
원본의 가는 어두운 선을 뽑아 둔다 → 평균 이동으로 색 면의 잔 얼룩만 정리 → 색 경계에 안료가 고이는 진함(pooling) → (워시) 아주 작은 변위로 색이 선 밖으로 조금 샘 → 채도를 빼고 따뜻한 크림색 종이 막 → 먹빛 바닥 → 종이 섬유 결 → 뽑아 둔 선을 세피아 먹선으로 다시 얹음.

## 자체 검수: 실제 그림과 나란히 (`ref_compare_kangra.jpg`)
참고: 메트로폴리탄 미술관 퍼블릭 도메인 소장품 37955 〈Rama, Sita, and Lakshmana at the Hermitage of Bharadvaja〉(캉그라, 1780년쯤), 37994 〈The Marital Bliss of Nala and Damayanti〉(캉그라, 1800~10년쯤 밑그림). 벵골 화파는 메트로폴리탄에 이미지 공개 작품이 없었고(아바닌드라나트 〈The Poet〉은 공개 이미지 없음), 위키미디어 공용 API도 이 환경에서 응답하지 않아 실제 그림과 나란히 놓지 못했다(글로 아는 특징과만 비교).

남은 ‘AI 티’
1. 원근이 사진처럼 깊다(강이 소실점으로 물러감). 캉그라 원화는 땅이 들려 올라간 평면 공간, 둥근 바위·언덕을 겹쳐 쌓는다. B에서 특히 차이가 크다.
2. 해 원반과 물 위 반사(B0501·A0501): 영화식 노을 상투. 본 생성에서는 금지 문구에 'no sun disc, no glowing sunset reflection'을 더한다.
3. 몸통의 근육 명암이 서양식 해부 묘사(A0100·B0100). 원화는 몸을 윤곽선과 평면 색으로만 둔다.
4. 얼굴: B는 옆얼굴·긴 눈매로 전통 문법에 가깝지만 아직 대칭이 매끈하다. A는 부드럽지만 두 얼굴이 예쁘장한 ‘AI 미남’ 쪽.
5. 나뭇잎이 고르게 다 그려져 있다(과한 디테일). 원화는 잎을 무리 지어 무늬처럼 찍는다.
6. 후처리 뒤 A는 종이·워시 느낌이 살았고, B는 색 면이 평평해졌지만 원화의 광물 안료 질감(입자, 얼룩)은 약하다.

## 편집부 의견
- 본문 분위기(강·새벽·고요)에는 A 벵골 화파 워시가 잘 맞는다: 번진 색, 낮은 채도, 작은 인물.
- 사람이 많이 나오는 장면의 ‘옛 그림’ 인상은 B가 더 강하다(옆얼굴, 평면 색).
- 고르면 그 갈래로 고정하고, 위 1~5를 프롬프트 금지 문구와 후처리로 보강해 71컷(명세 `sources/ill/spec/sd01~12.json`)을 그린다.
