# 『신곡』 화풍 견본 (2026-12-06, 신곡 세션)

순서(PLAYBOOK 11절 ①): 서양(이탈리아) → 14세기 초 피렌체·저승 순례의 서사시 → 어둠(지옥)에서 새벽(연옥)을 지나 빛(천국)으로 → 그 나라·시대에 실제로 『신곡』을 그린 옛 그림 전통에서 두 갈래.

다른 책과 겹치지 않게 골랐다. 데미안(독일 낭만주의 유화)·개츠비(사전트 유화)는 유화, 싯다르타는 수채 워시, 인간 실격은 다색 목판, 죄와 벌 견본은 이동파 유화(A)와 **19세기 먹 한 색 판화 삽화(B)**다. 그래서 처음 후보였던 ‘도레식 19세기 목판 인그레이빙’은 죄와 벌 B와 매체가 같아 빼고, 둘 다 **단테가 죽고 100~170년 뒤 이탈리아에서 『신곡』에 직접 그려진 15세기 그림**으로 정했다.

**12-06 결정: 사용자 “다 너무 좋고 감성있네 … 너 임의로 설정해서 배포까지해놔” → 세션 추천 A로 고정, 67컷을 그려 넣음.** (그 전 규칙: 사용자가 고른 뒤에만 책 전체를 그린다)(그 전에는 책에 넣지 않음). 인물(단테·베르길리우스·베아트리체)이 나오는 그림이라 대량 생성 전 확인이 필요하다.

| 파일 | 갈래 | 문단 |
|---|---|---|
| `A_tempera_dc0102.webp` | A 시에나 필사본 채색(템페라·피지) | 1장 2문단(지옥편 제1곡): 새벽, 어두운 숲 가장자리. 암늑대에게 밀려 비탈을 미끄러지는 단테 앞에 베르길리우스의 그림자가 나타난다 |
| `B_pen_dc0102.webp` | B 보티첼리 소묘(양피지·펜) | 같은 문단 |
| `A_tempera_dc1101.webp` | A | 11장 2문단(천국편 제1곡): 지상 낙원의 아침, 해를 바라보는 베아트리체와 그녀의 눈을 바라보는 단테, 둘이 떠오르기 시작 |
| `B_pen_dc1101.webp` | B | 같은 문단 |
| `compare_A_vs_giovanni_di_paolo.webp` | 비교 | 왼쪽 원화: 조반니 디 파올로, 『신곡』 천국편 채식(1440년대, 영국도서관 Yates Thompson 36, f.139) |
| `compare_B_vs_botticelli.webp` | 비교 | 왼쪽 원화: 산드로 보티첼리, 천국편 제9곡 소묘(1480~90년대) |

비교 원화는 위키미디어 공용의 퍼블릭 도메인 사진(`Dante_Pd10_BL_Yates_Thompson_36_f139.jpg`, `Sandro_Botticelli_-_Paradiso,_Canto_IX.jpg`)을 비교 그림에만 썼다. 앱에는 넣지 않는다.

## 두 갈래의 근거
- **A 시에나 필사본 채색** — 조반니 디 파올로(1398쯤~1482)가 1440년대에 시에나에서 천국편에 그린 채식. 달걀 템페라를 피지에 작은 붓질로 평평하게 칠하고, 가는 갈색 윤곽, 그림자 없음, 들려 올라간 땅과 층진 바위, 작고 가는 인물. 한 그림 안에 장면이 이어진다. 원작이 쓰인 시대에 가장 가까운 ‘색 있는 옛 그림’이고, 폰의 작은 그림 띠에서도 장면이 잘 읽힌다.
- **B 보티첼리 소묘** — 보티첼리(1445~1510)가 피렌체에서 백 곡 전부에 그리려 한 양피지 소묘. 금속필 밑그림 위 갈색 잉크 펜선, 명암이 거의 없고, 대부분 빈 양피지, 색은 몇 장에만 옅게. 천국편으로 갈수록 그림이 비어 가며 동심원과 두 인물만 남는다. 네 권 어디에도 없는 ‘선만 있는 그림’이고 흰 앱 화면과 가장 잘 어울린다.

