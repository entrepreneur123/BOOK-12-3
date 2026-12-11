# 네 세션이 함께 일하는 규칙 (2026-12-04 사용자 지시)

> 사용자 지시(12-04 저녁): “각각 데미안, 개츠비, 인간실격, 싯다르타 4개 세션으로 나눠서 기존의 내가 작업한 방식과 규격에 맞춰서 작업해줘. 피그마는 결제했어.”
> 추가 요청: ① 기기별로 확대할 때 엉뚱한 곳에 확대되지 않게 ② 일러스트가 바뀔 때 오류·깜빡임·매끄럽지 않은 전환이 없게, 훨씬 부드럽게 ③ 문단마다 알맞은 그림을 만들어 넣기(데미안처럼) ④ 다 하고 배포까지, 알맞은 클래식도.

먼저 `CLAUDE.md`, `PLAYBOOK.md`를 끝까지 읽는다. 이 문서는 그 위에 얹는 ‘함께 일하는 법’이다.

## 1. 누가 무엇을 맡나

| 세션 | 책 | 그림 접두어 | 자기 파일(혼자 고침) |
|---|---|---|---|
| 데미안 | `app/book-demian.js` | `dm` | `sources/demian-*.json`, `sources/ill/spec/dm*.json`, `app/img/dm*`, `app/img/b/dm*`, `app/img/cast/dm*` |
| 개츠비 | `app/book-gatsby.js` | `gb`(새 삽화), 예전 명화 `g*` | `sources/gatsby-*.json`, `sources/ill/spec/gb*.json`, `app/img/gb*`·`g*`, `app/img/b/` 같은 이름, `app/img/cast/gb*` |
| 싯다르타 | `app/book-siddhartha.js` | `sd` | `sources/siddhartha-*.json`, `sources/ill/spec/sd*.json`, `app/img/sd*`, `app/img/b/sd*`, `app/img/cast/sd*` |
| 인간 실격 | `app/book-ningen.js` | `nn` | `sources/ningen-*.json`, `sources/ill/spec/nn*.json`, `app/img/nn*`, `app/img/b/nn*`, `app/img/cast/nn*` |
| 신곡(12-06~) | `app/book-commedia.js` | `dc` | `sources/commedia-*.json`, `sources/ill/spec/dc*.json`, `sources/ill/samples/commedia/`, `app/img/dc*`, `app/img/b/dc*`, `app/img/cast/dc*` |
| 죄와 벌 1(12-06~) | `app/book-crime1.js` | `c1` | `sources/crime1-*.json`, `sources/ill/spec/c1*.json`, `app/img/c1*`, `app/img/b/c1*` + **두 권이 함께 쓰는 것**: `sources/crime-*.json`(화풍·인물 공통 기록), `sources/ill/samples/crime/`, `app/img/cast/cr*`(초상) |
| 죄와 벌 2(12-06~) | `app/book-crime2.js` | `c2` | `sources/crime2-*.json`, `sources/ill/spec/c2*.json`, `app/img/c2*`, `app/img/b/c2*` (화풍·초상은 1권 세션이 정한 것을 그대로 쓴다) |

- 새 책 세션(신곡·죄와 벌 1·2, 12-06~)은 `app/index.html`에 자기 `<script>` 한 줄만 더한다. 원문 언어 키 `q.it`·`q.ru`와 여러 권 책(`BOOK.vol={n,of,prev,next}`: 책 소개에 ‘전 2권 중 1권’, 마지막 장과 책을 덮으며에 ‘이어서 2권 읽기’)은 12-06에 미리 넣어 두었다. 화면이 더 필요하면 직접 고치지 말고 사용자 보고에 적는다.
- **`app/index.html`(리더·카메라·전환)은 데미안 세션만 고친다.** 사용자 요청 ①②(확대 위치·부드러운 전환)는 데미안 세션이 먼저 해서 푸시한다. 다른 세션은 화면 문제를 찾으면 고치지 말고 데미안 세션에 `send_message`로 알린다(무엇이, 어느 책 몇 장 몇 문단, 어느 기기에서, 스크린샷 경로 대신 말로).
- 함께 쓰는 도구(`scripts/*.py`, `sources/ill/tools/*.py`)를 고쳐야 하면, 다른 책을 깨뜨리지 않게 고치고(새 접두어를 받게 하는 식), 커밋 메시지에 적는다.
- 함께 쓰는 기록(`sources/music.json`, `sources/cast/portraits.json`, `sources/ill/prompts-v2.json`, `sources/ill/styles-v2.json`, `PLAYBOOK.md`, `CLAUDE.md`)은 **자기 책 항목만 더하거나 고친다.** 남의 항목을 지우지 않는다.

