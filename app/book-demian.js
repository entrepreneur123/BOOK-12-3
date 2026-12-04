/* 『데미안』 원고 데이터 — 한 책 = 한 파일.
   [[한국어|원문]] : 헤세의 원문(1919, Project Gutenberg #41907)을 옮긴 문장. 원문은 scripts/verify_quotes.py로 대조 검증.
   표시 없는 문장 : 원작 장면을 줄여 다시 쓴 부분(원작에 없는 사건·대사는 넣지 않음).
   note : 「지금, 나에게」 — 편집자가 쓴 현대인을 위한 해설(헤세의 말이 아님).
   th : 장의 색조(indigo·slate·mist·paper), mood : 배경 음악의 조성. */
window.BOOK = {
id:'demian',
title:'데미안',
sub:'에밀 싱클레어의 젊은 날 이야기',
author:'헤르만 헤세',
year:1919,
lang:'de',
langName:'독일어',
cover:{img:'img/dm0000.webp',w:853,h:1280,alt:"밤의 지붕들 위 하늘에서, 금빛 머리의 큰 새가 알처럼 갈라지는 지구를 깨고 나온다. 지붕 위에서 한 소년이 올려다본다.",f:[0.5, 0.14],fx:'stars',th:'indigo',mood:'night',
 q:{ko:'나는 내 안에서 저절로 솟아 나오려는 것, 그것대로 살아 보려 했을 뿐이다. 그것이 왜 그토록 어려웠을까?',de:'Ich wollte ja nichts als das zu leben versuchen, was von selber aus mir heraus wollte. Warum war das so sehr schwer?',who:'『데미안』 첫머리'}},
take:[
 ['알을 깨는 용기','태어나려면 익숙한 세계 하나를 깨뜨려야 한다.'],
 ['두려움의 정체','누군가 나를 지배한다면, 그 힘은 대개 내가 내준 것이다.'],
 ['나에게로 가는 길','깨어난 사람에게 의무는 하나, 자기 자신을 찾는 것.']
],
ch:[
{t:'길',sub:'머리말',img:'img/dm0100.webp',pics:[
  {at:0,img:"img/dm0100.webp",alt:"밤, 등잔 아래 책상에서 자기 이야기를 쓰기 시작하는 사람의 뒷모습",f:[0.5,0.5],w:1280,h:853,fx:"dust:warm",m:[["fire",0.79,0.51,0.03,0.06,0.0035,1.3,0.55],["light",0.79,0.55,0.2,0.25,0,0.8,0.32]]},
  {at:1,img:"img/dm0101.webp",alt:"안개 낀 새벽 진창길 위에 남은 발자국",f:[0.5,0.6],w:1280,h:853,m:[["drift",0.5,0.28,0.5,0.2,0.004,0.7],["ripple",0.45,0.62,0.4,0.14,0.0015,1.0]]},
  {at:2,img:"img/dm0102.webp",alt:"별이 뜬 창가에서 눈을 감고 가슴에 손을 얹은 사람, 뒤에는 덮어 둔 책들",f:[0.42,0.36],w:1280,h:853,s:[[0.36,0.3]],fx:"dust:cool",m:[["sway",0.07,0.4,0.08,0.4,0.003,0.8],["fire",0.965,0.47,0.02,0.05,0.0035,1.3,0.55],["light",0.95,0.5,0.12,0.18,0,0.8,0.32]]},
  {at:4,img:"img/dm0104.webp",alt:"해 질 녘 광장을 저마다의 방향으로 건너는 사람들, 한가운데 멈춰 선 한 사람",f:[0.5,0.45],w:1280,h:853,s:[[0.5,0.38]],fx:"dust:warm",m:[["light",0.72,0.88,0.07,0.09,0,0.8,0.32],["light",0.93,0.68,0.06,0.09,0,0.8,0.32],["ripple",0.09,0.88,0.09,0.07,0.0015,1.0]]},
  {at:6,img:"img/dm0106.webp",alt:"어두운 골짜기에서 빛 쪽으로 오르는 오솔길, 앞쪽 고사리 사이에 깨진 알껍데기",f:[0.45,0.5],w:1280,h:853,tr:"dark",m:[["drift",0.75,0.58,0.25,0.25,0.004,0.7],["ripple",0.82,0.9,0.18,0.08,0.0015,1.0],["sway",0.2,0.72,0.2,0.2,0.003,0.8]]},
  {at:7,img:"img/dm0107.webp",alt:"돌 성문 안을 지나 빛 쪽으로 혼자 걸어가는 소년의 뒷모습",f:[0.58,0.6],w:1280,h:853,m:[["fire",0.84,0.2,0.03,0.05,0.0035,1.3,0.55],["light",0.84,0.23,0.13,0.16,0,0.8,0.32],["light",0.6,0.6,0.08,0.2,0,0.8,0.32]]},
  {at:8,img:"img/dm0108.webp",alt:"아침, 작은 도시의 라틴어 학교로 걸어가는 열 살 소년",f:[0.45,0.6],w:1280,h:853,m:[["sway",0.52,0.3,0.12,0.2,0.003,0.8],["ripple",0.25,0.72,0.12,0.06,0.0015,1.0],["drift",0.3,0.1,0.3,0.1,0.004,0.7]]}],
 th:'indigo',mood:'night',p:[
 '⟦내 이야기를 하려면 아주 앞에서부터 시작해야 한다. 할 수만 있다면 훨씬 더 멀리, 유년의 맨 처음 몇 해까지, 그리고 그 너머 내 근원의 아득한 곳까지 거슬러 올라가야 할 것이다.|Um meine Geschichte zu erzählen, muß ich weit vorn anfangen. Ich müßte, wäre es mir möglich, noch viel weiter zurück gehen, bis in die allerersten Jahre meiner Kindheit und noch über sie hinaus in die Ferne meiner Herkunft zurück.⟧',
 '⟦작가들은 소설을 쓸 때 자신이 신이라도 되는 양 군다. 어떤 인간의 이야기든 송두리째 내려다보고 깨달을 수 있다는 듯이, 신이 스스로에게 들려주듯 아무런 베일 없이, 어디서나 본질만을 짚어 그려 낸다.|Die Dichter, wenn sie Romane schreiben, pflegen so zu tun, als seien sie Gott und könnten irgendeine Menschengeschichte ganz und gar überblicken und begreifen und sie so darstellen, wie wenn Gott sie sich selber erzählte, ohne alle Schleier, überall wesentlich.⟧ 나는 그렇게 하지 못한다. 작가들도 실은 못 하기는 마찬가지다. 그래도 내게는 내 이야기가, 어느 작가에게 그의 이야기가 중요한 것보다 더 중요하다. 지어낸 사람이 아니라 실제로 살아 있는, 단 한 번뿐인 한 사람의 이야기이기 때문이다.',
 '⟦나는 나를 아는 자라 부를 수 없다. 나는 찾는 자였고, 지금도 그렇다. 다만 이제는 별에서도 책에서도 찾지 않는다. 내 안에서 피가 술렁이며 들려주는 가르침에 귀 기울이기 시작했을 뿐이다.|Einen Wissenden darf ich mich nicht nennen. Ich war ein Suchender und bin es noch, aber ich suche nicht mehr auf den Sternen und in den Büchern, ich beginne die Lehren zu hören, die mein Blut in mir rauscht.⟧',
 '그러니 내 이야기는 지어낸 이야기처럼 달콤하지도 조화롭지도 않다. ⟦그것은 더는 자기 자신을 속이려 하지 않는 모든 인간의 삶이 그렇듯, 헛소리와 혼란의 맛, 광기와 꿈의 맛이 난다.|sie schmeckt nach Unsinn und Verwirrung, nach Wahnsinn und Traum wie das Leben aller Menschen, die sich nicht mehr belügen wollen.⟧',
 '⟦오늘날 인간이 무엇인지 아는 이는 드물다. 많은 이가 그것을 느끼고, 그래서 더 편히 죽는다. 이 이야기를 다 쓰고 나면 나 또한 더 편히 죽을 것이다.|Wenige wissen heute, was der Mensch ist. Viele fühlen es, und sterben darum leichter, wie ich leichter sterben werde, wenn ich diese Geschichte fertiggeschrieben habe.⟧',
 '⟦사람은 누구나 그저 그 자신일 뿐 아니라, 세계의 온갖 현상이 오직 한 번, 다시는 되풀이되지 않게 교차하는, 단 하나뿐인, 아주 특별한, 어떤 경우에도 중요하고 기묘한 한 점이다.|Jeder Mensch aber ist nicht nur er selber, er ist auch der einmalige, ganz besondere, in jedem Fall wichtige und merkwürdige Punkt, wo die Erscheinungen der Welt sich kreuzen, nur einmal so und nie wieder.⟧',
 '⟪⟦모든 사람의 삶은 자기 자신에게로 가는 길이다. 하나의 길을 찾아가는 시도이며, 오솔길의 암시다.|Das Leben jedes Menschen ist ein Weg zu sich selber hin, der Versuch eines Weges, die Andeutung eines Pfades.⟧⟫ ⟦일찍이 그 누구도 온전히 그 자신이었던 적은 없다. 그럼에도 누구나 그렇게 되려고 애쓴다. 어떤 이는 흐릿하게, 어떤 이는 좀 더 밝게, 저마다 할 수 있는 만큼.|Kein Mensch ist jemals ganz und gar er selbst gewesen; jeder strebt dennoch, es zu werden, einer dumpf, einer lichter, jeder wie er kann.⟧ ⟦누구나 태어날 때의 흔적을, 태고의 점액과 알껍데기를 끝까지 지니고 간다.|Jeder trägt Reste von seiner Geburt, Schleim und Eischalen einer Urwelt, bis zum Ende mit sich hin.⟧ ⟦우리 모두의 근원은 같다. 어머니들이 같고, 우리는 모두 같은 심연에서 나왔다. 그러나 저마다, 깊은 곳에서 던져진 하나의 시도로서, 자기만의 목표를 향해 애쓴다.|Uns allen sind die Herkünfte gemeinsam, die Mütter, wir alle kommen aus demselben Schlunde; aber jeder strebt, ein Versuch und Wurf aus den Tiefen, seinem eigenen Ziele zu.⟧',
 '⟦그러므로 모든 사람의 이야기는 중요하고, 영원하고, 신성하다.|Darum ist jedes Menschen Geschichte wichtig, ewig, göttlich,⟧ 살아서 자연의 뜻을 이루어 가는 한, 사람은 누구나 경이롭고 눈여겨볼 만하다.',
 '⟦나는 내 이야기를, 열 살에서 열한 살 무렵, 우리 작은 도시의 라틴어 학교에 다니던 때 겪은 한 사건으로 시작한다.|Ich beginne meine Geschichte mit einem Erlebnisse der Zeit, wo ich etwa zehn bis elf Jahre alt war und in die Lateinschule unseres Städtchens ging.⟧'],
 q:{ko:'우리는 서로를 이해할 수 있다. 그러나 해석할 수 있는 것은 저마다 자기 자신뿐이다.',de:'Wir können einander verstehen; aber deuten kann jeder nur sich selbst.',who:'머리말'},
 note:'우리는 남의 삶을 이해할 수는 있어도 대신 해석해 줄 수는 없다. 비교와 조언이 넘치는 시대일수록, 내 삶의 뜻을 매기는 일만큼은 끝내 나의 몫으로 남는다. 오늘 하루, 남의 기준이 아닌 내 말로 나를 설명해 보자.'},

{t:'두 세계',sub:'제1장 「두 세계」에서',img:'img/dm0200.webp',pics:[
  {at:0,img:"img/dm0200.webp",alt:"어둑한 골목과 환한 집들이 맞닿은 해 질 녘 길 한가운데 선 소년, 토끼장과 하녀",f:[0.5,0.5],w:1280,h:853,tr:"dark",m:[["light",0.1,0.22,0.07,0.17,0,0.8,0.32],["fire",0.775,0.1,0.025,0.05,0.0035,1.3,0.55],["light",0.64,0.48,0.13,0.13,0,0.8,0.32],["drift",0.63,0.1,0.14,0.1,0.004,0.7]]},
  {at:1,img:"img/dm0201.webp",alt:"밝고 정갈한 거실에서 아침 찬송을 부르는 아버지와 어머니, 두 누이와 소년",f:[0.36,0.42],w:1100,h:853,tr:"dark",fx:"dust:warm",m:[["sway",0.0,0.22,0.14,0.22,0.003,0.8]]},
  {at:2,img:"img/dm0202.webp",alt:"저녁 부엌 등잔 아래 하녀들과 떠돌이 직공이 나누는 유령 이야기, 문가에서 엿듣는 소년",f:[0.552,0.4],w:1160,h:853,tr:"dark",m:[["fire",0.662,0.35,0.022,0.04,0.0035,1.3,0.55],["light",0.662,0.36,0.154,0.16,0,0.8,0.32],["light",1.0,0.5,0.055,0.07,0,0.8,0.32]]},
  {at:3,img:"img/dm0203.webp",alt:"밝은 방에서 어머니에게 한달음에 뛰어들어 안기는 소년",f:[0.48,0.34],w:1280,h:853,fx:"dust:warm",m:[["sway",0.93,0.25,0.07,0.25,0.003,0.8],["sway",0.62,0.14,0.04,0.14,0.003,0.8]]},
  {at:4,img:"img/dm0204.webp",alt:"저녁 예배 때 거실 문가에 앉아 씻은 두 손을 앞치마 위에 얹고 찬송을 따라 부르는 하녀 리나",f:[0.42,0.4],w:1280,h:853,tr:"dark",m:[["fire",0.69,0.37,0.02,0.04,0.0035,1.3,0.55],["light",0.69,0.38,0.12,0.14,0,0.8,0.32]]},
  {at:5,img:"img/dm0205.webp",alt:"밝은 방 창가에서 어둑한 골목 쪽으로 눈과 귀를 돌리는 소년",f:[0.47,0.4],w:1280,h:853,fx:"dust:warm",m:[["sway",0.39,0.39,0.06,0.38,0.003,0.8],["sway",0.93,0.33,0.05,0.3,0.003,0.8],["drift",0.77,0.07,0.1,0.06,0.004,0.7],["light",0.8,0.47,0.03,0.04,0,0.8,0.32]]},
  {at:6,img:"img/dm0206.webp",alt:"해 질 녘 집 문의 놋쇠 손잡이를 잡은 채 골목을 돌아보는 소년",f:[0.58,0.42],w:1280,h:853,m:[["fire",0.1,0.17,0.02,0.04,0.0035,1.3,0.55],["light",0.25,0.46,0.09,0.1,0,0.8,0.32],["light",0.43,0.13,0.04,0.1,0,0.8,0.32],["drift",0.25,0.09,0.11,0.08,0.004,0.7]]}],
 th:'slate',mood:'dusk',p:[
 '그 시절을 떠올리면 많은 것이 향기가 되어 밀려온다. 어둑한 골목과 환한 골목, 집들과 탑, 시계 치는 소리, 따뜻하고 비좁은 방, 토끼와 하녀들의 냄새, 집에서 쓰는 약과 말린 과일의 냄새. ⟦두 세계가 거기서 뒤섞여 흘렀다. 두 개의 극에서 낮과 밤이 왔다.|Zwei Welten liefen dort durcheinander, von zwei Polen her kamen Tag und Nacht.⟧',
 '⟦한 세계는 아버지의 집이었다. 아니, 그보다 더 좁아서, 사실은 내 부모님만을 품고 있었다. 그 세계는 대부분 내게 낯익었다. 그 이름은 어머니와 아버지였고, 사랑과 엄격함, 본보기와 학교였다.|Die eine Welt war das Vaterhaus, aber sie war sogar noch enger, sie umfaßte eigentlich nur meine Eltern. Diese Welt war mir großenteils wohlbekannt, sie hieß Mutter und Vater, sie hieß Liebe und Strenge, Vorbild und Schule.⟧ ⟦그 세계에는 은은한 광채와 맑음과 정갈함이 있었다. 부드럽고 다정한 말, 씻은 손, 깨끗한 옷, 단정한 예절이 거기 있었다. 그곳에서는 아침 찬송을 불렀고, 성탄절을 지켰다.|Zu dieser Welt gehörte milder Glanz, Klarheit und Sauberkeit, hier waren sanfte freundliche Reden, gewaschene Hände, reine Kleider, gute Sitten daheim. Hier wurde der Morgenchoral gesungen, hier wurde Weihnacht gefeiert.⟧',
 '⟦그런데 다른 세계는 바로 우리 집 한가운데서 벌써 시작되었고, 완전히 달랐다. 냄새가 달랐고, 말이 달랐고, 다른 것을 약속하고 다른 것을 요구했다.|Die andere Welt indessen begann schon mitten in unsrem eigenen Hause und war völlig anders, roch anders, sprach anders, versprach und forderte andres.⟧ 하녀들과 떠돌이 직공들, 유령 이야기와 추문. 도살장과 감옥, 술주정뱅이와 악다구니 쓰는 아낙들, 새끼 낳는 암소와 쓰러진 말, 강도와 살인과 자살 이야기. 무시무시하고, 유혹적이고, 섬뜩하고, 수수께끼 같은 것들이 알록달록한 홍수처럼 밀려들었다.',
 '⟦어디서나 이 두 번째의 격렬한 세계가 솟구치고 향기를 풍겼다. 어디서나, 다만 어머니와 아버지가 계신 우리 방들만 빼고. 그리고 그것은 아주 좋은 일이었다.|überall quoll und duftete diese zweite, heftige Welt, überall, nur nicht in unsern Zimmern, wo Mutter und Vater waren. Und das war sehr gut.⟧ 시끄럽고 요란하고 음침하고 난폭한 것들이 있어도, ⟦어머니에게로 한달음에 뛰어들기만 하면 벗어날 수 있었다.|dem man doch mit einem Sprung zur Mutter entfliehen konnte.⟧',
 '⟦그리고 가장 기묘한 것은 두 세계가 얼마나 서로 맞닿아 있었는가, 얼마나 가까이 붙어 있었는가 하는 것이었다!|Und das Seltsamste war, wie die beiden Welten aneinander grenzten, wie nah sie beisammen waren!⟧ 우리 집 하녀 리나가 그랬다. 저녁 예배 때 거실 문가에 앉아, 씻은 두 손을 반듯하게 편 앞치마 위에 얹고 맑은 목소리로 찬송을 따라 부를 때 그녀는 온전히 아버지와 어머니의 것, 밝고 옳은 쪽의 것이었다. 그러나 곧이어 부엌이나 장작 헛간에서 머리 없는 난쟁이 이야기를 들려줄 때, 그녀는 다른 사람이 되었다. 비밀에 둘러싸인, 저쪽 세계의 사람. ⟪⟦모든 것이 그랬다. 무엇보다 나 자신이 그랬다.|Und so war es mit allem, am meisten mit mir selber.⟧⟫',
 '⟦물론 나는 밝고 옳은 세계에 속해 있었다. 나는 부모님의 아이였다. 그러나 내가 눈과 귀를 돌리는 곳마다 어디에나 다른 세계가 있었고, 나 역시 그 다른 세계 속에서 살고 있었다.|Gewiß, ich gehörte zur hellen und richtigen Welt, ich war meiner Eltern Kind, aber wohin ich Auge und Ohr richtete, überall war das andere da, und ich lebte auch im andern,⟧ 그곳에 발을 들일 때마다 어김없이 양심이 찔리고 겁이 났는데도.',
 '⟦때로는 금지된 세계에서 사는 것이 가장 좋기까지 했다. 밝은 쪽으로 돌아가는 일은, 그것이 아무리 필요하고 좋은 일이라 해도, 덜 아름답고 더 따분하고 더 황량한 곳으로 돌아가는 것과 거의 같았다.|Ich lebte sogar zuzeiten am allerliebsten in der verbotenen Welt, und oft war die Heimkehr ins Helle -- so notwendig und gut sie sein mochte -- fast wie eine Rückkehr ins weniger Schöne, ins Langweiligere und Ödere.⟧'],
 q:{ko:'가장 기묘한 것은 두 세계가 얼마나 서로 맞닿아 있었는가, 얼마나 가까이 붙어 있었는가 하는 것이었다.',de:'Und das Seltsamste war, wie die beiden Welten aneinander grenzten, wie nah sie beisammen waren!',who:'제1장 「두 세계」'},
 note:'밝고 옳은 세계와 어둡고 끌리는 세계는 바깥이 아니라 내 안에서 맞닿아 있다. 어느 한쪽만 나라고 우기면 다른 쪽은 그림자가 된다. 내 안의 두 얼굴을 모두 알아보는 데서 어른의 정직함이 시작된다.'},

{t:'맹세',sub:'제1장 「두 세계」에서',img:'img/dm0300.webp',pics:[
  {at:0,img:"img/dm0300.webp",alt:"한가한 오후, 쏘다니던 세 아이 앞에 끼어든 덩치 큰 프란츠 크로머",f:[0.52,0.38],w:1280,h:853,tr:"dark",m:[["sway",0.8,0.13,0.08,0.12,0.003,0.8]]},
  {at:1,img:"img/dm0301.webp",alt:"다리 첫 번째 아치 밑, 앞니 틈으로 침을 뱉는 크로머와 그를 둘러싼 세 아이",f:[0.42,0.34],w:1280,h:853,tr:"slide",fx:"glint:75,58",m:[["ripple",0.78,0.62,0.22,0.15,0.0015,1.0],["sway",0.62,0.13,0.09,0.12,0.003,0.8],["drift",0.84,0.09,0.15,0.09,0.004,0.7]]},
  {at:2,img:"img/dm0302.webp",alt:"아치 밑에서 달아오른 얼굴로 지어낸 사과 도둑 이야기를 늘어놓는 싱클레어와 듣는 아이들",f:[0.42,0.36],w:1280,h:853,m:[["sway",0.88,0.09,0.05,0.07,0.003,0.8],["drift",0.77,0.06,0.22,0.06,0.004,0.7]]},
  {at:3,img:"img/dm0303.webp",alt:"반쯤 감은 눈으로 싱클레어를 꿰뚫어 보며 캐묻는 크로머, 고집스럽게 우기는 싱클레어",f:[0.58,0.4],w:1280,h:853,s:[[0.42,0.32],[0.72,0.36],[0.42,0.32],[0.72,0.36]],tr:"push",m:[["ripple",0.52,0.84,0.11,0.15,0.0015,1.0]]},
  {at:8,img:"img/dm0308.webp",alt:"“맹세할 수 있어?” 크로머가 다그치고, 싱클레어가 하느님과 영혼의 구원을 걸고 맹세하는 장면",f:[0.52,0.33],w:1280,h:853,s:[[0.56,0.25],[0.45,0.21],[0.56,0.25]],fx:"glint:82,48",m:[["ripple",0.84,0.5,0.16,0.18,0.0015,1.0],["sway",0.95,0.13,0.05,0.13,0.003,0.8],["drift",0.8,0.07,0.14,0.07,0.004,0.7]]},
  {at:12,img:"img/dm0312.webp",alt:"햇빛 비치는 창과 묵직한 놋쇠 손잡이의 집 문으로 미끄러져 들어가는 싱클레어, 함께 밀고 들어오는 크로머",f:[0.52,0.4],w:1280,h:853,tr:"slide",m:[["sway",0.09,0.17,0.09,0.17,0.003,0.8],["sway",0.96,0.12,0.04,0.12,0.003,0.8]]},
  {at:13,img:"img/dm0313.webp",alt:"어둑하고 서늘한 타일 복도에서 팔을 잡힌 채 고장 난 은시계를 내미는 싱클레어, 그것을 뿌리치듯 비웃는 크로머",f:[0.53,0.38],w:1280,h:853,s:[[0.47,0.15]],fx:"dust:cool",m:[["light",0.18,0.25,0.035,0.24,0,0.8,0.32]]},
  {at:15,img:"img/dm0315.webp",alt:"평화의 냄새가 사라진 어둑한 복도에 홀로 선 소년",f:[0.5,0.4],w:1280,h:853,fx:"dust:cool",m:[["light",0.72,0.21,0.07,0.2,0,0.8,0.32]]}],
 th:'mist',mood:'umber',p:[
 '어느 한가한 오후, 열 살을 갓 넘긴 나는 이웃 아이 둘과 쏘다니고 있었다. 거기에 덩치 큰 아이 하나가 끼어들었다. ⟦열세 살쯤 된, 억세고 거친 아이. 국민학교에 다니는, 재단사의 아들이었다. 그 아이의 아버지는 술꾼이었고 온 집안이 평판이 나빴다.|ein kräftiger und roher Junge von etwa dreizehn Jahren, ein Volksschüler, der Sohn eines Schneiders. Sein Vater war ein Trinker und die ganze Familie stand in schlechtem Ruf.⟧ 프란츠 크로머. 나는 그 아이가 무서웠다.',
 '우리는 그의 지휘 아래 다리 옆 둑으로 내려가 첫 번째 아치 밑에 숨었다. 녹슨 철사 뭉치와 깨진 사금파리 사이로 물이 느릿느릿 흘렀다. 크로머가 앞니 빠진 틈으로 침을 뱉었다. 겨눈 곳에 정확히. 아이들은 저마다 무용담과 못된 장난을 늘어놓았다. 나만 입을 다물고 있었다. 그런데 바로 그 침묵 때문에 눈에 띌까 봐, 크로머의 분노가 내게 쏠릴까 봐 두려웠다.',
 '⟦마침내 나는, 순전히 두려움 때문에, 나도 이야기를 하기 시작했다. 나는 내가 주인공인 커다란 도둑 이야기를 지어냈다.|Endlich begann ich, aus lauter Angst, auch zu erzählen. Ich erfand eine große Räubergeschichte, zu deren Helden ich mich machte.⟧ 에크 방앗간 옆 과수원에서 밤에 친구 하나와 사과를 한 자루 가득 훔쳤노라고. ⟦그것도 흔한 사과가 아니라 순전히 최상품 레네트와 골드파르메네, 제일 좋은 품종만으로.|und nicht etwa gewöhnliche, sondern lauter feinste Reinetten und Goldparmänen, die besten Sorten.⟧ 말하는 사이 나는 달아올랐고, 지어내는 일에 취해 버렸다.',
 '⟦프란츠 크로머는 반쯤 감은 눈으로 나를 꿰뚫어 보더니 위협하는 목소리로 물었다.|Franz Kromer aber sah mich aus halb zugekniffenen Augen durchdringend an und fragte mit drohender Stimme:⟧',
 '“그거 정말이야?”',
 '“그럼.”',
 '“정말로, 틀림없이?”',
 '⟦“그래, 정말로, 틀림없이.” 나는 고집스럽게 우겼다. 속으로는 두려움에 숨이 막히면서.|»Ja, wirklich und wahrhaftig,« beteuerte ich trotzig, während ich innerlich vor Angst erstickte.⟧',
 '“맹세할 수 있어?”',
 '⟦나는 몹시 놀랐다. 그러나 곧바로 그렇다고 대답했다.|Ich erschrak sehr, aber ich sagte sofort Ja.⟧',
 '⟦“그럼 말해. 하느님과 내 영혼의 구원을 걸고!”|»Also sag: Bei Gott und Seligkeit!«⟧',
 '나는 말했다. “하느님과 내 영혼의 구원을 걸고.” “흥, 됐어.” 그는 그렇게 말하고 돌아앉았다.',
 '끝난 줄 알았다. 그러나 그는 우리 집 문 앞까지 따라왔다. 햇빛이 비치는 창, 어머니 방의 커튼, 묵직한 놋쇠 손잡이. ⟦오, 귀향이여! 오, 좋은, 축복받은 귀가여. 밝은 곳으로, 평화 속으로!|O Heimkehr! O gute, gesegnete Rückkunft nach Hause, ins Helle, in den Frieden!⟧ 나는 재빨리 문을 열고 미끄러져 들어갔다. ⟪!그 순간 크로머가 함께 밀고 들어왔다.⟫ 어둑하고 서늘한 타일 복도에서 그가 내 팔을 잡았다. 쇠처럼 단단한 손이었다.',
 '과수원 주인이 사과 도둑을 알려 주는 사람에게 2마르크를 준다고 했다더라. 그는 낮게 속삭였다. 자기는 가난하니 2마르크를 벌 수 있으면 벌어야겠다고. 내가 맹세까지 한 그 도둑질을 일러바치겠다는 뜻이었다. 주머니를 다 뒤져도 아무것도 없었다. 나는 할머니에게서 물려받은 은시계를 꺼내 내밀었다. 고장 나서 가지도 않는 시계였다.',
 '⟦“네 은이고 낡은 시계고, 나는 관심 없어!”|»Ich pfeife auf dein Silber und auf deine alte Uhr da!«⟧ 그가 바란 것은 돈이었다. 내일 학교가 끝나면 아래 시장으로 2마르크를 가져오라고, 안 가져오면 두고 보라고 했다. 용돈도 받지 못하던 내게 2마르크는 백 마르크, 천 마르크만큼이나 까마득한 돈이었다.',
 '⟪⟦우리 집 복도에서는 더 이상 평화와 안전의 냄새가 나지 않았다. 세상이 내 주위에서 무너져 내렸다.|Unsre Hausflur roch nicht mehr nach Frieden und Sicherheit, die Welt brach um mich zusammen.⟧⟫'],
 q:{ko:'우리 집 복도에서는 더 이상 평화와 안전의 냄새가 나지 않았다. 세상이 내 주위에서 무너져 내렸다.',de:'Unsre Hausflur roch nicht mehr nach Frieden und Sicherheit, die Welt brach um mich zusammen.',who:'제1장 「두 세계」'},
 note:'거짓말은 대개 악의가 아니라 소속되고 싶은 마음, 무시당하기 싫은 두려움에서 나온다. 단톡방에서, 회식 자리에서 나를 부풀린 적이 있다면 기억하자. 작은 허세가 남의 손에 나를 쥐고 흔들 손잡이를 쥐여 준다.'},

{t:'휘파람',sub:'제1장 · 제2장에서',img:'img/dm0400.webp',pics:[
  {at:0,img:"img/dm0400.webp",alt:"어두운 계단 맨 아랫단에 웅크려 우는 소년을, 장작을 가지러 내려온 리나가 찾아낸 장면",f:[0.52,0.37],w:1280,h:853,m:[["light",0.54,0.05,0.05,0.05,0,0.8,0.32],["light",0.945,0.14,0.03,0.05,0,0.8,0.32]]},
  {at:1,img:"img/dm0401.webp",alt:"현관 옷걸이에 걸린 아버지의 모자와 어머니의 양산을 올려다보는 소년, 매트에 묻은 진흙과 발밑의 그림자",f:[0.62,0.4],w:1280,h:853,fx:"dust:warm",m:[["light",0.33,0.31,0.08,0.27,0,0.8,0.32]]},
  {at:2,img:"img/d04e.webp",s:[[0.12,0.65],[0.57,0.65],[0.38,0.51]],cap:"막스 클링거 〈추적〉, 『에칭 스케치』 연작 연대 미상 · 메트로폴리탄 미술관",f:[0.5, 0.7],w:831,h:1280},
  {at:3,img:"img/d04b.webp",s:[[0.45,0.54],[0.19,0.78],[0.12,0.88]],cap:"아돌프 멘첼 〈리터슈트라세 화가의 거실〉 1851년 · 메트로폴리탄 미술관",f:[0.45, 0.55],w:1111,h:1280},
  {at:5,img:"img/d04c.webp",s:[[0.12,0.88],[0.66,0.88],[0.57,0.12]],cap:"에드바르 뭉크 〈달빛. 생클루의 밤〉 1895년 · 시카고 미술관",f:[0.5, 0.45],w:578,h:696},
  {at:7,img:"img/d04f.webp",s:[[0.41,0.26],[0.15,0.12],[0.88,0.12]],cap:"카스파르 다비트 프리드리히 원화·크리스티안 프리드리히 판각 〈거미줄 앞의 여인〉 1803년 · 메트로폴리탄 미술관",f:[0.55, 0.5],w:914,h:1280},
  {at:9,img:"img/d04g.webp",s:[[0.55,0.48],[0.35,0.8],[0.69,0.7]],cap:"조르주 레멘 〈부르주아의 실내〉 1890–91년 · 시카고 미술관",f:[0.4, 0.5],w:1280,h:1017},
  {at:10,img:"img/d04d.webp",s:[[0.49,0.58],[0.57,0.12],[0.15,0.6]],cap:"막스 클링거 〈가로수 길(Die Chaussee)〉, 『네 개의 풍경』 연작 1883년 · 메트로폴리탄 미술관",f:[0.5, 0.5],w:904,h:1280}],
 th:'paper',mood:'night',p:[
 '위층으로 올라갈 수가 없었다. 어둠 속 계단 맨 아랫단에 웅크리고 앉아 불행에 나를 내맡겼다. 장작을 가지러 내려온 리나가 울고 있는 나를 찾아냈다.',
 '현관 옷걸이에는 아버지의 모자와 어머니의 양산이 걸려 있었다. 고향과 다정함이 그 모든 것에서 흘러나와 나를 맞았다. ⟦그러나 그 모든 것은 이제 더 이상 내 것이 아니었다.|Aber das alles gehörte mir jetzt nicht mehr,⟧ ⟦내 발에는 문 앞 매트에 닦아 낼 수 없는 오물이 묻어 있었고, 나는 고향의 세계가 알지 못하는 그림자를 데리고 들어왔다.|Ich trug Schmutz an meinen Füßen, den ich nicht an der Matte abstreifen konnte, ich brachte Schatten mit mir, von denen die Heimatwelt nicht wußte.⟧',
 '⟦내 죄는 이것이나 저것이 아니었다. 내 죄는 내가 악마에게 손을 내밀었다는 것이었다.|Meine Sünde war nicht dies oder das, meine Sünde war, daß ich dem Teufel die Hand gegeben hatte.⟧ 왜 따라갔던가? 왜 아버지에게보다 크로머에게 더 고분고분했던가? 왜 도둑질을 꾸며 내고, 죄를 무용담처럼 뽐냈던가? ⟦이제 악마가 내 손을 쥐고 있었다. 이제 적이 내 뒤를 쫓고 있었다.|Nun hielt der Teufel meine Hand, nun war der Feind hinter mir her.⟧',
 '그날 저녁, 아버지가 젖은 신발 때문에 나를 꾸짖었다. 그때 내 안에서 낯설고 악한 감정 하나가 번득였다. 미늘이 돋친, 베일 듯 날카로운 감정. 나는 아버지보다 내가 우월하다고 느꼈다! ⟦“아버지가 아신다면!” 나는 생각했다. 그리고 살인을 자백해야 할 범인이 빵 한 조각 훔친 일로 심문받는 듯한 기분이 들었다.|»Wenn du wüßtest!« dachte ich, und kam mir vor wie ein Verbrecher, den man wegen einer gestohlenen Semmel verhört, während er Morde zu gestehen hätte.⟧',
 '저녁 기도 시간, 내가 가장 좋아하던 찬송을 불렀지만 나는 따라 부르지 못했다. 아버지가 축복의 말을 마칠 때 나는 그 둥근 원에서 떨어져 나왔다. ⟦하느님의 은총은 그들 모두와 함께 있었다. 그러나 이제 나와는 함께 있지 않았다.|Die Gnade Gottes war mit ihnen allen, aber nicht mehr mit mir.⟧',
 '잠자리에 누워서도 나는 문틈을 지켜보았다. 어머니의 발소리가 아직 방 안에 맴돌았고, 촛불의 빛이 문틈에서 타고 있었다. ⟦지금, 하고 나는 생각했다. 지금 어머니가 한 번 더 돌아오실 거야. 어머니는 느끼셨을 거야. 입을 맞추고, 다정하게, 무언가를 약속하듯 물어보실 거야. 그러면 나는 울 수 있고, 목에 걸린 돌이 녹아내리고, 어머니를 끌어안고 다 말할 수 있을 거야. 그러면 괜찮아질 거야, 구원이 올 거야!|Jetzt, dachte ich, jetzt kommt sie noch einmal zurück -- sie hat es gefühlt, sie gibt mir einen Kuß und fragt, fragt gütig und verheißungsvoll, und dann kann ich weinen, dann schmilzt mir der Stein im Halse, dann umschlinge ich sie und sage es ihr, und dann ist es gut, dann ist Rettung da!⟧ 문틈이 어두워진 뒤에도 나는 한참을 귀 기울였다. ⟪!어머니는 오지 않았다.⟫',
 '그날 일 가운데 중요하고 오래 남은 것은, 젖은 신발을 꾸짖는 아버지를 속으로 내려다본 그 한순간이었다. ⟪⟦그것은 아버지의 거룩함에 생긴 첫 균열이었다. 내 유년이 기대어 있던 기둥들에 처음으로 칼자국이 난 것이었다. 사람은 누구나 자기 자신이 되기 전에 그 기둥들을 부수어야만 한다.|Es war ein erster Riß in die Heiligkeit des Vaters, es war ein erster Schnitt in die Pfeiler, auf denen mein Kinderleben geruht hatte, und die jeder Mensch, ehe er er selbst werden kann, zerstört haben muß.⟧⟫',
 '그 뒤로 크로머는 우리 집 앞에서 휘파람을 불어 나를 불러냈다. 그 소리가 나면 나는 나가야 했고, 그를 따라 으슥하고 지저분한 곳으로 가서 돈 독촉을 들어야 했다. ⟦지금도, 갑자기 다시 듣게 된다면, 크로머의 휘파람은 나를 소스라치게 할 것이다. 그때부터 나는 그 소리를 자주 들었다. 언제나, 끊임없이 들리는 것만 같았다.|Noch heute, glaube ich, würde Kromers Pfiff mich erschrecken machen, wenn ich ihn plötzlich wieder hörte. Ich hörte ihn von nun an oft, mir schien, ich höre ihn immer und immerzu.⟧',
 '맨 처음 건넨 돈은 내 저금통에서 나왔다. 어머니 방에 숨어들어 책상에서 저금통을 꺼내고, 얇은 양철 창살을 뜯었다. 손바닥에 쏟아 주자, 크로머는 마지막 동전 소리가 멎기도 전에 셈을 끝냈다. ⟦“65페니히잖아.”|»Das sind fünfundsechzig Pfennig,«⟧ 아직 1마르크 35페니히가 남았다고 했다. 그 뒤로 빈 저금통은 놀이용 칩으로 채워 제자리에 두었다. 어머니가 조용히 다가올 때마다 나는 크로머의 휘파람보다 더 겁에 질렸다.',
 '식구들은 내가 달라졌다는 것을 알았다. 두 누이는 나를 조심스레 대했고, 그 조심스러움이 나를 한없이 비참하게 했다. 사람들이 나를 위해 평소와 다르게 기도한다는 것을 느꼈고, 그 기도가 헛되다는 것도 느꼈다. 다 털어놓고 싶었지만 나는 미리 알고 있었다. 부모님은 다정하게 받아 주고 가엾게 여기겠지만, 온전히 이해하지는 못하리라는 것을. ⟦그 모든 일은 일종의 탈선으로 여겨질 것이었다. 그것이 실은 운명이었는데도.|das Ganze würde als eine Art Entgleisung angesehen werden, während es doch Schicksal war.⟧ ⟦열한 살도 안 된 아이가 그렇게 느낄 수 있다는 것을 믿지 않을 사람도 있으리라는 것을 안다. 그런 이들에게 나는 내 이야기를 하지 않는다. 나는 인간을 더 잘 아는 이들에게 이야기한다.|Ich weiß, daß manche nicht glauben werden, daß ein Kind von noch nicht elf Jahren so zu fühlen vermöge. Diesen erzähle ich meine Angelegenheit nicht. Ich erzähle sie denen, welche den Menschen besser kennen.⟧',
 '밤이면 꿈에 크로머가 나왔다. ⟦그 가운데 가장 끔찍한 꿈, 반쯤 미쳐서 깨어난 꿈에는 내 아버지를 노린 살인이 들어 있었다.|Der furchtbarste dieser Träume, aus dem ich halb wahnsinnig erwachte, enthielt einen Mordanfall auf meinen Vater.⟧ 크로머가 칼을 갈아 내 손에 쥐여 주었다. 우리는 가로수 뒤에 숨어 누군가를 기다렸다. ⟪!크로머가 내 팔을 꾹 눌러, 저 사람이다, 찔러야 한다고 했을 때, 다가오는 사람은 내 아버지였다.⟫'],
 q:{ko:'사람은 누구나 자기 자신이 되기 전에, 유년이 기대어 있던 기둥들을 부수어야만 한다.',de:'…die jeder Mensch, ehe er er selbst werden kann, zerstört haben muß.',who:'제1장 「두 세계」'},
 note:'부모의 완벽함에 처음 금이 가는 순간은 아프지만 필요하다. 그 균열은 배신이 아니라, 내가 내 눈으로 세상을 보기 시작했다는 표시다. 다만 비밀은 혼자 쥘수록 무거워지고, 그 무게는 결국 꿈으로 새어 나온다.'},

{t:'표식',sub:'제2장 「카인」에서',img:'img/dm0500.webp',pics:[
  {at:0,img:"img/dm0500.webp",alt:"라틴어 학교 앞마당, 뛰노는 어린 학생들 사이에 소매에 검은 상장을 두른 새 학생 데미안이 신사처럼 홀로 서 있는 장면",f:[0.48,0.45],w:1280,h:853,tr:"dark",m:[["sway",0.2,0.1,0.2,0.1,0.003,0.8]]},
  {at:1,img:"img/dm0501.webp",alt:"집 대문 홍예문 이맛돌에 새겨진, 닳고 덧칠된 오래된 문장. 새 같은 형상",f:[0.52,0.4],w:1280,h:853,tr:"dark",m:[["sway",0.12,0.17,0.13,0.17,0.003,0.8]]},
  {at:2,img:"img/dm0502.webp",alt:"하굣길, 데미안이 싱클레어와 나란히 걸으며 카인의 표식 이야기를 하는 장면",f:[0.47,0.35],w:1280,h:853,m:[["sway",0.38,0.04,0.13,0.05,0.003,0.8]]},
  {at:3,img:"img/dm0503.webp",alt:"데미안의 얼굴 클로즈업. 대담하고 또렷한 눈빛으로 말하는 모습",f:[0.42,0.27],w:1280,h:853,tr:"push",m:[["sway",0.85,0.15,0.09,0.14,0.003,0.8]]},
  {at:4,img:"img/dm0504.webp",alt:"싱클레어가 멈춰 서서 의아한 얼굴로 데미안을 올려다보며 묻는 장면",f:[0.6,0.4],w:1280,h:853,m:[["sway",0.41,0.12,0.11,0.12,0.003,0.8]]},
  {at:5,img:"img/dm0505.webp",alt:"두 소년이 나란히 내리막 골목을 걸어가는 뒷모습. 데미안이 말을 잇는다",f:[0.48,0.52],w:1280,h:853,s:[[0.49,0.45]],tr:"slide",m:[["sway",0.17,0.14,0.15,0.14,0.003,0.8]]},
  {at:7,img:"img/dm0507.webp",alt:"데미안이 골목으로 꺾어 들어가고, 싱클레어가 어리둥절한 채 홀로 남은 장면",f:[0.5,0.48],w:1280,h:853,tr:"slide",m:[["sway",0.81,0.55,0.05,0.15,0.003,0.8]]},
  {at:8,img:"img/dm0508.webp",alt:"크로머가 싱클레어에게 누이를 데려오라고 요구하고, 싱클레어가 그럴 수 없다고 하는 장면",f:[0.6,0.35],w:1280,h:853,tr:"dark",m:[["drift",0.25,0.1,0.22,0.1,0.004,0.7],["ripple",0.17,0.92,0.12,0.06,0.0015,1.0]]},
  {at:9,img:"img/dm0509.webp",alt:"텅 빈 광장에서 데미안이 싱클레어를 불러 세우고, 싱클레어가 속수무책으로 그의 얼굴을 올려다보는 장면",f:[0.47,0.5],w:1280,h:853,tr:"dark",m:[["light",0.83,0.16,0.08,0.1,0,0.8,0.32],["drift",0.55,0.07,0.3,0.07,0.004,0.7]]}],
 th:'mist',mood:'deep',p:[
 '그 무렵 우리 라틴어 학교에 새 학생이 들어왔다. ⟦그는 우리 도시로 이사 온 부유한 과부의 아들이었고, 소매에 검은 상장을 두르고 있었다.|Er war der Sohn einer wohlhabenden Witwe, die in unsere Stadt gezogen war, und er trug einen Trauerflor um den Ärmel.⟧ 나보다 몇 해 위였다. ⟦우리 철없는 아이들 사이에서 그는 낯설고 이미 다 자란 사람처럼, 아니 한 사람의 신사처럼 움직였다.|Zwischen uns kindischen Jungen bewegte er sich fremd und fertig wie ein Mann, vielmehr wie ein Herr.⟧ 그의 이름은 막스 데미안이었다.',
 '어느 하굣길, 그가 내 곁으로 왔다. 우리 집을 안다고, 대문 위에 붙은 이상한 것에 눈길이 갔다고 했다. 홍예문 이맛돌에 새겨진, 세월에 닳고 몇 번이나 덧칠된 오래된 문장. 새 같은 무엇. 그리고 그는 그날 성경 시간에 들은 카인 이야기를 꺼냈다.',
 '⟦“아주 간단해! 처음부터 있었던 것, 이야기가 시작된 바로 그것은 표식이었어. 한 사내가 있었는데, 그는 얼굴에 남들을 두렵게 하는 무언가를 지니고 있었던 거야.”|Ganz einfach! Das, was vorhanden war und womit die Geschichte ihren Anfang genommen hat, war das Zeichen. Es war da ein Mann, der hatte etwas im Gesicht, was den andern Angst machte.⟧',
 '⟦“어쩌면, 아니 틀림없이, 그건 정말로 이마에 찍힌 우체국 소인 같은 표식은 아니었을 거야. 삶이 그렇게 조잡하게 굴러가는 경우는 드물거든. 그보다는 거의 알아챌 수 없는 섬뜩한 무엇, 사람들이 익숙한 것보다 조금 더 많은 정신과 대담함이 눈빛에 있었던 거지.”|Vielleicht, oder sicher, war es aber nicht wirklich ein Zeichen auf der Stirn, so wie ein Poststempel, so grob geht es im Leben selten zu. Viel eher war es etwas kaum wahrnehmbares Unheimliches, ein wenig mehr Geist und Kühnheit im Blick, als die Leute gewohnt waren.⟧',
 '그럼 카인은 나쁜 사람이 아니었다는 거냐고, 성경 이야기가 거짓이라는 거냐고 나는 물었다. ⟦“그렇기도 하고 아니기도 해. 그렇게 오래된, 아주 오래된 이야기들은 언제나 참이야. 하지만 늘 올바르게 기록되고, 올바르게 설명되는 건 아니지.”|Ja und nein. So alte, uralte Geschichten sind immer wahr, aber sie sind nicht immer so aufgezeichnet und werden nicht immer so erklärt, wie es richtig wäre.⟧ 그는 덧붙였다. ⟦“강한 자가 약한 자를 쳐 죽였어. 그게 정말 그의 동생이었는지는 의심해 볼 수 있지. 중요하지 않아. 결국 모든 인간은 형제니까.”|Der Starke hatte einen Schwachen erschlagen. Ob es wirklich sein Bruder war, daran kann man ja zweifeln. Es ist nicht wichtig, schließlich sind alle Menschen Brüder.⟧',
 '⟪⟦“용기와 개성을 지닌 사람은 다른 사람들에게 언제나 몹시 섬뜩한 법이야.”|Leute mit Mut und Charakter sind den anderen Leuten immer sehr unheimlich.⟧⟫',
 '⟦“왜 너희도 그를 쳐 죽이지 않느냐고 물으면, 그들은 ‘우리는 겁쟁이니까’라고 하지 않았어. 이렇게 말했지. ‘그럴 수 없어. 그에게는 표식이 있어. 하느님이 그에게 표를 하셨어!’”|dann sagten sie nicht: >Weil wir Feiglinge sind,< sondern sie sagten: >Man kann nicht. Er hat ein Zeichen. Gott hat ihn gezeichnet!<⟧',
 '그는 골목으로 꺾어 들어갔고, 나는 그 어느 때보다 어리둥절한 채 홀로 남았다. 카인이 고귀한 사람이고 아벨이 겁쟁이라니! 카인의 표식이 훈장이라니! ⟦그것은 터무니없었고, 신을 모독하는 일이었고, 사악했다.|Es war absurd, es war gotteslästerlich und ruchlos.⟧ 그런데도 그 말은 나를 떠나지 않았다. ⟦우물에 돌 하나가 떨어졌고, 그 우물은 내 어린 영혼이었다.|Es war ein Stein in den Brunnen gefallen, und der Brunnen war meine junge Seele.⟧',
 '그 무렵 크로머는 전과 다른 것을 요구했다. 돈도, 심부름도 아니었다. ⟪!⟦“못 알아듣겠어? 네 누이를 데려오라고.”|Kapierst du nicht? Deine Schwester sollst du mitbringen.⟧⟫ 나는 그럴 수 없다고 했다. 그는 화를 내지도 않고, 내일 휘파람을 불 테니 그때 다시 이야기하자고만 했다. 그가 가고 나서야 나는 그 요구가 무슨 뜻인지 어렴풋이 알아차렸다. ⟦새로운 고통, 새로운 노예살이!|Neue Qualen, neue Sklaverei!⟧',
 '텅 빈 광장을 힘없이 걷는데 누가 뒤에서 나를 불렀다. 데미안이었다. 오랫동안 말을 나누지 않은 사이였다. 그는 생각을 읽는 기술을 한번 시험해 보자고 하더니, 내가 무언가를 두려워하고 있다는 것부터 짚어 냈다. ⟦“누군가를 두려워한다면, 그건 그 누군가에게 나를 지배할 힘을 내주었기 때문이야. 이를테면 네가 무언가 나쁜 짓을 했고, 다른 사람이 그걸 안다면, 그 사람이 너를 지배할 힘을 갖게 되는 거지.”|Wenn man jemand fürchtet, dann kommt es daher, daß man diesem Jemand Macht über sich eingeräumt hat. Man hat zum Beispiel etwas Böses getan, und der andre weiß das -- dann hat er Macht über dich.⟧ 나는 속수무책으로 그의 얼굴만 바라보았다. 그는 방금 가 버린 그 아이의 이름을 물었고, 나는 속삭이듯 댔다. 프란츠 크로머. 데미안은 그 아이를 한번 알아 두고 싶다고 했다. 무서워서 흐느끼기 시작한 내게 그가 웃으며 말했다. 집에 가 있으라고, 그 일은 우리가 알아서 하겠다고.'],
 q:{ko:'누군가를 두려워한다면, 그건 그 누군가에게 나를 지배할 힘을 내주었기 때문이다.',de:'Wenn man jemand fürchtet, dann kommt es daher, daß man diesem Jemand Macht über sich eingeräumt hat.',who:'데미안의 말, 제2장 「카인」'},
 note:'남들과 조금 다르게 생각한다는 이유로 불편한 시선을 받은 적이 있는가. 데미안은 카인의 표식을 벌이 아닌 훈장으로 읽었다. 그리고 두려움의 정체도 알려 준다. 누군가 나를 쥐고 흔든다면, 그 힘은 대개 내가 내준 것이다.'},

{t:'탕자의 귀향',sub:'제2장 「카인」에서',img:'img/dm0600.webp',pics:[
  {at:0,img:"img/dm0600.webp",alt:"밧줄장이 골목에서 마주친 크로머가 움찔하며 얼굴을 일그러뜨리고 돌아서는 장면",f:[0.52,0.4],w:1280,h:853,tr:"dark",m:[["sway",0.07,0.2,0.05,0.2,0.003,0.8],["sway",0.91,0.2,0.04,0.15,0.003,0.8]]},
  {at:1,img:"img/dm0601.webp",alt:"달아나는 크로머의 뒷모습을 놀란 눈으로 바라보는 싱클레어",f:[0.58,0.4],w:1280,h:853,tr:"push",m:[["sway",0.34,0.47,0.05,0.3,0.003,0.8]]},
  {at:2,img:"img/dm0602.webp",alt:"학교 앞에서 기다리던 데미안에게 싱클레어가 어떻게 한 거냐고 다그치고, 데미안이 웃는 장면",f:[0.47,0.33],w:1280,h:853,tr:"dark",m:[["sway",0.2,0.08,0.17,0.08,0.003,0.8]]},
  {at:3,img:"img/d06d.webp",s:[[0.37,0.39],[0.62,0.37],[0.77,0.7]],cap:"프리드리히 올리비에 〈탕자의 귀향〉 1830–35년 · 메트로폴리탄 미술관",f:[0.6, 0.45],w:1000,h:1280},
  {at:4,img:"img/d06c.webp",s:[[0.41,0.21],[0.7,0.12],[0.12,0.16]],cap:"에두아르트 게르트너 〈온실 속 베스트팔 씨 가족〉 1836년 · 메트로폴리탄 미술관",f:[0.6, 0.65],w:1077,h:1280},
  {at:5,img:"img/d06e.webp",s:[[0.66,0.49],[0.2,0.65],[0.65,0.81]],cap:"에드바르 뭉크 〈멜랑콜리 III〉 1902년 · 시카고 미술관",f:[0.6, 0.45],w:1280,h:943}],
 th:'slate',mood:'dusk',p:[
 '⟦크로머의 휘파람이 우리 집 앞에서 들리지 않았다. 하루, 이틀, 사흘, 일주일 내내.|Kromers Pfiff vor unsrem Hause blieb aus, einen Tag, zwei Tage, drei Tage, eine Woche lang.⟧ 믿을 수가 없었다. 그러던 어느 날 밧줄장이 골목에서 크로머와 마주쳤다. ⟦그는 나를 보자 움찔하더니 얼굴을 흉측하게 일그러뜨리고는, 나와 마주치지 않으려고 그대로 돌아서 버렸다.|Als er mich sah, zuckte er zusammen, verzog das Gesicht zu einer wüsten Grimasse und kehrte ohne weiteres um, um mir nicht begegnen zu müssen.⟧',
 '⟪!⟦나의 적이 내 앞에서 달아났다! 나의 사탄이 나를 두려워했다!|Mein Feind lief vor mir davon! Mein Satan hatte Angst vor mir!⟧⟫',
 '데미안이 학교 앞에서 기다리고 있었다. 어떻게 한 거냐고, 그 애를 때렸느냐고 나는 다그쳤다. ⟦“아니, 그런 건 별로 좋아하지 않아. 그냥 지금 너하고 하듯이 그 애하고 얘기를 좀 했을 뿐이야.”|Nein, das tue ich nicht so gern. Ich habe bloß mit ihm gesprochen, so wie mit dir auch,⟧ 혹시 돈을 준 건 아니냐고 묻자 그가 웃었다. ⟦“아니, 이 녀석아. 그 길은 네가 이미 가 봤잖아.”|Nein, mein Junge. Diesen Weg hattest ja du schon probiert.⟧',
 '다음 날 나는 어머니에게 갔다. 자물쇠가 망가지고 돈 대신 놀이용 칩이 들어찬 저금통을 보여 주며, 내 탓으로 얼마나 오래 사악한 괴롭힘꾼에게 묶여 있었는지 털어놓았다. 어머니는 다 알아듣지는 못했지만, 달라진 내 눈빛과 목소리를 보고 내가 나았다는 것을, 당신에게 돌아왔다는 것을 알았다.',
 '⟦그리고 나는 고양된 마음으로 다시 받아들여지는 축제를, 탕자의 귀향을 치렀다.|Und nun beging ich mit hohen Gefühlen das Fest meiner Wiederaufnahme, die Heimkehr des verlorenen Sohnes.⟧ 어머니가 나를 아버지에게 데려갔고, 두 분은 내 머리를 쓰다듬으며 오랜 근심에서 풀려난 숨을 내쉬었다. 모든 것이 이야기책 속 같았다.',
 '⟪!⟦그런데도 그것은 전혀 옳지 않았다!|Dennoch war es so gar nicht in Ordnung!⟧⟫ 고백은 데미안에게 했어야 했다. 그러나 그는 내가 되찾은 이 세계에 어울리지 않는 사람이었다. 그 역시, 크로머와는 달랐지만 어쨌든 나를 두 번째 세계와 이어 주는 유혹자였다. ⟦이제 막 다시 아벨이 된 나는, 아벨을 저버리고 카인을 찬미하는 일에 손을 보탤 수도 없었고, 그러고 싶지도 않았다.|Ich konnte und wollte jetzt nicht Abel preisgeben und Kain verherrlichen helfen, jetzt, wo ich eben selbst wieder ein Abel geworden war.⟧',
 '⟪⟦그를 멀리한 것이 그때 내게는 그의 낯선 생각에 대한 정당한 불신으로 보였다. 실은 그것은 두려움일 뿐이었다.|Daß ich das nicht tat, das erschien mir damals als berechtigtes Mißtrauen gegen seine befremdlichen Gedanken; in Wahrheit war es nichts als Angst.⟧⟫'],
 q:{ko:'그것은 내게 정당한 불신으로 보였다. 실은 두려움일 뿐이었다.',de:'…das erschien mir damals als berechtigtes Mißtrauen gegen seine befremdlichen Gedanken; in Wahrheit war es nichts als Angst.',who:'제2장 「카인」'},
 note:'편안한 곳으로 돌아오는 것은 잘못이 아니다. 다만 그 편안함이 나를 깨운 사람과 생각을 외면하는 핑계가 될 때, 우리는 성장 대신 안심을 고른다. ‘신중함’이라는 이름으로 미뤄 둔 선택 가운데 실은 두려움이었던 것은 없을까.'},

{t:'십자가의 강도',sub:'제3장 「십자가의 강도」에서',img:'img/d07a.webp',s:[[0.51,0.12],[0.88,0.12],[0.55,0.83]],cap:"아돌프 멘첼 〈마인츠 대성당의 성가대석〉 1869년 · 메트로폴리탄 미술관",pics:[
  {at:0,img:"img/d07a.webp",s:[[0.51,0.12],[0.88,0.12],[0.55,0.83]],cap:"아돌프 멘첼 〈마인츠 대성당의 성가대석〉 1869년 · 메트로폴리탄 미술관",f:[0.55, 0.5],w:1280,h:999},
  {at:2,img:"img/d07e.webp",s:[[0.33,0.34],[0.69,0.38],[0.55,0.59]],cap:"에드바르 뭉크 〈질주하는 말〉 1915년 · 시카고 미술관",f:[0.5, 0.35],w:929,h:1080},
  {at:3,img:"img/d07b.webp",s:[[0.69,0.14],[0.35,0.75],[0.79,0.82]],cap:"카미유 코로 〈옹플뢰르: 칼베르(십자가상)〉 1830년경 · 메트로폴리탄 미술관",f:[0.65, 0.45],w:1280,h:932},
  {at:6,img:"img/d07c.webp",s:[[0.29,0.46],[0.38,0.79],[0.79,0.65]],cap:"아담 아우구스트 뮐러 〈코펜하겐 샤를로텐보르 궁전의 고대 조각실〉 1830년 · 메트로폴리탄 미술관",f:[0.45, 0.6],w:978,h:1280},
  {at:8,img:"img/d07f.webp",s:[[0.3,0.2],[0.53,0.85],[0.27,0.73]],cap:"요한 루트비히 에른스트 모르겐슈테른 〈교회 내부〉 1791년 · 메트로폴리탄 미술관",f:[0.5, 0.6],w:1280,h:960},
  {at:10,img:"img/d07d.webp",s:[[0.41,0.7],[0.6,0.37],[0.77,0.65]],cap:"아돌프 멘첼 〈기차 객실에서(밤 여행을 마치고)〉 1851년 · 시카고 미술관",f:[0.45, 0.5],w:802,h:660}],
 th:'mist',mood:'deep',p:[
 '⟦내 유년에 대해서라면 아름답고 다정하고 사랑스러운 이야기를 얼마든지 할 수 있을 것이다.|Es wäre Schönes, Zartes und Liebenswertes zu erzählen von meiner Kindheit,⟧ 그런 이야기는 다른 이들이 충분히 했다. ⟦나의 관심은 오직 나 자신에게 이르기 위해 내 삶에서 내디딘 걸음들뿐이다.|Mich interessieren nur die Schritte, die ich in meinem Leben tat, um zu mir selbst zu gelangen.⟧',
 '크로머의 일이 지나가고 몇 해가 흘렀다. 견신례를 앞둔 교리 수업에서 나는 데미안을 다시 가까이 보게 되었다. 처음에 그는 한 줄 앞자리에 앉아 있었다. 그리고 어느 날부터는 내 바로 옆에 앉아 있었다.',
 '어떻게 된 일이냐고 묻자 그는 의지에 대해 말했다. 아무 소원이나 이루어지는 것은 아니라고. ⟦“네가 안에서부터 명령받은 무언가를 해 보려 할 때, 그때는 돼. 그때는 네 의지를 좋은 말처럼 팽팽히 부릴 수 있어.”|sobald du etwas probierst, was dir von innen heraus befohlen wird, dann geht es auch, dann kannst du deinen Willen anspannen wie einen guten Gaul.⟧',
 '수난 이야기를 배우던 날이었다. 바흐의 마태 수난곡에서 그 어둡고 장엄한 고난의 빛에 압도된 적이 있던 나는, 골고다 이야기 앞에서 늘 경건해지곤 했다. 수업이 끝나자 데미안이 생각에 잠겨 말했다. 두 강도의 이야기는 혀끝에서 맛이 밍밍하다고. 언덕 위에 나란히 선 세 개의 십자가는 웅장하지만, 무덤 두 걸음 앞에서 눈물로 뉘우치는 강도 이야기는 달착지근한 설교 같다고.',
 '“둘 중 하나를 친구로 골라야 한다면, 그 울보 개종자는 아닐 거야. ⟦아니, 다른 쪽이야. 그쪽이 사내고, 개성이 있어.|Nein, der andere ist’s, der ist ein Kerl und hat Charakter.⟧ 그는 마지막 순간에 비겁하게 악마와 손을 끊지 않고 끝까지 제 길을 가. ⟦그는 개성을 지닌 사람이고, 개성 있는 사람들은 성경 이야기에서 곧잘 손해를 보지. 어쩌면 그도 카인의 후손인지 몰라. 그렇게 생각하지 않아?”|Er ist ein Charakter, und die Leute von Charakter kommen in der biblischen Geschichte gern zu kurz. Vielleicht ist er auch ein Abkömmling von Kain. Meinst du nicht?⟧',
 '나는 몹시 당황했다. ⟦이 십자가 이야기라면 속속들이 안다고 믿어 왔는데, 이제야 내가 얼마나 내 것이 아닌 채로, 얼마나 상상력 없이 그것을 듣고 읽어 왔는지 보였다.|Hier in der Kreuzigungsgeschichte hatte ich ganz heimisch zu sein geglaubt, und sah erst jetzt, wie wenig persönlich, mit wie wenig Vorstellungskraft und Phantasie ich sie angehört und gelesen hatte.⟧',
 '그리고 어느 수업 시간, 나는 옆자리의 그를 보았다. 그는 눈을 뜬 채 아무것도 보고 있지 않았다. 숨조차 쉬지 않는 듯했고, 입은 나무나 돌을 깎아 놓은 것 같았다. 얼굴은 돌처럼 고르게 창백했고, 갈색 머리카락만이 그에게서 살아 있는 것이었다. ⟪⟦그러나 진짜 데미안은 이런 모습이었다. 바로 이렇게, 돌처럼, 태고처럼, 짐승처럼, 바위처럼, 아름답고 차갑게, 죽은 듯이, 그러면서도 남몰래 엄청난 생명으로 가득 찬.|Der wirkliche Demian aber sah so aus, so wie dieser, so steinern, uralt, tierhaft, steinhaft, schön und kalt, tot und heimlich voll von unerhörtem Leben.⟧⟫',
 '⟦“이제 그는 완전히 자기 안으로 들어가 버렸다.” 나는 몸서리치며 느꼈다. 그토록 외로웠던 적은 없었다.|Jetzt ist der ganz in sich hineingegangen,« fühlte ich unter Schauern. Nie war ich so vereinsamt gewesen.⟧ 그는 가장 먼 섬에 있는 것보다 더 멀리 있었다.',
 '두 강도 이야기를 하던 그날, 내가 머뭇거리는 것을 알아챈 데미안은 거의 격해진 목소리로 이런 말도 했었다. 사람들은 신을 선하고 고귀하고 아버지 같은 것으로만 섬기고, 세계의 나머지 절반은 모두 악마의 몫으로 돌려 입을 다문다고. 세계를 통째로 섬기려면 신을 섬기는 예배 곁에 악마를 섬기는 예배도 두어야 한다고. ⟦아니면 악마까지도 품고 있는 신을 스스로 만들어야 할 거야. 세상에서 가장 자연스러운 일이 일어날 때 눈을 감지 않아도 되는 신을.|Oder aber, man müßte sich einen Gott schaffen, der auch den Teufel in sich einschließt, und vor dem man nicht die Augen zudrücken muß, wenn die natürlichsten Dinge von der Welt geschehen.⟧',
 '그 말은 내 소년 시절 내내 혼자 품어 온 수수께끼, 두 세계의 수수께끼를 정통으로 건드렸다. 데미안은 나를 다독이듯 덧붙였다. ⟦“우리가 살아 내는 생각만이 가치가 있어.”|Nur das Denken, das wir leben, hat einen Wert.⟧ 그리고 금지된 것은 영원하지 않다고, 저마다 자기에게 무엇이 허락되고 무엇이 금지되는지 스스로 찾아야 한다고 했다. ⟦“스스로 생각하고 스스로 자기의 재판관이 되기에는 너무 게으른 사람은, 그냥 있는 그대로의 금지에 몸을 맞추지. 그러면 편하거든.”|Wer zu bequem ist, um selber zu denken und selber sein Richter zu sein, der fügt sich eben in die Verbote, wie sie nun einmal sind. Er hat es leicht.⟧ ⟪⟦“누구나 자기 자신을 위해 홀로 서야 해.”|Jeder muß für sich selber stehen.⟧⟫',
 '방학이 지나면 나는 다른 도시의 학교로 가기로 정해져 있었다. 처음으로 집을 떠나는 것이었다. 데미안은 여행 중이었다. ⟦친구를 다시 만나지 못한 채, 방학이 끝나자 나는 St.로 떠났다.|Ohne meinen Freund wiedergesehen zu haben, fuhr ich am Ende der Ferien nach St.⟧ 부모님이 함께 와서 나를 기숙 학교의 하숙에 맡겼다.'],
 q:{ko:'나의 관심은 오직 나 자신에게 이르기 위해 내 삶에서 내디딘 걸음들뿐이다.',de:'Mich interessieren nur die Schritte, die ich in meinem Leben tat, um zu mir selbst zu gelangen.',who:'제3장 「십자가의 강도」'},
 note:'마지막 순간의 눈물 어린 회개보다, 끝까지 자기 길을 책임지는 태도. 데미안은 여기서 한 걸음 더 나아가, 무엇이 허락되고 무엇이 금지되는지도 저마다 스스로 찾아야 한다고 말한다. 남들이 듣기 좋아하는 이야기를 고르기 전에, 그것이 정말 내 생각인지 먼저 물어보자.'},

{t:'베아트리체',sub:'제4장 「베아트리체」에서',img:'img/dm0800.webp',pics:[
  {at:0,img:"img/dm0800.webp",alt:"저녁에 홀로 거닐던 싱클레어를 하숙의 최고참 알폰스 베크가 불러 세우는 장면",f:[0.48,0.4],w:1280,h:853,tr:"dark",m:[["fire",0.86,0.09,0.02,0.03,0.0035,1.3,0.55],["light",0.86,0.1,0.07,0.09,0,0.8,0.32],["light",0.18,0.14,0.03,0.07,0,0.8,0.32]]},
  {at:1,img:"img/dm0801.webp",alt:"변두리 술집에서 포도주 잔을 앞에 두고 말이 많아진 싱클레어와 웃는 무리",f:[0.5,0.36],w:1280,h:853,tr:"slide",m:[["light",0.59,0.1,0.07,0.09,0,0.8,0.32],["light",0.1,0.2,0.06,0.12,0,0.8,0.32]]},
  {at:2,img:"img/dm0802.webp",alt:"일요일 오전 술집을 나서다 나들이옷 입은 아이들이 길에서 밝게 노는 모습을 보는 싱클레어",f:[0.5,0.5],w:1280,h:853,tr:"dark",m:[["sway",0.84,0.31,0.06,0.12,0.003,0.8],["sway",0.53,0.42,0.03,0.06,0.003,0.8]]},
  {at:3,img:"img/dm0803.webp",alt:"봄날 공원에서 키 크고 날씬하며 우아하게 차려입은 젊은 여인과 마주치는 싱클레어",f:[0.4,0.45],w:1280,h:853,tr:"dark",fx:"petals",m:[["sway",0.4,0.1,0.3,0.1,0.003,0.8],["ripple",0.77,0.43,0.1,0.03,0.0015,1.0],["sway",0.9,0.42,0.08,0.1,0.003,0.8]]},
  {at:4,img:"img/dm0804.webp",alt:"자기 방에서 고운 종이에 붓으로 장식 무늬와 꽃을 조심스레 그리는 싱클레어",f:[0.47,0.45],w:1280,h:853,tr:"dark",fx:"dust:warm",m:[["light",0.09,0.15,0.08,0.13,0,0.8,0.32],["sway",0.05,0.31,0.05,0.08,0.003,0.8]]},
  {at:5,img:"img/dm0805.webp",alt:"밤에 침대에 누워 맞은편 벽지에 핀으로 꽂아 둔, 자신이 그린 얼굴을 바라보는 싱클레어",f:[0.62,0.32],w:1280,h:853,m:[["fire",0.95,0.42,0.02,0.04,0.0035,1.3,0.55],["light",0.93,0.45,0.08,0.14,0,0.8,0.32],["light",0.84,0.23,0.07,0.13,0,0.8,0.32]]},
  {at:6,img:"img/dm0806.webp",alt:"어느 아침 그림 앞에 바짝 다가서서 초록빛 도는 두 눈을 들여다보다 데미안의 얼굴임을 알아보는 싱클레어",f:[0.5,0.4],w:1280,h:853,tr:"push"},
  {at:7,img:"img/dm0807.webp",alt:"초여름 저녁, 서쪽 창의 붉은 해를 등지고 창살에 꽂힌 그림에서 눈과 이마와 붉은 입만 타오르는 장면",f:[0.45,0.35],w:1280,h:853,fx:"dust:warm",m:[["light",0.52,0.37,0.05,0.07,0,0.8,0.32],["light",0.445,0.16,0.05,0.07,0,0.8,0.32],["sway",0.27,0.3,0.05,0.2,0.003,0.8]]}],
 th:'paper',mood:'umber',p:[
 'St.의 하숙에서 나는 누구와도 어울리지 못했다. 어느 저녁 홀로 거닐던 나를 하숙의 최고참 알폰스 베크가 불러 세웠다. 나이 어린 아이들을 늘 삼촌처럼 놀리던 그가 말했다. ⟦“내기할까? 너 시 쓰고 있었지?”|Na, wollen wir wetten, du machst Gedichte?⟧',
 '그를 따라 들어선 변두리 술집에서 우리는 포도주 잔을 부딪쳤다. 술에 익숙지 않던 나는 이내 말이 많아졌다. 선생들과 교회를 비웃는 내 말에 다들 웃었고, 나는 금세 이름이 났다. 더는 외톨이가 아니라 ⟦우두머리이자 별, 이름난 무모한 술꾼|ein Anführer und Stern, ein berühmter wagehalsiger Kneipenbesucher⟧이었다. 그러나 혼자가 되면 나 자신이 견딜 수 없이 역겨웠다.',
 '⟦어느 일요일 오전 술집을 나서다가, 머리를 단정히 빗고 나들이옷을 입은 아이들이 길에서 밝고 즐겁게 노는 것을 보고 눈물이 났던 일이 지금도 기억난다.|Ich weiß noch, daß mir einmal die Tränen kamen, als ich beim Verlassen einer Kneipe am Sonntagvormittag auf der Straße Kinder spielen sah, hell und vergnügt mit frischgekämmtem Haar und in Sonntagskleidern.⟧ 지저분한 탁자 위 맥주 얼룩 사이에서 냉소로 친구들을 웃기는 동안에도, ⟦나는 숨겨진 가슴속에서 내가 조롱하던 모든 것을 경외했고, 속으로는 울면서 내 영혼 앞에, 내 과거 앞에, 내 어머니 앞에, 신 앞에 무릎 꿇고 있었다.|hatte ich im verborgenen Herzen Ehrfurcht vor allem, was ich verhöhnte, und lag innerlich weinend auf den Knien vor meiner Seele, vor meiner Vergangenheit, vor meiner Mutter, vor Gott.⟧ ⟦무엇보다 내게 없던 것은 하나, 친구였다.|Eines fehlte mir am meisten -- ein Freund.⟧ 돌이켜 보면 그 시절의 방탕은 즐거움이 아니었다. ⟦모든 것이 강박 같았다. 나는 해야만 하는 일을 했다. 그러지 않으면 나 자신을 어찌해야 할지 전혀 몰랐기 때문이다. 나는 긴 고독이 두려웠다.|Es war alles wie ein Zwang. Ich tat, was ich mußte, weil ich sonst durchaus nicht wußte, was mit mir beginnen. Ich hatte Furcht vor langem Alleinsein,⟧',
 '⟦그해 봄날, 공원에서 나는 한 젊은 여인과 마주쳤다. 그녀는 나를 몹시 끌어당겼다. 키가 크고 날씬했고, 우아하게 차려입었고, 영리한 소년의 얼굴을 하고 있었다.|An jenem Frühlingstag im Park begegnete mir eine junge Dame, die mich sehr anzog. Sie war groß und schlank, elegant gekleidet, und hatte ein kluges Knabengesicht.⟧ ⟦나는 그녀에게 베아트리체라는 이름을 붙였다.|Ich gab ihr den Namen Beatrice,⟧ 단테를 읽어서가 아니라, 간직하던 영국 그림의 복제화에서 그 이름을 알았다.',
 '⟦나는 베아트리체와 단 한마디도 나누지 않았다. 그런데도 그녀는 그 무렵 내게 가장 깊은 영향을 끼쳤다. 그녀는 내 앞에 자신의 모습을 세웠고, 내게 성소를 열어 주었고, 나를 신전에서 기도하는 사람으로 만들었다.|Ich habe mit Beatrice nicht ein einziges Wort gesprochen. Dennoch hat sie damals den tiefsten Einfluß auf mich geübt. Sie stellte ihr Bild vor mir auf, sie öffnete mir ein Heiligtum, sie machte mich zum Beter in einem Tempel.⟧ 하루아침에 나는 술자리와 밤의 배회를 끊었다. 내 방에 고운 종이와 물감과 붓을 마련하고, 장식 무늬와 꽃부터 조심스레 그리기 시작했다.',
 '그리고 마침내 그녀의 얼굴을 그렸다. 몇 번을 버리고 다시 그렸다. 완성된 얼굴은 베아트리체를 닮지 않았다. ⟦반은 남자 같고 반은 여자 같은, 나이가 없는, 꿈꾸는 듯하면서도 의지로 가득한|halb männlich, halb weiblich, ohne Alter, ebenso willensstark wie träumerisch,⟧ 얼굴. 밤마다 나는 그것을 침대 맞은편 벽지에 핀으로 꽂아 두고 잠들 때까지 바라보았다.',
 '어느 아침 그 얼굴 앞에 바짝 다가섰다. 크게 뜬, 초록빛이 도는 두 눈. 오른쪽 눈이 왼쪽보다 조금 높았다. ⟦그리고 별안간 그 오른쪽 눈이 떨렸다. 가볍고 미세하게, 그러나 분명하게. 그 떨림과 함께 나는 그림을 알아보았다.|Und mit einemmal zuckte dies rechte Auge, zuckte leicht und fein, aber deutlich, und mit diesem Zucken erkannte ich das Bild⟧ ⟪!⟦그것은 데미안의 얼굴이었다.|Es war Demians Gesicht.⟧⟫',
 '초여름 저녁, 서쪽 창으로 붉은 해가 비스듬히 들 때, 나는 그림을 창살에 꽂았다. 윤곽은 사라지고, 붉게 테 두른 눈과 이마의 밝음과 격렬하게 붉은 입만이 깊고 사납게 타올랐다. ⟪⟦그리고 서서히, 그것이 베아트리체도 데미안도 아닌, 나 자신이라는 느낌이 찾아왔다.|Und allmählich kam mir ein Gefühl, daß das nicht Beatrice und nicht Demian sei, sondern -- ich selbst.⟧⟫ ⟦그것은 내 삶을 이루는 무엇이었다. 나의 내면, 나의 운명, 혹은 나의 다이몬이었다.|aber es war das, was mein Leben ausmachte, es war mein Inneres, mein Schicksal oder mein Dämon.⟧'],
 q:{ko:'나는 그녀와 단 한마디도 나누지 않았다. 그런데도 그녀는 그 무렵 내게 가장 깊은 영향을 끼쳤다.',de:'Ich habe mit Beatrice nicht ein einziges Wort gesprochen. Dennoch hat sie damals den tiefsten Einfluß auf mich geübt.',who:'제4장 「베아트리체」'},
 note:'말 한마디 나누지 않은 사람이 삶을 바꾸기도 한다. 동경은 상대를 가지려는 마음이 아니라, 내가 되고 싶은 모습을 비춰 주는 거울이기 때문이다. 요즘 자꾸 눈길이 머무는 사람이나 장면이 있다면, 그 안에 비친 나의 얼굴을 찾아보자.'},

{t:'새는 알에서 나오려고 싸운다',sub:'제4장 · 제5장에서',img:'img/dm0900.webp',pics:[
  {at:0,img:"img/dm0900.webp",alt:"꿈에 나온 문장(紋章)의 새를 그리는 장면: 금빛 노란 새매 머리의 맹금이 어두운 지구에서 알을 깨듯 몸을 밀어 올린다, 푸른 하늘을 배경으로",f:[0.52,0.5],w:1280,h:853,m:[["fire",0.905,0.08,0.03,0.06,0.0035,1.3,0.55],["light",0.9,0.15,0.1,0.15,0,0.8,0.32]]},
  {at:1,img:"img/dm0901.webp",alt:"편지도 이름도 없이 그림을 큰 봉투에 넣어 우체통에 부치는 싱클레어",f:[0.6,0.4],w:1280,h:853,tr:"slide",m:[["drift",0.22,0.12,0.22,0.1,0.004,0.7],["sway",0.38,0.33,0.05,0.12,0.003,0.8],["ripple",0.25,0.5,0.1,0.02,0.0015,1.0]]},
  {at:2,img:"img/dm0902.webp",alt:"쉬는 시간이 끝나고 교실 자리로 돌아와 책 사이에 꽂힌 쪽지를 발견하는 싱클레어",f:[0.47,0.42],w:1280,h:853,tr:"dark",fx:"dust:warm",m:[["light",0.09,0.22,0.09,0.2,0,0.8,0.32]]},
  {at:3,img:"img/dm0903.webp",alt:"쪽지를 펼쳐 읽으며 소스라치는 싱클레어: 데미안의 답",f:[0.47,0.42],w:1280,h:853,tr:"push",m:[["sway",0.11,0.3,0.05,0.12,0.003,0.8]]},
  {at:4,img:"img/dm0904.webp",alt:"그날 마지막 시간, 대학에서 갓 온 젊은 보조 교사가 그 이름을 말하자 고개를 드는 싱클레어",f:[0.6,0.33],w:1280,h:853,fx:"dust:warm",m:[["light",0.09,0.2,0.09,0.18,0,0.8,0.32]]},
  {at:5,img:"img/dm0905.webp",alt:"되풀이되는 꿈: 파란 바탕에 노란 문장의 새가 빛나는 아버지 집 대문에서, 어머니가 아닌 크고 힘센 형상이 팔을 벌려 맞이한다",f:[0.5,0.33],w:1280,h:853,tr:"dark",m:[["light",0.56,0.05,0.05,0.06,0,0.8,0.32],["light",0.67,0.25,0.03,0.05,0,0.8,0.32],["sway",0.25,0.5,0.06,0.2,0.003,0.8],["ripple",0.06,0.52,0.06,0.08,0.0015,1.0]]},
  {at:6,img:"img/dm0906.webp",alt:"밝은 아버지의 집 거실과 부엌 뒤의 어둠 사이에 선 아이: 떼어 낸 절반의 세계와 나머지 절반",f:[0.48,0.45],w:1280,h:853,fx:"dust:warm",m:[["light",0.15,0.15,0.07,0.12,0,0.8,0.32],["sway",0.19,0.2,0.04,0.12,0.003,0.8],["light",0.76,0.25,0.03,0.06,0,0.8,0.32]]}],
 th:'mist',mood:'deep',qAt:3,p:[
 '데미안이 몹시 그리웠다. 어느 밤 꿈에 그가, 그리고 고향 집 대문 위에 새겨져 있던 그 새 문장(紋章)이 나왔다. 나는 그 새를 그리기 시작했다. 머리는 금빛 도는 노랑으로 칠했다. ⟦이제 그것은 한 마리 맹금이었다. 날카롭고 대담한 새매의 머리를 한. 새는 몸의 반을 어두운 지구 속에 박은 채, 거대한 알에서 나오듯 그 속에서 몸을 밀어 올리고 있었다. 푸른 하늘을 배경으로.|Nun war es ein Raubvogel, mit einem scharfen kühnen Sperberkopf. Er stak mit halbem Leibe in einer dunkeln Weltkugel, aus der er sich wie aus einem riesigen Ei heraufarbeitete, auf einem blauen Himmelsgrunde.⟧',
 '나는 그 그림을 데미안에게 보내기로 했다. 편지는 쓰지 않았다. 이름도 적지 않았다. 가장자리를 정성껏 잘라 큰 봉투에 넣고, 친구의 옛 주소를 적어 부쳤다. 그것이 그에게 닿든 말든.',
 '얼마 뒤, 쉬는 시간이 끝나고 교실 내 자리로 돌아오니 책 사이에 쪽지 하나가 꽂혀 있었다. 무심코 펼쳤다. ⟦나는 한 낱말에 걸려 멈칫했고, 소스라쳤다. 그리고 읽었다. 운명 앞에서, 큰 추위를 만난 듯 심장이 오그라드는 것을 느끼며.|blieb an einem Wort hängen, erschrak und las, während mein Herz sich vor Schicksal wie in großer Kälte zusammenzog⟧',
 '데미안의 답이었다. 그 새를 아는 사람은 나와 그밖에 없었다. 그런데 아브락사스는 무엇인가? ⟪!⟦“그 신의 이름은 아브락사스!”|»Der Gott heißt Abraxas!«⟧⟫',
 '그날 마지막 시간, 대학에서 갓 온 젊은 보조 교사가 고대의 주문 이야기를 하다가 지나가듯 그 이름을 말했다. ⟦우리는 이 이름을, 신적인 것과 악마적인 것을 하나로 묶는 상징적 과제를 지닌 신성의 이름으로 생각해 볼 수 있습니다.|Wir können uns den Namen etwa denken als den einer Gottheit, welche die symbolische Aufgabe hatte, das Göttliche und das Teuflische zu vereinigen.⟧',
 '그 무렵 한 가지 꿈이 되풀이되었다. ⟦그것은 내 삶에서 가장 중요하고 가장 오래 남은 꿈이었다.|der wichtigste und nachhaltigste meines Lebens,⟧ 나는 아버지의 집으로 돌아간다. 대문 위에는 파란 바탕에 노란 문장의 새가 빛나고 있다. 어머니가 마중 나오지만, 안으로 들어서 끌어안으려 하면 그것은 어머니가 아니라 한 번도 본 적 없는 크고 힘센 형상이다. 데미안을 닮고, 내가 그린 얼굴을 닮은. ⟪⟦그 포옹은 예배였고, 똑같이 범죄였다.|die Umarmung war Gottesdienst, und war ebenso Verbrechen.⟧⟫ 나는 깊은 행복감 속에서, 때로는 죽을 듯한 두려움 속에서 깨어났다.',
 '데미안이 언젠가 했던 말이 떠올랐다. 우리가 섬기는 신은 세계에서 멋대로 떼어 낸 절반일 뿐이니, 악마이기도 한 신이 있어야 한다던 말. 아브락사스가 바로 그런 신, 신이면서 악마인 신이었다. 그리고 나는 서서히 느끼기 시작했다. 그 꿈속에서 내가 부르고 있는 것이 바로 아브락사스라는 것을.'],
 q:{ko:'새는 알에서 나오려고 싸운다. 알은 세계다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다. 새는 신에게로 날아간다. 그 신의 이름은 아브락사스.',de:'Der Vogel kämpft sich aus dem Ei. Das Ei ist die Welt. Wer geboren werden will, muß eine Welt zerstören. Der Vogel fliegt zu Gott. Der Gott heißt Abraxas.',who:'데미안의 쪽지, 제5장 「새는 알에서 나오려고 싸운다」'},
 note:'새로운 내가 되려면 익숙한 세계 하나를 깨야 한다. 그 세계는 부모의 기대일 수도, 오래된 관계나 안정된 자리일 수도 있다. 쪽지는 이 일을 곱게 포장하지 않는다. 태어나려면 정말로 무언가가 부서져야 한다고 말한다. 지금 나를 감싸고 있는 알은 무엇일까.'},

{t:'불',sub:'제5장 · 제6장에서',img:'img/dm1000.webp',pics:[
  {at:0,img:"img/dm1000.webp",alt:"해 질 녘 교외의 작은 교회 옆 돌기둥에 걸터앉아 외투 깃을 세우고 오르간 소리에 귀 기울이는 싱클레어",f:[0.4,0.5],w:1280,h:853,tr:"dark",m:[["light",0.61,0.18,0.06,0.16,0,0.8,0.32],["light",0.6,0.75,0.2,0.14,0,0.8,0.32],["drift",0.12,0.14,0.12,0.14,0.004,0.7]]},
  {at:1,img:"img/dm1001.webp",alt:"벽을 따라 책이 늘어선 방에 서 있는 음악가 피스토리우스",f:[0.38,0.4],w:1280,h:853,tr:"dark",fx:"dust:warm",m:[["fire",0.05,0.45,0.02,0.04,0.0035,1.3,0.55],["light",0.06,0.5,0.14,0.2,0,0.8,0.32]]},
  {at:2,img:"img/dm1002.webp",alt:"벽난로 앞에 무릎을 꿇고 싱클레어를 손짓해 부르는 피스토리우스",f:[0.5,0.36],w:1280,h:853,fx:"dust:warm",m:[["fire",0.4,0.58,0.06,0.07,0.0035,1.3,0.55],["light",0.4,0.6,0.2,0.2,0,0.8,0.32]]},
  {at:3,img:"img/dm1003.webp",alt:"장작불 앞에 나란히 엎드린 두 사람, 솟아오른 가느다란 불꽃 속에 보이는 노란 새매 머리의 새",f:[0.556,0.4],w:1152,h:853,tr:"push",fx:"embers:56,45",m:[["fire",0.556,0.36,0.078,0.16,0.0035,1.3,0.55],["light",0.556,0.42,0.244,0.25,0,0.8,0.32]]},
  {at:4,img:"img/dm1004.webp",alt:"불 앞에 마주 앉아 놀라서 반박하는 싱클레어와 차분히 답하는 피스토리우스",f:[0.48,0.4],w:1280,h:853,s:[[0.68,0.21]],tr:"dark",fx:"embers:47,38",m:[["fire",0.47,0.44,0.08,0.12,0.0035,1.3,0.55],["light",0.47,0.45,0.25,0.25,0,0.8,0.32]]},
  {at:6,img:"img/dm1006.webp",alt:"불빛을 받으며 대답하지 못하고 말없이 눈을 내리깐 싱클레어의 얼굴",f:[0.48,0.38],w:1280,h:853,tr:"push",fx:"dust:warm",m:[["fire",0.04,0.6,0.05,0.12,0.0035,1.3,0.55],["light",0.06,0.6,0.12,0.2,0,0.8,0.32]]},
  {at:7,img:"img/dm1007.webp",alt:"사그라드는 불씨 앞에 앉은 두 사람, 나직이 말하는 피스토리우스와 생각에 잠긴 싱클레어",f:[0.5,0.5],w:1280,h:853,m:[["light",0.59,0.33,0.09,0.09,0,0.8,0.32]]}],
 th:'slate',mood:'umber',qAt:6,p:[
 '저녁 산책길, 교외의 작은 교회 앞을 지나다 오르간 소리를 들었다. 바흐였다. 문은 잠겨 있었고 골목엔 인적이 드물어, 나는 교회 옆 돌기둥에 걸터앉아 외투 깃을 세우고 귀를 기울였다. 크지는 않아도 좋은 오르간이었고, 기도처럼 들리는 고집스러운 의지가 소리마다 배어 있었다. ⟦연주하는 그 사람은 이 음악 속에 보물 하나가 잠겨 있다는 것을 알고, 그 보물을 얻으려고 제 목숨을 걸듯 구애하고 문을 두드리고 애쓰고 있었다.|der Mann, der da spielt, weiß in dieser Musik einen Schatz verschlossen, und er wirbt und pocht und müht sich um diesen Schatz wie um sein Leben.⟧',
 '어느 날 나는 교회에서 나오는 연주자를 몰래 따라 변두리 술집까지 갔다. 맞은편에 앉아 그의 음악 이야기를 하다가 불쑥 물었다. 신이면서 악마이기도 한 신이 있어야 한다는 것을 아느냐고. 그가 얼굴을 바짝 내밀고 그 신의 이름을 물었다. 아브락사스라고, 우연히 알게 되었다고 하자 그는 탁자를 내리쳤다. ⟦“아브락사스는 우연히 알게 되는 게 아닙니다. 그건 명심하세요.”|Von Abraxas weiß man nicht durch Zufall, das merken Sie sich.⟧ 그의 이름은 피스토리우스였다. 이름난 목사의 아들로, 신학을 공부하다 시험을 앞두고 그만둔 음악가. 다음번에 그는 나를 자기 방으로 데려갔다. 책장에는 그리스어와 라틴어와 히브리어 책들이 꽂혀 있었다.',
 '⟦“이리 오세요.” 잠시 뒤 그가 불렀다. “이제 철학을 좀 해 봅시다. 그러니까, 입 다물고, 배를 깔고 엎드려서, 생각하는 겁니다.”|wir wollen jetzt ein wenig Philosophie üben, das heißt das Maul halten, auf dem Bauche liegen und denken.⟧',
 '⟦우리는 한 시간쯤 말없이, 깜박이는 장작불 앞에 배를 대고 엎드려 불이 타오르고 포효하고, 가라앉고 몸을 뒤틀고, 깜박이다 경련하다가, 마침내 고요히 잠긴 불씨가 되어 바닥에서 알을 품듯 웅크리는 것을 바라보았다.|und wir lagen schweigend wohl eine Stunde lang auf dem Bauch vor dem flackernden Holzfeuer, sahen es flammen und brausen, einsinken und sich krümmen, verflackern und zucken und endlich in stiller, versunkener Glut am Boden brüten.⟧ 그가 송진 한 조각을 던졌다. 가늘고 날씬한 불꽃이 솟았고, 나는 그 속에서 노란 새매 머리를 한 새를 보았다.',
 '피스토리우스는 말했다. 아브락사스를 아는 사람은 영혼이 바라는 것을 두려워해서도, 금지된 것으로 여겨서도 안 된다고. 나는 깜짝 놀라 반박했다. ⟦“하지만 떠오르는 대로 다 할 수는 없잖아요! 누가 싫다고 사람을 죽여서도 안 되고요.”|Aber man kann doch nicht alles tun, was einem einfällt! Man darf doch auch nicht einen Menschen umbringen, weil er einem zuwider ist.⟧',
 '⟪!⟦“당신이 죽이고 싶은 그 사람은 결코 아무개 씨가 아닙니다. 그는 분명 가면일 뿐이에요.”|Der Mensch, den Sie töten möchten, ist ja nie der Herr Soundso, er ist sicher nur eine Verkleidung.⟧⟫',
 '⟦피스토리우스가 내게 한 말 가운데 이토록 내 가장 은밀한 곳을 깊이 찌른 말은 없었다. 나는 대답할 수 없었다.|Nie hatte mir Pistorius etwas gesagt, das mich so tief im Heimlichsten getroffen hatte. Ich konnte nicht antworten.⟧',
 '“우리가 보는 사물은,” 피스토리우스가 나직이 말했다. ⟪⟦“우리 안에 있는 것과 같은 사물입니다. 우리 안에 가진 것 말고 다른 현실은 없어요.”|sind dieselben Dinge, die in uns sind. Es gibt keine Wirklichkeit als die, die wir in uns haben.⟧⟫ ⟦“싱클레어, 대다수가 가는 길은 쉽습니다. 우리의 길은 어렵고요.”|Sinclair, der Weg der meisten ist leicht, unsrer ist schwer.⟧'],
 q:{ko:'우리가 어떤 사람을 미워한다면, 우리는 그의 모습 속에서 우리 안에 들어앉아 있는 무언가를 미워하는 것이다. 우리 안에 없는 것은 우리를 흔들지 못한다.',de:'Wenn wir einen Menschen hassen, so hassen wir in seinem Bild etwas, was in uns selber sitzt. Was nicht in uns selber ist, das regt uns nicht auf.',who:'피스토리우스의 말, 제6장 「야곱의 싸움」'},
 note:'누군가를 유난히 미워하는 날, 그 미움이 가리키는 곳은 그가 아니라 내 안일 때가 많다. 질투, 열등감, 인정하기 싫은 욕망. 내 안에 없는 것은 나를 흔들지 못한다. 미움은 나를 알아 가는 가장 정직한 단서다.'},

{t:'야곱의 싸움',sub:'제6장 「야곱의 싸움」에서',img:'img/dm1100.webp',pics:[
  {at:0,img:"img/dm1100.webp",alt:"하숙방 책상에 홀로 턱을 괴고 앉아 생각에 잠긴 열여덟 살 무렵의 싱클레어",f:[0.5,0.4],w:1280,h:853,tr:"dark",fx:"dust:cool"},
  {at:1,img:"img/dm1101.webp",alt:"저녁, 집 문 앞에서 싱클레어를 기다렸다가 올려다보며 묻는 작고 여린 붉은 금발의 크나우어",f:[0.52,0.45],w:1280,h:853,tr:"dark",m:[["fire",0.57,0.07,0.02,0.04,0.0035,1.3,0.55],["light",0.57,0.1,0.15,0.15,0,0.8,0.32],["drift",0.12,0.08,0.1,0.08,0.004,0.7]]},
  {at:2,img:"img/dm1102.webp",alt:"실망한 눈에 미움이 번득이는 크나우어의 얼굴",f:[0.62,0.5],w:1280,h:853,tr:"push",m:[["fire",0.54,0.09,0.025,0.05,0.0035,1.3,0.55],["light",0.54,0.12,0.12,0.14,0,0.8,0.32]]},
  {at:3,img:"img/dm1103.webp",alt:"밤, 자기 방 벽에 붙여 둔 꿈의 얼굴 그림 앞에 서 있는 싱클레어",f:[0.72,0.3],w:1280,h:853,tr:"dark",m:[["fire",0.4,0.43,0.02,0.04,0.0035,1.3,0.55],["light",0.4,0.47,0.14,0.18,0,0.8,0.32]]},
  {at:4,img:"img/dm1104.webp",alt:"바람 부는 밤, 회색 눈 덮인 벽돌 더미를 지나 짓다 만 건물의 검은 문구멍으로 다가가는 싱클레어",f:[0.52,0.6],w:1280,h:853,tr:"slide",m:[["drift",0.25,0.15,0.25,0.15,0.004,0.7],["light",0.14,0.48,0.02,0.03,0,0.8,0.32],["sway",0.5,0.68,0.05,0.1,0.003,0.8]]},
  {at:5,img:"img/dm1105.webp",alt:"짓다 만 건물 안 어둠 속에서 몸을 일으킨 크나우어와 마주 선 싱클레어",f:[0.47,0.37],w:1280,h:853},
  {at:6,img:"img/d11d.webp",s:[[0.88,0.12],[0.73,0.12],[0.12,0.66]],cap:"카를 로트만 〈풍경〉 1835–45년경 · 메트로폴리탄 미술관",f:[0.5, 0.75],w:1280,h:1070},
  {at:7,img:"img/d11f.webp",s:[[0.45,0.31],[0.55,0.64]],cap:"카를 구스타프 카루스 〈오이빈 수도원 폐허의 고딕 창〉 1828년경 · 메트로폴리탄 미술관",f:[0.5, 0.38],w:998,h:1280}],
 th:'indigo',mood:'night',p:[
 '⟦그 무렵, 열여덟 살쯤의 나는 별난 젊은이였다. 백 가지 일에는 조숙했고, 다른 백 가지 일에는 몹시 뒤처지고 무력했다.|Ich war damals, mit meinen etwa achtzehn Jahren, ein ungewöhnlicher junger Mensch, in hundert Dingen frühreif, in hundert andern Dingen sehr zurück und hilflos.⟧ 스스로를 천재라 여기다가도, 반쯤 미친 사람이라 여기곤 했다.',
 '쉬는 시간마다 내 곁을 맴도는 동급생이 있었다. 작고 여리고 붉은 금발의 크나우어. 어느 저녁 그가 내가 사는 집 문 앞에서 나를 기다렸다가, 혹시 영(靈)을 믿느냐고 물었다. 그는 자기 안의 충동과 싸우느라 지쳐 있었다. 찬물과 눈과 체조와 달리기, 해 볼 수 있는 건 다 해 보았다고 했다.',
 '나는 아무것도 해 줄 수 없었다. ⟦“크나우어, 나는 아무 말도 해 줄 수 없어. 그런 일에서는 서로 도울 수가 없어. 나도 아무도 도와주지 않았어. 너는 너 자신을 돌아보고, 그런 다음 정말로 네 본성에서 나오는 일을 해야 해.”|Ich kann dir nichts sagen, Knauer. Man kann einander da nicht helfen. Mir hat auch niemand geholfen. Du mußt dich auf dich selber besinnen, und dann mußt du das tun, was wirklich aus deinem Wesen kommt.⟧ 실망한 그의 눈이 미움으로 번득였다. 그가 악을 썼다. ⟦“너도 돼지야, 나하고 똑같은 돼지. 우리는 다 돼지야!”|Du bist ein Schwein, ein Schwein, wie ich selber. Alle sind wir Schweine!⟧',
 '며칠 뒤의 밤, 나는 내가 그린 꿈의 얼굴 앞에 서 있었다. 피스토리우스였는지 데미안이었는지 모를 목소리가 들려왔다. 천사와 씨름하던 야곱의 말. ⟦“저를 축복하지 않으시면 놓아 드리지 않겠습니다.”|Ich lasse dich nicht, du segnest mich denn⟧',
 '알 수 없는 불안이 나를 밖으로 몰아냈다. 바람에 떠밀리듯 거리와 광장을 지나, 회색 눈이 덮인 벽돌 더미를 지나, 검은 문구멍이 입을 벌린 짓다 만 건물 안으로 들어섰다. 어둠 속에서 누군가 몸을 일으켰다. ⟪!크나우어였다.⟫',
 '⟦“나는 너를 찾지 않았어.”|Ich habe dich nicht gesucht,⟧ 나는 멍하니 말했다. ⟦“그래. 무언가가 나를 이리로 끌어당겼어. 네가 나를 불렀니? 네가 나를 불렀던 게 틀림없어.”|Nein. Es zog mich her. Hast du mich gerufen? Du mußt mich gerufen haben.⟧ 그는 그곳에서 날이 밝기를 기다려 스스로 목숨을 끊으려 했던 것이다.',
 '나는 그를 바깥으로 이끌었다. ⟦그날의 첫 가로 빛줄기들이 말할 수 없이 차갑고 생기 없이 잿빛 하늘에서 희미하게 타올랐다.|Die ersten wagrechten Lichtstreifen des Tages glommen unsäglich kalt und lustlos in den grauen Lüften.⟧ 그리고 내 입에서 말이 흘러나왔다. “너는 잘못된 길을 갔어. 우리는 네 생각처럼 돼지가 아니야. ⟪⟦우리는 인간이야. 우리는 신들을 만들고, 그 신들과 싸우고, 그러면 그들이 우리를 축복해.”|Wir sind Menschen. Wir machen Götter, und kämpfen mit ihnen, und sie segnen uns.⟧⟫',
 '그 무렵 나는 피스토리우스와도 어긋나기 시작했다. 어느 일요일 그의 서재에서, 오래된 신화와 상징을 늘어놓는 그에게 나는 모질게 말했다. ⟦“당신이 하는 말은 너무, 너무 지독하게 골동품 같아요!”|Das, was Sie da reden, ist so -- so verflucht antiquarisch!⟧ 그가 하얗게 질렸다. 내가 쏜 화살은 그 자신의 무기고에서 꺼낸 것이었다. 그가 이따금 비꼬듯 스스로에게 하던 자책을, 내가 날을 세워 되던진 것이었다.',
 '그는 장작을 한 개비 더 넣고 조용히 말했다. 내 말이 옳다고. 그 목소리에서 나는 상처의 아픔을 들었다. 그리고 문득 깊이 느꼈다. ⟦피스토리우스가 내게 되어 주고 내게 주었던 바로 그것을, 그는 그 자신에게는 되어 줄 수도 줄 수도 없었다.|Gerade das, was Pistorius mir gewesen war und gegeben hatte, das konnte er sich selbst nicht sein und geben.⟧ ⟪⟦그는 나를 한 길로 이끌었다. 그 길은 이끄는 사람인 그 자신마저 넘어서고 떠나야 하는 길이었다.|Er hatte mich einen Weg geführt, der auch ihn, den Führer, überschreiten und verlassen mußte.⟧⟫'],
 q:{ko:'우리는 인간이야. 우리는 신들을 만들고, 그 신들과 싸우고, 그러면 그들이 우리를 축복해.',de:'Wir sind Menschen. Wir machen Götter, und kämpfen mit ihnen, und sie segnen uns.',who:'제6장 「야곱의 싸움」'},
 note:'좋은 스승은 결국 넘어서게 되는 사람이다. 고마운 사람을 떠나는 일은 배은망덕이 아니라 그가 가르쳐 준 길의 다음 걸음이다. 싱클레어도 크나우어에게 답을 주지 못했다. 그런 일은 서로 대신해 줄 수 없다고, 네 본성에서 나오는 일을 하라고 말했을 뿐이다. 조언을 구할 때도 해 줄 때도 기억해 둘 만한 한계다.'},

{t:'에바 부인',sub:'제7장 「에바 부인」에서',img:'img/dm1200.webp',pics:[
  {at:0,img:"img/dm1200.webp",alt:"옛집 정원 문간에서 노부인이 가죽 앨범 속 데미안 어머니의 사진을 보여 주고, 싱클레어가 놀라 들여다보는 장면",f:[0.5,0.45],w:1280,h:853,tr:"dark",m:[["sway",0.6,0.15,0.15,0.12,0.003,0.8],["sway",0.86,0.08,0.12,0.08,0.003,0.8]]},
  {at:1,img:"img/dm1201.webp",alt:"바람 부는 밤거리, 갈색 외투의 데미안이 걸음을 늦추지 않고 다가와 모자를 벗는 장면",f:[0.52,0.35],w:1280,h:853,tr:"dark",m:[["fire",0.167,0.09,0.02,0.04,0.0035,1.3,0.55],["light",0.167,0.1,0.1,0.14,0,0.8,0.32],["drift",0.72,0.12,0.22,0.12,0.004,0.7],["sway",0.05,0.25,0.05,0.2,0.003,0.8]]},
  {at:2,img:"img/dm1202.webp",alt:"바람 부는 밤, 나란히 오래 걸으며 이야기하는 데미안과 싱클레어의 뒷모습",f:[0.44,0.5],w:1280,h:853,tr:"slide",m:[["fire",0.07,0.105,0.02,0.04,0.0035,1.3,0.55],["light",0.07,0.11,0.09,0.13,0,0.8,0.32],["drift",0.72,0.12,0.28,0.12,0.004,0.7],["sway",0.3,0.15,0.2,0.14,0.003,0.8]]},
  {at:3,img:"img/dm1203.webp",alt:"가을비가 조용히 내리는 날, 집 문 앞에서 에바 부인의 손에 입을 맞추는 싱클레어",f:[0.57,0.33],w:1280,h:853,tr:"dark",fx:"rain",m:[["light",0.88,0.28,0.06,0.1,0,0.8,0.32],["ripple",0.09,0.75,0.09,0.12,0.0015,1.0],["sway",0.08,0.08,0.08,0.08,0.003,0.8],["sway",0.39,0.12,0.06,0.12,0.003,0.8]]},
  {at:4,img:"img/dm1204.webp",alt:"문간에서 어머니처럼 웃으며 말하는 에바 부인의 얼굴",f:[0.48,0.36],w:1280,h:853,tr:"push",m:[["fire",0.76,0.445,0.02,0.03,0.0035,1.3,0.55],["light",0.7,0.3,0.12,0.25,0,0.8,0.32],["sway",0.06,0.35,0.06,0.3,0.003,0.8]]},
  {at:5,img:"img/dm1205.webp",alt:"에바 부인의 집에 모여 조용히 이야기를 나누는 사람들, 그 사이에 앉은 싱클레어",f:[0.5,0.407],w:1280,h:734,tr:"dark",fx:"dust:warm",m:[["fire",0.68,0.61,0.02,0.035,0.0035,1.3,0.55],["light",0.68,0.581,0.12,0.186,0,0.8,0.32],["fire",0.77,0.349,0.02,0.029,0.0035,1.3,0.55]]},
  {at:6,img:"img/dm1206.webp",alt:"힘들었던 길을 털어놓은 싱클레어의 머리를 바람처럼 가볍게 쓸어 주는 에바 부인",f:[0.47,0.3],w:1280,h:853,s:[[0.6,0.17]],m:[["sway",0.08,0.2,0.07,0.15,0.003,0.8]]},
  {at:8,img:"img/dm1208.webp",alt:"밤바다의 높은 절벽 끝에서 별을 향해 두 팔을 뻗은 젊은이 (에바 부인이 들려준 이야기)",f:[0.45,0.2],w:1280,h:853,tr:"dark",fx:"stars",m:[["ripple",0.8,0.45,0.2,0.15,0.0015,1.0],["light",0.715,0.11,0.05,0.07,0,0.8,0.32],["drift",0.12,0.16,0.12,0.08,0.004,0.7]]},
  {at:9,img:"img/dm1209.webp",alt:"등불 곁에서 싱클레어를 마주 보며 사랑에 대해 말하는 에바 부인",f:[0.62,0.3],w:1280,h:853,fx:"dust:warm",m:[["fire",0.905,0.6,0.02,0.04,0.0035,1.3,0.55],["light",0.905,0.55,0.12,0.2,0,0.8,0.32]]}],
 th:'slate',mood:'dusk',p:[
 '방학에 데미안이 살던 옛집을 찾아갔다. 정원을 거닐던 노부인이 가죽 앨범에서 데미안 어머니의 사진을 꺼내 보여 주었다. 그 순간 심장이 멎었다. ⟪!⟦그것은 나의 꿈속 그림이었다!|Das war mein Traumbild!⟧⟫ 크고, 거의 남자 같은 여인, 아들을 닮은, ⟦악마이자 어머니, 운명이자 연인.|Dämon und Mutter, Schicksal und Geliebte.⟧',
 '몇 주 뒤 나는 H. 대학에 등록했다. 강의도, 학생들의 떠들썩한 생활도 실망스럽기만 했다. 그 대학 도시 H.에서의 어느 바람 부는 밤, 나는 거리에서 낯익은 목소리를 들었다. 데미안이었다. 갈색 외투를 입은 그가 걸음을 늦추지 않고 다가와 모자를 벗었다. 넓은 이마에 깃든 그 특유의 밝음. ⟦“그래, 너로구나, 싱클레어! 기다리고 있었어.”|Also da bist du, Sinclair! Ich habe dich erwartet.⟧ ⟦“너는 변했어. 하지만 너에게는 표식이 있잖아.”|Du hast dich zwar verändert. Aber du hast ja das Zeichen.⟧',
 '우리는 오래 걸으며 시대에 대해 이야기했다. 학생 단체에서 국가에 이르기까지, 사람들은 두려움 때문에 무리를 짓는다고 그는 말했다. ⟪⟦“사람은 자기 자신과 하나가 되지 못했을 때만 두려워해.”|Man hat nur Angst, wenn man mit sich selber nicht einig ist.⟧⟫',
 '이튿날, 가을비가 조용히 내리는 가운데 나는 데미안과 그의 어머니가 사는 집으로 갔다. 현관 홀의 문 위에 낯익은 그림이 유리 액자에 걸려 있었다. 내가 그려 보낸, 세계의 껍데기를 벗고 날아오르는 금빛 새매 머리의 새였다. 그 그림 아래 열린 문에 짙은 옷을 입은 키 큰 여인이 서 있었다. 꿈속의 얼굴이었다. ⟦그녀의 눈길은 충만이었고, 그녀의 인사는 귀향을 뜻했다.|Ihr Blick war Erfüllung, ihr Gruß bedeutete Heimkehr.⟧ 나는 그녀의 손에 입을 맞추고, 평생 길 위에 있었는데 이제야 집에 왔다고 말했다. 그녀가 어머니처럼 웃었다.',
 '⟦“집에는 결코 닿지 못해요. 하지만 다정한 길들이 한데 모이는 곳에서는, 온 세상이 한 시간 동안 고향처럼 보이지요.”|Heim kommt man nie,« sagte sie freundlich. »Aber wo befreundete Wege zusammenlaufen, da sieht die ganze Welt für eine Stunde wie Heimat aus.⟧',
 '그 집에는 저마다 다른 길을 걸어온 사람들이 드나들었다. 오래 외톨이였던 나는 그곳에서 처음으로, 완전한 고독을 맛본 사람들 사이에만 가능한 공동체를 알았다. ⟦우리, 표식을 지닌 사람들은 세상에게 이상하게, 심지어 미쳤고 위험하게 보여도 할 말이 없었다. 우리는 깨어난 사람들, 혹은 깨어나는 사람들이었다.|Wir, die mit dem Zeichen, mochten mit Recht der Welt für seltsam, ja für verrückt und gefährlich gelten. Wir waren Erwachte, oder Erwachende,⟧ 다른 이들에게 인류가 지켜야 할 완성품이었다면, ⟦우리에게 인류는 먼 미래였다. 우리 모두가 그리로 가는 길 위에 있었지만, 아무도 그 모습을 몰랐고, 그 법칙은 어디에도 쓰여 있지 않았다.|Für uns war die Menschheit eine ferne Zukunft, nach welcher wir alle unterwegs waren, deren Bild niemand kannte, deren Gesetze nirgend geschrieben standen.⟧',
 '나는 그동안의 길이 얼마나 힘들었는지 털어놓았다. 그녀는 바람처럼 가볍게 내 머리를 쓸어 주었다. ⟦“태어나는 일은 언제나 힘들어요. 알잖아요, 새는 알에서 나오느라 애를 써요. 돌이켜 보고 물어보세요. 그 길이 그렇게 힘들기만 했나요? 아름답지는 않았나요?”|Es ist immer schwer, geboren zu werden. Sie wissen, der Vogel hat Mühe, aus dem Ei zu kommen. Denken Sie zurück und fragen Sie: war der Weg denn so schwer? -- nur schwer? War er nicht auch schön?⟧',
 '⟦“그래요, 자기 꿈을 찾아야 해요. 그러면 길이 쉬워져요. 하지만 영원히 계속되는 꿈은 없어요. 꿈마다 새 꿈이 그 자리를 이어받고, 어떤 꿈도 붙잡아 두려 해서는 안 돼요.”|Ja, man muß seinen Traum finden, dann wird der Weg leicht. Aber es gibt keinen immerwährenden Traum, jeden löst ein neuer ab, und keinen darf man festhalten wollen.⟧',
 '아주 가까운 친구 몇은 그녀를 에바 부인이라 불렀고, 그녀는 나에게도 그렇게 불러도 좋다고 했다. 나는 그녀를 사랑했다. 그녀 곁에 앉아 있으면서 끌어안지 못하는 것을 더는 견딜 수 없는 날도 있었다. 며칠 발길을 끊었다가 넋이 나간 얼굴로 다시 찾아간 날, 그녀가 나를 따로 불러 말했다. ⟦“당신은 바라고, 그걸 다시 후회하고, 그러면서 두려워해요. 그 모든 걸 넘어서야 해요.”|Sie wünschen aber, und bereuen es wieder, und haben Angst dabei. Das muß alles überwunden werden.⟧ 그리고 별을 사랑한 젊은이의 이야기를 들려주었다. 바닷가에 서서 두 팔을 뻗어 별을 경배하던 그는, 어느 밤 높은 절벽에서 별을 향해 뛰어올랐다. 그러나 뛰는 순간 생각했다. 어차피 불가능해! 그는 해변에 떨어져 부서졌다. ⟦그는 사랑할 줄 몰랐다.|Er verstand nicht zu lieben.⟧ 뛰어오르는 순간 이루어지리라 굳게 믿을 영혼의 힘이 있었다면, 그는 위로 날아 별과 하나가 되었을 것이다.',
 '⟪⟦“사랑은 구걸해서는 안 돼요. 요구해서도 안 되고요. 사랑은 자기 안에서 확신에 이를 힘을 가져야 해요. 그러면 사랑은 더 이상 끌려가지 않고, 끌어당기지요.”|Liebe muß nicht bitten,« sagte sie, »auch nicht fordern. Liebe muß die Kraft haben, in sich selbst zur Gewißheit zu kommen. Dann wird sie nicht mehr gezogen, sondern zieht.⟧⟫'],
 q:{ko:'집에는 결코 닿지 못해요. 하지만 다정한 길들이 한데 모이는 곳에서는, 온 세상이 한 시간 동안 고향처럼 보이지요.',de:'Heim kommt man nie … Aber wo befreundete Wege zusammenlaufen, da sieht die ganze Welt für eine Stunde wie Heimat aus.',who:'에바 부인의 말, 제7장 「에바 부인」'},
 note:'사랑을 구걸하는 마음은 상대에게 끌려가고, 스스로 확신에 이른 마음은 상대를 끌어당긴다. 에바 부인이 싱클레어에게 넘어서라고 한 것은, 바라면서 후회하고 두려워하는 반쪽짜리 마음이었다. 그리고 우리에게 완성된 ‘집’은 없을지 몰라도, 같은 방향으로 걷는 사람들과 겹치는 한 시간은 분명히 있다.'},

{t:'검은 거울',sub:'제6장 · 제8장에서',img:'img/dm1300.webp',pics:[
  {at:0,img:"img/dm1300.webp",alt:"해 질 녘, 들판의 좁은 길을 홀로 걸어 나아가는 싱클레어의 뒷모습",f:[0.45,0.45],w:1280,h:853,tr:"dark",m:[["drift",0.6,0.12,0.4,0.12,0.004,0.7],["light",0.685,0.35,0.08,0.06,0,0.8,0.32],["sway",0.14,0.2,0.12,0.2,0.003,0.8],["sway",0.78,0.8,0.22,0.15,0.003,0.8]]},
  {at:1,img:"img/dm1301.webp",alt:"여름날, 싱클레어의 팔을 잡고 낮은 목소리로 전쟁이 올 거라고 말하는 데미안",f:[0.46,0.3],w:1280,h:853,tr:"dark",m:[["sway",0.2,0.1,0.2,0.1,0.003,0.8],["sway",0.92,0.3,0.08,0.15,0.003,0.8],["drift",0.75,0.1,0.12,0.08,0.004,0.7]]},
  {at:2,img:"img/d13b.webp",s:[[0.47,0.27],[0.12,0.21],[0.78,0.2]],cap:"카를 구스타프 카루스 〈달빛 속의 밀켈 성〉 1833–35년경 · 메트로폴리탄 미술관",f:[0.6, 0.4],w:996,h:1280},
  {at:3,img:"img/d13c.webp",s:[[0.77,0.64],[0.24,0.52],[0.43,0.85]],cap:"아르놀트 뵈클린 〈죽음의 섬〉 1880년 · 메트로폴리탄 미술관",f:[0.45, 0.5],w:1280,h:762,fx:"",m:[["ripple", 0.5, 0.88, 0.5, 0.12, 0.0014, 0.9], ["sway", 0.5, 0.35, 0.12, 0.25, 0.003, 0.7]]},
  {at:4,img:"img/d13d.webp",s:[[0.45,0.46],[0.46,0.88],[0.8,0.46]],cap:"앙리조제프 아르피니 〈월출〉 1885년 · 메트로폴리탄 미술관",f:[0.55, 0.55],w:1280,h:686,fx:"stars",m:[["ripple", 0.5, 0.85, 0.5, 0.15, 0.0015, 1]]},
  {at:5,img:"img/d13e.webp",s:[[0.69,0.43],[0.78,0.67]],cap:"외젠 들라크루아 〈군 병원 내부〉 1828년 이전 · 메트로폴리탄 미술관",f:[0.55, 0.5],w:1280,h:1069,fx:""},
  {at:7,img:"img/d13h.webp",s:[[0.43,0.39],[0.61,0.59],[0.69,0.88]],cap:"에드바르 뭉크 〈입맞춤 IV〉 1902년 · 시카고 미술관",f:[0.5, 0.45],w:912,h:894},
  {at:8,img:"img/d13f.webp",s:[[0.44,0.18],[0.31,0.51],[0.62,0.77]],cap:"막스 클링거 〈밤〉, 『죽음에 대하여』 제1부 1888–89년 · 시카고 미술관",f:[0.4, 0.6],w:620,h:624,fx:""}],
 th:'indigo',mood:'night',p:[
 '⟦깨어난 인간에게는 단 하나 말고는 아무런, 아무런, 아무런 의무도 없었다. 자기 자신을 찾고, 자기 안에서 굳건해지고, 그 길이 어디로 이끌든 자기 자신의 길을 앞으로 더듬어 나아가는 것.|Es gab keine, keine, keine Pflicht für erwachte Menschen als die eine: sich selber zu suchen, in sich fest zu werden, den eigenen Weg vorwärts zu tasten, einerlei wohin er führte.⟧',
 '어느 여름날, 나는 내 방 한가운데 서서 온 정신을 그러모아 에바 부인을 생각했다. 영혼의 힘을 다해 그녀를 내게로 끌어당기고 싶었다. 기진해서 깨어났을 때, 말발굽 소리가 긴 거리를 울리며 다가와 뚝 멎었다. 창 아래에서 말에서 내린 사람은 데미안이었다. 그는 내 팔을 잡고 걸으며 낮은 목소리로 말했다. 아직 선포되지는 않았지만 전쟁이 올 거라고. ⟦“아마 큰 전쟁이 될 거야, 아주 큰 전쟁. 하지만 그것도 시작일 뿐이야.|Es wird vielleicht ein großer Krieg werden, ein sehr großer Krieg. Aber auch das ist bloß der Anfang.⟧ ⟦새로운 것이 시작되고 있어. 낡은 것에 매달려 있는 사람들에게 새것은 끔찍할 거야.”|Das Neue beginnt, und das Neue wird für die, die am Alten hängen, entsetzlich sein.⟧',
 '그날 저녁 에바 부인의 정원 정자에서 우리는 전쟁에 대해 한마디도 하지 않았다. 내가 돌아갈 무렵에야 그녀가 말했다. 오늘 내가 자기를 불렀다고, 왜 자기가 몸소 오지 않았는지는 내가 알 거라고. ⟦“이제 당신은 부르는 법을 알아요. 표식을 지닌 누군가가 필요할 때면 언제든, 다시 부르세요!”|Sie kennen jetzt den Ruf, und wann immer Sie jemand brauchen, der das Zeichen trägt, dann rufen Sie wieder!⟧ 그녀는 정원의 어스름 속을 앞서 걸었다. ⟦그녀의 머리 위로 수많은 별이 작고 여리게 반짝였다.|über ihrem Haupt glommen klein und zart die vielen Sterne.⟧',
 '곧 전쟁이 시작되었고, 은회색 외투의 군복을 입어 묘하게 낯설어 보이는 데미안이 떠났다. 기차에 오르는 젊은이들의 얼굴에서 나는 하나의 표식을 보았다. ⟦우리의 것은 아닌, 사랑과 죽음을 뜻하는 아름답고 품위 있는 표식.|nicht das unsre -- ein schönes und würdevolles Zeichen, das Liebe und Tod bedeutete.⟧ ⟪⟦거대한 새 한 마리가 알에서 나오려고 싸우고 있었다. 그 알은 세계였고, 세계는 산산조각 나야 했다.|Es kämpfte sich ein Riesenvogel aus dem Ei, und das Ei war die Welt, und die Welt mußte in Trümmer gehen.⟧⟫',
 '⟦내가 전선에 나간 것은 거의 겨울이 되어서였다.|Es war schon beinahe Winter, als ich ins Feld kam.⟧ 이듬해 이른 봄밤, 플랑드르의 높은 하늘 아래에서 나는 포플러나무에 기대어 보초를 섰다. 구름의 무리가 하늘을 달렸고, 나는 에바 부인과 데미안을 생각했다. 구름 속에 에바 부인의 얼굴을 한 거대한 형상이 떠올랐고, 그 이마에서 수천 개의 별이 튀어 올랐다. 그중 하나가 맑은 소리를 내며 곧장 내게로 날아왔다. 별은 굉음과 함께 천 갈래 불꽃으로 터졌고, 나는 솟구쳤다가 땅에 내동댕이쳐졌다. ⟦사람들은 포플러나무 근처에서 흙에 덮이고 수많은 상처를 입은 나를 찾아냈다.|Man fand mich nahe bei der Pappel, mit Erde bedeckt und mit vielen Wunden.⟧',
 '밤, 어느 홀의 바닥. ⟦내 매트리스 바로 곁에 다른 매트리스가 있었고, 그 위의 누군가가 몸을 숙여 나를 보았다.|dicht neben meiner Matratze lag eine andre, und jemand auf ihr, der neigte sich vor und sah mich an.⟧ ⟪!⟦그의 이마에는 표식이 있었다. 막스 데미안이었다.|Er hatte das Zeichen auf der Stirn. Es war Max Demian.⟧⟫ 벽에 걸린 등불이 그의 얼굴을 비추었다. 그는 내게 미소 지었다.',
 '⟦“꼬마 싱클레어, 잘 들어! 나는 떠나야 해. 너는 언젠가 다시 내가 필요할지도 몰라. 크로머에게 맞서든, 다른 무엇에 맞서든. 그때 네가 나를 부르면, 나는 더는 그렇게 투박하게, 말을 타거나 기차를 타고 오지는 않을 거야. 그때는 네 안에 귀를 기울여야 해. 그러면 내가 네 안에 있다는 걸 알게 될 거야.”|Kleiner Sinclair, paß auf! Ich werde fortgehen müssen. Du wirst mich vielleicht einmal wieder brauchen, gegen den Kromer oder sonst. Wenn du mich dann rufst, dann komme ich nicht mehr so grob auf einem Pferd geritten oder mit der Eisenbahn. Du mußt dann in dich hinein hören, dann merkst du, daß ich in dir drinnen bin.⟧',
 '⟦“그리고 하나 더! 에바 부인이 말했어. 네가 언젠가 힘들어지면, 그녀가 내게 들려 보낸 입맞춤을 너에게 전해 주라고. 눈을 감아, 싱클레어!”|Frau Eva hat gesagt, wenn es dir einmal schlecht gehe, dann solle ich dir den Kuß von ihr geben, den sie mir mitgegeben hat⟧ ⟦늘 조금씩 피가 맺혀 있던, 그 피가 결코 줄어들려 하지 않던 내 입술 위로 가벼운 입맞춤이 느껴졌다.|ich spürte einen leichten Kuß auf meinen Lippen, auf denen ich immer ein wenig Blut stehen hatte, das nie weniger werden wollte.⟧ 아침에 눈을 떴을 때, ⟪!⟦그 자리에는 한 번도 본 적 없는 낯선 사람이 누워 있었다.|Es lag ein fremder Mensch darauf, den ich nie gesehen hatte.⟧⟫',
 '⟦붕대를 감는 것은 아팠다. 그 뒤로 내게 일어난 모든 일이 아팠다.|Das Verbinden tat weh. Alles, was seither mit mir geschah, tat weh.⟧ ⟪⟦그러나 이따금 열쇠를 찾아 내 안으로 깊이 내려가면, 어두운 거울 속에 운명의 형상들이 잠들어 있는 그곳에서, 나는 그저 검은 거울 위로 몸을 숙이기만 하면 된다. 그러면 나 자신의 모습이 보인다. 이제는 그와 꼭 닮은, 나의 친구이자 인도자인 그와 꼭 닮은 모습이.|Aber wenn ich manchmal den Schlüssel finde und ganz in mich selbst hinuntersteige, da wo im dunkeln Spiegel die Schicksalsbilder schlummern, dann brauche ich mich nur über den schwarzen Spiegel zu neigen, und sehe mein eigenes Bild, das nun ganz Ihm gleicht, Ihm, meinem Freund und Führer.⟧⟫'],
 q:{ko:'깨어난 인간에게는 단 하나 말고는 아무런, 아무런, 아무런 의무도 없었다. 자기 자신을 찾고, 자기 안에서 굳건해지고, 그 길이 어디로 이끌든 자기 자신의 길을 앞으로 더듬어 나아가는 것.',de:'Es gab keine, keine, keine Pflicht für erwachte Menschen als die eine: sich selber zu suchen, in sich fest zu werden, den eigenen Weg vorwärts zu tasten, einerlei wohin er führte.',who:'제6장 「야곱의 싸움」'},
 note:'평생 곁에 있어 줄 스승은 없다. 데미안이 마지막에 남긴 말처럼, 길잡이는 결국 내 안으로 옮겨 와야 한다. 흔들릴 때 바깥의 정답을 찾기 전에, 잠시 눈을 감고 내 안의 목소리에 귀 기울여 보자. 싱클레어가 마지막에 거울 속에서 본 것도 그 길잡이를 꼭 닮은 자기 얼굴이었다.'}
]};