## 어둠 → 새벽 → 빛을 한 화풍 안에서
- **A**: 지옥편은 짙은 녹·흙빛 바탕에 주홍 불꽃과 검은 바위(필사본 지옥 채식의 어두운 땅), 연옥편은 새벽빛 장밋빛·옅은 청록 하늘과 회갈색 산, 천국편은 하늘이 옅은 청·흰빛으로 비어 가고 인물은 빛 속에 작게. 금박은 쓰지 않는다(‘금박+남색’은 AI 티 목록). 해와 별은 원화처럼 평평한 원반과 곧은 칠 선으로.
- **B**: 지옥편은 잉크 선이 촘촘하고 바위·불꽃의 윤곽이 많으며 양피지가 누렇게 짙다. 연옥편은 선이 줄고 산의 층만 남는다. 천국편은 보티첼리 원화처럼 동심원 몇 줄과 두 인물만 남기고 나머지는 빈 양피지(밝기 자체가 ‘빛’이 된다). 색은 단테의 옷 정도만 바랜 붉은빛.

## 생성
Figma `generate_image`(gpt-image-2.5-sunburst, 1536x1024, 요금제 안의 한도, 4장만). 화풍 문단 + `Scene:` 장면.
- A: “miniature painting in the manner of a 15th-century Sienese illuminated manuscript of Dante's Comedy (Giovanni di Paolo, about 1440s): egg tempera on vellum, flat clear colours laid in small even strokes, fine dark-brown outlines, no cast shadows, no atmospheric haze, no deep perspective; stylised landscape of small rounded rocky hills … ground tilted upward … NO gold leaf, NO burnished gold, NO deep indigo …”
- B: “drawing in the manner of Sandro Botticelli's illustrations to Dante's Comedy (1480s–1490s): faint metalpoint underdrawing gone over with fine brown iron-gall ink pen lines on pale sheepskin parchment; almost no shading and no dense hatching, large areas of bare parchment … only a few areas lightly touched with faded tempera colour …”
- 공통 금지: cinematic rim light, glow, halos, light bloom, lens flare, HDR, lens blur, glossy skin, shiny eyes, pretty symmetrical faces, uniform excessive detail, oversaturated colour, digital gradients, 3D, text, signature, frame. “Only these two people (and the one wolf).”
- 인물: 원문은 단테의 옷차림을 말하지 않는다. 두 갈래의 원화가 그리는 전통(긴 옷과 두건 모자)을 따랐다. 베아트리체는 연옥편 제30곡 원문대로 “흰 너울 위 올리브 관, 초록 망토, 살아 있는 불꽃 빛깔 옷”. 베르길리우스는 원문 묘사가 없어 수염 난 노인·긴 옷(원화 전통).

## 후처리 `scripts/medium_commedia.py` (흐림으로 덮지 않음, OpenCV만)
- `--mode tempera`: 평균 이동으로 색 면을 고르게 → 채도를 조금 빼고 크림색 피지 쪽으로 → 짧은 템페라 붓질 결 → 피지의 얼룩과 섬유 결 → 아주 옅은 균열. (처음엔 물감이 벗겨진 흰 점을 넣었으나 눈송이처럼 보여 뺐다.)
- `--mode pen`: 원본의 어두운 가는 선만 뽑아 둠 → 명암을 양피지 바탕으로 덜어 냄 → 원래 색을 아주 옅게 남김 → 양피지 얼룩·섬유 결·갈색 여우 반점 몇 개 → 갈색 철 잉크 선을 고르지 않은 압력으로 다시 얹음.

