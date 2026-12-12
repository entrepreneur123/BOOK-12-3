/* 『너새니얼 호손 단편선』 원고 데이터 — 한 책 = 한 파일.
   ⟦한국어|원문⟧ : 호손의 영어 원문을 직접 옮긴 문장. 「젊은 굿맨 브라운」·「반점」·「라파치니의 딸」은 Project Gutenberg #512
                  (『Mosses from an Old Manse』), 「웨이크필드」·「목사의 검은 베일」은 Project Gutenberg #508(『Twice-Told Tales』).
                  scripts/verify_quotes.py가 sourceUrls 두 원전을 이어 붙여 대조.
   표시 없는 문장 : 원작 장면을 줄여 다시 쓴 부분(원작에 없는 사건·대사는 넣지 않음). 숲속의 일이 꿈이었는지 등 원작이 열어 둔 것은 열어 둔다.
   ⟪…⟫ 핵심 문장, ⟪!…⟫ 반전 문장. note : 「지금, 나에게」 — 편집자가 쓴 현대인을 위한 해설(호손의 말이 아님).
   qAt : 인용 카드가 들어갈 문단 위치. 1~3장 「젊은 굿맨 브라운」, 4~5장 「웨이크필드」, 6~7장 「목사의 검은 베일」, 8~9장 「반점」, 10~12장 「라파치니의 딸」.
   글 먼저 내는 책: 그림 명세는 sources/ill/spec/nh01~12.json(그림은 그림 세션이 그린다). */