## 2. git

- 모두 같은 가지 `claude/intelligent-curie-pu0twe`에서 일한다.
- 푸시 전에 언제나 `git fetch origin claude/intelligent-curie-pu0twe && git merge --no-edit FETCH_HEAD`. 강제 푸시·리베이스 금지.
- 충돌이 나면:
  - 글꼴(`app/fonts/*`, `app/index.html`의 @font-face 조각): 아무 쪽이나 고른 뒤 `python3 scripts/subset_fonts.py`를 다시 돌려 커밋한다(네 책 글자를 모두 읽어 다시 만들므로 결과가 맞다).
  - JSON 기록: 양쪽 항목을 모두 살려 합친다.
  - 남의 책 파일: 그쪽(FETCH_HEAD) 것을 그대로 받는다.
- 커밋 끝 두 줄(작성자 표기)은 그 세션이 받은 안내를 따른다.

## 3. 배포 = 푸시 + `deploy_site.py`

- 사이트 https://oraedoen-munjang.pages.dev (Cloudflare 계정 `book`, 한국에서만 열림). **푸시만으로는 배포되지 않는다**(2026-12-04 밤에 바뀜: 저장소의 Cloudflare Git 연결이 설치 오류로 안 돼서 API 직접 배포로).
- 순서: 점검 통과 → 커밋 → `git fetch origin claude/intelligent-curie-pu0twe && git merge --no-edit FETCH_HEAD` → 푸시 → **`python3 scripts/deploy_site.py`**. 스크립트는 HEAD가 원격과 같고 `app/`·`site/`에 커밋 안 한 변경이 없을 때만 운영에 배포한다(남의 세션이 먼저 올린 것을 덮어 되돌리지 않게). 바뀐 파일만 올라간다.
- 운영 주소를 건드리지 않고 사이트에서 점검만 하려면 `--qa`(미리보기 주소에 배포; 미리보기도 한국에서만 열리므로 여기서는 451).
- 구조: `site/server.js`(나라 제한·보안 머리·파일 내주기, 이어받기 Range) + `site/api.js`(후기 API)를 이어 붙인 `_worker.js` 하나만 Pages에 올리고, `app/`의 파일은 D1 `oraedoen-munjang-files`(화면·책·그림·글꼴)·`oraedoen-munjang-music`(음악)에 내용 해시로 담는다. 무료 한도: D1은 하루 10만 행 쓰기·DB 하나 500MB, Pages 배포는 한 달 500번 → **장 하나를 끝낼 때마다처럼 묶어서** 배포한다. 옛 파일 조각은 가끔 `--prune`.
- 푸시·배포 전 점검(모두 통과해야 푸시):
  1. `python3 scripts/verify_quotes.py app/book-<id>.js` 불일치 0, 40쪽 이하, ⟪⟫ 짝.
  2. 본문·화면 글자를 바꿨으면 `python3 scripts/subset_fonts.py`.
  3. `python3 scripts/site_check.py` → 없는 파일 0(새 그림을 넣으면 `img/b/` 흐린 사본도: `scripts/scene_points.py`).
  4. Playwright로 네 기기(폰 iPhone 13, 패드 세로 820x1180, 패드 가로 1180x820, PC 1440x900)에서 자기 책 전 문단 훑기: 콘솔 오류 0, 그림 404 0, 문단마다 그림 자리 캡처를 눈으로 보고 얼굴·인물이 잘리거나 엉뚱한 곳을 확대하지 않는지.