/* 등장인물 — ch: 이 앱에서 이름이 처음 나오는 장(1부터). 리더에서는 지금 읽는 장까지 나온 인물만 보여 준다(줄거리 미리 알려 주지 않기).
   main: 책 소개 화면에도 보여 줄 중심인물. 설명은 원문(Gutenberg #41907)에서 확인한 사실만, 그 인물이 처음 나오는 대목 기준으로. */
window.BOOK.cast=[
 {n:'에밀 싱클레어',o:'Emil Sinclair',r:'이야기의 ‘나’',ch:1,main:1,d:'라틴어 학교에 다니는 소년. 밝고 단정한 부모의 집에서 자라지만, 그 바깥의 어둡고 낯선 세계에 끌린다. 열 살 무렵부터 청년이 될 때까지 자기 자신에게 이르는 길을 걷는다.'},
 {n:'막스 데미안',o:'Max Demian',r:'친구이자 인도자',ch:5,main:1,d:'싱클레어의 학교에 새로 온, 몇 살 위의 학생. 부유한 과부의 아들로, 아이들 사이에서 어른처럼 낯설고 완성된 사람처럼 보인다. 카인 이야기를 거꾸로 읽어 준다.'},
 {n:'프란츠 크로머',o:'Franz Kromer',r:'어린 날의 공포',ch:3,main:1,d:'열세 살쯤 된 재단사의 아들. 국민학교에 다니는 거칠고 힘센 소년으로, 싱클레어가 지어낸 도둑질 이야기를 빌미로 그를 붙잡아 둔다.'},
 {n:'리나',o:'Lina',r:'집의 하녀',ch:2,d:'싱클레어 집의 하녀. 저녁 기도 때 거실 문가에 앉아 맑은 목소리로 찬송을 따라 부를 때는 밝은 세계의 사람이지만, 부엌과 장작 헛간에서는 다른 세계의 사람이 된다.'},
 {n:'알폰스 베크',o:'Alfons Beck',r:'하숙의 최고참',ch:8,d:'싱클레어가 지내는 하숙집에서 가장 나이 많은 학생. 어린 학생들을 늘 아저씨처럼 놀리듯 대한다. 그와 함께 술집에 드나들며 싱클레어의 방황이 시작된다.'},
 {n:'베아트리체',o:'Beatrice',r:'이름 없는 소녀',ch:8,main:1,d:'공원에서 마주친 키 크고 날씬한 소녀. 싱클레어는 그녀와 한마디도 나눈 적이 없지만, 그녀에게 베아트리체라는 이름을 붙이고 그 모습을 그리기 시작한다.'},
 {n:'피스토리우스',o:'Pistorius',r:'오르간 연주자',ch:10,main:1,d:'이름난 목사의 아들. 신학을 공부하다 국가시험을 앞두고 그만둔 뒤 음악가가 되었다. 변두리의 작은 교회에서 바흐와 옛 오르간 음악을 연주하고, 벽난로 앞에서 싱클레어와 아브락사스를 이야기한다.'},
 {n:'크나우어',o:'Knauer',r:'동급생',ch:11,d:'작고 여린, 붉은 금발의 동급생. 금욕과 욕망 사이에서 괴로워하다, 어느 저녁 싱클레어가 사는 집 문 앞에서 그를 기다려 비밀스러운 가르침을 청한다.'},
 {n:'에바 부인',o:'Frau Eva',r:'데미안의 어머니',ch:12,main:1,d:'데미안의 어머니. 옛 집에서 그녀의 사진을 본 싱클레어는, 그것이 자신이 꿈에서 보고 그려 온 얼굴임을 알아본다.'}
];
/* 책을 덮으며 — 마지막 장 뒤에 이어지는 면. 줄거리는 원작 전체 기준(결말 포함).
   says·lessons·readings는 편집부의 읽기다(작가의 말이 아님). facts는 출처를 적은 사실만. ask는 후기 쓰기 전 생각해 볼 질문. */
