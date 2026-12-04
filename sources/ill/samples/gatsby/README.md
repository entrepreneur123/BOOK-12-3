# 『위대한 개츠비』 화풍 견본 (2026-12-04 밤, 개츠비 세션)

사용자 결정(커밋 ddc6e81): 책마다 그 나라·시대·장르의 옛 그림 전통으로. 개츠비 = 서양 19세기 말~20세기 초 유화.
두 갈래를 같은 두 문단으로 그렸다. **고른 뒤에만 책 전체를 그린다**(그 전에는 책에 넣지 않음).

| 파일 | 갈래 | 문단 |
|---|---|---|
| `A_sargent_gb0504.webp` | A 사전트풍(알라 프리마, 큰 붓질, 흰 옷의 빛, 어두운 바탕) | 5장 4문단: 비 갠 뒤 닉의 거실, 소파 양 끝에서 서로 바라보는 데이지와 개츠비 |
| `B_whistler_gb0504.webp` | B 휘슬러·토널리즘(묽은 물감, 낮은 대비, 회녹·장밋빛·옅은 금빛) | 같은 문단 |
| `A_sargent_gb0111.webp` | A | 1장 11문단: 별밤, 어두운 만 건너 초록 불빛을 향해 두 팔을 뻗은 개츠비의 뒷모습 |
| `B_whistler_gb0111.webp` | B (휘슬러 녹턴) | 같은 문단 |

## 생성
Figma `generate_image`(gpt-image-2.5-sunburst, 1536x1024, 요금제 안의 한도). 프롬프트는 장면 앞에 화풍 문단을 둔다.
- A: “oil on canvas in the manner of John Singer Sargent’s interiors … 1885–1910. Alla prima, wet-into-wet, broad loaded brushstrokes with visible bristle marks … limited palette of lead white, ivory black, yellow ochre, raw umber, vermilion, viridian on a warm dark brown ground … faces built from a few flat planes of light and shadow, no irises/eyelashes/catchlights …”
- B: “Tonalist oil painting in the manner of James McNeill Whistler and the American Tonalists (Dewing, Tryon) … paint thinned almost to a stain, canvas weave showing, close-valued grey-green/dusty rose/pale gold, low contrast, flat simplified shapes, asymmetric, Japanese-print influence …” (녹턴은 “long horizontal strokes of liquid ‘sauce’, almost monochrome blue-green”).
- 공통 금지 문구: cinematic rim light, glowing halos, glossy photographic skin, sparkling eyes, HDR, shallow depth-of-field blur, oversaturated colour, crisp fine detail everywhere, digital smoothness, ink outlines, illustration look.
- 인물 묘사는 원문(Gutenberg #64317)에 있는 것만: 데이지의 “dark shining hair”, 5장의 “three-cornered lavender hat”, 개츠비의 “white flannel suit, silver shirt, and gold-coloured tie”, 1장의 별(“silver pepper of the stars”)·초록 불빛. 머리 길이·나이처럼 원문에 없는 것은 수수하게.
- 처음 요청 두 번은 생성 실패(‘눈물’·나이 표현이 든 문장으로 보임) → 같은 장면을 “her face tender and moved”로 바꿔 성공. 그래서 견본 A·B의 거실 장면에는 눈물 자국이 보이지 않는다(본문은 ‘눈물로 얼룩진 얼굴’이므로 본 작업에서는 다른 표현으로 다시 시도).

## 후처리 `scripts/medium_gatsby.py` (흐림으로 덮지 않음, 무료 도구 OpenCV만)
1. 그림의 결(구조 텐서)을 따라 붓 자국을 다시 얹음(A는 원본 50%를 남겨 붓 끝이 또렷, B는 38%).
2. 얼굴: YuNet으로 찾아 가는 선·반짝임을 지우고 명암을 4단 면으로 뭉침(사전트식 명암 덩어리).
3. 붓털 자국(결 방향으로 늘인 잡음), 4. 캔버스 날실·씨실(어두운 곳에서 더, B는 더 강하게),
5. 바랜 바니시(푸른빛 빼고 호박색, 가장 검은 곳 들어 올림, 하이라이트 크림색), 6. 아주 옅은 균열과 가장자리 어두움.
- 1장 11문단 두 장은 생성된 부두 불빛이 흰빛이라, 그 작은 불빛과 물 위 반사만 초록으로 칠했다(원문의 “single green light”). 책 그림에서도 초록 불빛은 같은 방식으로 맞출 수 있다.

## 실제 그림과 나란히 놓고 본 남은 ‘AI 티’ (비교: 사전트 〈조지 스윈턴 부인〉 1897 시카고 미술관, 휘슬러 〈크레모른 정원 2번〉 메트로폴리탄, 〈녹턴: 청색과 금색—사우샘프턴 워터〉 1872 시카고 미술관 — 저장소에 있던 퍼블릭 도메인 파일, 비교에만 씀)
- A 거실: 화면 구석구석 고르게 묘사됨(실제 사전트는 배경을 넓은 빈 붓질로 비우고 인물과 흰 옷에만 힘을 줌). 소품(찻잔·꽃·의자)이 많다. → 본 작업 프롬프트에 “large areas of the background left as broad empty strokes; only the figures and white fabric finished” 추가 예정.
- A 별밤: 별이 날카로운 점으로 많이 찍힘(옛 유화의 별은 드물고 둔한 물감 점), 풀밭이 잔붓질로 바빠 보임. → 별을 “a few dull dabs of paint”로.
- B 거실: 실제 토널리즘에 가깝다. 다만 가장자리 문·의자 다리가 지나치게 반듯함(자를 댄 듯한 수직선).
- B 녹턴: 가장 실제에 가깝다(수평 띠, 낮은 대비). 너무 어두워 폰의 작은 그림 띠에서는 형체가 잘 안 보일 수 있다 — 고르면 밝기를 조금 올린다.
- 공통: 얼굴은 매끈하지 않고 명암 면으로 보이나, A 데이지의 눈썹·입술 선이 아직 약간 또렷하다.