## 본문 대조
- dc0102(두 갈래): 원문에 있는 것만 — 숲, 언덕 위 첫 햇살, 암늑대, 단테, 베르길리우스. A에 먼 사이프러스 몇 그루(원문 언급 없음, 풍경 배경), B에 언덕 꼭대기 작은 나무 셋과 해(원문은 ‘언덕의 어깨가 햇살을 두름’)가 있다. 본 작업에서는 “no cypresses”를 넣는다.
- dc1101: 원문은 베아트리체가 **왼쪽으로** 돌아 해를 보고, 단테는 해를 보다가 **그녀의 눈을** 본다. 두 견본 모두 단테가 베아트리체가 아니라 위쪽(해 쪽)을 보고 있다 → 본 작업에서는 “Dante looks at Beatrice's face, not at the sun” 을 장면 맨 앞에 둔다. 발이 땅에서 뜨는 것은 원문의 ‘오르고 있었다’에 맞다.

## 실제 원화와 나란히 놓고 본 남은 ‘AI 티’
- **A**
  1. 색이 원화보다 탁하고 차분하다. 조반니 디 파올로는 **맑고 센 분홍·청·주홍**을 평평하게 깔고, 하늘에 흰 줄무늬 구름을 긋는다. 견본은 19세기 ‘옛 그림 재현’ 같은 바랜 색 → 본 작업 “clear saturated pink, blue and vermilion laid flat, streaked sky”.
  2. 얼굴이 19세기 나자렛파처럼 부드럽게 모델링되어 있다. 원화 얼굴은 더 작고 납작하며 선 몇 개 → “tiny flat faces, no soft modelling”.
  3. 원화의 바위는 층층이 잘린 회색·녹색 덩어리(‘케이크 바위’)인데 견본은 부드러운 언덕 → “stepped, sliced rock formations”.
  4. 원화에서는 **단테가 파란 옷**(두건 달린 청색), 베아트리체가 분홍이다. 견본은 단테를 붉은 옷으로 그렸다(피렌체 쪽 전통 초상). 고르면 한 가지로 고정한다.
  5. 원화는 금 테두리를 두르지만 우리는 금박을 쓰지 않는다(AI 티 목록).
- **B**
  1. 원화보다 선이 많다. 보티첼리는 배경을 거의 비우는데 견본은 숲·잎을 촘촘히 그렸다(특히 dc0102의 숲, 늑대 털) → “very few lines, most of the sheet empty, trees as a few outlines”.
  2. 늑대·나무에 세밀한 사실 묘사가 남아 19세기 펜화(플랙스먼·나자렛파) 같다.
  3. 인물이 원화보다 작다. 원화는 장면에 비해 인물이 크고 옷 주름 선이 길고 리듬 있다.
  4. 색: 견본 dc1101은 옅은 분홍이 넓게 남아 원화(거의 무채색)보다 색이 많다. 폰 화면의 작은 띠에서는 선이 가늘어 장면이 덜 읽힐 수 있다(장점이자 위험).

## 고를 것
- **A 시에나 필사본 채색**: 색이 있어 장마다 바뀌는 지옥의 어둠·연옥의 새벽·천국의 빛이 가장 또렷하다. 폰의 작은 그림 띠에서도 장면이 잘 읽힌다. 『신곡』과 같은 시대 이탈리아 필사본의 맛.
- **B 보티첼리 소묘**: 가장 개성적이고 고급스럽다(선만 있는 그림은 다섯 권 어디에도 없다). 천국편으로 갈수록 그림이 비어 가는 것이 이야기와 맞는다. 다만 지옥편의 불·얼음·폭풍을 선만으로 그려야 해서 폰에서는 장면이 약해질 수 있고, 비·불 효과(fx)가 위에 얹히면 선화와 어울리지 않을 수 있다.
- 세션 추천: **A**(지옥의 형벌 장면이 많은 책이라 색과 형태로 장면이 바로 읽히는 쪽이 낫고, 어둠→빛의 변화를 색으로 보여 줄 수 있다). 고르면 `styles-v2.json`에 `commedia`를 더하고 `scripts/medium_commedia.py --mode tempera`로 고정한 뒤, 위 ‘남은 AI 티’ 고칠 점을 프롬프트에 넣고 인물 견본(단테·베르길리우스·베아트리체 가까운 장면 2~3장)을 먼저 확인받는다.