window.BOOK.after={
 plot:['열 살 남짓한 에밀 싱클레어는 사과를 훔쳤다는 거짓말 하나로 프란츠 크로머에게 붙잡힌다. 밝고 단정한 부모의 집과 그 바깥의 어두운 세계 사이에서 떨던 그를 꺼내 준 것은 새로 온 학생 막스 데미안이다. 데미안은 카인의 표식을 ‘남다른 사람의 표지’로 거꾸로 읽어 준다. 그리고 싱클레어가 누구를 두려워하는지 알아내 크로머를 만나 이야기를 한다. 그 뒤로 크로머는 더는 그를 괴롭히지 않고, 길에서 마주치면 오히려 돌아서 피한다.',
  '다른 도시의 학교로 떠난 싱클레어는 알폰스 베크와 술집을 드나들며 무너지다가, 공원에서 본 소녀에게 베아트리체라는 이름을 붙이고 다시 일어선다. 꿈에서 본 새를 그려 보내자 데미안에게서 쪽지가 온다. “새는 알에서 나오려고 싸운다. 알은 세계다. … 그 신의 이름은 아브락사스.” 오르간 연주자 피스토리우스는 그에게 아브락사스와 자기 안의 목소리를 가르치지만, 싱클레어는 결국 그에게서도 떠난다.',
  '대학에 간 싱클레어는 데미안을 다시 만나고, 꿈속의 얼굴과 같은 그의 어머니 에바 부인에게 이른다. 그러나 곧 전쟁이 시작되고, 소위인 데미안도 싱클레어도 전선으로 간다. 부상을 입고 누운 싱클레어 곁에 데미안이 있다. 그는 에바 부인의 입맞춤을 전하고, 이튿날 아침 그 자리에는 낯선 사람이 누워 있다. 싱클레어는 어두운 거울 속에서 데미안을 닮은 자기 얼굴을 본다.'],
 says:[{h:'남이 정해 준 길이 아니라 자기 안에서 들리는 길을',p:'“나는 내 안에서 저절로 솟아 나오려는 것, 그것대로 살아 보려 했을 뿐이다.” 이 소설은 그렇게 살아 보려 한 한 사람의 기록이다. 착한 아이의 세계도, 반항하는 아이의 세계도 결국 남이 만든 틀이었다. 싱클레어가 끝까지 찾는 것은 어느 편에 설지가 아니라, 누구의 목소리로 살지다.'},
  {h:'밝음과 어둠은 둘 다 내 것이다',p:'아브락사스는 신과 악마를 함께 품은 신으로 나온다. 싱클레어는 어두운 충동을 없애려 하지 않고, 그것까지 자기 일부로 받아들일 때 비로소 한 사람이 된다. 깨끗한 쪽만 남기려는 마음이 오히려 사람을 쪼갠다는 이야기다.'},
  {h:'인도자는 언젠가 떠나보내야 한다',p:'크로머에게 묶였다가 부모 품으로, 다시 데미안에게로, 피스토리우스에게로, 에바 부인에게로. 싱클레어는 번번이 누군가에게 기대어 걷는다. 그러나 피스토리우스에게서는 스스로 떠나고, 데미안은 떠나면서 이제 자기를 네 안에서 찾으라고 한다. 마지막에 데미안이 사라지고 거울 속에 싱클레어 자신이 남는 것이 그 끝이다.'}],
 lessons:['누가 내게 ‘맞는 길’을 알려 주기를 기다리는 동안, 정작 내 안의 목소리는 점점 작아진다. 오늘 하루 중 남의 기대가 아니라 내 마음이 고른 일이 무엇이었는지 적어 보자.',
  '불안이나 질투, 분노 같은 감정은 지워야 할 얼룩이 아니라 나를 알려 주는 신호일 수 있다. 싫은 감정이 올라올 때 ‘왜 이런 마음이 들지’를 한 번 더 물어보는 것만으로도 알 껍데기에 금이 간다.',
  '나를 일으켜 준 사람에게 고마워하는 일과, 그 사람과 다른 길을 가는 일은 함께 할 수 있다. 존경하던 사람과 생각이 달라졌다면, 그것은 배신이 아니라 자란 흔적이다.'],
 readings:[{h:'성장소설로 읽기',p:'유년의 두 세계에서 시작해 청년이 될 때까지를 따라가는, 독일 문학의 ‘교양소설(성장소설)’ 전통 위에 선 작품으로 읽힌다. 다만 바깥 사건보다 꿈·그림·대화 같은 안쪽의 사건이 줄거리를 끌고 간다는 점이 다르다.'},
  {h:'융 심리학으로 읽기',p:'헤세는 1916년부터 이듬해까지 칼 융의 제자인 요제프 베른하르트 랑에게 정신분석을 받았고, 『데미안』은 그 시기에 쓰였다. 그래서 데미안·에바 부인을 싱클레어 안의 또 다른 자아나 원형으로, 이야기 전체를 ‘자기 자신이 되어 가는 과정’으로 읽는 해석이 많다.'},
  {h:'전쟁 세대의 책으로 읽기',p:'소설은 제1차 세계대전이 끝난 이듬해에 나왔고, 결말은 전쟁 한가운데에서 맺어진다. 낡은 세계가 무너지는 것을 본 젊은 세대가 이 책을 자기 이야기로 받아들였다. 토마스 만은 훗날 이 책이 전쟁 직후 한 세대에게 준 충격을 ‘잊을 수 없다’고 썼다.'},
  {h:'종교와 신화의 언어로 읽기',p:'카인과 아벨, 십자가의 두 강도, 탕자의 귀향, 야곱의 씨름 같은 성경 이야기가 장마다 다시 읽힌다. 아브락사스는 고대 영지주의 문헌에 나오는 이름으로, 소설에서는 신과 악마를 하나로 품은 신을 가리킨다.'}],
 facts:[{t:'1919년, ‘에밀 싱클레어’라는 이름으로',p:'헤세는 이 책을 주인공의 이름으로 펴냈다. 신인에게 주는 폰타네 상이 이 책에 돌아갔지만 헤세는 상을 돌려주었고, 작가가 헤세라는 사실이 알려진 1920년부터는 헤세의 이름으로 나왔다.'},
  {t:'정신분석의 시기에 쓰인 소설',p:'1916~1917년 융의 제자 J. B. 랑과의 분석 상담은 꿈과 그림이 중요한 이 소설의 바탕이 되었다고 알려져 있다.'},
  {t:'토마스 만의 서문',p:'1940년대 미국판 서문에서 토마스 만은 제1차 세계대전 직후 『데미안』이 한 세대 전체에 미친 ‘전율과도 같은 영향’을 떠올렸다.'}],
 ask:['싱클레어에게 크로머 같은 존재, 데미안 같은 존재가 내 삶에도 있었나요?','“알은 세계다.” 지금 내가 깨고 나와야 할 알은 무엇일까요?','에바 부인과 데미안이 정말 있었던 사람일까요, 싱클레어 안의 누군가일까요?']
};
/* ---- 화면 연출(본문과 무관) ----
   scene[i] : i=0 표지, 1~13 장.  t : 책 둘레 배경색.  fx : 그림 위 입자(stars·shoot·dust·rain·petals·fireflies·embers·flecks·glint).
   m : 그림 속 움직임 [종류, 중심x, 중심y, 반경x, 반경y, 세기, 빠르기, 빛] — 좌표는 그림 크기에 대한 비율(0~1).
       종류: fire 불꽃 일렁임 · sway 머리카락·나뭇잎 흔들림 · breathe 숨 쉬듯 부풂 · ripple 물결 · drift 구름·김 흐름 · light 불빛 깜빡임
   bgm : 장면 따라 듣기에서 이 장의 곡.  m이 비면 기본 움직임(하늘이 흐르고 빛이 숨 쉼). */