- 점검 스크립트: `scripts/qa/walk.js <책> <phone|desk|ipad>`(전 장·전 문단 훑기, 콘솔 오류·그림 404), `scripts/qa/cam.js <책> <장> <출력 접두어>`(네 기기에서 문단마다 그림 자리 캡처), `scripts/qa/textbook.js index.html <책> <출력 접두어>`(그림 없는 책). `BASE=http://127.0.0.1:<포트>`로 주소를 준다.
- 로컬 미리보기는 `cd app && python3 -m http.server <포트>`(세션마다 다른 포트). 사이트는 한국에서만 열리므로 이 클라우드 환경에서 사이트 주소로 화면을 보면 451(지역 제한)이 정상이다.
- Cloudflare 작업이 필요하면(후기 API 등) 먼저 `curl -s https://api.cloudflare.com/client/v4/accounts`로 계정이 `book` 하나뿐인지 확인한다. gridclash가 보이면 아무것도 하지 않고 멈춘다.

## 4. 그림 생성(Figma)

- 사용자가 Figma를 결제했다(12-04). 그래도 네 세션이 같은 계정의 한도를 나눠 쓴다: 한도·속도 오류가 나면 반복 재시도하지 말고 몇 분 쉬었다가 이어 간다. 하루 한도가 다 차면 그날 것을 배포하고, 다음 날(00:00 UTC 재설정 뒤) 이어 간다(`send_later`로 자기 세션에 알림).
- 생성: `python3 sources/ill/tools/make_prompts.py <id>`가 완성 프롬프트 → `mcp__Figma__generate_image`(파일 `ZoajsXagGZSWyjl1vJJJrj`, 모델 `gpt-image-2.5-sunburst`, 1536x1024. Figma 도구를 처음 쓸 때 `create_session`부터) → 1280 너비 webp → `python3 scripts/oil_paint.py <in> <out>` → `python3 scripts/face_planes.py <yunet.onnx> <원본> <유화> <out>`. **화풍은 책마다 다르다(12-04 밤 바뀜, `CLAUDE.md` 5절 책별 컨셉)**: 책마다 견본 한 번 → 사용자 선택 → 고정. 그 뒤 실험 금지. **인물이 나오는 그림은 화풍이 정해진 뒤에도 인물 견본(주요 인물, 가까운·먼 장면 몇 장)을 원래 세션 session_01CHbyEsx2TR66D36BzXuQuq에 보내 사용자 확인을 받은 뒤에 대량으로 그린다(12-04 사용자 규칙).**
- 얼굴 모델: yunet `https://huggingface.co/opencv/face_detection_yunet/resolve/main/face_detection_yunet_2023mar.onnx`, 사람 자세 `https://huggingface.co/Xenova/yolov8s-pose/resolve/main/onnx/model.onnx`(스크래치패드에 받는다).
- 문단마다 그 문단에 있는 것만 그린다(없는 인물·사물·사건 금지). 그린 뒤 문단과 대조해 검수, 어긋나면 다시 그리거나 쓰지 않는다. 인물 고정 묘사는 글자 그대로 되풀이한다.
- 자살·약물 장면(인간 실격, 싯다르타 8장)은 방법이 보이지 않게 간접 장면으로.
- 명세 → `sources/ill/tools/build_ill.py <접두어> <책> <그림 폴더>` → `scripts/apply_ill.py`. 사람 자리(`scripts/people_points.py`)를 재서 `sources/<책>-people.json`에(얼굴을 덮지 않게).
- 그림을 넣으면 등장인물 초상도(`PLAYBOOK.md` 5절, `sources/cast/portraits.json`).
- 글 먼저 낸 책(싯다르타·인간 실격)은 그림이 들어가면 `banner`·`feature`·`art`·`artNote`·`cover.img`를 채운다(`CLAUDE.md` 4절).

## 5. 음악

