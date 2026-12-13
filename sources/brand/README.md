# 셈페르(SEMPER) 로고 (2026-12-13)

**확정(12-13 사용자): 시안 B 펼친 책 + 점, 글자 없이 마크만.** 앱 반영 자산은 `app/`(`build_app_assets.py` → 스프라이트 `app_inline.html`·아이콘 SVG, `node render_icons.js` → `app/img/brand/*.png`·`app/icon-1024.png`). 아래 표는 고르기 전 시안 기록.

앱 이름: 사용자 결정(12-13) — 「오래된 문장」 대신 **셈페르**(라틴어 semper = ‘언제나’). 보조 문구 “SEMPER · 언제나, 고전”.
흑백(흰 바탕·검은 글씨) 원칙 그대로. 금박·인디고·아치 프레임·반짝이 별 같은 ‘AI 티’ 요소는 쓰지 않음.

| 시안 | 상징 | 평가 |
|---|---|---|
| E_hard (당시 추천) | 가름끈(리본) 달린 양장본 + S | 40px에서도 ‘책’으로 읽힘. 클래식 양장본 느낌 |
| C_ribbon | 가름끈만 | 가장 간결·고급, 그러나 앱 공통 ‘북마크/저장’ 아이콘과 닮음 |
| **B_book (확정)** | 펼친 책 + 점(붙박이별) | 가장 잘 읽히나 흔한 도서관 아이콘 같고 점이 ‘책 읽는 사람’ 그림처럼 보임 |
| A_spine | 띠 두른 책등 + S | 작게 보면 건전지처럼 보임 |
| D_wordmark | 글자만 | 상징 없이 쓸 때 |

- 파일: `<시안>_light.svg`(흰 바탕) · `_dark.svg`(검은 바탕) · `_icon.svg`(앱 아이콘 1024) · `E_hard_icon_1024.png` · `preview.png`(비교, 180·60·40px 아이콘 포함).
- 글자는 모두 윤곽선(path)으로 바꿔 글꼴 없이 보인다. 글꼴: 마루 부리 SemiBold(셈페르), Cormorant Garamond 600/700(SEMPER·S), Pretendard Medium(언제나, 고전) — 모두 SIL OFL 1.1(로고에 윤곽선으로 쓰는 것 허용, 글꼴 이름을 상표로 쓰지 않음).
- 다시 만들기: 글꼴을 npm으로 받아(`npm pack @kfonts/maruburi@0.1.0 pretendard@1.3.9 @fontsource/cormorant-garamond`, 각 tgz를 `fonts/_kfonts_maruburi_0.1.0/` 식으로 풀기) `LOGO_FONTS=<fonts 폴더> python3 build_logo.py` (fonttools·brotli 필요).
- 아직 할 일: 상표 검색(KIPRIS 9·41류)으로 ‘셈페르/SEMPER’ 확인. 앱 스토어용 아이콘은 `app/icon-1024.png`.