window.BOOK.scene=[
 {t:'#141a2a',fx:'dust:warm',bgm:'k465a',m:[]},
 {t:'#121a30',fx:'dust:cool',bgm:'k465a',m:[]},
 {t:'#1b1a1f',fx:'dust:warm',bgm:'k465b',m:[]},
 {t:'#1d1812',fx:'dust:warm',bgm:'k421a',amb:'wind',m:[]},
 {t:'#11182a',fx:'dust:cool',bgm:'men2',amb:'rain',m:[]},
 {t:'#182131',fx:'dust:warm',bgm:'k421b',m:[]},
 {t:'#151b29',fx:'dust:warm',bgm:'k465b',m:[]},
 {t:'#16192a',fx:'dust:cool',bgm:'k421b',m:[]},
 {t:'#22170f',fx:'dust:warm',bgm:'lv18b',m:[]},
 {t:'#0f1a36',fx:'dust:cool',bgm:'lv18d',m:[]},
 {t:'#1c120b',fx:'dust:warm',bgm:'men3',amb:'fire',m:[]},
 {t:'#181d2e',fx:'dust:cool',bgm:'men4',m:[]},
 {t:'#131830',fx:'dust:cool',bgm:'lark',m:[]},
 {t:'#10131c',fx:'dust:cool',bgm:'suk',amb:'wind',m:[]}
];