- 저작권이 끝난 실제 연주 녹음만(Musopen String Quartet 등 archive.org `MusopenCollectionAsFlac`, Public Domain Mark 1.0). 신시사이저·AI 음악 금지. ElevenLabs 음악 생성 금지.
- 책의 시대와 원작에 근거해 고르고, 설명에 쓰는 사실(작곡 연도·헌정 등)은 출처로 확인한 것만.
- 처리: 앞뒤 무음 다듬기 → -20 LUFS(실피크 -1 dBTP 이하) → AAC 128k `.mp4`(faststart). `ffmpeg ebur128=peak=true`로 재고 원본 md5를 기록(`sources/music.json`).
- 이미 있는 곡 id와 겹치지 않게 이름을 정한다. 다른 책과 같은 곡을 써도 된다(파일은 하나).

## 6. 끝나면

- `PLAYBOOK.md` 10절 책별 현황에 자기 책 줄을 고친다.
- 사용자에게 한국어로 보고: 그린 장수, 넣은 곡, 고친 점, 남은 점, 기기별 점검 결과. 사용자는 사이트를 한국에서 열어 확인한다.

## 7. 세 권씩 세 세션 (2026-12-11~, 민음사 세계문학전집)

> 사용자(12-11): “3권별로 작업할 때는 세션 3개 만들고, 다 했으면 지우고 다시 3개 다음 거 파서 해.” “한 번 작업할 때 동시에 3권씩 다 끝내고 배포 후에 다음 3권 … 무한히.” “책 양이 많다고 대충 검수하거나 내용이 이상하면 안 돼.”

- **조율 세션**(session_01CHbyErNmgenJn9ugKbneQu)이 세 권을 고르고 책마다 세션 하나를 만든다. 조율 세션만 `app/index.html`(화면·리더·음악), 함께 쓰는 도구의 큰 변경, `CLAUDE.md`·`PLAYBOOK.md`의 공통 절을 고친다(1절의 ‘데미안 세션만’ 규칙을 이어받음). 기존 7권의 초반 보강(PLAYBOOK 11절 ⑬)도 조율 세션이 한다.
- **책 세션**은 1절 표처럼 자기 접두어의 파일만 고친다: `app/book-<id>.js`, `sources/<id>-*.json`, `sources/ill/spec/<접두어>*.json`, `sources/ill/samples/<id>/`, `app/img/<접두어>*`·`app/img/b/<접두어>*`·`app/img/cast/<접두어>*`, `scripts/medium_<id>.py`. `app/index.html`에는 자기 `<script>` 한 줄만. 함께 쓰는 기록(`sources/music.json`, `sources/cast/portraits.json`, `styles-v2.json`, PLAYBOOK 10절 현황표, CLAUDE.md 3절 저작권 줄)은 자기 항목만 더한다.
- 화면 문제는 고치지 말고 조율 세션에 `send_message`로 알린다(책·장·문단·기기·무엇이).
- 순서: PLAYBOOK 9절(새 책 만드는 순서) + 11절 ⑬(새 분량 40~48쪽, 앞쪽을 천천히). 글은 책 세션 안에서 쓴 사람과 다른 검수자(하위 작업자)가 원전과 대조한다. 화풍은 견본 두 갈래 → 원화와 비교 → 세션이 스스로 골라 고정.
- Figma 하루 한도(약 76장, 00:00 UTC 재설정)를 세 세션이 나눠 쓴다. 한도·속도 오류가 나면 되풀이하지 말고, 그날 것까지 점검·배포한 뒤 `send_later`로 재설정 뒤(00:10 UTC)에 자기 세션을 깨워 이어 간다. 그림이 다 들어가기 전에 글을 먼저 배포해도 된다(글 먼저 내는 책).
- git·배포는 2·3절 그대로(가지 `claude/intelligent-curie-pu0twe`, 푸시 전 fetch+merge, 강제 푸시 금지, `deploy_site.py`).
- 다 끝나면(글·그림·초상·음악·네 기기 점검·배포·현황표) 조율 세션에 `send_message`로 한국어 요약(쪽수·인용 수·그림 수·곡·남은 점)을 보낸다. 조율 세션이 확인한 뒤 그 세션을 보관(archive)하고 다음 책 세션을 만든다.