window.BOOK = {
 "id": "hawthorne",
 "title": "너새니얼 호손 단편선",
 "sub": "숲길에서 잃은 믿음, 얼굴을 가린 목사, 지우려던 작은 손 자국",
 "author": "너새니얼 호손",
 "authorShort": "호손",
 "authorEn": "Nathaniel Hawthorne",
 "titleEn": "Selected Tales of Nathaniel Hawthorne",
 "year": 1835,
 "lang": "en",
 "langName": "영어",
 "tag": "고전 소설 · 미국 · 1835",
 "source": "Nathaniel Hawthorne, 『Mosses from an Old Manse』(1846), Project Gutenberg #512 · 『Twice-Told Tales』, Project Gutenberg #508",
 "sourceUrl": "https://gutenberg.pglaf.org/cache/epub/512/pg512.txt",
 "sourceUrls": [
  "https://gutenberg.pglaf.org/cache/epub/512/pg512.txt",
  "https://gutenberg.pglaf.org/cache/epub/508/pg508.txt"
 ],
 "intro": [
  "해 질 녘, 결혼한 지 석 달 된 청년 굿맨 브라운이 분홍 리본을 단 아내 페이스를 두고 숲길로 들어섭니다. 오늘 하룻밤만 다녀오면 평생 아내 곁에서 착하게 살겠다고 다짐하면서요. 그 숲에서 그는 마을에서 가장 존경받던 얼굴들을 만나게 됩니다.",
  "너새니얼 호손은 1804년 매사추세츠주 세일럼에서 태어났습니다. 그의 고조부 존 호손은 1692년 세일럼 마녀재판 때 고발된 사람들을 심문한 판사였습니다. 호손은 조상들이 살던 청교도 뉴잉글랜드를 여러 작품의 무대로 삼았고, 사람의 마음속 어둠을 우화 같은 짧은 이야기에 담았습니다.",
  "민음사 세계문학전집 『너새니얼 호손 단편선』에는 열두 편이 실려 있습니다. 이 판은 그 가운데 다섯 편을 골라 열두 장으로 옮겼습니다(이 책의 선정): 「젊은 굿맨 브라운」, 「웨이크필드」, 「목사의 검은 베일」, 「반점」, 「라파치니의 딸」. 처음 읽는 분이 무대에 익숙해지도록 첫 작품을 가장 천천히 따라갔고, 장 머리의 작은 글씨에 어느 작품인지 적어 두었습니다. 원문을 옮긴 문장은 설정(Aa)의 「영어 원문 함께 보기」로 원문과 나란히 볼 수 있습니다."
 ],
 "take": [
  [
   "리본 한 가닥의 판결",
   "숲에서 분홍 리본 하나를 움켜쥔 브라운은 “세상에 선은 없다”고 외쳤고, 그 밤 뒤로 평생 누구도 믿지 못했다."
  ],
  [
   "옆 거리라는 다른 세계",
   "웨이크필드는 집에서 한 거리 떨어진 셋방에서 스무 해를 보냈다. 잠깐 비켜선 자리는 금세 메워졌다."
  ],
  [
   "지우려던 작은 손",
   "에일머는 아내 뺨의 작은 손 자국을 끝내 지웠고, 마지막 진홍빛이 사라지는 순간 아내를 잃었다."
  ]
 ],
 "cover": {
  "c": "#2c302b",
  "o": "Twice-Told Tales · Mosses from an Old Manse",
  "q": {
   "ko": "둘러보니, 보라! 얼굴마다 검은 베일이 있구려!",
   "en": "I look around me, and, lo! on every visage a Black Veil!",
   "who": "후퍼 목사 · 「목사의 검은 베일」"
  }
 },
 "ch": [
  {
   "t": "뱀을 닮은 지팡이",
   "sub": "「젊은 굿맨 브라운」에서",
   "when": "「젊은 굿맨 브라운」 · 17세기 말 어느 해 질 녘 · 세일럼 마을과 숲길",
   "brk": [
    2
   ],
   "p": [
    "해 질 녘, 젊은 굿맨 브라운이 세일럼 마을의 거리로 나섰다. 문지방을 넘고서 그는 다시 고개를 들이밀어 젊은 아내와 작별의 입맞춤을 나누었다. 아내의 이름은 페이스, 곧 ‘믿음’이었는데 이름이 사람과 꼭 어울렸다. 페이스도 예쁜 머리를 거리로 내밀었고, 바람이 모자에 달린 분홍 리본을 가지고 놀았다. 페이스는 남편의 귀에 입술을 대고 나직하고도 조금 슬프게 속삭였다. “여보, 제발 길 떠나는 건 해 뜰 때로 미루고 오늘 밤은 집에서 주무세요. ⟦혼자 있는 여자는 온갖 꿈과 생각에 시달리다가 가끔은 제가 저를 무서워하게 돼요.|A lone woman is troubled with such dreams and such thoughts that she’s afeard of herself sometimes.⟧ 한 해의 그 많은 밤 가운데 오늘 밤만은 곁에 있어 줘요.” 브라운이 대답했다. “나의 사랑, 나의 페이스, 한 해의 그 많은 밤 가운데 바로 오늘 밤만은 당신을 떠나 있어야 하오. ⟦아니, 내 어여쁜 아내여, 벌써 나를 의심하는 거요? 결혼한 지 겨우 석 달인데?”|What, my sweet, pretty wife, dost thou doubt me already, and we but three months married?⟧",
    "“그럼 하느님의 축복이 있기를! 돌아오실 때 모든 게 무사하기를.” 분홍 리본의 페이스가 빌자 브라운은 “아멘!” 하고 외치고는, 기도를 드리고 어두워지면 곧 잠자리에 들라고, 그러면 아무 탈도 없을 거라고 일렀다. 그렇게 둘은 헤어졌다. 예배당 모퉁이를 돌기 직전에 돌아보니 페이스의 머리가 아직도 그를 내다보고 있었다. 분홍 리본을 달았는데도 얼굴은 서글퍼 보였다. 브라운은 가슴이 찔렸다. “가엾은 페이스! 이런 볼일로 아내를 두고 가다니, 나는 얼마나 못된 놈인가! 꿈 이야기까지 하더군. 오늘 밤 무슨 일을 하게 될지 꿈이 일러 주기라도 한 듯 얼굴에 근심이 서려 있었어. 아니야, 그런 생각을 하면 페이스는 죽고 말 거야. ⟦그래, 페이스는 이 땅의 복된 천사야. 오늘 하룻밤만 지나면 그 치맛자락에 매달려 천국까지 따라가겠어.”|Well, she’s a blessed angel on earth; and after this one night I’ll cling to her skirts and follow her to heaven.⟧ ⟪⟦앞날을 두고 이렇게 훌륭한 결심을 하고 나자, 굿맨 브라운은 지금의 악한 목적을 향해 걸음을 더 서둘러도 된다고 여겼다.|With this excellent resolve for the future, Goodman Brown felt himself justified in making more haste on his present evil purpose.⟧⟫",
    "그가 들어선 길은 음울했다. 숲에서 가장 어두운 나무들이 좁은 오솔길이 기어 지나갈 만큼만 겨우 비켜섰다가 뒤에서 곧바로 닫혀 버렸다. ⟦이런 고독에는 묘한 데가 있다. 길손은 수많은 나무줄기와 머리 위 빽빽한 가지 뒤에 누가 숨어 있는지 알 수 없으니, 외로운 발걸음으로 걸으면서도 보이지 않는 무리 사이를 지나고 있는지 모른다.|there is this peculiarity in such a solitude, that the traveller knows not who may be concealed by the innumerable trunks and the thick boughs overhead; so that with lonely footsteps he may yet be passing through an unseen multitude.⟧ “나무마다 그 뒤에 악마 같은 인디언이 숨어 있을지도 몰라.” 브라운은 혼잣말을 하고는 겁먹은 눈으로 뒤를 돌아보며 덧붙였다. ⟦“악마가 몸소 바로 내 곁에 와 있다면 어쩌지!”|“What if the devil himself should be at my very elbow!”⟧ 고개를 돌린 채 길굽이를 지나 다시 앞을 보니, 늙은 나무 밑동에 점잖고 단정한 차림의 사내가 앉아 있었다. 사내는 브라운이 다가오자 일어나 나란히 걸었다. “늦었군, 굿맨 브라운. 내가 보스턴을 지날 때 올드 사우스 교회 시계가 울리고 있었는데, 그게 벌써 족히 15분 전일세.” “페이스가 잠깐 붙잡는 바람에.” 젊은이의 목소리가 떨렸다. 동행이 불쑥 나타나서였지만, 아주 뜻밖의 만남은 아니었다.",
    "숲은 이제 짙은 어스름에 잠겼다. 어렴풋이 보기에 그 길손은 쉰 살쯤으로 브라운과 같은 신분인 듯했다. 생김새보다는 표정이 더 닮았지만 아버지와 아들로 보일 만했다. 옷차림도 몸가짐도 젊은이만큼 소박했는데, 그런데도 세상을 아는 사람의 기운이 있어서 볼일만 있다면 총독의 식탁에서도 윌리엄 왕의 궁정에서도 주눅 들지 않을 것 같았다. 눈에 띄는 것은 지팡이 하나뿐이었다. ⟦지팡이는 커다란 검은 뱀을 닮았는데, 어찌나 묘하게 깎였는지 살아 있는 뱀처럼 몸을 비틀고 꿈틀거리는 듯이 보일 정도였다.|which bore the likeness of a great black snake, so curiously wrought that it might almost be seen to twist and wriggle itself like a living serpent.⟧ 물론 흐릿한 빛이 거든 눈속임이었을 것이다. “자, 굿맨 브라운, 길을 막 나선 사람치고는 걸음이 너무 굼뜨군. 벌써 지쳤으면 내 지팡이를 짚게.” 길손이 말했다.",
    "브라운은 느린 걸음을 아예 멈추었다. “여기서 당신을 만났으니 약속은 지킨 셈이오. 이제 온 데로 돌아가겠소. 당신이 아는 그 일이 아무래도 꺼림칙하오.” 뱀 지팡이의 길손은 혼자 웃으며, 그래도 이야기하며 걸어 보자고, 설득하지 못하면 돌아가도 좋다고 했다. “너무 멀리 왔소! 너무 멀리!” 브라운은 저도 모르게 다시 걸으며 외쳤다. “우리 아버지도, 할아버지도 그런 볼일로 숲에 들어간 적이 없소. 순교자들의 시대부터 우리는 정직하고 선량한 기독교인이었소. 그런데 브라운 집안에서 처음으로 이 길에 들어서서…….” 길손이 말끝을 받았다. “이런 패거리와 어울린다, 그 말이지? 나는 청교도 어느 집안 못지않게 자네 집안을 잘 아네. ⟦치안관이던 자네 할아버지가 세일럼 거리에서 퀘이커 여자를 호되게 채찍질할 때 내가 거들었고,|I helped your grandfather, the constable, when he lashed the Quaker woman so smartly through the streets of Salem;⟧ ⟦필립 왕 전쟁 때 자네 아버지에게 인디언 마을에 불을 지를 송진 관솔을 내 집 화롯불에 붙여 가져다준 것도 나였네.|and it was I that brought your father a pitch-pine knot, kindled at my own hearth, to set fire to an Indian village, in King Philip’s war.⟧ 둘 다 내 좋은 친구였지.”",
    "브라운은 두 분이 그런 이야기를 한 번도 하지 않은 게 이상하다고 했다가, 그런 소문이 돌았다면 뉴잉글랜드에서 쫓겨났을 테니 이상할 것도 없다고 고쳐 말했다. 우리는 기도하는 백성이라 그런 악을 용납하지 않는다고. 길손은 태연했다. “나는 뉴잉글랜드에 아는 사람이 아주 많네. ⟦여러 교회의 집사들이 나와 함께 성찬식 포도주를 마셨고,|The deacons of many a church have drunk the communion wine with me;⟧ 여러 고을의 행정위원들이 나를 의장으로 모시지. 총독과 나도……. 아니, 이건 나랏일의 비밀일세.” 브라운은 놀라 눈을 크게 떴다. “총독이야 나 같은 농사꾼과 상관없다 쳐도, 이 길을 계속 간다면 세일럼 마을의 그 선량한 노인, 우리 목사님의 눈을 어떻게 마주 보겠소?” 길손이 웃음을 터뜨리며 몸을 흔들자 뱀 같은 지팡이도 따라 꿈틀거리는 듯했다. 부아가 난 브라운이 말했다. ⟦“내 아내 페이스가 있소. 그 사람의 여린 가슴이 무너질 거요. 차라리 내 가슴이 무너지는 편이 낫지.”|there is my wife, Faith. It would break her dear little heart; and I’d rather break my own.⟧ “그렇다면야 자네 갈 길을 가게. 우리 앞에서 절뚝이며 가는 저런 노파 스물을 준대도 페이스가 해를 입는 건 바라지 않네.”",
    "길손이 지팡이로 가리킨 길 앞쪽에 한 여자가 있었다. 어린 브라운에게 교리 문답을 가르쳤고 지금도 목사와 함께 그의 신앙을 이끌어 주는 노부인, 구디 클로이스였다. 누구와 어디 가느냐는 물음을 피하려고 브라운은 숲으로 비켜섰다. 길손은 혼자 길을 따라가 지팡이를 내밀어 뱀 꼬리 같은 끝으로 그 주름진 목을 건드렸다. “악마다!” 노부인이 비명을 질렀다. ⟪!⟦“그럼 구디 클로이스가 옛 친구를 알아보는 게로군?”|“Then Goody Cloyse knows her old friend?”⟧⟫ 노부인은 나리가 제 옛 벗, 곧 지금 저 철부지 브라운의 할아버지인 굿맨 브라운과 꼭 닮은 모습이라며 반기고는, 아직 목매달리지 않은 마녀 구디 코리가 빗자루를 훔쳐 갔다고 투덜거렸다. 들미나리와 양지꽃과 투구꽃 즙을 온몸에 발라 두었는데 말이다. ⟦“고운 밀가루와 갓난아기의 기름을 섞어서 말이지.”|“Mingled with fine wheat and the fat of a new-born babe,”⟧ 늙은 굿맨 브라운의 모습을 한 이가 말했다. 노부인은 깔깔 웃으며, 오늘 밤 멋진 젊은이 하나가 교우로 받아들여진다니 걸어서라도 모임에 가겠다고 했다. 길손이 그 발치에 지팡이를 던졌다. 놀라 눈을 치떴던 브라운이 다시 내려다보니 노부인도 뱀 지팡이도 없고 길손만 태연히 기다리고 있었다. ⟪⟦“그 할머니가 내게 교리 문답을 가르쳤는데.”|“That old woman taught me my catechism,”⟧⟫ 젊은이가 말했다. 이 짧은 말에 온 세상만 한 뜻이 담겨 있었다."
   ],
   "q": {
    "ko": "외로운 발걸음으로 걸으면서도 보이지 않는 무리 사이를 지나고 있는지 모른다.",
    "en": "with lonely footsteps he may yet be passing through an unseen multitude.",
    "who": "「젊은 굿맨 브라운」"
   },
   "qAt": 2,
   "note": "브라운은 ‘오늘 하룻밤만’ 지나면 평생 아내를 따라 천국에 가겠다고 다짐하고서 오히려 걸음을 서두른다. 훗날의 착한 결심이 지금의 잘못을 허락하는 증서로 쓰이는 순간이다. 내일부터 달라지겠다는 다짐을 한 뒤, 오늘 밤 내 걸음이 느려졌는지 빨라졌는지를 보면 그 다짐의 쓰임새가 드러난다."
  },
  {
   "t": "떨어진 분홍 리본",
   "sub": "「젊은 굿맨 브라운」에서",
   "when": "「젊은 굿맨 브라운」 · 그날 밤 · 숲속 길",
   "prev": "해 질 녘 아내 페이스를 두고 숲에 든 브라운은 뱀 지팡이의 길손과 걷다가, 어릴 적 교리 선생 구디 클로이스가 그 길손을 옛 친구로 반기는 것을 보았다.",
   "p": [
    "두 사람은 계속 걸었다. 나이 든 길손은 서둘러 이 길을 끝까지 가라고 타일렀는데, 말이 어찌나 그럴듯한지 그 이치가 길손의 입에서 나온다기보다 듣는 사람의 가슴속에서 저절로 솟아나는 것 같았다. 걸으면서 길손은 지팡이로 삼으려고 단풍나무 가지 하나를 꺾어, 저녁 이슬에 젖은 잔가지들을 훑어 냈다. ⟦손가락이 닿는 순간 잔가지들은 한 주일 내내 볕을 쬔 것처럼 기이하게 시들어 말라 버렸다.|The moment his fingers touched them they became strangely withered and dried up as with a week’s sunshine.⟧ 그러다 어둑한 길 우묵한 곳에서 브라운이 그루터기에 주저앉아 더는 못 가겠다고 버텼다. “마음을 정했소. 이 볼일로는 한 걸음도 더 가지 않겠소. ⟦천국에 가는 줄 알았던 비참한 노파가 악마에게 가기로 했다 칩시다. 그게 내가 사랑하는 페이스를 버리고 그 뒤를 따라갈 이유가 되오?”|What if a wretched old woman do choose to go to the devil when I thought she was going to heaven: is that any reason why I should quit my dear Faith and go after her?⟧ ⟦“곧 생각이 달라질 걸세.”|“You will think better of this by and by,”⟧ 길손은 침착하게 말했다. 여기 앉아 쉬다가 다시 움직이고 싶으면 이 지팡이를 짚으라며 단풍나무 막대기를 던져 주고는, 짙어 가는 어둠 속으로 사라지듯 금세 보이지 않게 되었다.",
    "젊은이는 길가에 잠시 앉아 스스로를 크게 칭찬했다. 내일 아침 산책하는 목사님을 떳떳한 양심으로 만날 수 있고, 목사와 함께 그의 신앙을 이끌어 온 노인 구킨 집사의 눈길도 피하지 않아도 되리라. 악하게 보낼 뻔한 오늘 밤은 페이스의 품에서 깨끗하고 달콤하게 잠들 수 있으리라. 이런 흐뭇하고 갸륵한 생각에 잠겨 있는데 길을 따라 말발굽 소리가 다가왔다. 다행히 돌아서기는 했어도 자신을 여기까지 데려온 죄스러운 목적을 알고 있었기에, 브라운은 숲 가장자리에 몸을 숨기는 게 낫겠다고 여겼다. 근엄한 늙은 목소리 둘이 차분히 이야기를 나누며 다가왔다. 소리는 숨은 자리에서 몇 걸음 떨어지지 않은 길을 지나는 것 같았는데, 그곳이 유난히 어두웠던 탓인지 사람도 말도 보이지 않았다. 브라운은 웅크렸다가 발끝으로 섰다가 하며 나뭇가지를 헤치고 머리를 내밀었지만 그림자 하나 보이지 않았다. 그래서 더 애가 탔다. 그럴 리야 없겠지만, 그 목소리들은 맹세라도 할 수 있을 만큼 목사와 구킨 집사의 목소리 같았다. 안수식이나 교회 회의에 갈 때 늘 그러듯 느긋하게 말을 모는 목소리였다.",
    "“목사님, 둘 중 하나라면” 하고 집사 같은 목소리가 말했다. ⟦“저는 오늘 밤 모임보다 차라리 안수식 만찬을 놓치겠습니다.|I had rather miss an ordination dinner than to-night’s meeting.⟧ 코네티컷과 로드아일랜드에서도 우리 사람들이 온다더군요. 인디언 주술사도 몇 온답니다. 제 나름으로 악마의 재주를 우리 가운데 누구 못지않게 아는 자들이지요. ⟦게다가 어여쁜 젊은 여자 하나를 교우로 받아들인다고 합니다.”|Moreover, there is a goodly young woman to be taken into communion.⟧ “좋소, 구킨 집사!” 목사의 근엄한 늙은 목소리가 대답했다. ⟦“서두릅시다. 늦겠소. 알다시피 내가 그 자리에 닿기 전엔 아무것도 할 수 없으니.”|Spur up, or we shall be late. Nothing can be done, you know, until I get on the ground.⟧ 말발굽이 다시 덜거덕거렸고, 빈 허공에서 기이하게 이야기를 나누는 목소리들은 숲속으로 멀어져 갔다. ⟦교회가 한 번도 세워진 적 없고 홀로 기도한 기독교인조차 없던 곳이었다.|where no church had ever been gathered or solitary Christian prayed.⟧ 그렇다면 이 거룩한 사람들은 이교의 황야 깊숙이 어디로 가는 것인가? 브라운은 마음이 무겁게 병들어 쓰러질 것 같아 나무를 붙잡았다. 정말 머리 위에 하늘이 있기나 한지 의심하며 올려다보았다. 그래도 푸른 하늘이 둥글게 펼쳐져 있었고, 그 안에서 별들이 밝아 오고 있었다. ⟦“위에는 하늘이, 아래에는 페이스가 있으니, 나는 그래도 악마에게 굳게 맞서겠다!”|“With heaven above and Faith below, I will yet stand firm against the devil!”⟧",
    "브라운이 아직 하늘을 올려다보며 기도하려고 두 손을 들었을 때, 바람 한 점 없는데도 구름 한 덩이가 하늘 꼭대기를 가로질러 밝아 오던 별들을 가렸다. 그 검은 구름 깊은 데서 웅성거리는 목소리들이 흘러나왔다. 한순간 브라운은 성찬 식탁에서 만난 이들, 선술집에서 떠들던 이들, 신앙이 깊든 아니든 제 마을 사람들의 말투를 알아들었다고 생각했다. 다음 순간에는 바람도 없이 속삭이는 오래된 숲의 소리만 들은 것 같았다. 그러다 세일럼 마을의 햇살 아래서 날마다 듣던 그 익숙한 목소리들이 더 크게 밀려왔다. ⟦그 가운데 한 젊은 여자의 목소리가 있었다. 비탄에 젖어 있으면서도 그 슬픔은 어딘가 미심쩍었고, 무언가를 간청하고 있었는데, 어쩌면 그것을 얻으면 오히려 슬퍼할지도 몰랐다.|There was one voice of a young woman, uttering lamentations, yet with an uncertain sorrow, and entreating for some favor, which, perhaps, it would grieve her to obtain;⟧ 보이지 않는 무리는 성도와 죄인 할 것 없이 모두 여자를 앞으로 부추기는 듯했다. “페이스!” 브라운이 괴로움과 절망에 차서 외쳤다. 숲의 메아리가 “페이스! 페이스!” 하고 그를 조롱했다. 길 잃은 가엾은 자들이 페이스를 찾아 황야를 헤매기라도 하는 것처럼.",
    "슬픔과 분노와 공포의 외침이 아직 밤을 찢고 있을 때, 불행한 남편은 숨을 죽이고 대답을 기다렸다. 비명이 하나 들리더니 곧 더 큰 웅성거림에 묻혔고, 그 소리는 먼 웃음소리로 잦아들었다. 검은 구름이 쓸려 가자 브라운의 머리 위에는 맑고 고요한 하늘만 남았다. ⟪!⟦그런데 무언가가 하늘하늘 내려와 나뭇가지에 걸렸다. 젊은이가 그것을 움켜쥐고 보니, 분홍 리본이었다.|But something fluttered lightly down through the air and caught on the branch of a tree. The young man seized it, and beheld a pink ribbon.⟧⟫ 넋을 잃은 한순간이 지나고 그가 외쳤다. ⟪⟦“나의 페이스가 사라졌다!”|“My Faith is gone!”⟧ ⟦“세상에 선은 없다. 죄란 이름뿐이다. 오라, 악마여. 이 세상은 너에게 주어졌으니.”|There is no good on earth; and sin is but a name. Come, devil; for to thee is this world given.⟧⟫",
    "절망으로 미쳐 버린 브라운은 길고 크게 웃으며 지팡이를 움켜쥐고 다시 길을 나섰다. 걷거나 뛴다기보다 숲길 위를 날아가는 것 같았다. 길은 점점 거칠고 음산하고 흐릿해지더니 끝내 사라졌다. 그래도 그는 사람을 악으로 이끄는 본능에 끌려 어두운 황야 한가운데로 내달렸다. 숲 전체가 무서운 소리로 가득했다. 나무가 삐걱이고 짐승이 울부짖고 인디언이 고함쳤다. 바람은 먼 교회 종처럼 울리다가, 온 자연이 그를 비웃듯 주위에서 크게 포효했다. ⟦그러나 그 장면에서 가장 무서운 것은 그 자신이었고, 그는 다른 무서운 것들 앞에서 움츠러들지 않았다.|But he was himself the chief horror of the scene, and shrank not from its other horrors.⟧ 바람이 비웃자 브라운도 “하! 하! 하!” 고함치며 맞섰다. ⟦“마녀도 오라, 마법사도 오라, 인디언 주술사도 오라, 악마도 몸소 오라. 여기 굿맨 브라운이 간다.|Come witch, come wizard, come Indian powwow, come devil himself, and here comes Goodman Brown.⟧ 그가 너희를 무서워하는 만큼 너희도 그를 무서워하는 게 좋을걸.” 검은 소나무 사이를 날 듯 달리며 그는 미친 몸짓으로 지팡이를 휘둘렀고, 끔찍한 신성모독을 쏟아 내다가 숲의 메아리가 모두 악마처럼 따라 웃을 만큼 웃어 젖혔다. ⟪⟦악마도 제 모습으로 있을 때는, 사람의 가슴속에서 날뛸 때보다 덜 흉측하다.|The fiend in his own shape is less hideous than when he rages in the breast of man.⟧⟫",
    "그렇게 달리던 브라운의 눈앞에, 나무들 사이로 붉은 빛이 아른거렸다. 개간지에서 베어 낸 나무줄기와 가지에 불을 질러 한밤중 하늘로 불길을 치솟게 할 때와 같은 빛이었다. 그를 몰아대던 폭풍이 잠시 잦아들자, 멀리서 많은 목소리가 엄숙하게 부르는 찬송 같은 소리가 굴러왔다. 아는 곡조였다. 마을 예배당 성가대가 늘 부르던 노래였다. 한 절이 무겁게 잦아들자 이번에는 사람의 목소리가 아니라 어둠에 잠긴 황야의 온갖 소리가 무시무시한 화음으로 후렴을 이었다. 브라운이 소리쳤지만 그 외침은 황야의 외침과 하나가 되어 제 귀에도 들리지 않았다."
   ],
   "q": {
    "ko": "그 장면에서 가장 무서운 것은 그 자신이었다.",
    "en": "he was himself the chief horror of the scene",
    "who": "「젊은 굿맨 브라운」"
   },
   "qAt": 5,
   "note": "나뭇가지에 리본 하나가 걸리자 브라운은 곧장 ‘세상에 선은 없다’고 외친다. 그가 페이스에 대해 실제로 확인한 것은 구름 속 목소리와 리본 한 가닥뿐인데, 판결은 세상 전체로 번진다. 믿던 사람에게 실망한 날, 내 결론이 손에 쥔 증거보다 얼마나 멀리 나갔는지 재는 일. 브라운이 끝내 하지 못한 일이 바로 그것이었다."
  },
  {
   "t": "불타는 바위",
   "sub": "「젊은 굿맨 브라운」에서",
   "when": "「젊은 굿맨 브라운」 · 그날 밤, 이튿날 아침과 그 뒤의 긴 세월 · 숲속 빈터와 세일럼 마을",
   "prev": "목사와 구킨 집사까지 숲속 모임에 간다는 것을 엿들은 브라운은 아내의 분홍 리본을 발견하고 절망해 미친 듯 달리다, 숲 너머 붉은 불빛과 찬송 소리를 만났다.",
   "brk": [
    5
   ],
   "p": [
    "노래가 멎은 틈에 브라운은 빛이 눈에 가득 들 때까지 살금살금 다가갔다. 어두운 숲의 벽에 둘러싸인 빈터 끝에 제단인지 설교단인지 거칠게나마 닮은 바위가 솟아 있었다. ⟦그 둘레에서 소나무 네 그루가 불타고 있었다. 꼭대기만 불길에 휩싸이고 줄기는 멀쩡해서, 저녁 예배의 촛불 같았다.|surrounded by four blazing pines, their tops aflame, their stems untouched, like candles at an evening meeting.⟧ 바위 꼭대기를 뒤덮은 잎사귀들도 온통 불이 붙어 밤하늘로 높이 타오르며 빈터 전체를 어른어른 비추었다. 늘어진 잔가지 하나하나가 불타고 있었다. 붉은 빛이 솟았다 잦아들 때마다 수많은 회중이 빛 속에 드러났다가 그림자 속으로 사라지고, 다시 어둠에서 자라나듯 나타났다.",
    "검은 옷을 입은 엄숙한 무리였다. 어둠과 광채 사이에서 흔들리는 얼굴들 가운데에는 이튿날 식민지 의회 자리에 앉을 얼굴들이 있었고, 안식일마다 이 땅의 가장 거룩한 설교단에서 경건하게 하늘을 우러르던 얼굴들도 있었다. 총독 부인이 와 있었다고 말하는 이들도 있다. 어머니에게 들킬까 떠는 어린 처녀들도 있었다. 빛에 눈이 어지러웠던 게 아니라면, 브라운은 거룩하기로 이름난 세일럼 마을 교인 스무 명쯤을 알아보았다. 구킨 집사도 와서 존경하는 목사의 옷자락 곁에서 기다리고 있었다. 그런데 이 근엄하고 경건한 사람들과 허물없이 섞여, 방탕한 남자들과 행실이 더러운 여자들, 끔찍한 범죄를 저질렀다고 의심받는 자들이 있었다. ⟦선한 사람들이 악한 자들을 피하지 않고, 죄인들도 성도들 앞에서 부끄러워하지 않으니 기이한 일이었다.|It was strange to see that the good shrank not from the wicked, nor were the sinners abashed by the saints.⟧ ⟦“그런데 페이스는 어디 있지?”|“But where is Faith?”⟧ 브라운은 생각했다. 가슴에 희망이 들자 그는 몸이 떨렸다.",
    "찬송이 또 한 절 울렸다. 경건한 이들이 좋아하는 느리고 구슬픈 가락에, 인간이 떠올릴 수 있는 온갖 죄를 말하고 그보다 더한 것을 어렴풋이 비치는 가사가 붙어 있었다. 마지막 소리와 함께 불타는 소나무 네 그루가 더 높이 불길을 올렸고, 바위 위의 불이 붉게 뻗어 아치를 이루더니 그 아래 한 형상이 나타났다. ⟦외람되게 말하자면, 그 형상은 옷차림으로도 몸가짐으로도 뉴잉글랜드 교회의 근엄한 목사와 적잖이 닮아 있었다.|With reverence be it spoken, the figure bore no slight similitude, both in garb and manner, to some grave divine of the New England churches.⟧ ⟦“개종자들을 데려오라!”|“Bring forth the converts!”⟧ 그 말에 브라운은 나무 그늘에서 걸어 나왔다. 제 마음속 악한 것들이 그들과 통해서, 그는 그 무리에게 역겨운 형제애를 느꼈다. 죽은 아버지의 모습이 연기 속에서 내려다보며 손짓하는 것 같았고, 절망에 흐린 얼굴의 한 여자는 물러나라고 손을 내저었다. 어머니였을까? 그러나 브라운은 한 걸음도 물러설 수 없었다. 목사와 구킨 집사가 양팔을 붙들고 불타는 바위로 데려갔다. 베일을 쓴 가냘픈 여자도 그리로 이끌려 왔다. 교리 선생 구디 클로이스와, 지옥의 여왕이 되리라는 악마의 약속을 받은 마사 캐리어가 양쪽에서 그 여자를 이끌었다.",
    "⟦“환영한다, 내 자녀들아.” 검은 형상이 말했다. “너희 족속의 성찬에 온 것을.|“Welcome, my children,” said the dark figure, “to the communion of your race.⟧ 이렇게 젊어서 너희는 제 본성과 운명을 찾았다. 뒤를 돌아보아라!” 돌아보니 불길 속에 악마 숭배자들이 모두 환영의 웃음을 띠고 있었다. 형상이 말을 이었다. 너희가 어려서부터 우러러본 이들이 다 여기 있다. 너희는 그들이 자기보다 거룩하다 여기고 제 죄 앞에서 움츠러들었지. 오늘 밤 그들의 숨은 짓을 알게 되리라. 흰 수염의 장로들이 어린 처녀들에게 속삭인 음탕한 말, 과부가 되고 싶은 아내들이 잠들기 전 남편에게 건넨 마실 것, 고운 처녀들이 뜰에 판 작은 무덤을. ⟦죄에 이끌리는 인간의 마음으로, 너희는 교회든 침실이든 거리든 들판이든 숲이든 죄가 저질러진 모든 곳을 냄새 맡아 찾아낼 것이며, 온 땅이 하나의 죄의 얼룩, 하나의 거대한 핏자국임을 보고 기뻐하게 되리라.|By the sympathy of your human hearts for sin ye shall scent out all the places—whether in church, bedchamber, street, field, or forest—where crime has been committed, and shall exult to behold the whole earth one stain of guilt, one mighty blood spot.⟧ “그리고 이제, 내 자녀들아, 서로를 보아라.”",
    "⟪!⟦두 사람은 그렇게 했다. 지옥에서 붙인 횃불 빛 속에서, 가엾은 남자는 자신의 페이스를, 아내는 남편을 보았다. 둘은 그 불경한 제단 앞에서 떨고 있었다.|They did so; and, by the blaze of the hell-kindled torches, the wretched man beheld his Faith, and the wife her husband, trembling before that unhallowed altar.⟧⟫ 형상이 깊고 엄숙하게, 한때 천사였던 본성이 아직 우리 가엾은 족속을 애도할 수 있다는 듯 거의 슬프게 말했다. ⟪⟦“서로의 마음에 기대어, 너희는 덕이 다 꿈은 아니기를 여태 바랐다. 이제 너희는 속지 않는다. 악이 인간의 본성이다. 악만이 너희의 행복이어야 한다.|Depending upon one another’s hearts, ye had still hoped that virtue were not all a dream. Now are ye undeceived. Evil is the nature of mankind. Evil must be your only happiness.⟧⟫” 바위에 저절로 파인 웅덩이가 있었다. 붉은 빛에 물든 물이었을까, 피였을까, 아니면 액체가 된 불꽃이었을까. 악의 형상이 거기 손을 담가 두 사람의 이마에 세례의 표를 찍으려 했다. 남편은 창백한 아내를, 페이스는 남편을 바라보았다. “페이스! 페이스!” 남편이 외쳤다. ⟦“하늘을 우러러보고 악한 자를 물리치시오.”|look up to heaven, and resist the wicked one.⟧ ⟦페이스가 그 말에 따랐는지 그는 알지 못했다.|Whether Faith obeyed he knew not.⟧ 말을 마치자마자 그는 고요한 밤의 적막 속에 홀로 있었다. 비틀거리며 바위에 기대니 바위는 차고 축축했다. 온통 불타던 늘어진 잔가지 하나가 차디찬 이슬을 그의 뺨에 뿌렸다.",
    "이튿날 아침, 젊은 굿맨 브라운은 넋 나간 사람처럼 두리번거리며 세일럼 마을의 거리로 천천히 들어섰다. 설교를 궁리하며 묘지 곁을 산책하던 선량한 노목사가 지나가며 축복을 내렸다. 브라운은 저주라도 피하듯 몸을 움츠렸다. 구킨 노집사는 가정 예배를 드리는 중이었고, 열린 창문으로 거룩한 기도 소리가 흘러나왔다. ⟦“저 마법사는 어떤 신에게 기도하는 거지?”|“What God doth the wizard pray to?”⟧ 브라운이 말했다. 훌륭한 노신자 구디 클로이스는 아침 햇살 속 제집 격자창 앞에서, 아침 우유를 가져온 어린 여자아이에게 교리 문답을 가르치고 있었다. 브라운은 악마의 손아귀에서 빼내듯 아이를 낚아챘다. 예배당 모퉁이를 돌자 분홍 리본을 단 페이스의 머리가 보였다. 걱정스레 내다보던 페이스는 남편을 보자 기쁨에 겨워 거리를 깡충깡충 달려와, 온 마을 앞에서 입을 맞출 뻔했다. ⟪!⟦그러나 굿맨 브라운은 엄하고 슬프게 아내의 얼굴을 들여다보더니, 인사도 없이 지나쳐 갔다.|But Goodman Brown looked sternly and sadly into her face, and passed on without a greeting.⟧⟫",
    "⟦굿맨 브라운은 숲에서 잠이 들어 마녀 집회의 거친 꿈을 꾸었을 뿐일까?|Had Goodman Brown fallen asleep in the forest and only dreamed a wild dream of a witch-meeting?⟧ ⟦그렇다고 해 두어도 좋다. 그러나 아아! 그것은 젊은 굿맨 브라운에게 불길한 꿈이었다.|Be it so if you will; but, alas! it was a dream of evil omen for young Goodman Brown.⟧ 그 무서운 꿈을 꾼 밤부터 그는 엄하고 슬프고 어두운 생각에 잠긴, 남을 믿지 못하는, 절망하지는 않았더라도 거기에 가까운 사람이 되었다. 안식일에 회중이 거룩한 시편을 부를 때면 죄의 찬가가 귀에 요란하게 밀려와 축복의 가락을 삼켜 버렸다. 목사가 펼친 성경에 손을 얹고 열띤 설교를 할 때면, 지붕이 무너져 백발의 신성모독자인 목사와 그 청중을 덮칠까 봐 얼굴이 하얘졌다. 한밤중에 문득 깨면 페이스의 품에서 몸을 움츠렸고, 식구들이 무릎 꿇고 기도할 때면 혼자 중얼거리며 아내를 쏘아보다 고개를 돌렸다. 오래 살다가 백발의 주검이 되어 무덤으로 실려 갈 때, 늙은 페이스와 자녀와 손주들, 적잖은 이웃이 그 뒤를 따랐다. ⟪⟦그러나 사람들은 그의 묘비에 희망의 구절을 새기지 않았다. 그가 죽던 시간이 어둠이었기 때문이다.|they carved no hopeful verse upon his tombstone, for his dying hour was gloom.⟧⟫"
   ],
   "q": {
    "ko": "서로의 마음에 기대어, 너희는 덕이 다 꿈은 아니기를 여태 바랐다.",
    "en": "Depending upon one another’s hearts, ye had still hoped that virtue were not all a dream.",
    "who": "검은 형상 · 「젊은 굿맨 브라운」"
   },
   "qAt": 4,
   "note": "숲에서 돌아온 브라운은 창문 너머 집사의 기도에서도, 아이에게 교리를 가르치는 노부인에게서도 죄만 본다. 그 밤이 꿈이었는지는 끝내 밝혀지지 않는다. 분명한 것은 그가 평생 한밤중에 아내의 품에서 몸을 움츠렸다는 사실이다. 남의 숨은 죄를 다 안다고 믿은 사람이 맨 먼저 잃은 것은 곁의 한 사람이었다."
  },
  {
   "t": "금요일 저녁 식사",
   "sub": "「웨이크필드」에서",
   "when": "「웨이크필드」 · 10월 저녁 · 런던",
   "prev": "이 장부터 새 단편 「웨이크필드」가 시작된다. 앞의 「젊은 굿맨 브라운」과는 상관없는 이야기다.",
   "brk": [
    3
   ],
   "p": [
    "오래된 잡지였는지 신문이었는지, 나는 실화라며 실린 이야기 하나를 기억한다. ⟦한 남자가, 그를 웨이크필드라고 부르기로 하자, 오랫동안 아내 곁을 떠나 있었다.|a man--let us call him Wakefield--who absented himself for a long time from his wife⟧ 부부는 런던에 살았다. 남자는 여행을 간다는 핑계로 자기 집 바로 옆 거리에 셋방을 얻었고, 아내도 친구들도 모르게, 스스로를 내쫓을 까닭이라곤 하나도 없이 그곳에서 이십 년 넘게 살았다. 그동안 날마다 제 집을 보았고 쓸쓸한 웨이크필드 부인도 자주 보았다. 그리고 다들 그가 죽었다고 여긴 뒤, ⟦어느 저녁, 하루 집을 비웠던 사람처럼 조용히 문을 들어섰고|he entered the door one evening, quietly, as from a day's absence⟧ 죽을 때까지 다정한 남편으로 살았다.",
    "내가 기억하는 것은 이 줄거리뿐인데도 이 일은 자꾸 내 생각 속으로 되돌아왔다. ⟦우리는 저마다 자기라면 그런 어리석은 짓을 저지르지 않으리라는 것을 알지만, 다른 누군가는 그럴지도 모른다고 느낀다.|We know, each for himself, that none of us would perpetrate such a folly, yet feel as if some other might.⟧ 웨이크필드는 어떤 사람이었을까? 그는 인생의 한낮에 있었고, 아내를 향한 애정은 뜨거운 적 없이 잔잔한 습관이 되어 있었다. 런던에서 내일 기억될 일을 오늘 하나도 하지 않을 사람을 꼽으라면 아는 이들은 모두 웨이크필드를 떠올렸을 것이다. 아내만은 망설였을지 모른다. 아내는 남편의 조용한 이기심과 묘한 허영을 어렴풋이 알았고, ⟦그 착한 사람에게 이따금 보이는 조금 이상한 데라고 아내가 부르던 것|what she called a little strangeness, sometimes, in the good man⟧도 알았다.",
    "이제 웨이크필드가 아내와 작별하는 모습을 상상해 보자. ⟦10월 저녁의 어스름이다.|It is the dusk of an October evening.⟧ 그는 한 손엔 우산, 다른 손엔 작은 여행 가방을 들고 밤 역마차로 시골에 간다고 했다. 아내는 얼마나, 무슨 일로 가는지 묻고 싶었지만 비밀을 좋아하는 남편의 버릇을 너그러이 봐주어 눈빛으로만 물었다. 남편은 사나흘 늦어도 놀라지 말되 ⟦어쨌든 금요일 저녁 식사 때는 자기를 기다리라|at all events, to look for him at supper on Friday evening⟧고 일렀다. 둘은 결혼 십 년 된 부부답게 덤덤하게 입을 맞췄다. 문이 닫힌 뒤, 문이 다시 조금 밀려 열리더니 그 틈으로 남편의 얼굴이 아내에게 웃어 보이고는 금세 사라졌다. 아주 오랜 뒤, 그 미소는 되살아나 남편에 대한 모든 기억 위에서 깜박였다. 그 미소 때문에, 남들이 모두 그를 죽은 사람으로 여길 때에도 ⟦아내는 이따금 자기가 과부인지 의심했다.|she sometimes doubts whether she is a widow.⟧",
    "하지만 우리가 따라갈 사람은 남편이다. 바싹 뒤를 밟아 보면, 쓸데없이 몇 번 돌고 되짚은 끝에 그는 미리 얻어 둔 작은 방 난롯가에 편히 앉아 있다. 자기 집 바로 옆 거리, 그것이 여정의 끝이었다. 그는 뒤따라오는 듯하던 발소리와 멀리서 제 이름을 부르는 듯하던 외침을 떠올리며, 들키지 않고 왔다는 것이 믿기지 않았다. 나는 그에게 말해 주고 싶다. ⟦가엾은 웨이크필드! 이 큰 세상에서 그대가 얼마나 하찮은지 그대는 모르는구나!|Poor Wakefield! Little knowest thou thine own insignificance in this great world!⟧ 현명하다면 내일 착한 웨이크필드 부인에게 돌아가 사실을 말하라. 아내가 한순간이라도 그대를 죽었다고 여긴다면, 그대는 그 뒤로 영영 아내가 달라졌음을 아프게 느끼리라. ⟪⟦인간의 애정에 틈을 내는 것은 위험하다. 그 틈이 오래 넓게 벌어져서가 아니라, 너무도 빨리 다시 닫혀 버리기 때문이다!|It is perilous to make a chasm in human affections; not that they gape so long and wide--but so quickly close again!⟧⟫",
    "장난을 거의 뉘우치다시피 하며 그는 일찍 누웠다. 첫잠에서 깨어 낯선 침대의 넓은 빈자리로 팔을 뻗었다가, 이불을 끌어당기며 생각했다. “아니, ⟦다시는 혼자 자지 않겠어.”|I will not sleep alone another night.⟧ 이튿날 아침 따져 보니, 그는 모범적인 아내가 한 주 동안의 과부살이를 어떻게 견딜지 궁금했다. ⟦그러니 이 일의 밑바닥 가장 가까이에는 병든 허영심이 놓여 있다.|A morbid vanity, therefore, lies nearest the bottom of the affair.⟧ 그는 길 어귀에서 집을 한 번 흘끗 보려고 나섰다. 그런데 ⟦습관이, 그는 습관의 사람이니까, 그의 손을 잡고|Habit--for he is a man of habits--takes him by the hand⟧ 제 집 문 앞까지 데려갔고, 계단에 발이 긁히는 소리에 그는 퍼뜩 정신이 들었다. ⟦웨이크필드! 어디로 가는 겁니까?|Wakefield! whither are you going?⟧",
    "⟪⟦그 순간 그의 운명은 축 위에서 돌고 있었다.|At that instant his fate was turning on the pivot.⟧⟫ 첫 뒷걸음이 자기를 어떤 운명에 바치는지 꿈에도 모른 채 그는 숨이 차도록 달아났다. 용기를 내어 돌아본 집은 몇 해 만에 다시 보는 옛 언덕처럼 낯설었다. ⟦단 하룻밤의 마법이 그런 변화를 일으킨 것은, 그 짧은 동안 커다란 도덕적 변화가 일어났기 때문이다.|the magic of a single night has wrought a similar transformation, because, in that brief period, a great moral change has been effected.⟧ 그러나 그 자신은 몰랐다. 떠나기 전, 길 어귀 쪽으로 얼굴을 돌린 채 앞 창문을 지나가는 아내가 멀리 보였다. 교활한 얼간이는 수많은 사람 가운데서 아내 눈에 들켰다는 생각에 줄행랑을 쳤고, 셋방의 석탄 난로 앞에 이르러서야 마음을 놓았다."
   ],
   "q": {
    "ko": "인간의 애정에 틈을 내는 것은 위험하다. … 너무도 빨리 다시 닫혀 버리기 때문이다.",
    "en": "It is perilous to make a chasm in human affections; … but so quickly close again!",
    "who": "「웨이크필드」"
   },
   "qAt": 3,
   "note": "웨이크필드는 아내를 한 주만 애태워 볼 생각이었다. 문틈으로 웃어 보인 얼굴, 금요일 저녁 식사라는 약속이 그가 남긴 전부였다. 잠깐 자리를 비워 내가 얼마나 중요한 사람인지 재 보고 싶은 마음은 낯설지 않다. 그러나 집 앞 계단에서 돌아선 첫 뒷걸음이 다음 걸음을 정해 버렸다."
  },
  {
   "t": "옆 거리, 다른 세계",
   "sub": "「웨이크필드」에서",
   "when": "「웨이크필드」 · 그 뒤 이십 년 · 런던",
   "prev": "웨이크필드는 여행을 핑계로 집 옆 거리에 셋방을 얻었다. 이튿날 제 집 문 앞까지 갔다가 놀라 달아났다.",
   "brk": [
    2,
    4
   ],
   "p": [
    "그다음 일은 저절로 굴러갔다. 나는 그가 붉은빛 가발을 사고, 늘 입던 갈색 옷과는 다른 옷가지를 헌 옷 장수의 자루에서 골랐으리라 짐작한다. ⟦웨이크필드는 다른 사람이 되었다.|Wakefield is another man.⟧ 아내가 생각만큼 놀라지 않은 것 같아 심통이 난 그는 아내가 반쯤 죽도록 겁먹기 전에는 돌아가지 않으리라 마음먹었다. 아내는 두세 번 그의 눈앞을 지나갔는데, 그때마다 걸음은 더 무겁고 뺨은 더 창백했다. 셋째 주에 약제사가 그 집에 들어갔고, 이튿날 문 두드리는 쇠고리가 천에 감겼다. 저물녘에는 의사의 마차가 섰다. 그는 마음이 흔들렸지만, 이런 때 아내를 놀라게 해선 안 된다고 양심을 달래며 가지 않았다. 몇 주 뒤 아내는 차츰 나았다. 마음은 슬퍼도 고요해졌고, ⟦그가 일찍 돌아오든 늦게 돌아오든, 그 마음이 그 때문에 다시 들끓는 일은 없을 것이다.|let him return soon or late, it will never be feverish for him again.⟧",
    "그는 이따금 말했다. ⟦“겨우 옆 거리인데!”|\"It is but in the next street!\"⟧ ⟪⟦바보! 그곳은 다른 세계다.|Fool! it is in another world.⟧⟫ 그는 귀가 날짜를 하루하루 미루다가 이제는 날짜조차 정하지 않았다. ⟦내일은 아니고, 아마 다음 주, 곧.|Not tomorrow--probably next week--pretty soon.⟧ 열두 쪽짜리 글이 아니라 두툼한 책을 쓸 수 있다면, 나는 우리 힘 밖의 무언가가 우리가 하는 모든 일에 손을 얹어 ⟦그 결과를 필연이라는 쇠 그물로 짜 넣는|weaves its consequences into an iron tissue of necessity⟧ 모습을 보여 줄 텐데. ⟦웨이크필드는 마법에 걸렸다.|Wakefield is spell-bound.⟧ 우리는 그를 십 년쯤 내버려 두어야 한다. 문턱 한 번 넘지 않고 집 둘레를 맴돌며, 제 마음이 할 수 있는 만큼 아내에게 충실한 채, 아내의 마음에서는 천천히 바래 가도록.",
    "이제 한 장면이다. 런던 거리의 인파 속에 늙어 가는 남자가 보였다. 그는 깡말랐고, 낮고 좁은 이마엔 주름이 깊었으며, 작고 흐린 눈은 더 자주 제 안을 들여다보는 듯했다. 세상에 정면을 보이기 싫은 듯 비스듬히 걸었다. 반대편에서는 한창때를 한참 지난 풍채 좋은 여인이 기도서를 들고 교회로 가고 있었다. 여인에게는 과부살이에 익숙해진 사람의 차분함이 있었다. 두 사람이 지나칠 때 길이 막혀 손이 닿았고, 밀려든 사람들에 여인의 가슴이 남자의 어깨에 눌렸다. ⟦두 사람은 얼굴을 마주하고 서로의 눈을 들여다보았다.|they stand, face to face, staring into each other's eyes.⟧ ⟪!⟦십 년 만에, 웨이크필드는 이렇게 아내를 만난다!|After a ten years' separation, thus Wakefield meets his wife!⟧⟫",
    "인파가 소용돌이치며 둘을 갈라놓았다. 아내는 교회 입구에서 멈춰 거리 쪽을 어리둥절하게 돌아보았지만, 기도서를 펴며 안으로 들어갔다. 남자는 바쁜 런던 사람들이 멈춰 볼 만큼 사나운 얼굴로 셋방에 달려가 문을 잠그고 침대에 쓰러졌다. 제 삶의 비참한 기이함이 한눈에 드러났다. ⟦“웨이크필드! 웨이크필드! 너는 미쳤어!”|\"Wakefield! Wakefield! You are mad!\"⟧ 어쩌면 그랬는지 모른다. 그는 ⟦산 사람들 사이의 자리와 특권을 내놓았으나 죽은 이들 사이에 받아들여지지도 않았다.|to give up his place and privileges with living men, without being admitted among the dead.⟧ 예전처럼 도시의 소란 속에 있었지만 군중은 그를 보지 못하고 스쳐 갔다. 그러면서도 ⟦“곧 돌아갈 거야!”|\"I shall soon go back!\"⟧ 하고 되뇌었고, 그 말을 이십 년째 하고 있다는 것은 생각하지 못했다.",
    "사라진 지 스무 해째 되는 어느 저녁, 웨이크필드는 아직도 제 집이라 부르는 곳으로 늘 하던 산책을 나섰다. 돌풍 부는 가을밤이었고, 소나기가 보도를 두드리다 우산을 펴기도 전에 그쳤다. 집 가까이에서 그는 이층 거실 창 너머 난롯불의 붉은 빛과 일렁임을 보았다. 천장에는 착한 웨이크필드 부인의 그림자가 우스꽝스럽게 비쳐, 늙은 과부의 그림자치고는 너무 즐겁게 불길 따라 춤추었다. 그때 소나기가 돌풍에 실려 그의 얼굴과 가슴에 들이쳤다. 제 난로에 불이 있는데 젖어 떨며 여기 서 있을까? 아니다! 그는 계단을 무겁게 올랐다. 스무 해가 다리를 굳혔지만 그는 그걸 몰랐다. ⟦멈춰요, 웨이크필드! 당신에게 남은 단 하나의 집으로 가려는 겁니까? 그렇다면 무덤 속으로 들어가요!|Stay, Wakefield! Would you go to the sole home that is left you? Then step into your grave!⟧",
    "문이 열렸다. 들어서는 그의 얼굴을 마지막으로 흘끗 보며 우리는 ⟦그 교활한 미소|the crafty smile⟧를 알아보았다. 스무 해 동안 아내를 놀려 온 작은 장난의 시작을 알렸던 미소였다. 이 행복한 일은, 행복하다고 친다면, 미리 마음먹지 않은 순간에만 일어날 수 있었으리라. 우리는 문턱 너머까지 따라가지 않는다. ⟪⟦겉보기에 어지러운 이 신비한 세상에서, 사람은 저마다 하나의 체계에, 체계는 서로에게 그리고 전체에 너무도 꼭 맞추어져 있어서, 잠깐 옆으로 비켜서기만 해도 자기 자리를 영영 잃는 무서운 위험에 몸을 내맡기게 된다.|Amid the seeming confusion of our mysterious world, individuals are so nicely adjusted to a system, and systems to one another and to a whole, that, by stepping aside for a moment, a man exposes himself to a fearful risk of losing his place forever.⟧⟫ 웨이크필드처럼 그는, 말하자면 ⟦우주의 버림받은 자|the Outcast of the Universe⟧가 될 수 있다."
   ],
   "q": {
    "ko": "“겨우 옆 거리인데!” 바보! 그곳은 다른 세계다.",
    "en": "\"It is but in the next street!\" he sometimes says. Fool! it is in another world.",
    "who": "「웨이크필드」"
   },
   "qAt": 1,
   "note": "웨이크필드의 셋방은 집에서 겨우 한 거리 떨어져 있었다. 그는 날마다 창문을 보았고 ‘곧’ 돌아간다고 되뇌었다. 미뤄 둔 연락, 미뤄 둔 사과도 그렇게 하루씩 멀어진다. 거리는 그대로인데, 그사이 상대는 슬픔을 추스르고 그가 없는 자리를 메운다."
  },
  {
   "t": "두 겹의 크레이프",
   "sub": "「목사의 검은 베일」에서",
   "when": "「목사의 검은 베일」 · 어느 안식일 · 밀퍼드 마을",
   "prev": "이 장부터 새 단편 「목사의 검은 베일」이 시작된다. 앞의 「웨이크필드」와는 상관없는 이야기다.",
   "p": [
    "⟦교회지기는 밀퍼드 예배당 현관에 서서 부지런히 종 줄을 당기고 있었다.|The sexton stood in the porch of Milford meeting-house, pulling busily at the bell-rope.⟧ 안식일 아침이었다. 마을 노인들은 허리를 굽히고 길을 따라 걸어왔고, 나들이옷을 차려입은 아이들은 부모 곁에서 깡충거리거나 짐짓 어른 걸음을 흉내 냈다. 말쑥한 총각들은 예쁜 처녀들을 곁눈질했다. 사람들이 거의 다 현관 안으로 들어가자 교회지기는 종을 천천히 울리며 후퍼 목사의 집 문을 지켜보았다. 목사의 모습이 처음 보이는 순간이 종을 멈추는 신호였다. 그런데 문을 나선 목사를 본 교회지기가 놀라서 소리쳤다. ⟦“아니, 우리 후퍼 목사님이 얼굴에 대체 뭘 쓰신 거지?”|But what has good Parson Hooper got upon his face?⟧",
    "후퍼 목사는 서른 살쯤 된 점잖은 사람으로, 아직 장가를 들지 않았다. 옷차림은 여느 때처럼 단정했고, 달라진 것은 딱 하나였다. ⟦이마에 둘러 얼굴 위로 늘어뜨린 검은 베일이 숨결에 흔들릴 만큼 낮게 드리워져 있었다.|Swathed about his forehead, and hanging down over his face, so low as to be shaken by his breath, Mr. Hooper had on a black veil.⟧ 가까이서 보니 두 겹의 크레이프가 입과 턱만 남기고 얼굴을 다 가렸다. 목사는 땅을 보며 천천히 걸었고 계단에 남은 교인들에게 다정히 고개를 끄덕였지만, 답례하는 이는 거의 없었다. 한 노파는 절뚝이며 예배당에 들어가다 중얼거렸다. ⟪⟦“얼굴을 가린 것만으로 스스로 무시무시한 것이 되어 버렸어.”|He has changed himself into something awful, only by hiding his face.⟧⟫ 목사를 따라 문턱을 넘던 교인 굿맨 그레이도 외쳤다. ⟦“우리 목사님이 실성하셨어!”|Our parson has gone mad!⟧",
    "예배당 안은 술렁였고, 꼬마 몇은 의자 위로 기어올랐다 내려오며 요란한 소리를 냈다. 후퍼 목사는 아랑곳없이 소리 없는 걸음으로 강단에 올랐다. ⟦그 수수께끼 같은 표지는 한 번도 걷히지 않았다.|That mysterious emblem was never once withdrawn.⟧ 목사는 본디 천둥 같은 말씀보다 부드러운 설득으로 교인들을 이끄는 설교자였고, 그날도 말투는 같았다. 그런데도 교인들에게는 그 설교가 목사에게서 들은 어느 설교보다 강했다. ⟪⟦주제는 은밀한 죄, 그리고 가장 가깝고 소중한 이들에게 숨기고 스스로의 의식에서조차 감추고 싶어 하는 슬픈 비밀들이었다.|The subject had reference to secret sin, and those sad mysteries which we hide from our nearest and dearest, and would fain conceal from our own consciousness⟧⟫ 가장 순진한 처녀도, 마음이 굳은 사내도 ⟦설교자가 그 무서운 베일 뒤에서 몰래 다가와 자기가 행동으로나 생각으로 쌓아 둔 죄를 들춰낸 것 같았다.|felt as if the preacher had crept upon them, behind his awful veil, and discovered their hoarded iniquity of deed or thought.⟧",
    "예배가 끝나자 사람들은 허둥지둥 밖으로 몰려 나갔고, 베일이 보이지 않게 되자마자 마음이 가벼워졌다. 한두 사람은 목사가 한밤의 등불에 눈이 약해져 가리개가 필요할 뿐이라고 했다. 뒤따라 나온 목사는 안식일마다 그랬듯 노인들에게 예를 갖추고 아이들 머리에 손을 얹어 축복했지만, 돌아온 것은 어리둥절한 눈길뿐이었다. 목사 곁에서 걷겠다는 사람도 없었다. 목사관 문을 닫으며 돌아본 그때, ⟦검은 베일 아래에서 슬픈 미소가 희미하게 빛났다.|A sad smile gleamed faintly from beneath the black veil⟧ 그날 마을 의사의 아내가 남편에게 말했다. ⟦“그분과 단둘이 있는 건 죽어도 싫어요. 자기 자신과 단둘이 있는 게 무섭지도 않은가 봐요!”|I would not be alone with him for the world. I wonder he is not afraid to be alone with himself!⟧ 의사가 대답했다. ⟦“사람은 가끔 그렇다오.”|Men sometimes are so⟧",
    "오후 예배가 끝나자 한 젊은 여인의 장례를 알리는 종이 울렸다. 후퍼 목사는 여전히 검은 베일을 쓰고 나타났다. ⟦이제야 그것은 어울리는 표지가 되었다.|It was now an appropriate emblem.⟧ 목사가 관 위로 몸을 숙이자 베일이 이마에서 곧게 늘어졌다. 처녀의 눈꺼풀이 영영 닫혀 있지 않았다면 그 얼굴을 보았을 것이다. 목사는 황급히 베일을 당겨 얼굴을 가렸다. 그 순간 시신이 살짝 몸서리쳤다고 장담한 사람이 있었지만, 그것을 본 이는 미신 잘 믿는 노파 하나뿐이었다. 장례 기도에서 목사는 자기를 포함한 모든 인간이 ⟦얼굴에서 베일을 낚아챌 무서운 시간|the dreadful hour that should snatch the veil from their faces⟧을 맞을 준비가 되어 있기를 빌었다. 운구 행렬 맨 뒤를 베일 쓴 목사가 따랐다. 뒤를 돌아보던 한 여인이 곁의 사람에게 말했다. ⟦“목사님과 그 처녀의 영혼이 손을 잡고 걸어가는 것 같았어요.”|that the minister and the maiden's spirit were walking hand in hand.⟧",
    "그날 밤에는 밀퍼드에서 가장 잘생긴 한 쌍이 혼례를 올렸다. 우울한 사람으로 통하던 후퍼 목사도 이런 자리에서는 잔잔한 쾌활함을 보였기에, 하객들은 낮 동안 목사를 둘러쌌던 기이한 두려움이 이제 걷히리라 기대했다. 그러나 목사가 들어서자 모두의 눈에 먼저 들어온 것은 같은 검은 베일이었다. 신부의 차가운 손가락이 신랑의 떨리는 손 안에서 떨렸고, 죽은 사람처럼 창백한 신부의 얼굴에 몇 시간 전에 묻힌 처녀가 무덤에서 나와 시집을 온다는 속삭임이 돌았다. 혼례를 마친 목사가 신랑 신부의 행복을 빌며 포도주잔을 입술로 가져갈 때였다. ⟪!⟦거울에 비친 제 모습을 언뜻 본 그 순간, 검은 베일은 다른 모든 이를 덮친 공포 속으로 목사 자신의 영혼까지 끌어들였다.|At that instant, catching a glimpse of his figure in the looking-glass, the black veil involved his own spirit in the horror with which it overwhelmed all others.⟧⟫ 목사는 몸을 떨며 입술이 하얗게 질린 채, 맛보지도 않은 포도주를 양탄자에 쏟고 어둠 속으로 뛰쳐나갔다. ⟦대지도 검은 베일을 쓰고 있었다.|For the Earth, too, had on her Black Veil.⟧"
   ],
   "q": {
    "ko": "얼굴을 가린 것만으로 스스로 무시무시한 것이 되어 버렸어.",
    "en": "He has changed himself into something awful, only by hiding his face.",
    "who": "노파 · 「목사의 검은 베일」"
   },
   "qAt": 1,
   "note": "후퍼 목사는 말투도 설교의 방식도 바꾸지 않았다. 달라진 것은 얼굴 앞의 크레이프 두 겹뿐인데, 교인들은 그 설교를 들으며 저마다 숨겨 둔 잘못을 떠올렸다. 가려진 얼굴 앞에서 사람은 상대보다 제 속을 먼저 들여다본다. 남의 혼례를 주례하던 밤, 거울에 비친 제 모습에 목사 자신까지 몸서리친 장면이 그 힘을 보여 준다."
  },
  {
   "t": "모든 얼굴에 검은 베일",
   "sub": "「목사의 검은 베일」에서",
   "when": "「목사의 검은 베일」 · 이튿날부터 오랜 세월 · 밀퍼드 마을",
   "prev": "어느 안식일, 후퍼 목사가 검은 베일을 쓰고 나타나 은밀한 죄를 설교했다. 장례식에서도 혼례식에서도 베일은 벗겨지지 않았고, 거울 속 제 모습에 목사 자신도 몸서리쳤다.",
   "brk": [
    3
   ],
   "p": [
    "이튿날 밀퍼드 마을은 온통 후퍼 목사의 검은 베일 이야기뿐이었다. 그런데도 왜 그러느냐고 목사에게 대놓고 묻는 사람은 없었다. 한 꼬마는 낡은 검은 손수건으로 얼굴을 가리고 친구들을 겁주다가 저까지 겁에 질린 일도 있었다. 서로 책임을 떠넘기던 끝에 교회는 대표단을 보냈다. 목사는 그들을 정중히 맞았지만, 자리에 앉자 입을 다물고 말을 꺼내는 일을 손님들에게 맡겼다. ⟦그러나 그들의 상상 속에서 그 크레이프는 목사의 가슴 앞에 드리워져, 목사와 자기들 사이에 놓인 무서운 비밀의 상징이 되었다.|But that piece of crape, to their imagination, seemed to hang down before his heart, the symbol of a fearful secret between him and them.⟧ 대표들은 한참을 말없이 앉아 있다가 부끄러이 돌아가, 이 일은 여러 교회의 회의에 맡겨야 할 만큼 무겁다고 보고했다.",
    "마을에서 단 한 사람, 베일 앞에서 주눅 들지 않은 이가 있었다. 목사와 혼인을 약속한 엘리자베스였다. 약혼녀라면 베일이 무엇을 감추는지 알아야 한다고 여긴 엘리자베스는 목사가 찾아오자 곧장 말을 꺼냈다. ⟦“먼저 베일을 벗으세요. 그다음에 왜 썼는지 말해 주세요.”|First lay aside your black veil: then tell me why you put it on.⟧ 목사의 미소가 희미하게 빛났다. ⟦“우리 모두가 베일을 벗을 때가 올 거요. 그때까지 내가 이 천을 쓰고 있어도 언짢게 여기지 말아 주오, 사랑하는 벗이여.”|when all of us shall cast aside our veils. Take it not amiss, beloved friend, if I wear this piece of crape till then.⟧ 이어 목사는 맹세가 허락하는 만큼 털어놓았다. ⟦“이 음울한 그늘이 나를 세상과 갈라놓을 수밖에 없소. 엘리자베스, 당신조차 그 뒤로는 들어올 수 없소!”|This dismal shade must separate me from the world: even you, Elizabeth, can never come behind it!⟧",
    "엘리자베스는 마을에 벌써 목사가 은밀한 죄를 숨긴다는 소문이 돈다며 매달렸다. 목사는 그 슬픈 미소를 다시 지을 뿐이었다. 슬픔 때문에 얼굴을 가린다면 까닭은 충분하다고 한 뒤 덧붙였다. ⟪⟦“은밀한 죄 때문에 가린다면, 그러지 않을 인간이 어디 있겠소?”|and if I cover it for secret sin, what mortal might not do the same?⟧⟫ 말없이 앉아 있던 엘리자베스의 뺨에 눈물이 흘렀다. 그러다 베일에 눈이 머무는 순간, 갑작스러운 어스름처럼 그 공포가 엘리자베스를 덮쳤다. 엘리자베스가 손으로 눈을 가리고 나가려 하자 목사가 달려가 팔을 붙잡았다. ⟦“아, 내가 얼마나 외로운지, 검은 베일 뒤에 혼자 있는 게 얼마나 무서운지 당신은 모르오.”|O! you know not how lonely I am, and how frightened, to be alone behind my black veil.⟧ 엘리자베스가 말했다. ⟦“단 한 번만 베일을 들고 내 얼굴을 봐 주세요.”|Lift the veil but once, and look me in the face⟧ 목사가 대답했다. ⟦“안 되오! 그럴 수는 없소!”|Never! It cannot be!⟧ 엘리자베스는 작별을 고하고 천천히 방을 나섰다.",
    "그 뒤로 베일을 벗기려는 사람은 없었다. 아이들은 목사가 멀리 보이기만 해도 놀이를 멈추고 달아났다. 목사 자신도 베일을 몹시 꺼려 거울 앞을 지나지 않았고, 고요한 샘물에 몸을 숙여 마시지도 않았다. 그래서 양심을 괴롭히는 큰 죄가 있다는 수군거림이 그럴듯해졌다. ⟦죄인지 슬픔인지 모를 모호함이 가엾은 목사를 감싸, 사랑도 연민도 그에게 닿지 못했다.|an ambiguity of sin or sorrow, which enveloped the poor minister, so that love or sympathy could never reach him.⟧ 대신 목사는 죄로 괴로워하는 영혼들에게 두려운 힘을 지니게 되었고, 죽어 가는 죄인들은 목사가 올 때까지 숨을 놓지 않았다. 그렇게 목사는 긴 생애를 보냈다. ⟦사람들에게서 떨어져 홀로 선 사람, 건강하고 기쁠 때는 외면당하고 죽음의 고통 속에서는 언제나 불려 가는 사람이었다.|a man apart from men, shunned in their health and joy, but ever summoned to their aid in mortal anguish.⟧ 사람들은 백발이 된 그를 ‘아버지 후퍼’라 불렀다.",
    "마침내 늙은 목사가 쉴 차례가 왔다. 촛불이 어둑한 임종의 방에는 의사와 집사들, 말을 달려온 웨스트버리의 젊은 클라크 목사가 있었다. 오랜 세월 남모르게, 홀로, 늙어 가는 쓸쓸함 속에서도 식지 않은 애정을 간직해 온 간병인도 있었다. 바로 엘리자베스였다. 정신이 오락가락하는 중에도 노인은 베일이 미끄러질까 봐 몹시 마음을 썼다. 클라크 목사가 다가갔다. ⟦“영원의 베일이 걷히기 전에, 제가 이 검은 베일을 얼굴에서 벗겨 드리겠습니다!”|Before the veil of eternity be lifted, let me cast aside this black veil from your face!⟧ 그러나 노인은 갑자기 힘을 내어 이불 밑에서 두 손을 빼내 베일을 꽉 눌렀다. “안 되오!” 베일 쓴 목사가 외쳤다. ⟦“이 땅에서는 결코!”|On earth, never!⟧",
    "노인은 침대에서 몸을 일으켰고, 그 희미하고 슬픈 미소가 입가에 어렸다. 노인은 둘러선 창백한 얼굴들을 향해 베일 쓴 얼굴을 돌렸다. “왜 나만 보고 떠는 거요?” ⟦“서로를 보고도 떠시오!|Tremble also at each other!⟧ ⟦친구가 친구에게, 연인이 가장 사랑하는 이에게 가장 깊은 마음을 보여 줄 때, 사람이 제 죄의 비밀을 쌓아 둔 채 창조주의 눈을 헛되이 피하지 않을 때, 그때 나를 괴물이라 여기시오.|When the friend shows his inmost heart to his friend; the lover to his best beloved; when man does not vainly shrink from the eye of his Creator, loathsomely treasuring up the secret of his sin; then deem me a monster⟧ ⟪!⟦둘러보니, 보라! 얼굴마다 검은 베일이 있구려!”|I look around me, and, lo! on every visage a Black Veil!⟧⟫ 사람들이 서로에게서 몸을 움츠리는 사이, 노인은 베일 쓴 시신이 되어 베개 위로 쓰러졌다. 사람들은 베일을 씌운 채 그를 묻었다. 여러 해 동안 무덤의 풀이 돋았다 시들고 묘비에는 이끼가 앉았으며, 후퍼 목사의 얼굴도 흙이 되었다. ⟦그러나 그 얼굴이 검은 베일 아래에서 썩어 갔다는 생각은 지금도 섬뜩하다.|but awful is still the thought that it mouldered beneath the Black Veil!⟧"
   ],
   "q": {
    "ko": "내가 얼마나 외로운지, 검은 베일 뒤에 혼자 있는 게 얼마나 무서운지 당신은 모르오.",
    "en": "O! you know not how lonely I am, and how frightened, to be alone behind my black veil.",
    "who": "후퍼 목사 · 「목사의 검은 베일」"
   },
   "qAt": 2,
   "note": "엘리자베스가 청한 것은 단 한 번 베일을 드는 일이었고, 후퍼 목사는 그것마저 거절해 평생 혼자 남았다. 임종의 말은 그 고집을 풀어 주는 대신 둘러선 사람들에게 질문을 되돌린다. 가장 가까운 이에게도 보이지 않은 마음 한 칸이 누구에게나 있다면, 남의 베일보다 제 얼굴에 드리운 것부터 헤아리게 된다."
  },
  {
   "t": "뺨 위의 작은 손",
   "sub": "「반점」에서",
   "when": "「반점」 · 지난 세기(18세기) 후반 · 과학자 에일머의 신혼",
   "prev": "「목사의 검은 베일」은 끝났다. 이 장부터 앞 작품과 상관없는 새 단편 「반점」이 시작된다.",
   "brk": [
    6
   ],
   "p": [
    "지난 세기 후반, 자연철학의 모든 분야에 정통한 과학자 에일머가 살았다. ⟦그는 실험실을 조수에게 맡기고, 화로 연기에 그은 얼굴을 씻고, 손가락에 밴 산 얼룩을 닦아 낸 뒤, 아름다운 여인을 설득해 아내로 맞았다.|He had left his laboratory to the care of an assistant, cleared his fine countenance from the furnace smoke, washed the stain of acids from his fingers, and persuaded a beautiful woman to become his wife.⟧ 전기 같은 자연의 신비가 막 밝혀지던 그 시절에는 과학을 향한 사랑이 여인을 향한 사랑과 깊이를 다투는 일이 드물지 않았다. 그래도 다른 열정 때문에 과학을 떠날 사람은 아니어서, 아내를 향한 사랑이 더 강해진다 해도, 그것은 과학을 향한 사랑과 얽혀 그 힘을 제 것으로 삼을 때뿐이었다. 결혼하고 얼마 되지 않은 어느 날, 에일머는 아내를 바라보다가 근심이 짙어진 얼굴로 입을 열었다. ⟦“조지애나, 당신 뺨의 그 자국을 없앨 수 있다는 생각은 해 본 적 없소?”|has it never occurred to you that the mark upon your cheek might be removed?⟧",
    "아내 조지애나는 웃으며 아니라고 하다가, 남편이 진지한 것을 보고 얼굴을 붉혔다. 다들 매력이라고 해서 정말 그런 줄 알았다는 것이었다. “다른 얼굴이라면 그럴지도 모르지.” 에일머가 대답했다. ⟦“하지만 당신 얼굴에서는 절대 아니오.”|but never on yours⟧ 거의 완벽하게 태어난 아내이기에, 흠이라 해야 할지 아름다움이라 해야 할지 모를 그 작은 자국이 지상의 불완전함을 드러내는 표지 같아 질겁하게 된다고 에일머는 말했다. 조지애나는 깊이 상처 입어 잠깐 성이 나 얼굴이 빨개졌다가 이내 울음을 터뜨렸다. ⟦“그럼 왜 저를 어머니 곁에서 데려왔어요? 질겁하게 하는 걸 사랑할 수는 없잖아요!”|Then why did you take me from my mother’s side? You cannot love what shocks you!⟧",
    "조지애나의 왼쪽 뺨 한가운데에는 살결 깊숙이 짜여 들어간 듯한 자국이 있었다. 평소에는 둘레의 발그레한 빛보다 조금 짙은 진홍빛이었다. 얼굴을 붉히면 피가 몰려 사라졌다가, 창백해지면 ⟦눈 위의 진홍빛 얼룩|a crimson stain upon the snow⟧처럼 다시 나타났다. ⟦그 모양은 아주아주 작기는 해도 사람의 손을 적잖이 닮았다.|Its shape bore not a little similarity to the human hand, though of the smallest pygmy size.⟧ 조지애나를 사랑한 남자들은 그녀가 태어날 때 요정이 아기 뺨에 작은 손을 얹고 갔다고 말했다. 몇몇 까다로운 여자들은 ‘피 묻은 손’이라 부르며 미모를 망친다고 했고, 반점 때문에 더 반하지는 않는 남자들도 기껏해야 그것이 없어지기를 바라는 정도였다. 결혼한 뒤에야 에일머는 자기도 그렇다는 것을 알았다.",
    "나머지가 완벽했기에 그 하나의 흠은 날마다 더 견디기 어려워졌다. ⟪⟦그것은 자연이 이런저런 모양으로 모든 피조물에 지울 수 없게 찍어 놓는 인간의 치명적인 흠이었다.|It was the fatal flaw of humanity which Nature, in one shape or another, stamps ineffaceably on all her productions⟧⟫ 에일머는 그 손을 아내가 죄와 슬픔, 쇠락과 죽음을 피할 수 없다는 상징으로 삼았다. 새벽에 눈을 뜨면 아내의 얼굴에서 불완전함을 보았고, 저녁 난롯가에서는 장작불에 일렁이는 ⟦유령 같은 손, 그가 숭배하고 싶었던 자리에 죽음을 써 넣는 손|the spectral hand that wrote mortality where he would fain have worshipped⟧을 훔쳐보았다. 조지애나는 곧 남편의 눈길에 몸서리치게 되었다. 그 눈길 한 번이면 뺨이 죽은 듯 하얘지고, 진홍빛 손이 새하얀 대리석에 새긴 루비 돋을새김처럼 도드라졌다.",
    "어느 늦은 밤 조지애나가 처음으로 먼저 그 이야기를 꺼냈다. 어젯밤 이 지긋지긋한 손에 대한 꿈을 꾸지 않았느냐는 것이었다. 에일머가 흠칫하며 모른다고 하자 조지애나가 다그쳤다. ⟦“이 한마디를 잊을 수 있어요? ‘이제 심장에 들어가 있어. 꺼내야 해!’”|Is it possible to forget this one expression?—‘It is in her heart now; we must have it out!’⟧ 그제야 에일머는 꿈을 떠올렸다. 하인 아미나다브와 함께 반점을 떼어 내는 수술을 하는데, ⟦칼이 깊이 들어갈수록 손은 더 깊이 가라앉았고|the deeper went the knife, the deeper sank the hand⟧, 끝내 그 작은 손아귀가 조지애나의 심장을 움켜쥔 듯했다. 그래도 꿈속의 남편은 기어이 그것을 도려내거나 비틀어 떼어 내려 했다. ⟦진실은 흔히 잠의 옷에 꽁꽁 감싸인 채 마음속으로 찾아든다.|Truth often finds its way to the mind close muffled in robes of sleep⟧",
    "조지애나는 반점을 없애다 흉하게 망가지거나 목숨을 잃을 수도 있다고 했다. 그래도 조금이라도 가능하다면, 두 손가락 끝으로 가려지는 이 작디작은 자국을 없애 달라고 했다. “아무리 위험해도 해 보세요. ⟦이 끔찍한 손을 없애 주든지, 내 비참한 목숨을 가져가든지 하세요!”|Either remove this dreadful hand, or take my wretched life!⟧ 에일머는 황홀해하며, ⟪⟦자연이 가장 아름다운 작품에 불완전하게 남겨 둔 것을 내가 바로잡을 때|when I shall have corrected what Nature left imperfect in her fairest work⟧⟫ 조각한 여인이 살아났을 때의 피그말리온보다 기쁠 것이라고 했다. 조지애나는 희미하게 웃으며 그럼 정해졌다고 했다. ⟦“그리고 에일머, 반점이 끝내 제 심장으로 숨어들더라도 저를 봐주지 마세요.”|And, Aylmer, spare me not, though you should find the birthmark take refuge in my heart at last.⟧ 남편은 아내의 오른쪽 뺨에, 진홍빛 손이 없는 쪽에 입 맞추었다.",
    "다음 날 두 사람은 에일머가 젊은 날 큰 발견들을 해 낸 실험실에 들어가 지내기로 했다. 문턱을 넘다가 에일머는 아내의 하얀 뺨에서 타오르는 반점을 보고 크게 몸을 떨었고, 아내는 정신을 잃었다. 에일머가 발을 구르며 부르자 조수 아미나다브가 나왔다. 키는 작아도 덩치가 크고 얼굴이 화로 연기로 시커먼 사내로, 원리는 하나도 모르면서 주인의 실험을 세세히 해냈다. ⟦그는 인간의 육체적 본성을 나타내는 듯했고|he seemed to represent man’s physical nature⟧, 가냘프고 창백한 에일머는 정신을 나타냈다. 아미나다브는 쓰러진 조지애나를 뚫어지게 보며 중얼거렸다. ⟪!⟦“내 아내라면 저 반점은 절대 안 뗄 텐데.”|If she were my wife, I’d never part with that birthmark.⟧⟫"
   ],
   "q": {
    "ko": "진실은 흔히 잠의 옷에 꽁꽁 감싸인 채 마음속으로 찾아든다.",
    "en": "Truth often finds its way to the mind close muffled in robes of sleep",
    "who": "「반점」"
   },
   "qAt": 4,
   "note": "에일머는 새벽에도 난롯가에서도 아내 얼굴 대신 두 손가락 끝이면 가려지는 자국을 보았다. 그 눈길 한 번에 조지애나의 뺨은 하얘졌고, 하얘질수록 진홍빛 손은 더 또렷해졌다. 오래 들여다본 흠은 들여다보는 눈길 때문에 더 커진다."
  },
  {
   "t": "무지개가 지워지듯",
   "sub": "「반점」에서",
   "when": "「반점」 · 에일머의 실험실",
   "prev": "과학자 에일머는 아내 조지애나의 뺨에 있는 작은 손 모양 반점을 없애기로 하고, 아내를 실험실로 데려갔다.",
   "p": [
    "깨어난 조지애나 앞에는 화려한 휘장과 향등으로 꾸민 방이 있었다. 에일머는 아내를 달래려고 과학의 가벼운 비밀들을 보여 주었다. 흙을 담은 그릇에서 싹이 올라오고 줄기와 잎이 차례로 펼쳐지더니 꽃이 피었다. “마법 같아요!” 그러나 조지애나가 손을 대자마자 식물은 불에 덴 듯 새까맣게 시들었다. 이번에는 빛으로 금속판에 초상을 찍었는데, 얼굴은 뭉개지고 ⟦뺨이 있어야 할 자리에 작은 손 모양이 나타났다.|the minute figure of a hand appeared where the cheek should have been⟧ 에일머는 금속판을 산이 든 병에 던져 넣었다. 그는 목숨을 몇 해, 어쩌면 끝없이 늘리는 약도 마음만 먹으면 만들 수 있다고 거의 대놓고 말했고, ⟦이 세상에서 만들어진 가장 귀한 독약|the most precious poison that ever was concocted in this world⟧도 보여 주었다.",
    "주근깨를 씻어 내는 화장수도 있었다. 그것을 뺨에 바를 거냐고 아내가 묻자 에일머는 서둘러 아니라고 했다. ⟦“당신 경우에는 더 깊이 들어가는 약이 필요하오.”|Your case demands a remedy that shall go deeper.⟧ 조지애나는 남편의 질문들로 미루어 공기나 음식에 무언가가 섞여 있으리라 짐작했다. 반쯤 아프고 반쯤 즐거운 이상한 느낌이 핏줄을 타고 심장까지 스며드는 것 같기도 했다. 그래도 거울 속 뺨에는 여전히 진홍빛 반점이 찍혀 있었다. ⟦이제는 에일머조차 그녀만큼 그것을 미워하지는 못했다.|Not even Aylmer now hated it so much as she.⟧ 시간을 보내려고 서재를 뒤지던 조지애나는 에일머가 모든 실험의 목적과 방법, 성패를 손수 적은 커다란 일지를 찾아냈다.",
    "읽을수록 조지애나는 남편을 더 깊이 우러르고 사랑했지만, 그 판단을 예전만큼 믿지는 않게 되었다. 에일머는 물질을 다루면서도 무한을 향한 열망으로 그것들에 영혼을 불어넣었다. 그러나 그 많은 업적을 담고도, 일지는 인간의 손이 쓴 어떤 기록 못지않게 우울했다. ⟪⟦그의 가장 빛나는 성공도 그가 겨냥한 이상에 비하면 거의 언제나 실패였다.|his most splendid successes were almost invariably failures, if compared with the ideal at which he aimed⟧⟫ 조지애나는 펼친 책에 얼굴을 묻고 울었다. 그 모습을 본 에일머는 웃었지만 얼굴에는 불쾌한 기색이 있었다. ⟦“마법사의 책을 읽는 건 위험하오.”|It is dangerous to read in a sorcerer’s books⟧ 아내의 노래를 들은 에일머는 결과는 이미 확실하다며 소년처럼 들떠 떠났다.",
    "조지애나는 두세 시간 전부터 반점에 느껴지던 기척을 말하지 못한 것이 떠올라 남편을 따라갔고, 처음으로 실험실에 발을 들였다. 오랜 그을음이 앉은 화로가 이글거렸고, 맨 벽과 벽돌 바닥 사이에 증류 장치가 돌아가고 전기 기계가 놓여 있었다. 꾸며 놓은 방에 익숙해진 조지애나의 눈에는 그 소박한 방이 낯설었다. 에일머는 죽은 사람처럼 창백한 얼굴로 화로 위에 몸을 숙이고 있었다. ⟦“조심해, 아미나다브. 조심해, 인간 기계야. 조심해, 흙으로 빚은 사람아!”|Carefully now, Aminadab; carefully, thou human machine; carefully, thou man of clay!⟧ 아내를 본 에일머는 손자국이 남도록 팔을 움켜쥐었다. ⟦“가시오, 엿보는 여자 같으니, 가!”|Go, prying woman, go!⟧",
    "조지애나는 물러서지 않았다. 아내를 믿지 못하고 걱정을 숨긴 쪽은 당신이니 위험을 다 말해 달라고 했다. ⟦“당신이 가져오는 약은 무엇이든 마실게요.|I shall quaff whatever draught you bring me⟧ 당신 손으로 준다면 독약이라도요.” 에일머는 아내의 됨됨이가 얼마나 높고 깊은지 이제야 알았다며 털어놓았다. 진홍빛 손이 생각보다 훨씬 깊이 그녀를 움켜쥐고 있어서, 시도할 것은 하나뿐이고 위험하다고. ⟦“위험이요? 위험은 단 하나, 이 끔찍한 낙인이 제 뺨에 남는 것뿐이에요!”|Danger? There is but one danger—that this horrible stigma shall be left upon my cheek!⟧ 이윽고 에일머가 물처럼 맑은 액체를 수정 잔에 담아 왔다. 약은 완벽하게 만들어졌다고 그는 말했다.",
    "⟪⟦“지금의 저로서는, 모든 사람 가운데 제가 가장 죽기에 알맞은 것 같아요.”|being what I find myself, methinks I am of all mortals the most fit to die.⟧⟫ 에일머는 죽음을 맛보지 않고도 하늘에 갈 만한 사람이라고 답하고는, 창가에 놓인 노란 얼룩투성이 제라늄의 흙에 약을 조금 부었다. 뿌리가 물기를 빨아올리자 얼룩이 살아나는 푸른빛 속에 사라져 갔다. 조지애나는 증명은 필요 없다며 잔을 받았다. 잔을 비운 조지애나는 하늘 샘의 물 같다며, 며칠째 자신을 태우던 갈증이 가신다고 하고는 잠에 빠졌다. 에일머는 곁에서 아주 작은 증상까지 일지에 적었다. 진홍빛 손은 숨결이 오갈 때마다 흐려졌다. ⟦그것이 있을 때도 두려웠지만, 사라지는 것은 더 두려웠다.|Its presence had been awful; its departure was more awful still.⟧ ⟦무지개의 빛깔이 하늘에서 지워져 가는 것을 보라.|Watch the stain of the rainbow fading out the sky⟧ 그러면 그 신비한 표지가 어떻게 사라졌는지 알 것이다.",
    "커튼을 걷어 햇빛을 들이자 아미나다브의 거친 웃음소리가 들렸다. 에일머도 미친 듯 웃으며 외쳤다. ⟦“웃어라, 감각의 덩어리야! 너는 웃을 자격이 있다.”|Laugh, thing of the senses! You have earned the right to laugh.⟧ 깨어난 조지애나는 거울을 보고 희미하게 웃더니 남편의 얼굴을 보았다. “가엾은 에일머.” 당신은 완벽하다고 외치는 남편에게 조지애나가 말했다. ⟪!⟦“에일머, 사랑하는 에일머, 저는 죽어 가요!”|Aylmer, dearest Aylmer, I am dying!⟧⟫ 그 손은 천사 같은 영혼을 죽을 몸에 묶어 두던 끈이었다. 마지막 진홍빛이 사라지자 이제 완벽해진 여인의 숨결이 허공으로 흩어졌다. 거친 웃음이 다시 들렸다. 에일머가 더 깊은 지혜에 이르렀다면 그 행복을 그렇게 내던지지 않았을 것이다. 그러나 ⟦그는 시간의 그림자 너머를 보지 못했다|he failed to look beyond the shadowy scope of time⟧."
   ],
   "q": {
    "ko": "그것이 있을 때도 두려웠지만, 사라지는 것은 더 두려웠다.",
    "en": "Its presence had been awful; its departure was more awful still.",
    "who": "「반점」"
   },
   "qAt": 5,
   "note": "제라늄의 노란 얼룩은 약 몇 방울로 지워졌다. 사람의 뺨은 그렇지 않았다. 두 손가락 끝으로 가려지던 자국이 조지애나를 몸에 붙들어 두던 끈이었다. 고치고 싶은 흠이 그 사람의 어디까지 이어져 있는지, 이 결말은 손을 대기 전에 먼저 묻게 한다."
  },
  {
   "t": "보석 같은 보랏빛 꽃",
   "sub": "「라파치니의 딸」에서",
   "when": "「라파치니의 딸」 · 아주 오래전 · 파도바",
   "prev": "여기서부터 새 단편 「라파치니의 딸」이 시작된다. 앞 작품과는 이어지지 않는 이야기다.",
   "brk": [
    4
   ],
   "p": [
    "아주 오래전, 이탈리아 남쪽에서 온 젊은이 조반니 구아스콘티가 파도바 대학에 공부하러 와서 옛 건물에 ⟦높고 음침한 방|a high and gloomy chamber⟧을 얻었다. 주머니에 금화가 얼마 없었고, 처음 고향을 떠나온 참이라 한숨이 절로 나왔다. 방을 치워 주던 리자베타 할멈이 그 소리를 듣고 말했다. “⟦창밖으로 고개를 내밀어 보시구려. 나폴리에 두고 온 것만큼 밝은 햇살이 보일 테니.|put your head out of the window, and you will see as bright sunshine as you have left in Naples.⟧” 창 아래에는 정원이 있었다. 할멈 말로는 이름난 의사 자코모 라파치니가 제 손으로 가꾸는 곳인데, 그 풀들을 증류해 ⟦부적만큼 효험 있는 약|medicines that are as potent as a charm⟧을 만들고, 이따금 그 딸도 나와 기이한 꽃을 딴다고 했다.",
    "조반니는 정원을 내려다보았다. 한가운데 부서진 대리석 분수에서는 물이 여전히 햇살 속으로 솟아 반짝였다. 웅덩이 둘레에는 커다란 잎과 화려한 꽃을 단 풀들이 자랐고, 한복판 대리석 화분에 심긴 관목 하나는 ⟦보랏빛 꽃을 흐드러지게 달았는데, 꽃송이마다 보석의 광택과 깊이가 있었다|bore a profusion of purple blossoms, each of which had the lustre and richness of a gem⟧. 어떤 풀은 뱀처럼 땅을 기었고, 어떤 덩굴은 베르툼누스 석상을 잎으로 온통 덮어 버렸다. 이윽고 잎 그늘에서 검은 학자 옷을 입은 남자가 나왔다. 키가 크고 바싹 마른, 누렇게 뜬 병약한 얼굴에는 지성이 뚜렷했지만 따뜻한 마음은 젊은 날에도 담겨 본 적이 없을 듯했다.",
    "남자는 풀 하나하나를 속속들이 들여다보면서도 결코 만지지 않았다. 두꺼운 장갑을 꼈고, 분수 곁 보랏빛 관목 앞에서는 입과 코에 가면까지 썼다. 맹수나 독사 사이를 걷는 듯한 그 조심스러움이 조반니에게는 너무도 섬뜩했다. ⟦그렇다면 이 정원이 지금 세상의 에덴인가?|Was this garden, then, the Eden of the present world?⟧ 제 손으로 키운 것을 그토록 두려워하는 이 사람이 아담인가? 일이 너무 위험했는지 남자는 가면을 벗고 속병 든 목소리로 크게 불렀다. “⟦베아트리체! 베아트리체!|Beatrice! Beatrice!⟧” 그러자 맞은편 집 창에서 열대의 저녁노을처럼 풍성한 목소리가 대답했다. “⟦여기 있어요, 아버지. 무슨 일이세요?|Here am I, my father. What would you?⟧”",
    "곧 조각된 문 아래로 박사의 딸 베아트리체가 걸어 나왔다. 가장 화려한 꽃만큼 공들여 차려입은, 대낮처럼 아름다운 아가씨였다. 그런데 조반니의 눈에는 그 모습이 ⟦또 하나의 꽃, 저 식물들의 사람 자매|another flower, the human sister of those vegetable ones⟧로 보였다. 장갑을 끼고서만 만지고 가면을 쓰고서만 다가가야 할 꽃이었다. 베아트리체는 아버지가 피하던 풀들을 손으로 만지고 향을 맡았다. 몸이 쇠한 라파치니 박사가 이제 저 관목을 딸 혼자 맡으라고 하자, 베아트리체는 나무를 안으려는 듯 두 팔을 벌렸다. “⟦그래, 내 자매, 내 찬란한 것아. 너를 돌보고 섬기는 건 베아트리체의 몫이야.|Yes, my sister, my splendour, it shall be Beatrice’s task to nurse and serve thee⟧” 그날 밤 조반니는 꿈을 꾸었다. ⟪⟦꽃과 처녀는 서로 달랐으나 같았고, 어느 모습으로든 기이한 위험을 품고 있었다.|Flower and maiden were different, and yet the same, and fraught with some strange peril in either shape.⟧⟫",
    "아침 햇살 아래 다시 보니 정원은 밤의 꿈과 달리 평범하고 아름다울 뿐이었다. 그날 조반니는 소개장을 들고 아버지의 옛 친구인 의학 교수 피에트로 발리오니를 찾아갔다. 쾌활하던 노교수는 라파치니의 이름이 나오자 말투가 식었다. “⟦그 사람은 인류보다 과학을 한없이 더 아끼네.|he cares infinitely more for science than for mankind.⟧ 쌓아 둔 지식에 ⟦겨자씨 한 알만큼이라도 보태려고|for the sake of adding so much as a grain of mustard seed⟧ 남의 목숨도 제 목숨도 바칠 사람이야.” 라파치니는 모든 약효가 식물의 독에 있다고 믿어 손수 독초를 기른다고 했다. 다만 두 사람은 오래 학문으로 다퉈 온 사이였다. 조반니가 “⟦그에게는 딸이 있습니다.|He has a daughter.⟧” 하자 교수는 웃었다. 파도바 젊은이들이 다들 그 딸에게 빠져 있지만 얼굴을 본 사람은 몇 안 된다고 했다.",
    "돌아오는 길에 조반니는 꽃다발을 사서 창가 그늘에 숨어 정원을 내려다보았다. 베아트리체가 나와 보랏빛 관목을 와락 끌어안더니 꽃 한 송이를 꺾었다. 교수 집에서 마신 포도주 탓이 아니라면, 꺾인 줄기의 물방울이 발치를 기던 주황빛 도마뱀 머리에 떨어진 것 같았다. 도마뱀은 몸을 비틀더니 꼼짝하지 않았다. 베아트리체는 놀라지 않고 슬프게 성호를 긋고는 그 꽃을 가슴에 꽂았다. 조반니는 떨며 혼잣말을 했다. ⟪⟦“이 존재는 무엇인가? 아름답다고 불러야 하나, 말할 수 없이 끔찍하다고 해야 하나?”|What is this being? Beautiful shall I call her, or inexpressibly terrible?⟧⟫ 이어 담을 넘어온 고운 날벌레 하나가 그 머리 둘레를 맴돌았는데, 조반니 눈에는 그것이 그녀의 숨결 말고는 아무 까닭 없이 떨어져 죽는 것처럼 보였다. 조반니가 몸을 움직이자 베아트리체가 창을 올려다보았고, 조반니는 꽃다발을 던졌다. “아가씨, ⟦깨끗하고 건강한 꽃입니다. 조반니 구아스콘티를 위해 달아 주십시오.|there are pure and healthful flowers. Wear them for the sake of Giovanni Guasconti.⟧” 베아트리체는 보랏빛 꽃으로 갚고 싶지만 던져도 닿지 않을 거라며 웃고는, 꽃다발을 주워 서둘러 집으로 향했다. 문 아래로 사라지는 순간, 조반니는 ⟪!⟦그 아름다운 꽃다발이 벌써 그 손에서 시들기 시작한|his beautiful bouquet was already beginning to wither in her grasp⟧⟫ 것을 본 것만 같았다. 그 먼 데서 가려낼 수는 없으니, 부질없는 생각이었다."
   ],
   "q": {
    "ko": "꽃과 처녀는 서로 달랐으나 같았고, 어느 모습으로든 기이한 위험을 품고 있었다.",
    "en": "Flower and maiden were different, and yet the same, and fraught with some strange peril in either shape.",
    "who": "「라파치니의 딸」"
   },
   "qAt": 3,
   "note": "조반니는 창 아래 정원을 두고 하룻밤 사이에 두 번 다르게 보았다. 밤에는 위험을 품은 꽃과 아가씨를 꿈꾸었고, 아침에는 모든 것이 평범해 보였다. 시든 꽃다발도 ‘부질없는 생각’이라 여기려 했다. 끌리는 사람에 대한 경고는 처음엔 이렇게 작고 흐릿하다. 그것을 접어 두는 손이 이 이야기를 끝까지 끌고 간다."
  },
  {
   "t": "손등의 보랏빛 자국",
   "sub": "「라파치니의 딸」에서",
   "when": "「라파치니의 딸」 · 파도바 · 라파치니의 정원",
   "prev": "파도바 셋방 창 아래 독초 정원에서 조반니는 베아트리체를 보았다. 그 손에서 꽃다발이 시드는 것 같았다.",
   "brk": [
    1,
    5
   ],
   "p": [
    "그 뒤로 여러 날, 조반니는 정원 쪽 창을 피했다. 베아트리체가 정말 그런 무서운 성질을 지녔든 아니든, ⟦적어도 맹렬하고 은밀한 독 하나를 그의 몸속에 스며들게 한 것|she had at least instilled a fierce and subtle poison into his system⟧은 분명했다. 그것은 사랑도 공포도 아니었다. ⟪⟦사랑과 공포 둘 다에게서 나와 두 부모를 다 닮은 거친 자식이어서, 하나처럼 타오르고 다른 하나처럼 떨었다.|a wild offspring of both love and horror that had each parent in it, and burned like one and shivered like the other.⟧⟫ 열을 식히려 거리를 빠르게 걷던 어느 날, 발리오니 교수가 그를 붙잡았다. 그때 검은 옷의 병약한 남자가 지나가며 조반니를 뚫어지게 보았다. 라파치니였다. 교수가 다급하게 말했다. “⟦자네는 라파치니의 실험 대상일세!|you are the subject of one of Rappaccini’s experiments!⟧” 조반니는 팔을 뿌리치고 달아났다.",
    "하숙 문간에서 리자베타 할멈이 조반니의 망토를 붙잡았다. 할멈이 웃으며 속삭였다. “⟦들어 보시구려, 나리! 정원으로 들어가는 비밀 문이 있다오!|Listen, signor! There is a private entrance into the garden!⟧” 조반니는 할멈 손에 금화 한 닢을 쥐여 주며 길을 안내하라고 했다. 할멈이 교수가 말한 음모와 한패일지 모른다는 의심이 스쳤지만 발을 멈추게 하지는 못했다. ⟦그녀가 천사이든 악마이든 상관없었다.|It mattered not whether she were angel or demon⟧ 조반니는 이미 베아트리체의 테두리 안에 들어 있었다. 할멈은 어두운 통로 몇 개를 지나 문 하나를 열었다. 숨은 문을 덮은 덩굴을 헤치고 나서자, 조반니는 제 창 바로 아래, 라파치니 박사의 정원 한가운데에 서 있었다.",
    "그토록 꿈꾸던 곳인데도 마음은 이상하리만큼 차분했다. 풀들은 하나같이 사납고 부자연스러웠다. 여러 종을 뒤섞어 ⟦더는 신이 만든 것이 아니라 사람의 타락한 공상이 낳은 괴물 같은 자식|no longer of God’s making, but the monstrous offspring of man’s depraved fancy⟧인 풀도 있었다. 비단 옷자락 소리에 돌아보니 베아트리체가 반가운 얼굴로 다가오고 있었다. 베아트리체는 자기가 아는 것은 꽃의 빛깔과 향기뿐이라고 했다. “⟦당신 눈으로 보는 것 말고는 저에 대해 아무것도 믿지 마세요.|Believe nothing of me save what you see with your own eyes.⟧” 지난 장면들이 떠오른 조반니는, 차라리 당신 입에서 나오는 것만 믿으라고 해 달라고 했다. 베아트리체는 뺨을 붉히면서도 조반니의 눈을 똑바로 보았다. ⟪“⟦감각에는 참이라도 본질은 거짓일 수 있어요. 하지만 베아트리체 라파치니의 입술에서 나오는 말은 마음 깊은 데서부터 참이에요.|If true to the outward senses, still it may be false in its essence; but the words of Beatrice Rappaccini’s lips are true from the depths of the heart outward.⟧”⟫",
    "둘은 정원을 거닐다 부서진 분수 곁 관목 앞에 이르렀다. 조반니가 전에 약속받은 꽃을 기념으로 꺾겠다며 손을 뻗자, 베아트리체가 비명을 지르며 달려들어 온 힘으로 그 손을 잡아끌었다. “만지지 마세요! ⟦목숨이 아깝거든 절대 안 돼요! 그건 치명적이에요!|Not for thy life! It is fatal!⟧” 베아트리체는 얼굴을 가리고 달아났고, 문간 그늘에서는 라파치니 박사가 이 장면을 지켜보고 있었다. 이튿날 아침, 조반니는 오른손이 타는 듯이 아파 잠에서 깼다. 꽃을 꺾으려던 순간 베아트리체가 잡았던 바로 그 손이었다. ⟪!⟦그 손등에는 작은 손가락 네 개 같은 보랏빛 자국이 있었고, 손목에는 가는 엄지 자국이 있었다.|On the back of that hand there was now a purple print like that of four small fingers, and the likeness of a slender thumb upon his wrist.⟧⟫ 조반니는 손수건으로 손을 감고는 곧 아픔을 잊고 베아트리체 생각에 잠겼다.",
    "두 번째 만남이 왔고, 세 번째, 네 번째가 이어졌다. 정원에서 만나는 시간은 이제 조반니의 하루 전부였다. 베아트리체도 다르지 않아서, 조반니가 늦으면 창 아래에서 불렀다. “⟦조반니! 조반니! 왜 늦어요? 내려와요!|Giovanni! Giovanni! Why tarriest thou? Come down!⟧” 그러면 조반니는 ⟦독 있는 꽃들의 그 에덴|that Eden of poisonous flowers⟧으로 서둘러 내려갔다. 둘은 눈빛으로도 말로도 사랑을 나누었지만, ⟦입술을 맞춘 적도, 손을 맞잡은 적도 없었다|there had been no seal of lips, no clasp of hands⟧. 조반니가 선을 넘으려 할 때마다 베아트리체는 너무도 슬프고 엄한 얼굴이 되어 말 한마디 없이 그를 물렸다. 그럴 때면 끔찍한 의심이 괴물처럼 조반니의 가슴속 동굴에서 솟아올랐다.",
    "몇 주 뒤, 발리오니 교수가 하숙으로 찾아와 옛 책에서 읽었다는 이야기를 꺼냈다. 인도의 한 왕이 알렉산드로스 대왕에게 아름다운 여인을 보냈는데, 그 숨결에서 페르시아 장미 정원보다 짙은 향기가 났다. 한 의사가 그 여인의 비밀을 알아냈다. “그 여인은 ⟦태어날 때부터 독을 먹고 자라 온 본성이 독에 젖었고, 마침내 그 자신이 세상에서 가장 치명적인 독이 되어 있었네.|had been nourished with poisons from her birth upward, until her whole nature was so imbued with them that she herself had become the deadliest poison in existence.⟧ ⟦그 사랑은 독이었을 테고, 그 포옹은 죽음이었겠지.|Her love would have been poison—her embrace death.⟧” 조반니가 유치한 우화라고 받아치자 교수는 방에 감도는 기이한 향기를 따지더니, 그 우화가 라파치니의 학문으로 베아트리체에게서 참이 되었다고 했다. 그리고 첼리니가 빚은 작은 은병을 내놓았다. “⟦이 해독제 한 모금이면 보르자 가문의 가장 지독한 독도 해가 없어졌을 걸세.|One little sip of this antidote would have rendered the most virulent poisons of the Borgias innocuous.⟧” 베아트리체에게 주고 결과를 기다리라는 말을 남기고 교수는 떠났다."
   ],
   "q": {
    "ko": "하지만 제 학식에 관한 그런 이야기는 믿지 마세요. 당신 눈으로 보는 것 말고는 저에 대해 아무것도 믿지 마세요.",
    "en": "But pray, signor, do not believe these stories about my science. Believe nothing of me save what you see with your own eyes.",
    "who": "베아트리체 · 「라파치니의 딸」"
   },
   "qAt": 2,
   "note": "“당신 입에서 나오는 것만 믿으라고 하십시오.” 조반니는 눈으로 본 것보다 사랑하는 사람의 말을 믿겠다고 했다. 그러나 손등에 보랏빛 자국이 남은 아침, 손수건 한 장으로 그것을 덮고 다시 꿈에 잠겼다. 믿음이 단단한지는 말할 때보다 불편한 증거를 마주한 날에 드러난다."
  },
  {
   "t": "거미줄에 내쉰 숨",
   "sub": "「라파치니의 딸」에서",
   "when": "「라파치니의 딸」 · 파도바 · 라파치니의 정원",
   "prev": "조반니는 날마다 정원에서 베아트리체를 만났다. 발리오니 교수는 독으로 자란 여인 이야기를 하며 해독제를 건넸다.",
   "brk": [
    2
   ],
   "p": [
    "교수의 말을 듣고도 조반니는 베아트리체를 놓지 않았다. 다만 의심했다. 베아트리체의 손에서 싱싱한 꽃이 시드는지 가까이서 보려고 아침 이슬이 맺힌 꽃다발을 샀다. 만날 시간이 되자 조반니는 거울 앞에 섰다. “적어도 ⟦그 독은 아직 내 몸에 스며들지 않았어. 나는 그 손에서 죽을 꽃이 아니야.|her poison has not yet insinuated itself into my system. I am no flower to perish in her grasp.⟧” 그런데 손에 든 ⟪!⟦그 이슬 젖은 꽃들이 벌써 고개를 숙이기 시작했다|those dewy flowers were already beginning to droop⟧⟫. 조반니는 대리석처럼 하얗게 질렸다. 방에 향기가 감돈다던 교수의 말이 떠올랐다. 제 숨결 속의 독이었던 게 틀림없었다. 조반니는 방의 낡은 천장 돌림띠에 부지런히 줄을 치는 거미에게 몸을 숙여 길고 깊게 숨을 내쉬었다. 거미가 일을 멈추었다. 한 번 더, 이번에는 마음속 독기까지 실어 숨을 내쉬자 ⟦거미는 다리를 경련하듯 오므리더니 창에 죽은 채 매달렸다.|The spider made a convulsive gripe with his limbs and hung dead across the window.⟧ 조반니가 제게 중얼거렸다. “저주받았다! ⟦이 독한 벌레마저 네 숨에 죽을 만큼 너는 독해졌단 말이냐?|Hast thou grown so poisonous that this deadly insect perishes by thy breath?⟧” 그때 정원에서 다정한 목소리가 올라왔다. “조반니! 시간이 지났어요! 내려와요!”",
    "정원에 내려가 베아트리체의 밝은 눈과 마주하자, 조반니의 분노는 시무룩한 무감각으로 가라앉았다. 베아트리체는 둘 사이에 누구도 건널 수 없는 검은 심연이 생겼음을 곧 알아챘다. 분수 곁 관목 앞에서 조반니가 불쑥 이 나무가 어디서 왔느냐고 물었다. “⟦아버지가 만드셨어요.|My father created it⟧” 베아트리체가 처음 숨을 쉰 그 시각에 이 나무가 땅에서 솟았고, 베아트리체는 나무와 함께 자라며 그 숨결을 먹고 컸다고 했다. 그 운명이 자기를 사람들에게서 떼어 놓았다고 했다. “⟦사랑하는 조반니, 하늘이 당신을 보내기 전까지 당신의 가엾은 베아트리체는 아, 얼마나 외로웠는지요!|Until Heaven sent thee, dearest Giovanni, oh, how lonely was thy poor Beatrice!⟧”",
    "그 말에 조반니의 분노가 먹구름을 찢는 번개처럼 터졌다. “저주받은 여자! 외로움이 지겨워 나까지 삶의 온기에서 떼어 내 그 끔찍한 세계로 꾀어 들였구나! 네가 내 혈관을 독으로 채웠어! ⟦우리 숨이 남들에게처럼 우리 자신에게도 치명적이라면, 형언할 수 없는 증오의 입맞춤으로 입술을 맞대고 함께 죽자!|if our breath be happily as fatal to ourselves as to all others, let us join our lips in one kiss of unutterable hatred, and so die!⟧” 베아트리체는 자기가 끔찍한 존재인 것은 맞지만, 조반니는 정원을 떠나 자기를 잊으면 그만이 아니냐고 물었다. 모른 척한다고 여긴 조반니는 꽃향기를 찾아 날아든 여름 벌레 떼에 숨을 내쉬었다. 스무 마리도 넘게 땅에 떨어져 죽었고, 조반니는 베아트리체를 보며 쓰디쓰게 웃었다.",
    "“보여요! 보여요!” 베아트리체가 비명을 질렀다. “⟦아버지의 치명적인 학문이에요! 아니에요, 조반니, 제가 한 게 아니에요!|It is my father’s fatal science! No, no, Giovanni; it was not I!⟧ 저는 당신을 사랑하며 잠시 곁에 있다가 보내 드리고, 마음에 모습만 남기려 했어요. ⟪⟦제 몸은 독을 먹고 자랐어도 제 영혼은 하느님의 피조물이라, 날마다 먹는 양식처럼 사랑을 갈망해요.|though my body be nourished with poison, my spirit is God’s creature, and craves love as its daily food.⟧⟫” 분노를 다 쏟아 낸 조반니에게 슬프고 애틋한 마음이 밀려왔다. 사람들 한가운데 서 있어도 둘은 완전히 외톨이일 것이었다. 조반니는 아직 둘이 평범한 몸으로 돌아갈 희망을 품었다. 그러나 그 사랑을 그런 말로 짓밟은 뒤에 그런 희망은 없었다.",
    "“사랑하는 베아트리체, 우리 운명은 아직 그리 절망적이지 않소.” 조반니는 품에서 은병을 꺼내, 현명한 의사가 장담한 약이니 함께 마시고 깨끗해지자고 했다. 베아트리체가 손을 내밀며 힘주어 말했다. “⟦제가 마실게요. 당신은 결과를 기다려요.|I will drink; but do thou await the result.⟧” 베아트리체가 해독제를 입에 대는 순간, 라파치니 박사가 문에서 나와 천천히 다가왔다. 평생 매달린 작품을 마침내 완성한 예술가처럼 의기양양하게, 박사는 두 사람 위로 축복하듯 두 손을 펼쳤다. 그러나 그 손은 두 사람의 삶에 독을 던져 넣은 손이었다. “내 딸아, 너는 이제 세상에서 외롭지 않다. 저 나무의 꽃을 꺾어 네 신랑의 가슴에 달아 주어라. 이제는 해치지 못한다. 내 학문과 너희 둘의 끌림이 그를 보통 사람들과 다르게 만들었으니. ⟦서로에게는 더없이 소중하고 다른 모두에게는 무서운 존재로, 세상을 지나가거라!|Pass on, then, through the world, most dear to one another and dreadful to all besides!⟧”",
    "베아트리체가 어째서 딸에게 이런 비참한 운명을 지웠느냐고 묻자, 박사는 숨 한 번으로 가장 강한 자를 꺾는 힘이 비참하냐며 ⟦온갖 악에 드러나 있으면서 아무 악도 행하지 못하는 연약한 여자|a weak woman, exposed to all evil and capable of none⟧가 낫더냐고 되물었다. ⟪“⟦저는 두려움을 사기보다 사랑을 받고 싶었어요.|I would fain have been loved, not feared⟧”⟫ 베아트리체가 땅에 주저앉으며 말했다. “안녕, 조반니! ⟪!⟦아, 처음부터 내 본성보다 당신의 본성에 더 많은 독이 있지 않았나요?|Oh, was there not, from the first, more poison in thy nature than in mine?⟧⟫” 독이 생명이었던 베아트리체에게는 강력한 해독제가 곧 죽음이었다. 베아트리체는 아버지와 조반니의 발치에서 숨을 거두었다. 바로 그때 발리오니 교수가 창밖을 내다보며, 승리감과 공포가 뒤섞인 목소리로 외쳤다. “⟦라파치니! 라파치니! 이것이 당신 실험의 결말이오!|Rappaccini! Rappaccini! and is this the upshot of your experiment!⟧”"
   ],
   "q": {
    "ko": "저는 두려움을 사기보다 사랑을 받고 싶었어요.",
    "en": "I would fain have been loved, not feared",
    "who": "베아트리체 · 「라파치니의 딸」"
   },
   "qAt": 4,
   "note": "조반니는 거울 앞에서 꽃다발이 시드는 것을 보고, 정원에 내려가 베아트리체를 탓했다. 정작 그를 독으로 물들인 것은 아버지의 학문이었고, 베아트리체는 “제가 마실게요. 당신은 결과를 기다려요.” 하며 해독제를 먼저 마셨다. 마지막 물음은 지금도 날카롭다. 상처를 받았을 때 그것을 누구에게 쏟아 내는지가 그 사람의 본성을 보여 준다."
  }
 ],
 "cast": [
  {
   "n": "굿맨 브라운",
   "o": "Goodman Brown",
   "r": "주인공",
   "d": "세일럼 마을의 젊은 남편. 결혼 석 달 만에 아내를 두고 해 질 녘 숲길로 떠난다.",
   "ch": 1,
   "main": 1,
   "a": [
    "굿맨 브라운",
    "브라운"
   ]
  },
  {
   "n": "페이스",
   "o": "Faith",
   "r": "브라운의 아내",
   "d": "결혼한 지 석 달 된 아내. 분홍 리본 모자를 쓰고, 오늘 밤만은 떠나지 말라고 남편을 붙잡는다.",
   "ch": 1,
   "main": 1,
   "a": [
    "페이스"
   ]
  },
  {
   "n": "뱀 지팡이의 길손",
   "o": "the fellow-traveller",
   "r": "숲길의 동행",
   "d": "숲에서 브라운을 기다리던 쉰 살쯤의 사내. 브라운을 닮았고 검은 뱀 같은 지팡이를 짚는다.",
   "ch": 1,
   "main": 1,
   "a": [
    "길손"
   ]
  },
  {
   "n": "구디 클로이스",
   "o": "Goody Cloyse",
   "r": "교리 선생 노부인",
   "d": "어린 브라운에게 교리 문답을 가르친 독실한 노부인. 지금도 목사와 함께 그의 신앙을 이끈다.",
   "ch": 1,
   "main": 0,
   "a": [
    "구디 클로이스",
    "클로이스"
   ]
  },
  {
   "n": "목사",
   "o": "the minister",
   "r": "세일럼 마을 목사",
   "d": "세일럼 마을의 선량한 노목사. 브라운이 그 눈길을 마주 보기 두려워할 만큼 우러러보는 사람이다.",
   "ch": 1,
   "main": 0,
   "a": [
    "목사"
   ]
  },
  {
   "n": "구킨 집사",
   "o": "Deacon Gookin",
   "r": "마을 교회 집사",
   "d": "목사와 함께 브라운의 신앙을 이끌어 온 노집사. 그날 밤 숲길에서 그와 닮은 목소리가 들린다.",
   "ch": 2,
   "main": 0,
   "a": [
    "구킨 집사",
    "구킨"
   ]
  },
  {
   "n": "마사 캐리어",
   "o": "Martha Carrier",
   "r": "숲속 모임의 여자",
   "d": "숲속 모임에서 구디 클로이스와 함께 베일 쓴 여자를 바위로 이끈다. 지옥의 여왕이 되리라는 약속을 받았다고 한다.",
   "ch": 3,
   "main": 0,
   "a": [
    "마사 캐리어"
   ]
  },
  {
   "n": "웨이크필드",
   "o": "Wakefield",
   "r": "집을 나간 남편",
   "d": "런던의 중년 남자. 여행을 핑계로 집 옆 거리 셋방에 숨는다. 굼뜨고, 남몰래 묘한 허영을 품었다.",
   "ch": 4,
   "main": 1,
   "a": [
    "웨이크필드"
   ]
  },
  {
   "n": "웨이크필드 부인",
   "o": "Mrs. Wakefield",
   "r": "남겨진 아내",
   "d": "웨이크필드의 아내. 결혼 십 년, 남편의 비밀 좋아하는 버릇을 너그러이 봐준다.",
   "ch": 4,
   "main": 1,
   "a": [
    "웨이크필드 부인"
   ]
  },
  {
   "n": "후퍼 목사",
   "o": "Mr. Hooper",
   "r": "검은 베일의 목사",
   "d": "밀퍼드 마을의 서른 살쯤 된 미혼 목사. 온화한 설교자였는데 어느 안식일 갑자기 검은 베일을 쓰고 나타난다.",
   "ch": 6,
   "main": 1,
   "a": [
    "후퍼 목사",
    "후퍼"
   ]
  },
  {
   "n": "굿맨 그레이",
   "o": "Goodman Gray",
   "r": "마을 교인",
   "d": "후퍼 목사의 교인. 베일 쓴 목사를 보고 우리 목사가 실성했다고 외친다.",
   "ch": 6,
   "main": 0,
   "a": [
    "굿맨 그레이"
   ]
  },
  {
   "n": "엘리자베스",
   "o": "Elizabeth",
   "r": "목사의 약혼녀",
   "d": "후퍼 목사와 혼인을 약속한 여인. 처음에는 마을에서 유일하게 베일을 겁내지 않고 그 까닭을 묻는다.",
   "ch": 7,
   "main": 1,
   "a": [
    "엘리자베스"
   ]
  },
  {
   "n": "클라크 목사",
   "o": "Mr. Clark",
   "r": "이웃 마을 목사",
   "d": "웨스트버리의 젊고 열성적인 목사. 임종을 앞둔 후퍼 목사의 베일을 벗기려 한다.",
   "ch": 7,
   "main": 0,
   "a": [
    "클라크 목사",
    "클라크"
   ]
  },
  {
   "n": "에일머",
   "o": "Aylmer",
   "r": "과학자, 남편",
   "d": "자연의 비밀을 캐는 뛰어난 과학자. 갓 결혼한 아내의 뺨에 있는 작은 반점을 견디지 못한다.",
   "ch": 8,
   "main": 1,
   "a": [
    "에일머"
   ]
  },
  {
   "n": "조지애나",
   "o": "Georgiana",
   "r": "에일머의 아내",
   "d": "왼쪽 뺨에 작은 손 모양 반점이 있는 아름다운 여인. 남편의 눈길에 반점을 없애 달라고 한다.",
   "ch": 8,
   "main": 1,
   "a": [
    "조지애나"
   ]
  },
  {
   "n": "아미나다브",
   "o": "Aminadab",
   "r": "에일머의 조수",
   "d": "키는 작고 덩치가 큰 실험실 하인. 원리는 몰라도 주인의 실험을 솜씨 있게 해낸다.",
   "ch": 8,
   "main": 0,
   "a": [
    "아미나다브"
   ]
  },
  {
   "n": "조반니 구아스콘티",
   "o": "Giovanni Guasconti",
   "r": "남쪽에서 온 유학생",
   "d": "이탈리아 남쪽에서 파도바 대학에 공부하러 온 젊은이. 셋방 창 아래 정원의 아가씨에게 마음을 빼앗긴다.",
   "ch": 10,
   "main": 1,
   "a": [
    "조반니",
    "구아스콘티"
   ]
  },
  {
   "n": "베아트리체",
   "o": "Beatrice",
   "r": "라파치니의 딸",
   "d": "라파치니 박사의 딸. 아버지의 독초 정원에서 자라, 아버지도 피하는 꽃을 손으로 만지고 향을 맡는다.",
   "ch": 10,
   "main": 1,
   "a": [
    "베아트리체"
   ]
  },
  {
   "n": "라파치니 박사",
   "o": "Dr. Giacomo Rappaccini",
   "r": "독초를 기르는 의사",
   "d": "베아트리체의 아버지이자 이름난 의사. 독초 정원을 가꾸며, 사람보다 과학을 더 아낀다는 평을 듣는다.",
   "ch": 10,
   "main": 1,
   "a": [
    "라파치니"
   ]
  },
  {
   "n": "발리오니 교수",
   "o": "Professor Pietro Baglioni",
   "r": "의학 교수",
   "d": "파도바 대학 의학 교수로 조반니 아버지의 옛 친구. 쾌활하지만 라파치니와는 오랜 경쟁 사이다.",
   "ch": 10,
   "main": 0,
   "a": [
    "발리오니"
   ],
   "w": "피에트로 발리오니|를 찾아갔다"
  },
  {
   "n": "리자베타 할멈",
   "o": "Dame Lisabetta",
   "r": "셋방 집의 할멈",
   "d": "조반니의 셋방을 치워 주는 할멈. 창 아래 정원이 라파치니 박사의 것이라고 알려 준다.",
   "ch": 10,
   "main": 0,
   "a": [
    "리자베타"
   ]
  }
 ],
 "gloss": [
  {
   "w": "세일럼",
   "ch": 1,
   "k": "시대",
   "d": "매사추세츠의 청교도 마을. 1692년 마녀 고발이 시작된 곳이다. 작가 호손의 고조부 존 호손은 그때 고발된 이들을 심문한 판사였다."
  },
  {
   "w": "굿맨",
   "ch": 1,
   "k": "말뜻",
   "d": "이름이 아니라 17세기 뉴잉글랜드에서 신사 계급 아래의 가장(家長)에게 붙이던 호칭. 결혼한 여자에게는 ‘구디’(굿와이프)를 썼다."
  },
  {
   "w": "청교도",
   "ch": 1,
   "k": "종교",
   "d": "영국 국교회를 더 엄격히 개혁하려던 개신교도. 뉴잉글랜드에 건너와 신앙 중심의 마을을 세웠다."
  },
  {
   "w": "퀘이커",
   "ch": 1,
   "k": "종교",
   "d": "17세기 영국에서 생긴 개신교의 한 갈래. 청교도가 다스리던 매사추세츠에서는 이들을 매질하고 내쫓았다."
  },
  {
   "w": "필립 왕 전쟁",
   "ch": 1,
   "k": "시대",
   "d": "1675~76년 뉴잉글랜드 식민지 주민과, 영국인이 ‘필립 왕’이라 부른 메타콤이 이끈 원주민 사이의 전쟁."
  },
  {
   "w": "집사",
   "ch": 1,
   "k": "종교",
   "d": "교회 살림과 성찬을 돕는 평신도 직분. 마을에서 신앙의 본보기로 존경받는 자리였다."
  },
  {
   "w": "안수식",
   "ch": 2,
   "k": "종교",
   "d": "새 목사를 세우는 개신교 예식. 목사와 집사가 함께 다니던 교회 행사다."
  },
  {
   "w": "인디언 주술사",
   "ch": 2,
   "k": "말뜻",
   "d": "원주민의 치유·의례를 맡은 사람을 청교도들이 부르던 말로, 그들은 이를 마법으로 여겼다."
  },
  {
   "w": "마사 캐리어",
   "ch": 3,
   "k": "인물",
   "d": "1692년 세일럼 마녀재판에서 마녀로 몰려 교수형을 당한 실제 여성. 호손은 실존 인물을 모임에 세웠다."
  },
  {
   "w": "안식일",
   "ch": 3,
   "k": "종교",
   "d": "일을 쉬고 예배드리는 주일. 청교도는 이날의 예배를 무엇보다 엄격히 지켰다."
  },
  {
   "w": "세례",
   "ch": 3,
   "k": "종교",
   "d": "물로 표를 주어 교회 공동체에 받아들이는 예식. 숲속 모임은 이를 악의 무리에 들이는 표로 뒤집는다."
  },
  {
   "w": "역마차",
   "ch": 4,
   "k": "시대",
   "d": "정해진 길을 따라 사람과 짐을 실어 나르던 대형 마차. 웨이크필드는 밤 역마차로 시골에 간다고 둘러댄다."
  },
  {
   "w": "셋방",
   "ch": 4,
   "k": "흐름",
   "d": "웨이크필드가 미리 얻어 둔 작은 방. 자기 집 바로 옆 거리에 있어, 이 방에서 이십 년 동안 집을 지켜본다."
  },
  {
   "w": "약제사",
   "ch": 5,
   "k": "말뜻",
   "d": "약을 지어 팔고 가벼운 병을 돌보던 사람. 그가 집에 드나드는 것은 아내가 앓기 시작했다는 표시다."
  },
  {
   "w": "쇠고리",
   "ch": 5,
   "k": "시대",
   "d": "문을 두드리는 쇠고리를 천으로 감싸 소리를 죽이는 것은 집 안에 중한 병자가 있다는 표시였다."
  },
  {
   "w": "안식일",
   "ch": 6,
   "k": "종교",
   "d": "일을 쉬고 예배하는 날. 이 작품에서는 일요일로, 온 마을이 나들이옷을 입고 예배당에 모이는 날에 베일이 처음 나타난다."
  },
  {
   "w": "크레이프",
   "ch": 6,
   "k": "말뜻",
   "d": "잔주름이 진 얇은 천. 검은 크레이프는 흔히 상복과 상장에 쓰던 천이었다."
  },
  {
   "w": "검은 베일",
   "ch": 6,
   "k": "시대",
   "d": "호손은 원주에서 메인주 요크의 조지프 무디 목사도 평생 얼굴을 가렸다고 적었다. 친구를 실수로 죽인 탓이었고 상징의 뜻은 달랐다고 했다."
  },
  {
   "w": "대표단",
   "ch": 7,
   "k": "흐름",
   "d": "교회가 목사에게 베일의 까닭을 물으러 보낸 교인들. 아무도 입을 떼지 못해 일은 여러 교회의 회의로 넘어갈 듯 남았다."
  },
  {
   "w": "아버지 후퍼",
   "ch": 7,
   "k": "말뜻",
   "d": "오래 섬긴 늙은 목사를 높여 부르는 말로, 뉴잉글랜드 교회들 사이에 이름이 나며 얻은 호칭이다."
  },
  {
   "w": "자연철학",
   "ch": 8,
   "k": "시대",
   "d": "근대 과학이 물리학·화학 등으로 나뉘기 전, 자연을 연구하는 학문을 통틀어 부르던 이름. 에일머가 그 모든 분야에 정통한 과학자임을 말한다."
  },
  {
   "w": "피그말리온",
   "ch": 8,
   "k": "인물",
   "d": "그리스 신화에서 자기가 조각한 여인상을 사랑했고, 그 조각이 살아난 조각가. 에일머는 아내를 자기 작품처럼 완성하려 한다."
  },
  {
   "w": "증류 장치",
   "ch": 9,
   "k": "말뜻",
   "d": "액체를 끓여 생긴 김을 식혀 다시 맑은 액체로 모으는 기구. 에일머가 조지애나에게 줄 마지막 약을 여기서 뽑고 있었다."
  },
  {
   "w": "일지",
   "ch": 9,
   "k": "흐름",
   "d": "에일머가 평생의 실험마다 목적·방법·성패를 손수 적은 커다란 책. 조지애나는 이 책에서 남편의 성공이 늘 이상에 못 미쳤음을 본다."
  },
  {
   "w": "베르툼누스",
   "ch": 10,
   "k": "말뜻",
   "d": "로마 신화의 계절과 과일나무의 신. 그 석상이 덩굴에 덮여 보이지 않을 만큼, 정원의 풀들은 무성하다."
  },
  {
   "w": "에덴",
   "ch": 10,
   "k": "종교",
   "d": "성경에서 하느님이 처음 사람을 둔 동산. 조반니는 독초를 두려워하며 가꾸는 박사를 보고 뒤틀린 에덴을 떠올린다."
  },
  {
   "w": "알렉산드로스 대왕",
   "ch": 11,
   "k": "인물",
   "d": "기원전 4세기 페르시아와 인도 서북부까지 정복한 마케도니아 왕. 교수의 옛이야기 속 여인을 선물받는다."
  },
  {
   "w": "첼리니",
   "ch": 11,
   "k": "인물",
   "d": "벤베누토 첼리니. 16세기 피렌체의 이름난 금은 세공가. 해독제 병이 그만큼 귀한 물건이라는 뜻이다."
  },
  {
   "w": "보르자",
   "ch": 11,
   "k": "시대",
   "d": "15~16세기 이탈리아의 권세가 가문. 독살 소문으로 악명이 높아, 교수는 해독제의 효험을 이 이름에 빗댄다."
  },
  {
   "w": "해독제",
   "ch": 11,
   "k": "흐름",
   "d": "발리오니 교수가 조반니에게 건넨 은병의 약. 교수는 보르자 가문의 독도 듣지 않게 할 만큼 효험이 있다고 장담했다."
  }
 ],
 "after": {
  "plot": [
   "「젊은 굿맨 브라운」: 17세기 말 세일럼 마을. 굿맨 브라운은 아내 페이스의 만류를 뿌리치고 해 질 녘 숲으로 들어가, 브라운을 닮은 뱀 지팡이의 길손과 함께 걷는다. 어릴 적 교리 선생 구디 클로이스, 마을의 목사와 구킨 집사가 모두 그 밤의 모임으로 가는 것을 보고, 하늘에서 떨어진 페이스의 분홍 리본을 쥔 채 절망해 숲속 불타는 바위 앞까지 달려간다. 세례를 받으려는 순간 그는 곁에 선 아내에게 하늘을 우러러보라고 외치고, 정신을 차려 보니 홀로 차가운 바위에 기대 있다. 그 밤이 꿈이었는지는 끝내 알 수 없지만, 브라운은 그날부터 아무도 믿지 못하는 어두운 사람으로 살다 죽는다.",
   "「웨이크필드」: 런던의 한 남편이 여행을 간다며 집을 나서서는 바로 옆 거리에 셋방을 얻어 스무 해를 산다. 아내는 앓고 나서 과부의 삶에 익숙해지고, 그는 십 년 만에 거리에서 아내와 스치고도 돌아가지 못한다. 스무 해째 비 오는 가을 저녁, 그는 하루 집을 비웠던 사람처럼 문을 들어선다. 「목사의 검은 베일」: 밀퍼드 마을의 후퍼 목사는 어느 안식일부터 검은 베일을 쓰고, 약혼녀 엘리자베스가 간청해도 벗지 않는다. 사람들의 두려움 속에 홀로 늙은 그는 임종의 자리에서 둘러선 이들의 얼굴마다 검은 베일이 있다고 말하고, 베일을 쓴 채 묻힌다.",
   "「반점」: 과학자 에일머는 아름다운 아내 조지애나의 왼뺨에 있는 작은 손 모양 반점을 견디지 못한다. 그는 아내를 실험실로 데려가 마지막 약을 먹이고, 반점이 사라지는 순간 아내도 숨을 거둔다. 「라파치니의 딸」: 파도바에 공부하러 온 조반니는 셋방 창 아래 독초 정원에서 라파치니 박사의 딸 베아트리체를 사랑하게 된다. 그녀가 독을 먹고 자라 숨결에 독이 있다는 것, 자기 몸도 이미 물들었다는 것을 알게 된 조반니는 그녀를 저주하고, 발리오니 교수가 준 해독제를 마신 베아트리체는 아버지와 조반니의 발치에서 죽는다."
  ],
  "says": [
   {
    "h": "남의 죄를 보는 눈",
    "p": "숲에서 돌아온 굿맨 브라운은 아침 기도 소리를 듣고도 “저 마법사는 어떤 신에게 기도하는 거지?”라고 묻는다. 그날 밤 그가 무엇을 보았는지는 끝내 밝혀지지 않는다. 분명한 것은 남의 숨은 죄를 다 안다고 믿게 된 그가 아내의 품에서도 몸을 움츠리며 평생을 보냈다는 사실이다. 호손은 악을 본 사람보다, 악만 보게 된 사람이 무엇을 잃는지를 끝까지 따라간다."
   },
   {
    "h": "가린 얼굴, 드러난 마음",
    "p": "후퍼 목사의 베일은 두 겹의 크레이프일 뿐이었다. 그런데 그 앞에서 교인들은 저마다 숨겨 둔 잘못을 떠올렸고, 거울 속 제 모습에 목사 자신도 몸서리쳤다. 임종의 자리에서 목사는 둘러선 이들에게 말한다. “둘러보니, 보라! 얼굴마다 검은 베일이 있구려!” 누구에게나 가장 가까운 이에게도 보이지 않은 마음 한 칸이 있다는 것, 이 짧은 우화는 그 한 칸을 천 한 장으로 보이게 만든다."
   },
   {
    "h": "완벽을 고치려는 손",
    "p": "에일머는 아내 뺨의 작은 반점을 지우려 했고, 라파치니 박사는 딸을 어떤 독에도 다치지 않는 사람으로 만들려 했다. 둘 다 자기 학문을 사랑하는 사람에게 썼고, 둘 다 그 사람을 잃었다. 조지애나는 “에일머, 사랑하는 에일머, 저는 죽어 가요!”라고 말하고, 베아트리체는 “저는 두려움을 사기보다 사랑을 받고 싶었어요.”라고 말한다. 호손은 자연이 남겨 둔 흠과 사람의 몸을 고치려는 지식이 어디서 선을 넘는지를 묻는다."
   }
  ],
  "lessons": [
   "실망한 날에는 내 손에 쥔 증거가 무엇인지 먼저 센다. 브라운이 쥔 것은 리본 한 가닥과 구름 속 목소리였는데, 그는 그날 밤 세상 전체에 판결을 내렸다.",
   "잠깐 물러나 있겠다는 마음이 들 때, 돌아갈 날을 미리 정해 둔다. 웨이크필드는 ‘곧’이라는 말을 스무 해 동안 되뇌었다.",
   "사랑하는 사람의 흠을 고쳐 주고 싶을 때, 그 흠이 그 사람의 어디까지 이어져 있는지 먼저 묻는다. 조지애나의 작은 손 자국은 천사 같은 영혼을 몸에 묶어 두던 끈이었다."
  ],
  "readings": [
   {
    "h": "청교도의 후손이 쓴 청교도 이야기",
    "p": "호손의 고조부 존 호손은 1692년 세일럼 마녀재판의 판사였다. 「젊은 굿맨 브라운」의 숲속 모임에는 그 재판에서 교수형을 당한 실제 인물 마사 캐리어의 이름이 나온다. 그래서 이 단편은 마녀를 고발하던 사회가 남의 죄를 얼마나 쉽게 보았는지를, 그 사회의 후손이 돌아보는 이야기로도 읽힌다."
   },
   {
    "h": "과학 이야기로 읽기",
    "p": "「반점」과 「라파치니의 딸」은 1840년대에 쓰였다. 두 작품의 과학자는 모두 실험실과 정원에서 자연의 비밀을 캐고, 그 결과를 사랑하는 사람의 몸에 쓴다. 그래서 두 단편은 사람을 고치고 바꾸는 기술이 커진 오늘, 그 기술이 누구의 뜻으로 어디까지 쓰여야 하는지를 묻는 이야기로도 다시 읽힌다."
   }
  ],
  "facts": [
   {
    "t": "이름에 더한 W",
    "p": "호손의 집안 성은 본래 ‘Hathorne’이었다. 1692년 세일럼 마녀재판의 판사 존 호손이 그의 고조부다. 너새니얼은 1825년 대학을 마친 무렵 성에 ‘w’를 더해 ‘Hawthorne’으로 쓰기 시작한 것으로 알려져 있다."
   },
   {
    "t": "이름 없이 실린 단편",
    "p": "「젊은 굿맨 브라운」은 1835년 4월 보스턴의 『뉴잉글랜드 매거진』에 지은이 이름 없이 실렸다. 호손의 이름으로 책에 묶인 것은 1846년 단편집 『낡은 목사관의 이끼』에서였다. 「웨이크필드」는 같은 잡지 1835년 5월호에 실렸고, 1837년 『두 번 들려준 이야기』에 「목사의 검은 베일」과 함께 묶였다."
   },
   {
    "t": "낡은 목사관과 산사나무",
    "p": "호손은 1842년 7월 소피아 피바디와 결혼한 날 매사추세츠주 콩코드의 낡은 목사관으로 이사해 세 해를 살았다. 「반점」(1843)과 「라파치니의 딸」(1844)이 그 시절의 작품이다. 「라파치니의 딸」은 처음 잡지에 실릴 때 ‘오베핀 씨’라는 프랑스 작가의 글을 옮긴 것처럼 꾸몄는데, 오베핀(aubépine)은 프랑스어로 산사나무, 곧 영어의 호손(hawthorn)이다."
   }
  ],
  "ask": [
   "그 밤 숲에서 일어난 일이 꿈이었다면, 굿맨 브라운이 잃은 것은 무엇이었을까요?",
   "후퍼 목사가 엘리자베스 앞에서 단 한 번 베일을 들었다면, 두 사람은 어떻게 되었을까요?",
   "베아트리체의 마지막 물음, “처음부터 내 본성보다 당신의 본성에 더 많은 독이 있지 않았나요?”에 여러분은 어떻게 답하겠어요?"
  ]
 },
 "scene": [
  {
   "t": "#24282a",
   "fx": "",
   "bgm": "nh_sarab"
  },
  {
   "t": "#26281f",
   "fx": "",
   "bgm": "nh_sarab"
  },
  {
   "t": "#1b1f1c",
   "fx": "",
   "bgm": "nh_macabre"
  },
  {
   "t": "#221a17",
   "fx": "",
   "bgm": "nh_macabre"
  },
  {
   "t": "#22232a",
   "fx": "",
   "bgm": "nh_medit"
  },
  {
   "t": "#1f2227",
   "fx": "",
   "bgm": "nh_medit"
  },
  {
   "t": "#232221",
   "fx": "",
   "bgm": "nh_sarab"
  },
  {
   "t": "#1c1c1f",
   "fx": "",
   "bgm": "nh_funeral"
  },
  {
   "t": "#2a2224",
   "fx": "",
   "bgm": "nh_andante"
  },
  {
   "t": "#25201f",
   "fx": "",
   "bgm": "nh_andante"
  },
  {
   "t": "#1f2420",
   "fx": "",
   "bgm": "nh_minuet"
  },
  {
   "t": "#22261f",
   "fx": "",
   "bgm": "nh_minuet"
  },
  {
   "t": "#241d24",
   "fx": "",
   "bgm": "nh_funeral"
  }
 ],
 "tracks": {
  "nh_sarab": {
   "t": "「무반주 첼로 모음곡 3번」 중 사라반드",
   "by": "바흐",
   "perf": "파블로 카살스, 첼로(1915년 녹음)",
   "src": "music/nh_sarab.mp4",
   "url": "https://archive.org/details/loc-jukebox-751266-suite-in-c-major-sarabande",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  },
  "nh_macabre": {
   "t": "「죽음의 무도」",
   "by": "생상스",
   "perf": "Prince's Orchestra(1915년 녹음)",
   "src": "music/nh_macabre.mp4",
   "url": "https://archive.org/details/loc-jukebox-651962-danse-macabre",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  },
  "nh_funeral": {
   "t": "「장송 행진곡」(피아노 소나타 2번 3악장, 기악 편곡)",
   "by": "쇼팽",
   "perf": "Richard Keys Biggs · Frederick Gleason(1916년 녹음)",
   "src": "music/nh_funeral.mp4",
   "url": "https://archive.org/details/loc-jukebox-18249-funeral-march",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  },
  "nh_medit": {
   "t": "「타이스」 중 명상곡",
   "by": "마스네",
   "perf": "미샤 엘만, 바이올린 · 요제프 보니메, 피아노(1919년 녹음)",
   "src": "music/nh_medit.mp4",
   "url": "https://archive.org/details/loc-jukebox-290619-meditation",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  },
  "nh_andante": {
   "t": "「안단테 칸타빌레」(현악 사중주 1번 2악장)",
   "by": "차이콥스키",
   "perf": "Boston String Quartet(1916년 녹음)",
   "src": "music/nh_andante.mp4",
   "url": "https://archive.org/details/loc-jukebox-655458-andante-cantabile",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  },
  "nh_minuet": {
   "t": "미뉴에트(현악 오중주 E장조에서)",
   "by": "보케리니",
   "perf": "Florentine Quartet(1915년 녹음)",
   "src": "music/nh_minuet.mp4",
   "url": "https://archive.org/details/loc-jukebox-133978-minuet",
   "lic": "퍼블릭 도메인(Public Domain Mark 1.0, 미 의회도서관 내셔널 주크박스)"
  }
 },
 "playlists": [
  {
   "id": "scene",
   "t": "장면 따라 듣기",
   "d": "장이 바뀌면 곡도 바뀌어요. 청교도 마을의 바흐 첼로, 한밤 숲의 「죽음의 무도」, 파도바 정원의 미뉴에트까지, 1915~1919년의 옛 녹음으로.",
   "cover": "@1"
  }
 ]
};
(window.BOOKS=window.BOOKS||{})[window.BOOK.id]=window.BOOK;