/* ---- 음악: 저작권이 끝난 실제 연주 녹음(현악 사중주) ----
   Musopen이 2012년 후원 모금으로 녹음해 퍼블릭 도메인으로 내놓은 곡들(archive.org 'MusopenCollectionAsFlac', Public Domain Mark 1.0;
   위키미디어 공용에도 같은 파일이 'Public domain'으로 올라 있음). 앞뒤 무음을 다듬고 통합 음량 -20 LUFS로 맞춰 AAC 128k로 옮겼다
   (출처·파일 대조: sources/music.json). 장면(BOOK.scene[i].bgm)이 곡을, BOOK.scene[i].amb이 그 아래 환경음(rain·wind·fire)을 고른다.
   데미안은 원작의 땅과 시대에 가까운 독일·오스트리아·체코의 현악 사중주로: 빛과 어둠이 맞서는 장면에는 모차르트의 단조와 「불협화음」,
   크로머의 휘파람에는 멘델스존의 바단조, 마지막 장(전쟁)에는 수크의 코랄 명상. */
window.BOOK.tracks={
 k465a:{t:"현악 사중주 19번 「불협화음」 1악장 아다지오–알레그로",by:'모차르트',perf:'Musopen String Quartet',src:'music/k465a.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 k465b:{t:"현악 사중주 19번 「불협화음」 2악장 안단테 칸타빌레",by:'모차르트',perf:'Musopen String Quartet',src:'music/k465b.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 k421a:{t:"현악 사중주 15번 라단조 1악장 알레그로 모데라토",by:'모차르트',perf:'Musopen String Quartet',src:'music/k421a.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 k421b:{t:"현악 사중주 15번 라단조 2악장 안단테",by:'모차르트',perf:'Musopen String Quartet',src:'music/k421b.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 men2:{t:"현악 사중주 6번 바단조 2악장 알레그로 아사이",by:'멘델스존',perf:'Musopen String Quartet',src:'music/men2.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 men3:{t:"현악 사중주 6번 바단조 3악장 아다지오",by:'멘델스존',perf:'Musopen String Quartet',src:'music/men3.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 men4:{t:"현악 사중주 6번 바단조 4악장 피날레: 알레그로 몰토",by:'멘델스존',perf:'Musopen String Quartet',src:'music/men4.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 lv18b:{t:"현악 사중주 6번 내림나장조 2악장 아다지오 마 논 트로포",by:'베토벤',perf:'Musopen String Quartet',src:'music/lv18b.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 lv18d:{t:"현악 사중주 6번 4악장 「라 말린코니아(우울)」",by:'베토벤',perf:'Musopen String Quartet',src:'music/lv18d.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 lark:{t:"현악 사중주 「종달새」 2악장 아다지오 칸타빌레",by:'하이든',perf:'Musopen String Quartet',src:'music/lark.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'},
 suk:{t:"옛 체코 코랄 「성 바츨라프」에 의한 명상",by:'수크',perf:'Musopen String Quartet',src:'music/suk.mp4',url:'https://archive.org/details/MusopenCollectionAsFlac',lic:'퍼블릭 도메인(Public Domain Mark 1.0)'}
};
window.BOOK.playlists=[
 {id:'scene',t:'장면 따라 듣기',d:'장이 바뀌면 곡도 바뀌어요. 모차르트·하이든·베토벤·멘델스존·수크의 현악 사중주 열한 곡.',cover:'@1'},
 {id:'dark',t:'어둠 쪽의 현악',d:'단조의 현이 걸음을 재촉하는 곡들. 거짓 맹세, 크로머의 휘파람, 알을 깨려는 싸움.',cover:'@3',tracks:['k421a','men2','k465a','lv18d','men4']},
 {id:'slow',t:'느린 악장들',d:'노래하듯 느린 악장만 모았어요. 베아트리체, 에바 부인, 마지막 장을 덮은 뒤에.',cover:'@8',tracks:['k465b','lark','lv18b','k421b','men3','suk']},
 {id:'mendel',t:'멘델스존의 마지막 사중주',d:'1847년, 누나 파니가 세상을 떠난 해에 멘델스존이 쓴 바단조 사중주. 그도 같은 해 11월에 세상을 떠났다.',cover:'@10',tracks:['men2','men3','men4']}
];
/* 책 소개·출처 — 앱 화면이 책마다 읽어 쓰는 정보 */
Object.assign(window.BOOK,{
 authorShort:'헤세',authorEn:'Hermann Hesse',titleEn:'Demian',tag:'고전 소설 · 독일 · 1919',
 banner:'img/d01b.webp',feature:9,
 source:'Hermann Hesse, 『Demian』(1919), Project Gutenberg #41907',sourceUrl:'https://gutenberg.pglaf.org/cache/epub/41907/pg41907.txt',
 art:'그림: 본문 장면에 맞춰 AI 이미지 생성기로 그린 삽화. 아직 삽화가 없는 일부 문단은 메트로폴리탄 미술관·시카고 미술관 소장 퍼블릭 도메인 작품',
 artNote:'그림은 사람이 그린 것이 아니라, 본문 장면에 맞춰 AI 이미지 생성기로 그린 삽화입니다. 작가와 소장처가 적힌 그림만 미술관의 퍼블릭 도메인 작품입니다.',
 intro:[
  '“새는 알에서 나오려고 싸운다. 알은 세계다.” 이 한 문장으로 기억되는 소설. 밝고 반듯한 부모님의 집과 그 문밖의 어둡고 수상한 골목, 두 세계 사이에서 흔들리던 소년 에밀 싱클레어가 이마에 ‘표식’을 지닌 친구 막스 데미안을 만나 자기 자신에게로 가는 길을 걷기 시작합니다.',
  '『데미안』은 1919년 ‘에밀 싱클레어’라는 이름으로 처음 나왔습니다. 헤세는 이야기 속 주인공의 이름 뒤에 숨어 이 책을 세상에 내보냈고, 제1차 세계대전을 막 지나온 젊은 독자들은 이 책을 자기 이야기처럼 읽었습니다.',
  '이 판은 원작의 줄거리와 결정적인 문장을 따라가며 분량을 줄였습니다. 원문을 옮긴 문장은 설정(Aa)의 「독일어 원문 함께 보기」로 원문과 나란히 볼 수 있고, 장마다 오늘을 사는 우리에게 건네는 짧은 글을 붙였습니다.']
});
/* 풀이: 본문에서 처음 나오는 곳을 누르면 뜻·시대 배경·건너뛴 이야기가 나온다. 편집부 풀이, 근거(원문 줄 번호 등)는 sources/demian-gloss.json */
window.BOOK.gloss=[
 {"w": "라틴어 학교", "ch": 1, "k": "시대", "d": "원문 Lateinschule. 라틴어를 중심으로 가르치며 상급 학교와 대학 진학을 준비시키던 학교다. 헤세 자신도 어린 시절 라틴어 학교에 다녔다."},
 {"w": "아침 찬송", "ch": 2, "k": "종교", "d": "원문 Morgenchoral. 코랄은 루터 이후 독일 개신교 신자들이 함께 부르던 찬송가다. 싱클레어의 집에서는 아침마다 코랄을 불렀다."},
 {"w": "떠돌이 직공", "ch": 2, "k": "시대", "d": "원문 Handwerksburschen. 도제 수업을 마친 젊은 장인들은 이 도시 저 도시를 떠돌며 일을 배우는 것이 독일의 오랜 관습이었다. 원문은 이들을 하녀, 유령 이야기와 함께 ‘다른 세계’ 쪽에 놓는다."},
 {"w": "저녁 예배", "ch": 2, "k": "종교", "d": "교회 예배가 아니라 집에서 드리는 가정 예배(원문 Andacht)다. 저녁마다 거실에 식구와 하녀가 모여 찬송을 부르고 기도했으며, 아버지가 축복의 말로 마쳤다."},
 {"w": "국민학교", "ch": 3, "k": "시대", "d": "원문 Volksschule. 대다수 서민 아이들이 의무 교육을 마치던 학교로, 상급 학교로 이어지는 라틴어 학교와는 길이 달랐다. 원문은 라틴어 학교 아이들이 이웃의 국민학교 아이들을 얕보았다고 적는다."},
 {"w": "사금파리", "ch": 3, "k": "말뜻", "d": "사기그릇이 깨져서 생긴 작은 조각."},
 {"w": "레네트와 골드파르메네", "ch": 3, "k": "말뜻", "d": "둘 다 예부터 유럽에서 좋은 사과로 치던 품종 이름(Reinette, Goldparmäne)이다. 아무 사과가 아니라 최고급만 훔쳤다고 허풍을 부풀리는 대목이다."},
 {"w": "하느님과 내 영혼의 구원을 걸고", "ch": 3, "k": "종교", "d": "원문 ‘Bei Gott und Seligkeit’. Seligkeit는 죽은 뒤 하늘에서 누리는 영원한 복, 곧 구원을 뜻한다. 뒤에 싱클레어는 자신이 이것을 걸고 거짓 맹세를 했다며 괴로워한다."},
 {"w": "2마르크", "ch": 3, "k": "흐름", "d": "원작에서 크로머는 이 돈을 미끼로 삼는다. 일러바치면 2마르크를 받을 수 있으니, 입을 다무는 대신 그 돈을 내놓으라는 것이다. 싱클레어에게는 천 마르크만큼 아득한 돈이었다. 1마르크는 100페니히."},
 {"w": "미늘", "ch": 4, "k": "말뜻", "d": "낚싯바늘이나 화살촉 끝에 거꾸로 돋친 작은 갈고리. 한번 박히면 잘 빠지지 않는다."},
 {"w": "65페니히", "ch": 4, "k": "흐름", "d": "저금통을 털어 나온 돈 전부다. 2마르크(200페니히)에 한참 모자라, 크로머는 아직 1마르크 35페니히를 더 받아야 한다고 다그친다."},
 {"w": "상장", "ch": 5, "k": "말뜻", "d": "喪章. 가족을 잃고 상중임을 나타내려고 옷소매나 가슴에 다는 검은 천 띠다(원문 Trauerflor). 상을 받을 때의 상장이 아니다."},
 {"w": "홍예문 이맛돌", "ch": 5, "k": "말뜻", "d": "홍예문은 무지개처럼 둥글게 돌을 쌓은 아치형 문이다. 원문에서 문장이 새겨진 자리는 아치 맨 꼭대기를 잠그는 쐐기돌(Schlußstein)이다."},
 {"w": "오래된 문장", "ch": 5, "k": "말뜻", "d": "여기서 ‘문장’은 글월이 아니라 紋章, 곧 집안이나 단체를 나타내는 그림 표지(원문 Wappen)다. 원작의 싱클레어는 이 집이 옛날 수도원에 딸려 있었다고 들었다고 말한다."},
 {"w": "새 같은 무엇", "ch": 5, "k": "흐름", "d": "원작에서 데미안은 그 새를 새매(Sperber)라고 짐작하고, 이런 것은 흥미로울 때가 많으니 잘 보아 두라고 권한다."},
 {"w": "카인", "ch": 5, "k": "종교", "d": "창세기 4장. 아담과 하와의 맏아들 카인은 하느님이 아우 아벨의 제물만 받아들이자, 들에서 아벨을 죽였다. 성경에 나오는 첫 살인이다."},
 {"w": "카인의 표식", "ch": 5, "k": "종교", "d": "하느님은 떠돌이가 된 카인을 아무도 죽이지 못하게 그에게 표를 주었다(창세기 4장 15절). 보통 저주받은 죄인의 낙인으로 읽혀 왔는데, 데미안은 이것을 거꾸로 풀이한다."},
 {"w": "하루, 이틀, 사흘", "ch": 6, "k": "흐름", "d": "원작에서는 그사이 데미안이 겁에 질린 싱클레어를 따라와 ‘생각 읽기’로 크로머의 이름을 알아내고, “우리가 해결할게”라고 말한다. 크로머를 어떻게 달랬는지는 끝내 자세히 밝히지 않는다."},
 {"w": "탕자의 귀향", "ch": 6, "k": "종교", "d": "누가복음 15장의 비유. 유산을 미리 받아 먼 곳에서 탕진한 작은아들이 뉘우치고 돌아오자, 아버지가 달려 나가 끌어안고 잔치를 벌인다."},
 {"w": "몇 해가 흘렀다", "ch": 7, "k": "흐름", "d": "원작에서 데미안은 또래와 함께 견신례를 받지 않아 갖가지 소문에 휩싸였다. 결국 어머니의 뜻으로 두 해 늦게 교리 수업에 들어와, 몇 달 동안 싱클레어와 한 반이 된다."},
 {"w": "견신례", "ch": 7, "k": "종교", "d": "원문 Konfirmation. 개신교에서 교리 수업을 마친 아이를 교회의 정식 일원으로 받아들이는 예식이다. 가톨릭의 견진성사와 달리 성사(聖事)로 치지 않으며, 입교라고도 한다."},
 {"w": "마태 수난곡", "ch": 7, "k": "시대", "d": "바흐가 라이프치히에서 성금요일 예배를 위해 쓴 대작이다. 마태복음 26~27장, 곧 예수가 붙잡혀 십자가에 달리기까지의 수난 이야기를 노래한다."},
 {"w": "골고다", "ch": 7, "k": "종교", "d": "예수가 십자가에 못 박힌 예루살렘 성 밖의 언덕. ‘해골의 곳’이라는 뜻이다(마태복음 27장 33절)."},
 {"w": "두 강도", "ch": 7, "k": "종교", "d": "예수 양옆에 함께 매달린 두 죄수. 누가복음 23장에서 한 사람은 예수를 조롱하고, 다른 사람은 뉘우치며 기억해 달라고 청해 ‘오늘 네가 나와 함께 낙원에 있으리라’는 약속을 받는다."},
 {"w": "친구를 다시 만나지 못한 채", "ch": 7, "k": "흐름", "d": "원작에서 견신례가 끝난 뒤, 싱클레어는 방학이 끝나면 처음으로 집을 떠나 다른 학교로 가기로 정해져 있었다. 그 방학 동안 데미안은 여행을 떠나 있었다."},
 {"w": "St.", "ch": 7, "k": "시대", "d": "원문도 도시 이름을 ‘St.’로만 줄여 쓴다. 싱클레어는 이곳 김나지움(대학 진학을 준비하는 인문계 중등학교)에 다니며, 그 학교 교사가 운영하는 남학생 하숙에서 지낸다."},
 {"w": "그해 봄날", "ch": 8, "k": "흐름", "d": "원작에서는 그사이 한 겨울이 지난다. 하숙 주인의 편지를 받은 아버지가 두 번 찾아왔고, 교사회는 퇴학을 경고했다. 데미안에게 두 번 편지했지만 답은 없었다."},
 {"w": "베아트리체", "ch": 8, "k": "인물", "d": "단테가 젊은 날 사랑한 여인. 단테는 『새로운 삶』에서 그녀를 노래했고, 『신곡』에서는 자신을 천국으로 이끄는 안내자로 그렸다. 싱클레어가 간직한 ‘영국 그림’이 어떤 작품인지는 원문에 나오지 않는다."},
 {"w": "다이몬", "ch": 8, "k": "말뜻", "d": "원문 Dämon. 그리스어 다이몬(daimōn)은 본래 신과 인간 사이의 영적 존재, 또는 한 사람의 운명을 이끄는 수호령을 뜻했다. 독일어 Dämon은 ‘악마’로도 읽혀, 두 뜻이 겹친다."},
 {"w": "새매", "ch": 9, "k": "말뜻", "d": "원문 Sperber. 작은 새를 사냥하는 몸집 작은 매의 한 종류다. 데미안이 처음 대문 위 문장을 보고 짐작한 새가 바로 이 새매였다."},
 {"w": "아브락사스", "ch": 9, "k": "종교", "d": "고대 그리스어 주문과 부적 돌에 새겨진 이름이다. 2세기 영지주의자 바실리데스의 가르침에서는 365개 하늘을 다스리는 이의 이름으로 전해지며, 그리스 문자의 숫자 값을 더하면 365가 된다."},
 {"w": "저녁 산책길", "ch": 10, "k": "흐름", "d": "원작에서 싱클레어는 아브락사스를 찾아 도서관을 뒤졌지만 헛수고였고, 꿈속 형상에 시달리며 내면의 폭풍 같은 겨울을 보냈다. 교외의 작은 교회에서 나는 오르간 소리를 두어 번 그냥 지나친 뒤의 일이다."},
 {"w": "오르간 소리", "ch": 10, "k": "시대", "d": "원작에서 피스토리우스는 다음 만남에 북스테후데의 파사칼리아를 들려주겠다고 약속한다. 북스테후데(1707년 사망)는 뤼베크의 오르가니스트로, 젊은 바흐가 그의 연주를 들으러 뤼베크까지 찾아간 일로 유명하다."},
 {"w": "피스토리우스", "ch": 10, "k": "인물", "d": "원작에서 그의 아버지는 이 도시의 이름난 목사이자 설교자다. 그는 국가시험을 앞두고 신학부를 떠났고, 곧 작은 교회의 오르가니스트 자리를 얻을 듯했다. 스스로를 ‘탕자’라고 부른다."},
 {"w": "영(靈)", "ch": 11, "k": "시대", "d": "죽은 이의 영과 교류한다는 강신술이 19세기 말~20세기 초 유럽에서 크게 유행했다. 원작에서 크나우어는 싱클레어에게 강신술사(Spiritist)냐, 신지학자(Theosoph)냐고 묻는다."},
 {"w": "자기 안의 충동과 싸우느라", "ch": 11, "k": "흐름", "d": "원작에서 크나우어가 싸우던 것은 성적 충동이다. 그는 완전히 금욕해야 내면의 힘을 기를 수 있다고 믿고, 두 해 넘게 버텨 왔다고 털어놓는다."},
 {"w": "천사와 씨름하던 야곱", "ch": 11, "k": "종교", "d": "창세기 32장. 야곱은 밤새 한 사람과 씨름하다 날이 밝자 ‘축복하지 않으면 놓지 않겠다’고 버텨, 축복과 함께 ‘이스라엘’이라는 새 이름을 받는다. 그 상대는 흔히 천사로 풀이된다."},
 {"w": "짓다 만 건물", "ch": 11, "k": "흐름", "d": "원작에서 싱클레어는 이 건물 앞에서, 어린 시절 크로머가 처음 돈을 받으려고 자신을 끌고 갔던 고향의 짓다 만 건물을 떠올린다."},
 {"w": "방학에 데미안이 살던 옛집을", "ch": 12, "k": "흐름", "d": "원작에서 싱클레어는 학교를 마치고 대학에 가기 전이었다. 사진을 본 뒤 그는 그 여인을 찾아 이 도시 저 도시를 헤매다가, 헛수고임을 깨닫고 집으로 돌아온다."},
 {"w": "악마이자 어머니", "ch": 12, "k": "말뜻", "d": "원문은 ‘Dämon und Mutter’. 8장에서 ‘다이몬’으로 옮긴 바로 그 낱말 Dämon이다. 악마라는 뜻과, 운명을 이끄는 영적 존재라는 뜻이 함께 겹쳐 있다."},
 {"w": "대학 도시 H.", "ch": 12, "k": "흐름", "d": "원문도 도시 이름을 ‘H.’로만 적는다. 싱클레어는 철학을 한 학기 공부하기로 하고 이곳 대학에 등록하지만 강의에 실망했고, 책상에 니체(1844~1900)의 책 몇 권을 두고 지냈다."},
 {"w": "싱클레어", "ch": 12, "k": "인물", "d": "이 책의 화자, 에밀 싱클레어. 원작의 부제는 ‘에밀 싱클레어의 젊은 날 이야기’이고, 1919년 처음 나올 때는 작가 이름도 헤세가 아닌 ‘에밀 싱클레어’였다."},
 {"w": "학생 단체", "ch": 12, "k": "시대", "d": "원문은 Studentenverbindung. 독일 대학의 전통적인 학생 결사로, 술집에 모여 함께 노래하며 술을 마시는 모임으로 유명했다. 원작에서 싱클레어는 데미안과 마주치기 직전에도 술집에서 이들의 노래를 듣는다."},
 {"w": "큰 전쟁", "ch": 13, "k": "시대", "d": "소설은 연도를 밝히지 않지만, 1914년 여름에 시작된 제1차 세계대전을 가리킨다. 헤세는 전쟁 중이던 1917년에 이 소설을 썼고 1919년에 펴냈다."},
 {"w": "에바 부인", "ch": 13, "k": "인물", "d": "데미안의 어머니. 가까운 친구들만 그녀를 이렇게 불렀다. 에바는 하와의 독일어 이름으로, 창세기는 하와를 ‘모든 산 자의 어머니’라 부른다. 싱클레어도 그녀가 ‘모든 존재의 어머니’ 같다고 말한다."},
 {"w": "말을 타거나 기차를 타고", "ch": 13, "k": "흐름", "d": "원작에서 데미안은 H.에서 말을 기르며 날마다 탔다. 싱클레어가 온 마음을 모아 에바 부인을 ‘부르던’ 날, 데미안은 말을 달려 와 전쟁이 다가온다는 소식을 전했다."},
 {"w": "은회색 외투의 군복", "ch": 13, "k": "시대", "d": "원작에서 데미안은 동원령이 내리면 곧 입대한다며 자신이 Leutnant라고 밝힌다. 우리 군의 소위에 해당하는, 장교 가운데 가장 낮은 계급이다."},
 {"w": "플랑드르", "ch": 13, "k": "시대", "d": "벨기에 북부에서 프랑스 북쪽 끝에 걸친 지방. 제1차 세계대전 서부 전선의 격전지로, 이프르 일대에서 큰 전투가 되풀이되었다."},
 {"w": "어느 홀의 바닥", "ch": 13, "k": "흐름", "d": "원작에서 그는 포플러 곁에서 발견된 뒤 지하실, 덜컹이는 수레, 짚을 깐 마구간, 들것을 거쳐 이곳까지 옮겨졌다. 거의 정신을 잃은 채였지만, 무언가에 이끌려 간다고 느꼈다."}
];
(window.BOOKS=window.BOOKS||{})[window.BOOK.id]=window.BOOK;
