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
cover:{img:'img/c0.webp',cap:'옛 집의 홍예문, 이맛돌의 문장(紋章)',th:'indigo',mood:'night',
 q:{ko:'나는 내 안에서 저절로 솟아 나오려는 것, 그것대로 살아 보려 했을 뿐이다. 그것이 왜 그토록 어려웠을까?',de:'Ich wollte ja nichts als das zu leben versuchen, was von selber aus mir heraus wollte. Warum war das so sehr schwer?',who:'『데미안』 첫머리'}},
take:[
 ['알을 깨는 용기','익숙한 세계를 떠나는 일은 파괴가 아니라 탄생이다.'],
 ['두려움의 정체','누군가 나를 지배한다면, 그 힘은 대개 내가 내준 것이다.'],
 ['나에게로 가는 길','깨어난 사람에게 의무는 하나, 자기 자신을 찾는 것.']
],
ch:[
{t:'길',sub:'머리말',img:'img/c1.webp',cap:'언덕 위의 작은 도시, 밤길',th:'indigo',mood:'night',p:[
 '⟦내 이야기를 하려면 아주 앞에서부터 시작해야 한다. 할 수만 있다면 훨씬 더 멀리, 유년의 맨 처음 몇 해까지, 그리고 그 너머 내 근원의 아득한 곳까지 거슬러 올라가야 할 것이다.|Um meine Geschichte zu erzählen, muß ich weit vorn anfangen. Ich müßte, wäre es mir möglich, noch viel weiter zurück gehen, bis in die allerersten Jahre meiner Kindheit und noch über sie hinaus in die Ferne meiner Herkunft zurück.⟧',
 '⟦작가들은 소설을 쓸 때 자신이 신이라도 되는 양 군다. 어떤 인간의 이야기든 송두리째 내려다보고 깨달을 수 있다는 듯이, 신이 스스로에게 들려주듯 아무런 베일 없이, 어디서나 본질만을 짚어 그려 낸다.|Die Dichter, wenn sie Romane schreiben, pflegen so zu tun, als seien sie Gott und könnten irgendeine Menschengeschichte ganz und gar überblicken und begreifen und sie so darstellen, wie wenn Gott sie sich selber erzählte, ohne alle Schleier, überall wesentlich.⟧ 나는 그렇게 하지 못한다. 내가 가진 것은 높은 곳의 시선이 아니라, 지나온 길 위에 남은 발자국뿐이다.',
 '⟦나는 나를 아는 자라 부를 수 없다. 나는 찾는 자였고, 지금도 그렇다. 다만 이제는 별에서도 책에서도 찾지 않는다. 내 안에서 피가 술렁이며 들려주는 가르침에 귀 기울이기 시작했을 뿐이다.|Einen Wissenden darf ich mich nicht nennen. Ich war ein Suchender und bin es noch, aber ich suche nicht mehr auf den Sternen und in den Büchern, ich beginne die Lehren zu hören, die mein Blut in mir rauscht.⟧',
 '그러니 내 이야기는 지어낸 이야기처럼 달콤하지도 조화롭지도 않다. ⟦그것은 더는 자기 자신을 속이려 하지 않는 모든 인간의 삶이 그렇듯, 헛소리와 혼란의 맛, 광기와 꿈의 맛이 난다.|sie schmeckt nach Unsinn und Verwirrung, nach Wahnsinn und Traum wie das Leben aller Menschen, die sich nicht mehr belügen wollen.⟧',
 '⟦오늘날 인간이 무엇인지 아는 이는 드물다. 많은 이가 그것을 느끼고, 그래서 더 편히 죽는다. 이 이야기를 다 쓰고 나면 나 또한 더 편히 죽을 것이다.|Wenige wissen heute, was der Mensch ist. Viele fühlen es, und sterben darum leichter, wie ich leichter sterben werde, wenn ich diese Geschichte fertiggeschrieben habe.⟧',
 '⟦사람은 누구나 그저 그 자신일 뿐 아니라, 세계의 온갖 현상이 오직 한 번, 다시는 되풀이되지 않게 교차하는, 단 하나뿐인, 아주 특별한, 어떤 경우에도 중요하고 기묘한 한 점이다.|Jeder Mensch aber ist nicht nur er selber, er ist auch der einmalige, ganz besondere, in jedem Fall wichtige und merkwürdige Punkt, wo die Erscheinungen der Welt sich kreuzen, nur einmal so und nie wieder.⟧',
 '⟦모든 사람의 삶은 자기 자신에게로 가는 길이다. 하나의 길을 찾아가는 시도이며, 오솔길의 암시다. 일찍이 그 누구도 온전히 그 자신이었던 적은 없다. 그럼에도 누구나 그렇게 되려고 애쓴다. 어떤 이는 흐릿하게, 어떤 이는 좀 더 밝게, 저마다 할 수 있는 만큼.|Das Leben jedes Menschen ist ein Weg zu sich selber hin, der Versuch eines Weges, die Andeutung eines Pfades. Kein Mensch ist jemals ganz und gar er selbst gewesen; jeder strebt dennoch, es zu werden, einer dumpf, einer lichter, jeder wie er kann.⟧ ⟦누구나 태어날 때의 흔적을, 태고의 점액과 알껍데기를 끝까지 지니고 간다.|Jeder trägt Reste von seiner Geburt, Schleim und Eischalen einer Urwelt, bis zum Ende mit sich hin.⟧ ⟦우리 모두의 근원은 같다. 어머니들이 같고, 우리는 모두 같은 심연에서 나왔다. 그러나 저마다, 깊은 곳에서 던져진 하나의 시도로서, 자기만의 목표를 향해 애쓴다.|Uns allen sind die Herkünfte gemeinsam, die Mütter, wir alle kommen aus demselben Schlunde; aber jeder strebt, ein Versuch und Wurf aus den Tiefen, seinem eigenen Ziele zu.⟧',
 '이것은 한 소년이 자기 자신에게로 걸어간 길의 기록이다. 반듯한 지도는 없다. 몇 개의 장면과 몇 개의 문장, 그리고 그 사이를 건너던 두려움이 있을 뿐이다.',
 '⟦나는 내 이야기를, 열 살에서 열한 살 무렵, 우리 작은 도시의 라틴어 학교에 다니던 때 겪은 한 사건으로 시작한다.|Ich beginne meine Geschichte mit einem Erlebnisse der Zeit, wo ich etwa zehn bis elf Jahre alt war und in die Lateinschule unseres Städtchens ging.⟧'],
 q:{ko:'우리는 서로를 이해할 수 있다. 그러나 해석할 수 있는 것은 저마다 자기 자신뿐이다.',de:'Wir können einander verstehen; aber deuten kann jeder nur sich selbst.',who:'머리말'},
 note:'우리는 남의 삶을 이해할 수는 있어도 대신 해석해 줄 수는 없다. 비교와 조언이 넘치는 시대일수록, 내 삶의 뜻을 매기는 일만큼은 끝내 나의 몫으로 남는다. 오늘 하루, 남의 기준이 아닌 내 말로 나를 설명해 보자.'},

{t:'두 세계',sub:'제1장 「두 세계」에서',img:'img/c2.webp',cap:'램프가 켜진 거실과 문밖의 골목',th:'slate',mood:'dusk',p:[
 '그 시절을 떠올리면 많은 것이 향기가 되어 밀려온다. 어둑한 골목과 환한 집들, 탑과 시계 소리, 따뜻하고 비좁은 방, 토끼와 하녀들의 냄새, 집에서 쓰는 약과 말린 과일의 냄새. ⟦두 세계가 거기서 뒤섞여 흘렀다. 두 개의 극에서 낮과 밤이 왔다.|Zwei Welten liefen dort durcheinander, von zwei Polen her kamen Tag und Nacht.⟧',
 '⟦한 세계는 아버지의 집이었다. 아니, 그보다 더 좁아서, 사실은 내 부모님만을 품고 있었다. 그 세계는 대부분 내게 낯익었다. 그 이름은 어머니와 아버지였고, 사랑과 엄격함, 본보기와 학교였다.|Die eine Welt war das Vaterhaus, aber sie war sogar noch enger, sie umfaßte eigentlich nur meine Eltern. Diese Welt war mir großenteils wohlbekannt, sie hieß Mutter und Vater, sie hieß Liebe und Strenge, Vorbild und Schule.⟧ ⟦그 세계에는 은은한 광채와 맑음과 정갈함이 있었다. 부드럽고 다정한 말, 씻은 손, 깨끗한 옷, 단정한 예절이 거기 있었다. 그곳에서는 아침 찬송을 불렀고, 성탄절을 지켰다.|Zu dieser Welt gehörte milder Glanz, Klarheit und Sauberkeit, hier waren sanfte freundliche Reden, gewaschene Hände, reine Kleider, gute Sitten daheim. Hier wurde der Morgenchoral gesungen, hier wurde Weihnacht gefeiert.⟧',
 '⟦그런데 다른 세계는 바로 우리 집 한가운데서 벌써 시작되었고, 완전히 달랐다. 냄새가 달랐고, 말이 달랐고, 다른 것을 약속하고 다른 것을 요구했다.|Die andere Welt indessen begann schon mitten in unsrem eigenen Hause und war völlig anders, roch anders, sprach anders, versprach und forderte andres.⟧ 하녀들과 떠돌이 직공들, 유령 이야기와 추문. 도살장과 감옥, 술주정뱅이와 악다구니 쓰는 아낙들, 새끼 낳는 암소와 쓰러진 말, 강도와 살인과 자살 이야기. 무시무시하고, 유혹적이고, 섬뜩하고, 수수께끼 같은 것들이 알록달록한 홍수처럼 밀려들었다.',
 '⟦어디서나 이 두 번째의 격렬한 세계가 솟구치고 향기를 풍겼다. 어디서나, 다만 어머니와 아버지가 계신 우리 방들만 빼고. 그리고 그것은 아주 좋은 일이었다.|überall quoll und duftete diese zweite, heftige Welt, überall, nur nicht in unsern Zimmern, wo Mutter und Vater waren. Und das war sehr gut.⟧ 시끄럽고 요란하고 음침하고 난폭한 것들이 있어도, ⟦어머니에게로 한달음에 뛰어들기만 하면 벗어날 수 있었다.|dem man doch mit einem Sprung zur Mutter entfliehen konnte.⟧',
 '⟦그리고 가장 기묘한 것은 두 세계가 얼마나 서로 맞닿아 있었는가, 얼마나 가까이 붙어 있었는가 하는 것이었다!|Und das Seltsamste war, wie die beiden Welten aneinander grenzten, wie nah sie beisammen waren!⟧ 우리 집 하녀 리나가 그랬다. 저녁 예배 때 거실 문가에 앉아, 씻은 두 손을 반듯하게 편 앞치마 위에 얹고 맑은 목소리로 찬송을 따라 부를 때 그녀는 온전히 아버지와 어머니의 것, 밝고 옳은 쪽의 것이었다. 그러나 곧이어 부엌이나 장작 헛간에서 머리 없는 난쟁이 이야기를 들려줄 때, 그녀는 다른 사람이 되었다. 비밀에 둘러싸인, 저쪽 세계의 사람. ⟦모든 것이 그랬다. 무엇보다 나 자신이 그랬다.|Und so war es mit allem, am meisten mit mir selber.⟧',
 '⟦물론 나는 밝고 옳은 세계에 속해 있었다. 나는 부모님의 아이였다. 그러나 내가 눈과 귀를 돌리는 곳마다 어디에나 다른 세계가 있었고, 나 역시 그 다른 세계 속에서 살고 있었다.|Gewiß, ich gehörte zur hellen und richtigen Welt, ich war meiner Eltern Kind, aber wohin ich Auge und Ohr richtete, überall war das andere da, und ich lebte auch im andern,⟧ 그곳에 발을 들일 때마다 어김없이 양심이 찔리고 겁이 났는데도.',
 '⟦때로는 금지된 세계에서 사는 것이 가장 좋기까지 했다. 밝은 쪽으로 돌아가는 일은, 그것이 아무리 필요하고 좋은 일이라 해도, 덜 아름답고 더 따분하고 더 황량한 곳으로 돌아가는 것과 거의 같았다.|Ich lebte sogar zuzeiten am allerliebsten in der verbotenen Welt, und oft war die Heimkehr ins Helle -- so notwendig und gut sie sein mochte -- fast wie eine Rückkehr ins weniger Schöne, ins Langweiligere und Ödere.⟧'],
 q:{ko:'가장 기묘한 것은 두 세계가 얼마나 서로 맞닿아 있었는가, 얼마나 가까이 붙어 있었는가 하는 것이었다.',de:'Und das Seltsamste war, wie die beiden Welten aneinander grenzten, wie nah sie beisammen waren!',who:'제1장 「두 세계」'},
 note:'밝고 옳은 세계와 어둡고 끌리는 세계는 바깥이 아니라 내 안에서 맞닿아 있다. 어느 한쪽만 나라고 우기면 다른 쪽은 그림자가 된다. 내 안의 두 얼굴을 모두 알아보는 데서 어른의 정직함이 시작된다.'},

{t:'맹세',sub:'제1장 「두 세계」에서',img:'img/c3.webp',cap:'다리 밑 첫 번째 아치, 해 질 녘',th:'mist',mood:'umber',
 spots:[[2,'img/s_apples.webp','레네트와 골드파르메네'],[13,'img/s_watch.webp','할머니에게서 물려받은 낡은 은시계']],p:[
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
 '끝난 줄 알았다. 그러나 그는 우리 집 문 앞까지 따라왔다. 햇빛이 비치는 창, 어머니 방의 커튼, 묵직한 놋쇠 손잡이. ⟦오, 귀향이여! 오, 좋은, 축복받은 귀가여. 밝은 곳으로, 평화 속으로!|O Heimkehr! O gute, gesegnete Rückkunft nach Hause, ins Helle, in den Frieden!⟧ 나는 재빨리 문을 열고 미끄러져 들어갔다. 그 순간 크로머가 함께 밀고 들어왔다. 어둑하고 서늘한 타일 복도에서 그가 내 팔을 잡았다. 쇠처럼 단단한 손이었다.',
 '과수원 주인이 도둑을 대는 사람에게 2마르크를 준다고 했다더라. 그는 낮게 속삭였다. 나는 할머니에게서 물려받은 은시계를 꺼내 내밀었다. 고장 나서 가지도 않는 시계였다.',
 '⟦“네 은이고 낡은 시계고, 나는 관심 없어!”|»Ich pfeife auf dein Silber und auf deine alte Uhr da!«⟧',
 '⟦우리 집 복도에서는 더 이상 평화와 안전의 냄새가 나지 않았다. 세상이 내 주위에서 무너져 내렸다.|Unsre Hausflur roch nicht mehr nach Frieden und Sicherheit, die Welt brach um mich zusammen.⟧'],
 q:{ko:'우리 집 복도에서는 더 이상 평화와 안전의 냄새가 나지 않았다. 세상이 내 주위에서 무너져 내렸다.',de:'Unsre Hausflur roch nicht mehr nach Frieden und Sicherheit, die Welt brach um mich zusammen.',who:'제1장 「두 세계」'},
 note:'거짓말은 대개 악의가 아니라 소속되고 싶은 마음, 무시당하기 싫은 두려움에서 나온다. 단톡방에서, 회식 자리에서 나를 부풀린 적이 있다면 기억하자. 작은 허세가 남의 손에 나를 쥐고 흔들 손잡이를 쥐여 준다.'},

{t:'휘파람',sub:'제1장 · 제2장에서',img:'img/c4.webp',cap:'밤의 집 앞, 가로등 아래',th:'paper',mood:'night',
 spots:[[8,'img/s_coins.webp','65페니히']],p:[
 '위층으로 올라갈 수가 없었다. 어둠 속 계단 맨 아랫단에 웅크리고 앉아 불행에 나를 내맡겼다. 장작을 가지러 내려온 리나가 울고 있는 나를 찾아냈다.',
 '현관 옷걸이에는 아버지의 모자와 어머니의 양산이 걸려 있었다. 고향과 다정함이 그 모든 것에서 흘러나와 나를 맞았다. ⟦그러나 그 모든 것은 이제 더 이상 내 것이 아니었다.|Aber das alles gehörte mir jetzt nicht mehr,⟧ ⟦내 발에는 문 앞 매트에 닦아 낼 수 없는 오물이 묻어 있었고, 나는 고향의 세계가 알지 못하는 그림자를 데리고 들어왔다.|Ich trug Schmutz an meinen Füßen, den ich nicht an der Matte abstreifen konnte, ich brachte Schatten mit mir, von denen die Heimatwelt nicht wußte.⟧',
 '⟦내 죄는 이것이나 저것이 아니었다. 내 죄는 내가 악마에게 손을 내밀었다는 것이었다.|Meine Sünde war nicht dies oder das, meine Sünde war, daß ich dem Teufel die Hand gegeben hatte.⟧ 왜 따라갔던가? 왜 아버지에게보다 크로머에게 더 고분고분했던가? 왜 도둑질을 꾸며 내고, 죄를 무용담처럼 뽐냈던가? ⟦이제 악마가 내 손을 쥐고 있었다. 이제 적이 내 뒤를 쫓고 있었다.|Nun hielt der Teufel meine Hand, nun war der Feind hinter mir her.⟧',
 '그날 저녁, 아버지가 젖은 신발 때문에 나를 꾸짖었다. 그때 내 안에서 낯설고 악한 감정 하나가 번득였다. 미늘이 돋친, 베일 듯 날카로운 감정. 나는 아버지보다 내가 우월하다고 느꼈다! ⟦“당신이 알기만 한다면!” 나는 생각했다. 그리고 살인을 자백해야 할 범인이 빵 한 조각 훔친 일로 심문받는 듯한 기분이 들었다.|»Wenn du wüßtest!« dachte ich, und kam mir vor wie ein Verbrecher, den man wegen einer gestohlenen Semmel verhört, während er Morde zu gestehen hätte.⟧',
 '저녁 기도 시간, 내가 가장 좋아하던 찬송을 불렀지만 나는 따라 부르지 못했다. 아버지가 축복의 말을 마칠 때 나는 그 둥근 원에서 떨어져 나왔다. ⟦하느님의 은총은 그들 모두와 함께 있었다. 그러나 이제 나와는 함께 있지 않았다.|Die Gnade Gottes war mit ihnen allen, aber nicht mehr mit mir.⟧',
 '잠자리에 누워서도 나는 문틈을 지켜보았다. 어머니의 발소리가 아직 방 안에 맴돌았고, 촛불의 빛이 문틈에서 타고 있었다. ⟦지금, 하고 나는 생각했다. 지금 어머니가 한 번 더 돌아오실 거야. 어머니는 느끼셨을 거야. 입을 맞추고, 다정하게, 무언가를 약속하듯 물어보실 거야. 그러면 나는 울 수 있고, 목에 걸린 돌이 녹아내리고, 어머니를 끌어안고 다 말할 수 있을 거야. 그러면 괜찮아질 거야, 구원이 올 거야!|Jetzt, dachte ich, jetzt kommt sie noch einmal zurück -- sie hat es gefühlt, sie gibt mir einen Kuß und fragt, fragt gütig und verheißungsvoll, und dann kann ich weinen, dann schmilzt mir der Stein im Halse, dann umschlinge ich sie und sage es ihr, und dann ist es gut, dann ist Rettung da!⟧ 문틈이 어두워진 뒤에도 나는 한참을 귀 기울였다. 어머니는 오지 않았다.',
 '⟦그것은 아버지의 거룩함에 생긴 첫 균열이었다. 내 유년이 기대어 있던 기둥들에 처음으로 칼자국이 난 것이었다. 사람은 누구나 자기 자신이 되기 전에 그 기둥들을 부수어야만 한다.|Es war ein erster Riß in die Heiligkeit des Vaters, es war ein erster Schnitt in die Pfeiler, auf denen mein Kinderleben geruht hatte, und die jeder Mensch, ehe er er selbst werden kann, zerstört haben muß.⟧',
 '다음 날부터 휘파람이 시작되었다. ⟦지금도, 갑자기 다시 듣게 된다면, 크로머의 휘파람은 나를 소스라치게 할 것이다. 그때부터 나는 그 소리를 자주 들었다. 언제나, 끊임없이 들리는 것만 같았다.|Noch heute, glaube ich, würde Kromers Pfiff mich erschrecken machen, wenn ich ihn plötzlich wieder hörte. Ich hörte ihn von nun an oft, mir schien, ich höre ihn immer und immerzu.⟧',
 '어머니 곁에 놓인 저금통을 비웠다. 손바닥 가득 쏟아 주자, 크로머는 마지막 동전 소리가 멎기도 전에 셈을 끝냈다. ⟦“65페니히잖아.”|»Das sind fünfundsechzig Pfennig,«⟧ 그 뒤로 빈 저금통은 놀이용 칩으로 채워 제자리에 두었다. 어머니가 조용히 다가올 때마다 나는 크로머의 휘파람보다 더 겁에 질렸다.',
 '식구들은 내가 달라졌다는 것을 알았다. 두 누이는 나를 조심스레 대했고, 그 조심스러움이 나를 한없이 비참하게 했다. 사람들이 나를 위해 평소와 다르게 기도한다는 것을 느꼈고, 그 기도가 헛되다는 것도 느꼈다. 다 털어놓고 싶었지만 나는 미리 알고 있었다. 부모님은 다정하게 받아 주고 가엾게 여기겠지만, 온전히 이해하지는 못하리라는 것을. ⟦그 모든 일은 일종의 탈선으로 여겨질 것이었다. 그것이 실은 운명이었는데도.|das Ganze würde als eine Art Entgleisung angesehen werden, während es doch Schicksal war.⟧ ⟦열한 살도 안 된 아이가 그렇게 느낄 수 있다는 것을 믿지 않을 사람도 있으리라는 것을 안다. 그런 이들에게 나는 내 이야기를 하지 않는다. 나는 인간을 더 잘 아는 이들에게 이야기한다.|Ich weiß, daß manche nicht glauben werden, daß ein Kind von noch nicht elf Jahren so zu fühlen vermöge. Diesen erzähle ich meine Angelegenheit nicht. Ich erzähle sie denen, welche den Menschen besser kennen.⟧',
 '밤이면 꿈에 그가 나왔다. ⟦그 가운데 가장 끔찍한 꿈, 반쯤 미쳐서 깨어난 꿈에는 내 아버지를 노린 살인이 들어 있었다.|Der furchtbarste dieser Träume, aus dem ich halb wahnsinnig erwachte, enthielt einen Mordanfall auf meinen Vater.⟧ 크로머가 칼을 갈아 내 손에 쥐여 주었다. 우리는 가로수 뒤에 숨어 누군가를 기다렸다. 크로머가 내 팔을 꾹 눌러, 저 사람이다, 찔러야 한다고 했을 때, 다가오는 사람은 내 아버지였다.'],
 q:{ko:'사람은 누구나 자기 자신이 되기 전에, 유년이 기대어 있던 기둥들을 부수어야만 한다.',de:'…die jeder Mensch, ehe er er selbst werden kann, zerstört haben muß.',who:'제1장 「두 세계」'},
 note:'부모의 완벽함에 처음 금이 가는 순간은 아프지만 필요하다. 그 균열은 배신이 아니라, 내가 내 눈으로 세상을 보기 시작했다는 표시다. 다만 비밀은 혼자 쥘수록 무거워지고, 그 무게는 결국 꿈으로 새어 나온다.'},

{t:'표식',sub:'제2장 「카인」에서',img:'img/c5.webp',cap:'막스 데미안',th:'mist',mood:'deep',
 spots:[[1,'img/s_crest.webp','홍예문 이맛돌의 오래된 문장']],p:[
 '그 무렵 우리 라틴어 학교에 새 학생이 들어왔다. ⟦그는 우리 도시로 이사 온 부유한 과부의 아들이었고, 소매에 검은 상장을 두르고 있었다.|Er war der Sohn einer wohlhabenden Witwe, die in unsere Stadt gezogen war, und er trug einen Trauerflor um den Ärmel.⟧ 나보다 몇 해 위였다. ⟦우리 철없는 아이들 사이에서 그는 낯설고 이미 다 자란 사람처럼, 아니 한 사람의 신사처럼 움직였다.|Zwischen uns kindischen Jungen bewegte er sich fremd und fertig wie ein Mann, vielmehr wie ein Herr.⟧ 그의 이름은 막스 데미안이었다.',
 '어느 하굣길, 그가 내 곁으로 왔다. 우리 집을 안다고, 대문 위에 붙은 이상한 것에 눈길이 갔다고 했다. 홍예문 이맛돌에 새겨진, 세월에 닳고 몇 번이나 덧칠된 오래된 문장. 새 같은 무엇. 그리고 그는 그날 성경 시간에 들은 카인 이야기를 꺼냈다.',
 '⟦“아주 간단해! 처음부터 있었던 것, 이야기가 시작된 바로 그것은 표식이었어. 한 사내가 있었는데, 그는 얼굴에 남들을 두렵게 하는 무언가를 지니고 있었던 거야.”|Ganz einfach! Das, was vorhanden war und womit die Geschichte ihren Anfang genommen hat, war das Zeichen. Es war da ein Mann, der hatte etwas im Gesicht, was den andern Angst machte.⟧',
 '⟦“어쩌면, 아니 틀림없이, 그건 정말로 이마에 찍힌 우체국 소인 같은 표식은 아니었을 거야. 삶이 그렇게 조잡하게 굴러가는 경우는 드물거든. 그보다는 거의 알아챌 수 없는 섬뜩한 무엇, 사람들이 익숙한 것보다 조금 더 많은 정신과 대담함이 눈빛에 있었던 거지.”|Vielleicht, oder sicher, war es aber nicht wirklich ein Zeichen auf der Stirn, so wie ein Poststempel, so grob geht es im Leben selten zu. Viel eher war es etwas kaum wahrnehmbares Unheimliches, ein wenig mehr Geist und Kühnheit im Blick, als die Leute gewohnt waren.⟧',
 '그럼 카인은 나쁜 사람이 아니었다는 거냐고, 성경 이야기가 거짓이라는 거냐고 나는 물었다. ⟦“그렇기도 하고 아니기도 해. 그렇게 오래된, 아주 오래된 이야기들은 언제나 참이야. 하지만 늘 올바르게 기록되고, 올바르게 설명되는 건 아니지.”|Ja und nein. So alte, uralte Geschichten sind immer wahr, aber sie sind nicht immer so aufgezeichnet und werden nicht immer so erklärt, wie es richtig wäre.⟧ 그는 덧붙였다. ⟦“강한 자가 약한 자를 쳐 죽였어. 그게 정말 그의 동생이었는지는 의심해 볼 수 있지. 중요하지 않아. 결국 모든 인간은 형제니까.”|Der Starke hatte einen Schwachen erschlagen. Ob es wirklich sein Bruder war, daran kann man ja zweifeln. Es ist nicht wichtig, schließlich sind alle Menschen Brüder.⟧',
 '⟦“용기와 개성을 지닌 사람은 다른 사람들에게 언제나 몹시 섬뜩한 법이야.”|Leute mit Mut und Charakter sind den anderen Leuten immer sehr unheimlich.⟧',
 '⟦“왜 너희도 그를 쳐 죽이지 않느냐고 물으면, 그들은 ‘우리는 겁쟁이니까’라고 하지 않았어. 이렇게 말했지. ‘그럴 수 없어. 그에게는 표식이 있어. 하느님이 그에게 표를 하셨어!’”|dann sagten sie nicht: >Weil wir Feiglinge sind,< sondern sie sagten: >Man kann nicht. Er hat ein Zeichen. Gott hat ihn gezeichnet!<⟧',
 '그는 골목으로 꺾어 들어갔고, 나는 그 어느 때보다 어리둥절한 채 홀로 남았다. 카인이 고귀한 사람이고 아벨이 겁쟁이라니! 카인의 표식이 훈장이라니! ⟦그것은 터무니없었고, 신을 모독하는 일이었고, 사악했다.|Es war absurd, es war gotteslästerlich und ruchlos.⟧ 그런데도 그 말은 오래된 문장처럼 내 이마 어딘가에 새겨져 지워지지 않았다.',
 '며칠 뒤 그가 다시 나란히 걸었다. 그는 생각을 읽는 법을 안다고 했다. 그리고 내 얼굴을 보지도 않고 말했다. ⟦“누군가를 두려워한다면, 그건 그 누군가에게 나를 지배할 힘을 내주었기 때문이야. 이를테면 네가 무언가 나쁜 짓을 했고, 다른 사람이 그걸 안다면, 그 사람이 너를 지배할 힘을 갖게 되는 거지.”|Wenn man jemand fürchtet, dann kommt es daher, daß man diesem Jemand Macht über sich eingeräumt hat. Man hat zum Beispiel etwas Böses getan, und der andre weiß das -- dann hat er Macht über dich.⟧ 나는 속수무책으로 그의 얼굴만 바라보았다.'],
 q:{ko:'누군가를 두려워한다면, 그건 그 누군가에게 나를 지배할 힘을 내주었기 때문이다.',de:'Wenn man jemand fürchtet, dann kommt es daher, daß man diesem Jemand Macht über sich eingeräumt hat.',who:'데미안의 말, 제2장 「카인」'},
 note:'남들과 조금 다르게 생각한다는 이유로 불편한 시선을 받은 적이 있는가. 데미안은 그것을 낙인이 아니라 표식이라 불렀다. 그리고 두려움의 정체도 알려 준다. 누군가 나를 쥐고 흔든다면, 그 힘은 대개 내가 내준 것이다.'},

{t:'탕자의 귀향',sub:'제2장 「카인」에서',img:'img/c6.webp',cap:'불 켜진 문, 울타리 밖의 그림자',th:'slate',mood:'dusk',p:[
 '그 무렵 크로머는 전과 다른 것을 요구했다. 돈도, 심부름도 아니었다. ⟦“못 알아듣겠어? 네 누이를 데려오라고.”|Kapierst du nicht? Deine Schwester sollst du mitbringen.⟧ 나는 그럴 수 없다고 했다. 그는 화를 내지도 않고, 내일 다시 휘파람을 불겠다고만 했다. 나는 열에 들떠 앓아누웠다. 벽 너머의 세상이 통째로 크로머의 것이 된 것만 같았다.',
 '⟦크로머의 휘파람이 우리 집 앞에서 들리지 않았다. 하루, 이틀, 사흘, 일주일 내내.|Kromers Pfiff vor unsrem Hause blieb aus, einen Tag, zwei Tage, drei Tage, eine Woche lang.⟧ 믿을 수가 없었다. 그러던 어느 날 밧줄장이 골목에서 크로머와 마주쳤다. ⟦그는 나를 보자 움찔하더니 얼굴을 흉측하게 일그러뜨리고는, 나와 마주치지 않으려고 그대로 돌아서 버렸다.|Als er mich sah, zuckte er zusammen, verzog das Gesicht zu einer wüsten Grimasse und kehrte ohne weiteres um, um mir nicht begegnen zu müssen.⟧',
 '⟦나의 적이 내 앞에서 달아났다! 나의 사탄이 나를 두려워했다!|Mein Feind lief vor mir davon! Mein Satan hatte Angst vor mir!⟧',
 '데미안이 학교 앞에서 기다리고 있었다. 어떻게 한 거냐고, 그 애를 때렸느냐고 나는 다그쳤다. ⟦“아니, 그런 건 별로 좋아하지 않아. 그냥 지금 너하고 하듯이 그 애하고 얘기를 좀 했을 뿐이야.”|Nein, das tue ich nicht so gern. Ich habe bloß mit ihm gesprochen, so wie mit dir auch,⟧ 혹시 돈을 준 건 아니냐고 묻자 그가 웃었다. ⟦“아니, 이 녀석아. 그 길은 네가 이미 가 봤잖아.”|Nein, mein Junge. Diesen Weg hattest ja du schon probiert.⟧',
 '다음 날 나는 어머니에게 갔다. 자물쇠가 망가지고 돈 대신 놀이용 칩이 들어찬 저금통을 보여 주며, 내 탓으로 얼마나 오래 사악한 괴롭힘꾼에게 묶여 있었는지 털어놓았다. 어머니는 다 알아듣지는 못했지만, 달라진 내 눈빛과 목소리를 보고 내가 나았다는 것을, 당신에게 돌아왔다는 것을 알았다.',
 '⟦그리고 나는 고양된 마음으로 다시 받아들여지는 축제를, 탕자의 귀향을 치렀다.|Und nun beging ich mit hohen Gefühlen das Fest meiner Wiederaufnahme, die Heimkehr des verlorenen Sohnes.⟧ 어머니가 나를 아버지에게 데려갔고, 두 분은 내 머리를 쓰다듬으며 오랜 근심에서 풀려난 숨을 내쉬었다. 모든 것이 이야기책 속 같았다.',
 '⟦그런데도 그것은 전혀 옳지 않았다!|Dennoch war es so gar nicht in Ordnung!⟧ 나는 데미안 이야기를 하지 않았다. 그 역시, 크로머와는 달랐지만 어쨌든 나를 두 번째 세계와 이어 주는 유혹자였다. ⟦이제 막 다시 아벨이 된 나는, 아벨을 저버리고 카인을 찬미하는 일에 손을 보탤 수도 없었고, 그러고 싶지도 않았다.|Ich konnte und wollte jetzt nicht Abel preisgeben und Kain verherrlichen helfen, jetzt, wo ich eben selbst wieder ein Abel geworden war.⟧',
 '⟦그를 멀리한 것이 그때 내게는 그의 낯선 생각에 대한 정당한 불신으로 보였다. 실은 그것은 두려움일 뿐이었다.|Daß ich das nicht tat, das erschien mir damals als berechtigtes Mißtrauen gegen seine befremdlichen Gedanken; in Wahrheit war es nichts als Angst.⟧'],
 q:{ko:'그것은 내게 정당한 불신으로 보였다. 실은 두려움일 뿐이었다.',de:'…das erschien mir damals als berechtigtes Mißtrauen gegen seine befremdlichen Gedanken; in Wahrheit war es nichts als Angst.',who:'제2장 「카인」'},
 note:'편안한 곳으로 돌아오는 것은 잘못이 아니다. 다만 그 편안함이 나를 깨운 사람과 생각을 외면하는 핑계가 될 때, 우리는 성장 대신 안심을 고른다. ‘신중함’이라는 이름으로 미뤄 둔 선택 가운데 실은 두려움이었던 것은 없을까.'},

{t:'도둑',sub:'제3장 「도둑」에서',art:'crosses',cap:'골고다 언덕, 세 개의 십자가',th:'mist',mood:'deep',p:[
 '⟦내 유년에 대해서라면 아름답고 다정하고 사랑스러운 이야기를 얼마든지 할 수 있을 것이다.|Es wäre Schönes, Zartes und Liebenswertes zu erzählen von meiner Kindheit,⟧ 그런 이야기는 다른 이들이 충분히 했다. ⟦나의 관심은 오직 나 자신에게 이르기 위해 내 삶에서 내디딘 걸음들뿐이다.|Mich interessieren nur die Schritte, die ich in meinem Leben tat, um zu mir selbst zu gelangen.⟧',
 '크로머의 일이 지나가고 몇 해가 흘렀다. 견진성사를 앞둔 교리 수업에서 나는 데미안을 다시 가까이 보게 되었다. 처음에 그는 한 줄 앞자리에 앉아 있었다. 그리고 어느 날부터는 내 바로 옆에 앉아 있었다.',
 '어떻게 된 일이냐고 묻자 그는 의지에 대해 말했다. 아무 소원이나 이루어지는 것은 아니라고. ⟦“네가 안에서부터 명령받은 무언가를 해 보려 할 때, 그때는 돼. 그때는 네 의지를 좋은 말처럼 팽팽히 부릴 수 있어.”|sobald du etwas probierst, was dir von innen heraus befohlen wird, dann geht es auch, dann kannst du deinen Willen anspannen wie einen guten Gaul.⟧',
 '수난 이야기를 배우던 날이었다. 바흐의 마태 수난곡에서 그 어둡고 장엄한 고난의 빛에 압도된 적이 있던 나는, 골고다 이야기 앞에서 늘 경건해지곤 했다. 수업이 끝나자 데미안이 생각에 잠겨 말했다. 두 강도의 이야기는 혀끝에서 맛이 밍밍하다고. 언덕 위에 나란히 선 세 개의 십자가는 웅장하지만, 무덤 두 걸음 앞에서 눈물로 뉘우치는 강도 이야기는 달착지근한 설교 같다고.',
 '“둘 중 하나를 친구로 골라야 한다면, 그 울보 개종자는 아닐 거야. ⟦아니, 다른 쪽이야. 그쪽이 사내고, 개성이 있어.|Nein, der andere ist’s, der ist ein Kerl und hat Charakter.⟧ 그는 마지막 순간에 비겁하게 악마와 손을 끊지 않고 끝까지 제 길을 가. ⟦그는 개성을 지닌 사람이고, 개성 있는 사람들은 성경 이야기에서 곧잘 손해를 보지. 어쩌면 그도 카인의 후손인지 몰라. 그렇게 생각하지 않아?”|Er ist ein Charakter, und die Leute von Charakter kommen in der biblischen Geschichte gern zu kurz. Vielleicht ist er auch ein Abkömmling von Kain. Meinst du nicht?⟧',
 '나는 몹시 당황했다. ⟦이 십자가 이야기라면 속속들이 안다고 믿어 왔는데, 이제야 내가 얼마나 내 것이 아닌 채로, 얼마나 상상력 없이 그것을 듣고 읽어 왔는지 보였다.|Hier in der Kreuzigungsgeschichte hatte ich ganz heimisch zu sein geglaubt, und sah erst jetzt, wie wenig persönlich, mit wie wenig Vorstellungskraft und Phantasie ich sie angehört und gelesen hatte.⟧',
 '그리고 어느 수업 시간, 나는 옆자리의 그를 보았다. 그는 눈을 뜬 채 아무것도 보고 있지 않았다. 숨조차 쉬지 않는 듯했고, 입은 나무나 돌을 깎아 놓은 것 같았다. 얼굴은 돌처럼 고르게 창백했고, 갈색 머리카락만이 그에게서 살아 있는 것이었다. ⟦그러나 진짜 데미안은 이런 모습이었다. 바로 이렇게, 돌처럼, 태고처럼, 짐승처럼, 바위처럼, 아름답고 차갑게, 죽은 듯이, 그러면서도 남몰래 엄청난 생명으로 가득 찬.|Der wirkliche Demian aber sah so aus, so wie dieser, so steinern, uralt, tierhaft, steinhaft, schön und kalt, tot und heimlich voll von unerhörtem Leben.⟧',
 '⟦“이제 그는 완전히 자기 안으로 들어가 버렸다.” 나는 몸서리치며 느꼈다. 그토록 외로웠던 적은 없었다.|Jetzt ist der ganz in sich hineingegangen,« fühlte ich unter Schauern. Nie war ich so vereinsamt gewesen.⟧ 그는 가장 먼 섬에 있는 것보다 더 멀리 있었다.',
 '얼마 뒤 데미안은 거의 격해진 목소리로 말했다. 사람들은 신을 선하고 고귀하고 아버지 같은 것으로만 섬기고, 세계의 나머지 절반은 모두 악마의 몫으로 돌려 입을 다문다고. ⟦아니면 악마까지도 품고 있는 신을 스스로 만들어야 할 거야. 세상에서 가장 자연스러운 일이 일어날 때 눈을 감지 않아도 되는 신을.|Oder aber, man müßte sich einen Gott schaffen, der auch den Teufel in sich einschließt, und vor dem man nicht die Augen zudrücken muß, wenn die natürlichsten Dinge von der Welt geschehen.⟧',
 '그 말은 내 소년 시절 내내 혼자 품어 온 수수께끼, 두 세계의 수수께끼를 정통으로 건드렸다. 데미안은 나를 다독이듯 덧붙였다. ⟦“우리가 살아 내는 생각만이 가치가 있어.”|Nur das Denken, das wir leben, hat einen Wert.⟧ 그리고 금지된 것은 영원하지 않다고, 저마다 자기에게 무엇이 허락되고 무엇이 금지되는지 스스로 찾아야 한다고 했다. ⟦“스스로 생각하고 스스로 자기의 재판관이 되기에는 너무 게으른 사람은, 그냥 있는 그대로의 금지에 몸을 맞추지. 그러면 편하거든.”|Wer zu bequem ist, um selber zu denken und selber sein Richter zu sein, der fügt sich eben in die Verbote, wie sie nun einmal sind. Er hat es leicht.⟧ ⟦“누구나 자기 자신을 위해 홀로 서야 해.”|Jeder muß für sich selber stehen.⟧',
 '그 시절은 그렇게 지나갔다. ⟦친구를 다시 만나지 못한 채, 방학이 끝나자 나는 St.로 떠났다.|Ohne meinen Freund wiedergesehen zu haben, fuhr ich am Ende der Ferien nach St.⟧ 부모님이 함께 와서 나를 기숙 학교의 하숙에 맡겼다.'],
 q:{ko:'나의 관심은 오직 나 자신에게 이르기 위해 내 삶에서 내디딘 걸음들뿐이다.',de:'Mich interessieren nur die Schritte, die ich in meinem Leben tat, um zu mir selbst zu gelangen.',who:'제3장 「도둑」'},
 note:'마지막 순간의 눈물 어린 회개보다, 끝까지 자기 길을 책임지는 태도. 데미안이 말한 ‘개성’은 고집이 아니라 일관성이다. 남들이 듣기 좋아하는 이야기를 고르기 전에, 그것이 정말 내 생각인지 먼저 물어보자.'},

{t:'베아트리체',sub:'제4장 「베아트리체」에서',img:'img/c7.webp',cap:'창살에 꽂아 둔 얼굴, 저녁 해',th:'paper',mood:'umber',p:[
 'St.의 하숙에서 나는 누구와도 어울리지 못했다. 어느 저녁 홀로 거닐던 나를 하숙의 최고참 알폰스 베크가 불러 세웠다. 나이 어린 아이들을 늘 삼촌처럼 놀리던 그가 말했다. ⟦“내기할까? 너 시 쓰고 있었지?”|Na, wollen wir wetten, du machst Gedichte?⟧',
 '그를 따라 들어선 술집에서 나는 처음으로 술잔 앞에 목소리를 키웠다. 선생들과 교회를 비웃는 내 말에 다들 웃었고, 나는 금세 이름이 났다. 더는 외톨이가 아니라 ⟦우두머리이자 별, 이름난 무모한 술꾼|ein Anführer und Stern, ein berühmter wagehalsiger Kneipenbesucher⟧이었다. 그러나 혼자가 되면 나 자신이 견딜 수 없이 역겨웠다.',
 '⟦어느 일요일 오전 술집을 나서다가, 머리를 단정히 빗고 나들이옷을 입은 아이들이 길에서 밝고 즐겁게 노는 것을 보고 눈물이 났던 일이 지금도 기억난다.|Ich weiß noch, daß mir einmal die Tränen kamen, als ich beim Verlassen einer Kneipe am Sonntagvormittag auf der Straße Kinder spielen sah, hell und vergnügt mit frischgekämmtem Haar und in Sonntagskleidern.⟧ 지저분한 탁자 위 맥주 얼룩 사이에서 냉소로 친구들을 웃기는 동안에도, ⟦나는 숨겨진 가슴속에서 내가 조롱하던 모든 것을 경외했고, 속으로는 울면서 내 영혼 앞에, 내 과거 앞에, 내 어머니 앞에, 신 앞에 무릎 꿇고 있었다.|hatte ich im verborgenen Herzen Ehrfurcht vor allem, was ich verhöhnte, und lag innerlich weinend auf den Knien vor meiner Seele, vor meiner Vergangenheit, vor meiner Mutter, vor Gott.⟧ ⟦무엇보다 내게 없던 것은 하나, 친구였다.|Eines fehlte mir am meisten -- ein Freund.⟧ 돌이켜 보면 그 시절의 방탕은 즐거움이 아니었다. ⟦모든 것이 강박 같았다. 나는 해야만 하는 일을 했다. 그러지 않으면 나 자신을 어찌해야 할지 전혀 몰랐기 때문이다. 나는 긴 고독이 두려웠다.|Es war alles wie ein Zwang. Ich tat, was ich mußte, weil ich sonst durchaus nicht wußte, was mit mir beginnen. Ich hatte Furcht vor langem Alleinsein,⟧',
 '⟦그해 봄날, 공원에서 나는 한 젊은 여인과 마주쳤다. 그녀는 나를 몹시 끌어당겼다. 키가 크고 날씬했고, 우아하게 차려입었고, 영리한 소년의 얼굴을 하고 있었다.|An jenem Frühlingstag im Park begegnete mir eine junge Dame, die mich sehr anzog. Sie war groß und schlank, elegant gekleidet, und hatte ein kluges Knabengesicht.⟧ ⟦나는 그녀에게 베아트리체라는 이름을 붙였다.|Ich gab ihr den Namen Beatrice,⟧ 단테를 읽어서가 아니라, 간직하던 영국 그림의 복제화에서 그 이름을 알았다.',
 '⟦나는 베아트리체와 단 한마디도 나누지 않았다. 그런데도 그녀는 그 무렵 내게 가장 깊은 영향을 끼쳤다. 그녀는 내 앞에 자신의 모습을 세웠고, 내게 성소를 열어 주었고, 나를 신전에서 기도하는 사람으로 만들었다.|Ich habe mit Beatrice nicht ein einziges Wort gesprochen. Dennoch hat sie damals den tiefsten Einfluß auf mich geübt. Sie stellte ihr Bild vor mir auf, sie öffnete mir ein Heiligtum, sie machte mich zum Beter in einem Tempel.⟧ 하루아침에 나는 술자리와 밤의 배회를 끊었다. 내 방에 고운 종이와 물감과 붓을 마련하고, 장식 무늬와 꽃부터 조심스레 그리기 시작했다.',
 '그리고 마침내 그녀의 얼굴을 그렸다. 몇 번을 버리고 다시 그렸다. 완성된 얼굴은 베아트리체를 닮지 않았다. ⟦반은 남자 같고 반은 여자 같은, 나이가 없는, 꿈꾸는 듯하면서도 의지로 가득한|halb männlich, halb weiblich, ohne Alter, ebenso willensstark wie träumerisch,⟧ 얼굴. 밤마다 나는 그것을 침대 맞은편 벽지에 핀으로 꽂아 두고 잠들 때까지 바라보았다.',
 '어느 아침 그 얼굴 앞에 바짝 다가섰다. 크게 뜬, 초록빛이 도는 두 눈. 오른쪽 눈이 왼쪽보다 조금 높았다. ⟦그리고 별안간 그 오른쪽 눈이 떨렸다. 가볍고 미세하게, 그러나 분명하게. 그 떨림과 함께 나는 그림을 알아보았다.|Und mit einemmal zuckte dies rechte Auge, zuckte leicht und fein, aber deutlich, und mit diesem Zucken erkannte ich das Bild⟧ ⟦그것은 데미안의 얼굴이었다.|Es war Demians Gesicht.⟧',
 '초여름 저녁, 서쪽 창으로 붉은 해가 비스듬히 들 때, 나는 그림을 창살에 꽂았다. 윤곽은 사라지고, 붉게 테 두른 눈과 이마의 밝음과 격렬하게 붉은 입만이 깊고 사납게 타올랐다. ⟦그리고 서서히, 그것이 베아트리체도 데미안도 아닌, 나 자신이라는 느낌이 찾아왔다.|Und allmählich kam mir ein Gefühl, daß das nicht Beatrice und nicht Demian sei, sondern -- ich selbst.⟧ ⟦그것은 내 삶을 이루는 무엇이었다. 나의 내면, 나의 운명, 혹은 나의 다이몬이었다.|aber es war das, was mein Leben ausmachte, es war mein Inneres, mein Schicksal oder mein Dämon.⟧'],
 q:{ko:'나는 그녀와 단 한마디도 나누지 않았다. 그런데도 그녀는 그 무렵 내게 가장 깊은 영향을 끼쳤다.',de:'Ich habe mit Beatrice nicht ein einziges Wort gesprochen. Dennoch hat sie damals den tiefsten Einfluß auf mich geübt.',who:'제4장 「베아트리체」'},
 note:'말 한마디 나누지 않은 사람이 삶을 바꾸기도 한다. 동경은 상대를 가지려는 마음이 아니라, 내가 되고 싶은 모습을 비춰 주는 거울이기 때문이다. 요즘 자꾸 눈길이 머무는 사람이나 장면이 있다면, 그 안에 비친 나의 얼굴을 찾아보자.'},

{t:'새는 알에서 나오려고 싸운다',sub:'제4장 · 제5장에서',img:'img/c8.webp',cap:'푸른 하늘, 검은 지구, 새매',th:'mist',mood:'deep',qAt:4,
 spots:[[0,'img/s_egg.webp','알을 깨고 나오는 새매']],p:[
 '꿈에 대문 위의 그 문장이 자꾸 나타났다. 나는 그것을 그렸다. 머리는 금빛 도는 노랑으로 칠했다. ⟦이제 그것은 한 마리 맹금이었다. 날카롭고 대담한 새매의 머리를 한. 새는 몸의 반을 어두운 지구 속에 박은 채, 거대한 알에서 나오듯 그 속에서 몸을 밀어 올리고 있었다. 푸른 하늘을 배경으로.|Nun war es ein Raubvogel, mit einem scharfen kühnen Sperberkopf. Er stak mit halbem Leibe in einer dunkeln Weltkugel, aus der er sich wie aus einem riesigen Ei heraufarbeitete, auf einem blauen Himmelsgrunde.⟧',
 '편지는 쓰지 않았다. 이름도 적지 않았다. 가장자리를 정성껏 잘라 큰 봉투에 넣고, 친구의 옛 주소를 적어 부쳤다. 그것이 그에게 닿든 말든.',
 '그 무렵 한 가지 꿈이 되풀이되었다. ⟦그것은 내 삶에서 가장 중요하고 가장 오래 남은 꿈이었다.|der wichtigste und nachhaltigste meines Lebens,⟧ 나는 아버지의 집으로 돌아간다. 대문 위에는 파란 바탕에 노란 문장의 새가 빛나고 있다. 어머니가 마중 나오지만, 안으로 들어서 끌어안으려 하면 그것은 어머니가 아니라 한 번도 본 적 없는 크고 힘센 형상이다. 데미안을 닮고, 내가 그린 얼굴을 닮은. ⟦그 포옹은 예배였고, 똑같이 범죄였다.|die Umarmung war Gottesdienst, und war ebenso Verbrechen.⟧ 나는 깊은 행복감 속에서, 때로는 죽을 듯한 두려움 속에서 깨어났다.',
 '얼마 뒤, 쉬는 시간이 끝나고 교실 내 자리로 돌아오니 책 사이에 쪽지 하나가 꽂혀 있었다. 무심코 펼쳤다. ⟦나는 한 낱말에 걸려 멈칫했고, 소스라쳤다. 그리고 읽었다. 운명 앞에서, 큰 추위를 만난 듯 심장이 오그라드는 것을 느끼며.|blieb an einem Wort hängen, erschrak und las, während mein Herz sich vor Schicksal wie in großer Kälte zusammenzog⟧',
 '데미안의 답이었다. 그 새를 아는 사람은 나와 그밖에 없었다. 그런데 아브락사스는 무엇인가? ⟦“그 신의 이름은 아브락사스!”|»Der Gott heißt Abraxas!«⟧',
 '그날 마지막 시간, 대학에서 갓 온 젊은 보조 교사가 고대의 주문 이야기를 하다가 지나가듯 그 이름을 말했다. ⟦우리는 이 이름을, 신적인 것과 악마적인 것을 하나로 묶는 상징적 과제를 지닌 신성의 이름으로 생각해 볼 수 있습니다.|Wir können uns den Namen etwa denken als den einer Gottheit, welche die symbolische Aufgabe hatte, das Göttliche und das Teuflische zu vereinigen.⟧',
 '열 살의 나를 갈라놓았던 두 세계. 밝은 아버지의 집과 부엌 뒤의 어둠. 그 둘을 굳이 쪼개지 않아도 되는 신이 있었다. 나는 처음으로, 내가 깨고 나와야 할 알이 무엇인지 어렴풋이 보았다.'],
 q:{ko:'새는 알에서 나오려고 싸운다. 알은 세계다. 태어나려는 자는 하나의 세계를 깨뜨려야 한다. 새는 신에게로 날아간다. 그 신의 이름은 아브락사스.',de:'Der Vogel kämpft sich aus dem Ei. Das Ei ist die Welt. Wer geboren werden will, muß eine Welt zerstören. Der Vogel fliegt zu Gott. Der Gott heißt Abraxas.',who:'데미안의 쪽지, 제5장 「새는 알에서 나오려고 싸운다」'},
 note:'새로운 내가 되려면 익숙한 세계 하나를 깨야 한다. 그 세계는 부모의 기대일 수도, 오래된 관계나 안정된 자리일 수도 있다. 깨뜨림은 파괴가 아니라 탄생의 다른 이름이다. 지금 나를 감싸고 있는 알은 무엇일까.'},

{t:'불',sub:'제5장 · 제6장에서',img:'img/c9.webp',cap:'피스토리우스의 방, 벽난로 앞',th:'slate',mood:'umber',qAt:5,p:[
 '저녁 산책길, 교외의 작은 교회 앞을 지나다 오르간 소리를 들었다. 바흐였다. 문은 잠겨 있었고 골목엔 인적이 드물어, 나는 교회 옆 돌기둥에 걸터앉아 외투 깃을 세우고 귀를 기울였다. 크지는 않아도 좋은 오르간이었고, 기도처럼 들리는 고집스러운 의지가 소리마다 배어 있었다. ⟦연주하는 그 사람은 이 음악 속에 보물 하나가 잠겨 있다는 것을 알고, 그 보물을 얻으려고 제 목숨을 걸듯 구애하고 문을 두드리고 애쓰고 있었다.|der Mann, der da spielt, weiß in dieser Musik einen Schatz verschlossen, und er wirbt und pocht und müht sich um diesen Schatz wie um sein Leben.⟧',
 '연주하던 사람은 피스토리우스, 목사의 아들로 신학을 하다 그만둔 음악가였다. 그의 방에는 그리스어와 라틴어와 히브리어 책들이 벽을 따라 늘어서 있었다.',
 '⟦“이리 오세요.” 잠시 뒤 그가 불렀다. “이제 철학을 좀 해 봅시다. 그러니까, 입 다물고, 배를 깔고 엎드려서, 생각하는 겁니다.”|wir wollen jetzt ein wenig Philosophie üben, das heißt das Maul halten, auf dem Bauche liegen und denken.⟧',
 '⟦우리는 한 시간쯤 말없이, 깜박이는 장작불 앞에 배를 대고 엎드려 불이 타오르고 포효하고, 가라앉고 몸을 뒤틀고, 깜박이다 경련하다가, 마침내 고요히 잠긴 불씨가 되어 바닥에서 알을 품듯 웅크리는 것을 바라보았다.|und wir lagen schweigend wohl eine Stunde lang auf dem Bauch vor dem flackernden Holzfeuer, sahen es flammen und brausen, einsinken und sich krümmen, verflackern und zucken und endlich in stiller, versunkener Glut am Boden brüten.⟧ 그가 송진 한 조각을 던졌다. 가늘고 날씬한 불꽃이 솟았고, 나는 그 속에서 노란 새매 머리를 한 새를 보았다.',
 '어느 날 나는 겁에 질려 반박했다. ⟦“하지만 떠오르는 대로 다 할 수는 없잖아요! 누가 싫다고 사람을 죽여서도 안 되고요.”|Aber man kann doch nicht alles tun, was einem einfällt! Man darf doch auch nicht einen Menschen umbringen, weil er einem zuwider ist.⟧',
 '⟦“당신이 죽이고 싶은 그 사람은 결코 아무개 씨가 아닙니다. 그는 분명 가면일 뿐이에요.”|Der Mensch, den Sie töten möchten, ist ja nie der Herr Soundso, er ist sicher nur eine Verkleidung.⟧',
 '⟦피스토리우스가 내게 한 말 가운데 이토록 내 가장 은밀한 곳을 깊이 찌른 말은 없었다. 나는 대답할 수 없었다.|Nie hatte mir Pistorius etwas gesagt, das mich so tief im Heimlichsten getroffen hatte. Ich konnte nicht antworten.⟧',
 '“우리가 보는 사물은,” 피스토리우스가 나직이 말했다. ⟦“우리 안에 있는 것과 같은 사물입니다. 우리 안에 가진 것 말고 다른 현실은 없어요.”|sind dieselben Dinge, die in uns sind. Es gibt keine Wirklichkeit als die, die wir in uns haben.⟧ 불씨가 사그라드는 동안 나는 오래도록 그 말을 굴려 보았다.'],
 q:{ko:'우리가 어떤 사람을 미워한다면, 우리는 그의 모습 속에서 우리 안에 들어앉아 있는 무언가를 미워하는 것이다. 우리 안에 없는 것은 우리를 흔들지 못한다.',de:'Wenn wir einen Menschen hassen, so hassen wir in seinem Bild etwas, was in uns selber sitzt. Was nicht in uns selber ist, das regt uns nicht auf.',who:'피스토리우스의 말, 제6장 「야곱의 싸움」'},
 note:'누군가를 유난히 미워하는 날, 그 미움이 가리키는 곳은 그가 아니라 내 안일 때가 많다. 질투, 열등감, 인정하기 싫은 욕망. 내 안에 없는 것은 나를 흔들지 못한다. 미움은 나를 알아 가는 가장 정직한 단서다.'},

{t:'야곱의 싸움',sub:'제6장 「야곱의 싸움」에서',art:'dawn',cap:'새벽의 첫 빛줄기, 공사장 너머',th:'indigo',mood:'night',p:[
 '⟦그 무렵, 열여덟 살쯤의 나는 별난 젊은이였다. 백 가지 일에는 조숙했고, 다른 백 가지 일에는 몹시 뒤처지고 무력했다.|Ich war damals, mit meinen etwa achtzehn Jahren, ein ungewöhnlicher junger Mensch, in hundert Dingen frühreif, in hundert andern Dingen sehr zurück und hilflos.⟧ 스스로를 천재라 여기다가도, 반쯤 미친 사람이라 여기곤 했다.',
 '쉬는 시간마다 내 곁을 맴도는 동급생이 있었다. 작고 여리고 붉은 금발의 크나우어. 어느 저녁 그가 우리 집 앞에서 나를 기다렸다가, 혹시 영(靈)을 믿느냐고 물었다. 그는 자기 안의 충동과 싸우느라 지쳐 있었다. 찬물과 눈과 체조와 달리기, 해 볼 수 있는 건 다 해 보았다고 했다.',
 '나는 아무것도 해 줄 수 없었다. ⟦“크나우어, 나는 아무 말도 해 줄 수 없어. 그런 일에서는 서로 도울 수가 없어. 나도 아무도 도와주지 않았어. 너는 너 자신을 돌아보고, 그런 다음 정말로 네 본성에서 나오는 일을 해야 해.”|Ich kann dir nichts sagen, Knauer. Man kann einander da nicht helfen. Mir hat auch niemand geholfen. Du mußt dich auf dich selber besinnen, und dann mußt du das tun, was wirklich aus deinem Wesen kommt.⟧ 실망한 그의 눈이 미움으로 번득였다.',
 '며칠 뒤의 밤, 나는 내가 그린 꿈의 얼굴 앞에 서 있었다. 피스토리우스였는지 데미안이었는지 모를 목소리가 들려왔다. 천사와 씨름하던 야곱의 말. ⟦“저를 축복하지 않으시면 놓아 드리지 않겠습니다.”|Ich lasse dich nicht, du segnest mich denn⟧',
 '알 수 없는 불안이 나를 밖으로 몰아냈다. 바람에 떠밀리듯 거리와 광장을 지나, 회색 눈이 덮인 벽돌 더미를 지나, 검은 문구멍이 입을 벌린 짓다 만 건물 안으로 들어섰다. 어둠 속에서 누군가 몸을 일으켰다. 크나우어였다.',
 '⟦“나는 너를 찾지 않았어.”|Ich habe dich nicht gesucht,⟧ 나는 멍하니 말했다. ⟦“그래. 무언가가 나를 이리로 끌어당겼어. 네가 나를 불렀니? 네가 나를 불렀던 게 틀림없어.”|Nein. Es zog mich her. Hast du mich gerufen? Du mußt mich gerufen haben.⟧ 그는 그곳에서 날이 밝기를 기다려 스스로 목숨을 끊으려 했던 것이다.',
 '나는 그를 바깥으로 이끌었다. ⟦그날의 첫 가로 빛줄기들이 말할 수 없이 차갑고 생기 없이 잿빛 하늘에서 희미하게 타올랐다.|Die ersten wagrechten Lichtstreifen des Tages glommen unsäglich kalt und lustlos in den grauen Lüften.⟧ 그리고 내 입에서 말이 흘러나왔다. “너는 잘못된 길을 갔어. 우리는 네 생각처럼 돼지가 아니야. ⟦우리는 인간이야. 우리는 신들을 만들고, 그 신들과 싸우고, 그러면 그들이 우리를 축복해.”|Wir sind Menschen. Wir machen Götter, und kämpfen mit ihnen, und sie segnen uns.⟧',
 '그 무렵 나는 피스토리우스와도 어긋나기 시작했다. 오래된 신화와 상징을 늘어놓는 그에게 어느 저녁 나는 모질게 말했다. ⟦“당신이 하는 말은 너무, 너무 지독하게 골동품 같아요!”|Das, was Sie da reden, ist so -- so verflucht antiquarisch!⟧ 그가 하얗게 질렸다. 내가 쏜 화살은 그 자신의 무기고에서 꺼낸 것이었다.',
 '그는 장작을 한 개비 더 넣고 조용히 말했다. 내 말이 옳다고. 그 목소리에서 나는 상처의 아픔을 들었다. 그리고 문득 깊이 느꼈다. ⟦피스토리우스가 내게 되어 주고 내게 주었던 바로 그것을, 그는 그 자신에게는 되어 줄 수도 줄 수도 없었다.|Gerade das, was Pistorius mir gewesen war und gegeben hatte, das konnte er sich selbst nicht sein und geben.⟧ ⟦그는 나를 한 길로 이끌었다. 그 길은 이끄는 사람인 그 자신마저 넘어서고 떠나야 하는 길이었다.|Er hatte mich einen Weg geführt, der auch ihn, den Führer, überschreiten und verlassen mußte.⟧'],
 q:{ko:'우리는 인간이야. 우리는 신들을 만들고, 그 신들과 싸우고, 그러면 그들이 우리를 축복해.',de:'Wir sind Menschen. Wir machen Götter, und kämpfen mit ihnen, und sie segnen uns.',who:'제6장 「야곱의 싸움」'},
 note:'좋은 스승은 결국 넘어서게 되는 사람이다. 고마운 사람을 떠나는 일은 배은망덕이 아니라 그가 가르쳐 준 길의 다음 걸음이다. 그리고 다른 사람의 고통 앞에서 정답을 주지 못해도, 곁에 있어 주는 것만으로 누군가는 새벽을 건넌다.'},

{t:'에바 부인',sub:'제7장 「에바 부인」에서',art:'star',cap:'바다 위의 별, 높은 절벽',th:'slate',mood:'dusk',p:[
 '방학에 데미안이 살던 옛집을 찾아갔다. 정원을 거닐던 노부인이 가죽 앨범에서 데미안 어머니의 사진을 꺼내 보여 주었다. 그 순간 심장이 멎었다. ⟦그것은 나의 꿈속 그림이었다!|Das war mein Traumbild!⟧ 크고, 거의 남자 같은 여인, 아들을 닮은, ⟦악마이자 어머니, 운명이자 연인.|Dämon und Mutter, Schicksal und Geliebte.⟧',
 '대학 도시 H.에서의 어느 바람 부는 밤, 나는 거리에서 낯익은 목소리를 들었다. 갈색 외투를 입은 그가 걸음을 늦추지 않고 다가와 모자를 벗었다. 넓은 이마에 깃든 그 특유의 밝음. ⟦“그래, 너로구나, 싱클레어! 기다리고 있었어.”|Also da bist du, Sinclair! Ich habe dich erwartet.⟧ ⟦“너는 변했어. 하지만 너에게는 표식이 있잖아.”|Du hast dich zwar verändert. Aber du hast ja das Zeichen.⟧',
 '우리는 오래 걸으며 시대에 대해 이야기했다. 학생 단체에서 국가에 이르기까지, 사람들은 두려움 때문에 무리를 짓는다고 그는 말했다. ⟦“사람은 자기 자신과 하나가 되지 못했을 때만 두려워해.”|Man hat nur Angst, wenn man mit sich selber nicht einig ist.⟧',
 '이튿날, 가을비가 조용히 내리는 가운데 나는 그 집 문 앞에 섰다. 꿈속의 얼굴이 거기 있었다. ⟦그녀의 눈길은 충만이었고, 그녀의 인사는 귀향을 뜻했다.|Ihr Blick war Erfüllung, ihr Gruß bedeutete Heimkehr.⟧ 나는 그녀의 손에 입을 맞추고, 평생 길 위에 있었는데 이제야 집에 왔다고 말했다. 그녀가 어머니처럼 웃었다.',
 '⟦“집에는 결코 닿지 못해요. 하지만 다정한 길들이 한데 모이는 곳에서는, 온 세상이 한 시간 동안 고향처럼 보이지요.”|Heim kommt man nie,« sagte sie freundlich. »Aber wo befreundete Wege zusammenlaufen, da sieht die ganze Welt für eine Stunde wie Heimat aus.⟧',
 '그 집에는 저마다 다른 길을 걸어온 사람들이 드나들었다. 오래 외톨이였던 나는 그곳에서 처음으로, 완전한 고독을 맛본 사람들 사이에만 가능한 공동체를 알았다. ⟦우리, 표식을 지닌 사람들은 세상에게 이상하게, 심지어 미쳤고 위험하게 보여도 할 말이 없었다. 우리는 깨어난 사람들, 혹은 깨어나는 사람들이었다.|Wir, die mit dem Zeichen, mochten mit Recht der Welt für seltsam, ja für verrückt und gefährlich gelten. Wir waren Erwachte, oder Erwachende,⟧ 다른 이들에게 인류가 지켜야 할 완성품이었다면, ⟦우리에게 인류는 먼 미래였다. 우리 모두가 그리로 가는 길 위에 있었지만, 아무도 그 모습을 몰랐고, 그 법칙은 어디에도 쓰여 있지 않았다.|Für uns war die Menschheit eine ferne Zukunft, nach welcher wir alle unterwegs waren, deren Bild niemand kannte, deren Gesetze nirgend geschrieben standen.⟧',
 '나는 그동안의 길이 얼마나 힘들었는지 털어놓았다. 그녀는 바람처럼 가볍게 내 머리를 쓸어 주었다. ⟦“태어나는 일은 언제나 힘들어요. 알잖아요, 새는 알에서 나오느라 애를 써요. 돌이켜 보고 물어보세요. 그 길이 그렇게 힘들기만 했나요? 아름답지는 않았나요?”|Es ist immer schwer, geboren zu werden. Sie wissen, der Vogel hat Mühe, aus dem Ei zu kommen. Denken Sie zurück und fragen Sie: war der Weg denn so schwer? -- nur schwer? War er nicht auch schön?⟧',
 '⟦“그래요, 자기 꿈을 찾아야 해요. 그러면 길이 쉬워져요. 하지만 영원히 계속되는 꿈은 없어요. 꿈마다 새 꿈이 그 자리를 이어받고, 어떤 꿈도 붙잡아 두려 해서는 안 돼요.”|Ja, man muß seinen Traum finden, dann wird der Weg leicht. Aber es gibt keinen immerwährenden Traum, jeden löst ein neuer ab, und keinen darf man festhalten wollen.⟧',
 '나는 그녀를 사랑했다. 그러나 그 사랑을 바라기만 하고, 바란 것을 후회하고, 두려워했다. 그런 내게 그녀는 바라는 법부터 다시 일러 주었다. ⟦“당신은 바라고, 그걸 다시 후회하고, 그러면서 두려워해요. 그 모든 걸 넘어서야 해요.”|Sie wünschen aber, und bereuen es wieder, und haben Angst dabei. Das muß alles überwunden werden.⟧ 그리고 별을 사랑한 젊은이의 이야기를 들려주었다. 바닷가에 서서 두 팔을 뻗어 별을 경배하던 그는, 어느 밤 높은 절벽에서 별을 향해 뛰어올랐다. 그러나 뛰는 순간 생각했다. 어차피 불가능해! 그는 해변에 떨어져 부서졌다. ⟦그는 사랑할 줄 몰랐다.|Er verstand nicht zu lieben.⟧ 뛰어오르는 순간 이루어지리라 굳게 믿을 영혼의 힘이 있었다면, 그는 위로 날아 별과 하나가 되었을 것이다.',
 '⟦“사랑은 구걸해서는 안 돼요. 요구해서도 안 되고요. 사랑은 자기 안에서 확신에 이를 힘을 가져야 해요. 그러면 사랑은 더 이상 끌려가지 않고, 끌어당기지요.”|Liebe muß nicht bitten,« sagte sie, »auch nicht fordern. Liebe muß die Kraft haben, in sich selbst zur Gewißheit zu kommen. Dann wird sie nicht mehr gezogen, sondern zieht.⟧'],
 q:{ko:'집에는 결코 닿지 못해요. 하지만 다정한 길들이 한데 모이는 곳에서는, 온 세상이 한 시간 동안 고향처럼 보이지요.',de:'Heim kommt man nie … Aber wo befreundete Wege zusammenlaufen, da sieht die ganze Welt für eine Stunde wie Heimat aus.',who:'에바 부인의 말, 제7장 「에바 부인」'},
 note:'사랑을 구걸하는 마음은 상대에게 끌려가고, 스스로 확신에 이른 마음은 상대를 끌어당긴다. 연애에서도, 일에서도, 꿈에서도 마찬가지다. 그리고 우리에게 완성된 ‘집’은 없을지 몰라도, 같은 방향으로 걷는 사람들과 겹치는 한 시간은 분명히 있다.'},

{t:'검은 거울',sub:'제6장 · 제8장에서',img:'img/c10.webp',cap:'어느 홀의 밤, 벽에 걸린 등불',th:'indigo',mood:'night',
 spots:[[8,'img/s_key.webp','열쇠, 그리고 검은 거울']],p:[
 '⟦깨어난 인간에게는 단 하나 말고는 아무런, 아무런, 아무런 의무도 없었다. 자기 자신을 찾고, 자기 안에서 굳건해지고, 그 길이 어디로 이끌든 자기 자신의 길을 앞으로 더듬어 나아가는 것.|Es gab keine, keine, keine Pflicht für erwachte Menschen als die eine: sich selber zu suchen, in sich fest zu werden, den eigenen Weg vorwärts zu tasten, einerlei wohin er führte.⟧',
 '어느 여름날 데미안이 낮은 목소리로 말했다. 아직 선포되지는 않았지만 전쟁이 올 거라고. ⟦“아마 큰 전쟁이 될 거야, 아주 큰 전쟁. 하지만 그것도 시작일 뿐이야.|Es wird vielleicht ein großer Krieg werden, ein sehr großer Krieg. Aber auch das ist bloß der Anfang.⟧ ⟦새로운 것이 시작되고 있어. 낡은 것에 매달려 있는 사람들에게 새것은 끔찍할 거야.”|Das Neue beginnt, und das Neue wird für die, die am Alten hängen, entsetzlich sein.⟧',
 '그날 저녁 에바 부인의 정원 정자에서 우리는 전쟁에 대해 한마디도 하지 않았다. 내가 돌아갈 무렵에야 그녀가 말했다. ⟦“이제 당신은 부르는 법을 알아요. 표식을 지닌 누군가가 필요할 때면 언제든, 다시 부르세요!”|Sie kennen jetzt den Ruf, und wann immer Sie jemand brauchen, der das Zeichen trägt, dann rufen Sie wieder!⟧ 그녀는 정원의 어스름 속을 앞서 걸었다. ⟦그녀의 머리 위로 수많은 별이 작고 여리게 반짝였다.|über ihrem Haupt glommen klein und zart die vielen Sterne.⟧',
 '곧 전쟁이 시작되었고, 은회색 외투의 군복이 낯설게 어울리는 데미안이 떠났다. 기차에 오르는 젊은이들의 얼굴에서 나는 하나의 표식을 보았다. ⟦우리의 것은 아닌, 사랑과 죽음을 뜻하는 아름답고 품위 있는 표식.|nicht das unsre -- ein schönes und würdevolles Zeichen, das Liebe und Tod bedeutete.⟧ ⟦거대한 새 한 마리가 알에서 나오려고 싸우고 있었다. 그 알은 세계였고, 세계는 산산조각 나야 했다.|Es kämpfte sich ein Riesenvogel aus dem Ei, und das Ei war die Welt, und die Welt mußte in Trümmer gehen.⟧',
 '⟦내가 전선에 나간 것은 거의 겨울이 되어서였다.|Es war schon beinahe Winter, als ich ins Feld kam.⟧ 이듬해 이른 봄밤, 플랑드르의 높은 하늘 아래에서 나는 포플러나무에 기대어 보초를 섰다. 구름의 무리가 하늘을 달렸고, 나는 에바 부인과 데미안을 생각했다. ⟦사람들은 포플러나무 근처에서 흙에 덮이고 수많은 상처를 입은 나를 찾아냈다.|Man fand mich nahe bei der Pappel, mit Erde bedeckt und mit vielen Wunden.⟧',
 '밤, 어느 홀의 바닥. ⟦내 매트리스 바로 곁에 다른 매트리스가 있었고, 그 위의 누군가가 몸을 숙여 나를 보았다. 그의 이마에는 표식이 있었다. 막스 데미안이었다.|dicht neben meiner Matratze lag eine andre, und jemand auf ihr, der neigte sich vor und sah mich an. Er hatte das Zeichen auf der Stirn. Es war Max Demian.⟧ 벽에 걸린 등불이 그의 얼굴을 비추었다. 그는 내게 미소 지었다.',
 '⟦“꼬마 싱클레어, 잘 들어! 나는 떠나야 해. 너는 언젠가 다시 내가 필요할지도 몰라. 크로머에게 맞서든, 다른 무엇에 맞서든. 그때 네가 나를 부르면, 나는 더는 그렇게 거칠게 말을 타고 오거나 기차를 타고 오지 않을 거야. 그때는 네 안에 귀를 기울여야 해. 그러면 내가 네 안에 있다는 걸 알게 될 거야.”|Kleiner Sinclair, paß auf! Ich werde fortgehen müssen. Du wirst mich vielleicht einmal wieder brauchen, gegen den Kromer oder sonst. Wenn du mich dann rufst, dann komme ich nicht mehr so grob auf einem Pferd geritten oder mit der Eisenbahn. Du mußt dann in dich hinein hören, dann merkst du, daß ich in dir drinnen bin.⟧',
 '⟦“그리고 하나 더! 에바 부인이 말했어. 네가 언젠가 힘들어지면, 그녀가 내게 들려 보낸 입맞춤을 너에게 전해 주라고. 눈을 감아, 싱클레어!”|Frau Eva hat gesagt, wenn es dir einmal schlecht gehe, dann solle ich dir den Kuß von ihr geben, den sie mir mitgegeben hat⟧ ⟦늘 조금씩 피가 맺혀 있던, 그 피가 결코 줄어들려 하지 않던 내 입술 위로 가벼운 입맞춤이 느껴졌다.|ich spürte einen leichten Kuß auf meinen Lippen, auf denen ich immer ein wenig Blut stehen hatte, das nie weniger werden wollte.⟧ 아침에 눈을 떴을 때, ⟦그 자리에는 한 번도 본 적 없는 낯선 사람이 누워 있었다.|Es lag ein fremder Mensch darauf, den ich nie gesehen hatte.⟧',
 '⟦붕대를 감는 것은 아팠다. 그 뒤로 내게 일어난 모든 일이 아팠다. 그러나 이따금 열쇠를 찾아 내 안으로 깊이 내려가면, 어두운 거울 속에 운명의 형상들이 잠들어 있는 그곳에서, 나는 그저 검은 거울 위로 몸을 숙이기만 하면 된다. 그러면 내 모습이 보인다. 이제 완전히 그를 닮은, 그를, 나의 친구이자 인도자를.|Das Verbinden tat weh. Alles, was seither mit mir geschah, tat weh. Aber wenn ich manchmal den Schlüssel finde und ganz in mich selbst hinuntersteige, da wo im dunkeln Spiegel die Schicksalsbilder schlummern, dann brauche ich mich nur über den schwarzen Spiegel zu neigen, und sehe mein eigenes Bild, das nun ganz Ihm gleicht, Ihm, meinem Freund und Führer.⟧'],
 q:{ko:'깨어난 인간에게 의무는 단 하나뿐이었다. 자기 자신을 찾고, 자기 안에서 굳건해지고, 그 길이 어디로 이끌든 자기 자신의 길을 더듬어 나아가는 것.',de:'Es gab keine, keine, keine Pflicht für erwachte Menschen als die eine: sich selber zu suchen, in sich fest zu werden, den eigenen Weg vorwärts zu tasten, einerlei wohin er führte.',who:'제6장 「야곱의 싸움」'},
 note:'평생 곁에 있어 줄 스승은 없다. 데미안이 마지막에 남긴 말처럼, 길잡이는 결국 내 안으로 옮겨 와야 한다. 흔들릴 때 바깥의 정답을 찾기 전에, 잠시 눈을 감고 내 안의 목소리에 귀 기울여 보자. 그 얼굴이 이제는 나를 닮아 있을 것이다.'}
]};

/* 등장인물 — ch: 이 앱에서 이름이 처음 나오는 장(1부터). 리더에서는 지금 읽는 장까지 나온 인물만 보여 준다(줄거리 미리 알려 주지 않기).
   main: 책 소개 화면에도 보여 줄 중심인물. 설명은 원문(Gutenberg #41907)에서 확인한 사실만, 그 인물이 처음 나오는 대목 기준으로. */
window.BOOK.cast=[
 {n:'에밀 싱클레어',o:'Emil Sinclair',r:'이야기의 ‘나’',ch:1,main:1,d:'라틴어 학교에 다니는 소년. 밝고 단정한 부모의 집에서 자라지만, 그 바깥의 어둡고 낯선 세계에 끌린다. 열 살 무렵부터 청년이 될 때까지 자기 자신에게 이르는 길을 걷는다.'},
 {n:'막스 데미안',o:'Max Demian',r:'친구이자 인도자',ch:5,main:1,d:'싱클레어의 학교에 새로 온, 몇 살 위의 학생. 부유한 과부의 아들로, 아이들 사이에서 어른처럼 낯설고 완성된 사람처럼 보인다. 카인 이야기를 거꾸로 읽어 준다.'},
 {n:'프란츠 크로머',o:'Franz Kromer',r:'어린 날의 공포',ch:3,main:1,d:'열세 살쯤 된 재단사의 아들. 공립학교에 다니는 거칠고 힘센 소년으로, 싱클레어가 지어낸 도둑질 이야기를 빌미로 그를 붙잡아 둔다.'},
 {n:'리나',o:'Lina',r:'집의 하녀',ch:2,d:'싱클레어 집의 하녀. 저녁 기도 때 거실 문가에 앉아 맑은 목소리로 찬송을 따라 부를 때는 밝은 세계의 사람이지만, 부엌과 장작 헛간에서는 다른 세계의 사람이 된다.'},
 {n:'알폰스 베크',o:'Alfons Beck',r:'하숙의 최고참',ch:8,d:'싱클레어가 지내는 하숙집에서 가장 나이 많은 학생. 어린 학생들을 늘 아저씨처럼 놀리듯 대한다. 그와 함께 술집에 드나들며 싱클레어의 방황이 시작된다.'},
 {n:'베아트리체',o:'Beatrice',r:'이름 없는 소녀',ch:8,main:1,d:'공원에서 마주친 키 크고 날씬한 소녀. 싱클레어는 그녀와 한마디도 나눈 적이 없지만, 그녀에게 베아트리체라는 이름을 붙이고 그 모습을 그리기 시작한다.'},
 {n:'피스토리우스',o:'Pistorius',r:'오르간 연주자',ch:10,main:1,d:'이름난 목사의 아들. 신학을 공부하다 국가시험을 앞두고 그만둔 뒤 음악가가 되었다. 변두리의 작은 교회에서 바흐와 옛 오르간 음악을 연주하고, 벽난로 앞에서 싱클레어와 아브락사스를 이야기한다.'},
 {n:'크나우어',o:'Knauer',r:'동급생',ch:11,d:'작고 여린, 붉은 금발의 동급생. 금욕과 욕망 사이에서 괴로워하다, 어느 저녁 싱클레어의 집 앞에서 그를 기다려 비밀스러운 가르침을 청한다.'},
 {n:'에바 부인',o:'Frau Eva',r:'데미안의 어머니',ch:12,main:1,d:'데미안의 어머니. 옛 집에서 그녀의 사진을 본 싱클레어는, 그것이 자신이 꿈에서 보고 그려 온 얼굴임을 알아본다.'}
];
/* 책을 덮으며 — 마지막 장 뒤에 이어지는 면. 줄거리는 원작 전체 기준(결말 포함).
   says·lessons·readings는 편집부의 읽기다(작가의 말이 아님). facts는 출처를 적은 사실만. ask는 후기 쓰기 전 생각해 볼 질문. */
window.BOOK.after={
 plot:['열 살 남짓한 에밀 싱클레어는 사과를 훔쳤다는 거짓말 하나로 프란츠 크로머에게 붙잡힌다. 밝고 단정한 부모의 집과 그 바깥의 어두운 세계 사이에서 떨던 그를 꺼내 준 것은 새로 온 학생 막스 데미안이다. 데미안은 카인의 표식을 ‘남다른 사람의 표지’로 거꾸로 읽어 주고, 크로머는 그 뒤로 싱클레어 앞에 나타나지 않는다.',
  '다른 도시의 학교로 떠난 싱클레어는 알폰스 베크와 술집을 드나들며 무너지다가, 공원에서 본 소녀에게 베아트리체라는 이름을 붙이고 다시 일어선다. 꿈에서 본 새를 그려 보내자 데미안에게서 쪽지가 온다. “새는 알에서 나오려고 싸운다. 알은 세계다. … 그 신의 이름은 아브락사스.” 오르간 연주자 피스토리우스는 그에게 아브락사스와 자기 안의 목소리를 가르치지만, 싱클레어는 결국 그에게서도 떠난다.',
  '대학에 간 싱클레어는 데미안을 다시 만나고, 꿈속의 얼굴과 같은 그의 어머니 에바 부인에게 이른다. 그러나 곧 전쟁이 시작되고, 소위인 데미안도 싱클레어도 전선으로 간다. 부상을 입고 누운 싱클레어 곁에 데미안이 있다. 그는 에바 부인의 입맞춤을 전하고, 이튿날 아침 그 자리에는 낯선 사람이 누워 있다. 싱클레어는 어두운 거울 속에서 데미안을 닮은 자기 얼굴을 본다.'],
 says:[{h:'남이 정해 준 길이 아니라 자기 안에서 들리는 길을',p:'“나는 내 안에서 저절로 솟아 나오려는 것, 그것대로 살아 보려 했을 뿐이다.” 이 소설은 그렇게 살아 보려 한 한 사람의 기록이다. 착한 아이의 세계도, 반항하는 아이의 세계도 결국 남이 만든 틀이었다. 싱클레어가 끝까지 찾는 것은 어느 편에 설지가 아니라, 누구의 목소리로 살지다.'},
  {h:'밝음과 어둠은 둘 다 내 것이다',p:'아브락사스는 신과 악마를 함께 품은 신으로 나온다. 싱클레어는 어두운 충동을 없애려 하지 않고, 그것까지 자기 일부로 받아들일 때 비로소 한 사람이 된다. 깨끗한 쪽만 남기려는 마음이 오히려 사람을 쪼갠다는 이야기다.'},
  {h:'인도자는 언젠가 떠나보내야 한다',p:'크로머에게서 데미안으로, 데미안에게서 피스토리우스로, 다시 에바 부인으로. 싱클레어는 매번 누군가에게 기대어 자라지만, 그 사람을 넘어서는 순간도 매번 찾아온다. 마지막에 데미안이 사라지고 거울 속에 싱클레어 자신이 남는 것이 그 끝이다.'}],
 lessons:['누가 내게 ‘맞는 길’을 알려 주기를 기다리는 동안, 정작 내 안의 목소리는 점점 작아진다. 오늘 하루 중 남의 기대가 아니라 내 마음이 고른 일이 무엇이었는지 적어 보자.',
  '불안이나 질투, 분노 같은 감정은 지워야 할 얼룩이 아니라 나를 알려 주는 신호일 수 있다. 싫은 감정이 올라올 때 ‘왜 이런 마음이 들지’를 한 번 더 물어보는 것만으로도 알 껍데기에 금이 간다.',
  '나를 일으켜 준 사람에게 고마워하는 일과, 그 사람과 다른 길을 가는 일은 함께 할 수 있다. 존경하던 사람과 생각이 달라졌다면, 그것은 배신이 아니라 자란 흔적이다.'],
 readings:[{h:'성장소설로 읽기',p:'유년의 두 세계에서 시작해 청년이 될 때까지를 따라가는, 독일 문학의 ‘교양소설(성장소설)’ 전통 위에 선 작품으로 읽힌다. 다만 바깥 사건보다 꿈·그림·대화 같은 안쪽의 사건이 줄거리를 끌고 간다는 점이 다르다.'},
  {h:'융 심리학으로 읽기',p:'헤세는 1916년부터 이듬해까지 칼 융의 제자인 요제프 베른하르트 랑에게 정신분석을 받았고, 『데미안』은 그 시기에 쓰였다. 그래서 데미안·에바 부인을 싱클레어 안의 또 다른 자아나 원형으로, 이야기 전체를 ‘자기 자신이 되어 가는 과정’으로 읽는 해석이 많다.'},
  {h:'전쟁 세대의 책으로 읽기',p:'소설은 제1차 세계대전이 끝난 이듬해에 나왔고, 결말은 전쟁 한가운데에서 맺어진다. 낡은 세계가 무너지는 것을 본 젊은 세대가 이 책을 자기 이야기로 받아들였다. 토마스 만은 훗날 이 책이 전쟁 직후 한 세대에게 준 충격을 ‘잊을 수 없다’고 썼다.'},
  {h:'종교와 신화의 언어로 읽기',p:'카인과 아벨, 십자가의 두 도둑, 탕자의 귀향, 야곱의 씨름 같은 성경 이야기가 장마다 다시 읽힌다. 아브락사스는 고대 영지주의 문헌에 나오는 이름으로, 소설에서는 신과 악마를 하나로 품은 신을 가리킨다.'}],
 facts:[{t:'1919년, ‘에밀 싱클레어’라는 이름으로',p:'헤세는 이 책을 주인공의 이름으로 펴냈다. 신인에게 주는 폰타네 상이 이 책에 돌아가자 헤세는 작가가 자신임을 밝히고 상을 사양했고, 뒤에 나온 판부터 헤세의 이름이 실렸다.'},
  {t:'정신분석의 시기에 쓰인 소설',p:'1916~1917년 융의 제자 J. B. 랑과의 분석 상담은 꿈과 그림이 중요한 이 소설의 바탕이 되었다고 알려져 있다.'},
  {t:'토마스 만의 서문',p:'1940년대 미국판 서문에서 토마스 만은 제1차 세계대전 직후 『데미안』이 한 세대 전체에 미친 ‘전율과도 같은 영향’을 떠올렸다.'}],
 ask:['싱클레어에게 크로머 같은 존재, 데미안 같은 존재가 내 삶에도 있었나요?','“알은 세계다.” 지금 내가 깨고 나와야 할 알은 무엇일까요?','에바 부인과 데미안이 정말 있었던 사람일까요, 싱클레어 안의 누군가일까요?']
};
/* ---- 화면 연출(본문과 무관) ----
   scene[i] : i=0 표지, 1~13 장.  t : 책 둘레 배경색.  fx : 그림 위 입자(stars·shoot·dust·rain·petals·fireflies·embers·flecks·glint).
   m : 그림 속 움직임 [종류, 중심x, 중심y, 반경x, 반경y, 세기, 빠르기, 빛] — 좌표는 그림 크기에 대한 비율(0~1).
       종류: fire 불꽃 일렁임 · sway 머리카락·나뭇잎 흔들림 · breathe 숨 쉬듯 부풂 · ripple 물결 · drift 구름·김 흐름 · light 불빛 깜빡임
   bgm : 장면 따라 듣기에서 이 장의 곡.  그림이 없는 장(art)은 장 제목 면으로 대신한다. */
window.BOOK.scene=[
 {t:'#141a2a',fx:'dust:warm',bgm:'arch',m:[['light',.89,.18,.04,.06,0,2.2,1.2],['light',.59,.6,.08,.18,0,.7,.5],['sway',.22,.45,.12,.4,.004,1.1],['sway',.75,.06,.2,.08,.003,.9],['drift',.12,.2,.14,.22,.006,1],['breathe',.575,.66,.035,.09,.004,1.6]]},
 {t:'#121a30',fx:'stars shoot',bgm:'road',m:[['drift',.5,.18,.55,.2,.006,1],['sway',.1,.35,.12,.32,.003,.8],['sway',.86,.62,.12,.15,.003,.9],['light',.65,.385,.03,.05,0,2.6,1],['light',.72,.44,.08,.05,0,1.8,.6],['breathe',.355,.74,.03,.09,.004,1.5]]},
 {t:'#1b1a1f',fx:'dust:warm',bgm:'lamp',m:[['fire',.168,.375,.018,.03,.006,1.2,.9],['light',.168,.38,.06,.08,0,1.5,.6],['light',.67,.18,.03,.05,0,2.4,1],['drift',.98,.37,.04,.08,.008,1.6],['breathe',.09,.52,.07,.12,.003,1.4],['breathe',.24,.44,.06,.1,.003,1.2],['breathe',.5,.5,.06,.14,.0035,1.6],['ripple',.72,.82,.12,.12,.0018,1.5]]},
 {t:'#1d1812',fx:'glint:85,62',bgm:'bridge',m:[['ripple',.86,.6,.14,.2,.0022,1.3],['light',.77,.33,.04,.05,0,1.2,.8],['drift',.8,.18,.17,.12,.006,1],['breathe',.37,.48,.12,.16,.003,1.2],['breathe',.56,.58,.08,.14,.0035,1.9],['sway',.74,.64,.08,.1,.004,1.3]]},
 {t:'#11182a',fx:'rain',bgm:'rain',m:[['light',.164,.2,.035,.05,0,2.8,1.1],['light',.66,.1,.05,.07,0,1.7,.7],['ripple',.25,.86,.25,.14,.0018,2],['breathe',.2,.65,.05,.14,.0032,1.5],['drift',.15,.12,.15,.15,.005,1.2]]},
 {t:'#182131',fx:'petals',bgm:'mark',m:[['sway',.44,.2,.16,.18,.004,1],['breathe',.42,.85,.25,.15,.0025,1.1],['sway',.12,.35,.12,.3,.004,.8],['sway',.9,.4,.1,.3,.004,.9],['light',.44,.31,.2,.28,0,.5,.25]]},
 {t:'#151b29',fx:'fireflies',bgm:'home',m:[['light',.83,.42,.07,.18,0,1.4,.7],['light',.85,.25,.02,.03,0,2.5,1],['sway',.25,.12,.25,.14,.004,.9],['sway',.55,.58,.07,.08,.004,1.2],['breathe',.27,.5,.05,.12,.003,1.1],['breathe',.81,.55,.06,.15,.003,1.3]]},
 {t:'#16192a',fx:'',bgm:'cross',m:[]},
 {t:'#22170f',fx:'dust:warm',bgm:'beatrice',m:[['light',.756,.427,.05,.06,0,1,.8],['drift',.65,.3,.16,.2,.005,.8],['breathe',.3,.5,.12,.2,.003,1.1],['sway',.3,.29,.06,.07,.0035,1]]},
 {t:'#0f1a36',fx:'flecks',bgm:'egg',m:[['sway',.25,.2,.2,.18,.005,1.3],['sway',.75,.3,.13,.2,.005,1.3],['drift',.1,.45,.12,.4,.007,1],['drift',.92,.55,.1,.4,.007,1],['light',.9,.08,.12,.12,0,.8,.5],['breathe',.55,.4,.08,.12,.003,1.6]]},
 {t:'#1c120b',fx:'embers:87,58',bgm:'fire',m:[['fire',.9,.45,.07,.18,.01,1.4,1.2],['light',.85,.62,.15,.15,0,3,.6],['light',.7,.75,.2,.2,0,2.4,.35],['breathe',.33,.55,.12,.12,.0025,1],['breathe',.52,.55,.08,.1,.003,1.3]]},
 {t:'#181d2e',fx:'',bgm:'dawn',m:[]},
 {t:'#131830',fx:'',bgm:'star',m:[]},
 {t:'#10131c',fx:'dust:cool',bgm:'mirror',m:[['fire',.313,.185,.012,.02,.005,1.6,1],['light',.313,.19,.05,.07,0,2.2,.9],['drift',.82,.3,.12,.3,.004,.5],['breathe',.28,.72,.14,.14,.0025,1],['breathe',.72,.68,.16,.16,.0025,1.2],['sway',.55,.52,.05,.06,.003,.8]]}
];

/* ---- 플레이리스트(웹툰 BGM처럼): 기기에서 그 자리에서 연주하는 창작곡. 원곡·녹음 파일 없음 ----
   곡은 장면의 큐(cue)처럼 흐른다: 도입 → 주제 → 다른 악기가 받는 주제 → 절정 → 숨 고르기 → 다시 주제 → 맺음.
   절정 앞에서는 소리가 차오르고(라이저·심벌 스웰·북 필인) 첫 박에 임팩트가 들어간다. peak가 절정의 세기(2 잔잔·3 크게).
   st 양식(nocturne 녹턴·lied 가곡풍·waltz 왈츠·quartet 현악 사중주·pulse 낮은 현의 반복 음형·chorale 코랄·passacaglia 파사칼리아·requiem 엘레지),
   key 으뜸음(0=다 … 11=나), mode 장조·단조, bpm 빠르기, m 박자(기본 4), rub 마디 끝 늦추기,
   prog A 화성 진행 / progB 절정의 화성 진행('도수:화음', b·#은 반음 내림·올림),
   lead [주제 악기, 주제를 받는 악기, 절정의 악기], color 반짝이는 분산화음(harp·celesta·mbox),
   pad 배경 화음(str 현악·choir 합창·organ·synth), bass 저음(sub 낮은 울림·cello), pulse 반복 음형(str·pizz·piano),
   drums 타악(cine 영화식 북·soft 팀파니·march 행진 북), brass 절정의 호른, choir 합창, trem 떨림활, ped 오르간 페달,
   rv 잔향(room·hall·church), wet 잔향 양, amb 환경음(rain·fire·wind). 녹음 파일이 생기면 src:'audio/xxx.mp3'.
   데미안은 독일 낭만주의의 소리로: 싱클레어가 사랑한 바흐와 오르간, 피스토리우스가 저녁 교회에서 들려준 북스테후데의 파사칼리아(원작 5장)에서 형식만 빌렸다. */
window.BOOK.tracks={
 arch:{t:'홍예문 아래서',st:'nocturne',key:2,mode:'minor',bpm:66,rub:.1,lead:['piano','cello','strings'],color:'harp',bass:'cello',drums:'soft',peak:3,rv:'hall',wet:.4,
  prog:['I:m','bVI:maj','IV:m','V:7','I:m','bIII:maj','IV:m6','V:7'],progB:['bVI:maj','bVII:7','bIII:maj','bVI:maj','II:m7b5','V:7','I:m','V:7']},
 road:{t:'밤길',st:'pulse',key:9,mode:'minor',bpm:84,rub:.05,lead:['piano','violin','strings'],pulse:'pizz',bass:'sub',drums:'soft',peak:3,rv:'hall',wet:.35,
  prog:['I:m','IV:m','V:7','I:m','bVI:maj','II:m7b5','V:7','I:m'],progB:['bIII:maj','bVII:7','bIII:maj','V:7','bVI:maj','IV:m','V:sus4','V:7']},
 lamp:{t:'등불 켜진 거실',st:'waltz',key:5,mode:'major',m:3,bpm:92,lead:['mbox','piano','violin'],color:'celesta',drums:'none',peak:2,rv:'room',wet:.35,
  prog:['I:maj','VI:m','II:m7','V:7','I:maj','IV:maj','V:7','I:maj'],progB:['IV:maj','III:m','VI:m','II:7','IV:maj','I:maj','II:m7','V:7']},
 bridge:{t:'다리 밑 첫 번째 아치',st:'pulse',key:0,mode:'minor',bpm:76,trem:8,lead:['cello','violin','strings'],pulse:'str',bass:'sub',drums:'cine',brass:true,peak:3,rv:'hall',wet:.35,amb:'wind',
  prog:['I:m','II:m7b5','V:7b9','I:m','bVI:maj','IV:m','VII:dim7','V:7'],progB:['IV:m','bVII:7','bIII:maj','bVI:maj','II:m7b5','V:7b9','I:m','V:7']},
 rain:{t:'가로등과 빗소리',st:'nocturne',key:4,mode:'minor',bpm:60,rub:.12,lead:['piano','cello','violin'],pulse:'pizz',bass:'cello',drums:'soft',peak:2,rv:'room',wet:.45,amb:'rain',
  prog:['I:m','IV:m','bVII:7','bIII:maj','bVI:maj','II:m7b5','V:7','I:m'],progB:['bVI:maj','V:7','I:m','IV:m','bII:maj','V:7','I:m','V:7']},
 mark:{t:'이마의 표식',st:'nocturne',key:11,mode:'minor',m:3,bpm:58,rub:.1,lead:['piano','cello','choir'],pad:'choir',color:'celesta',choir:true,bass:'sub',drums:'soft',peak:3,rv:'hall',wet:.45,
  prog:['I:m','I:m','bVI:maj','bVI:maj','IV:m','bVII:7','bIII:maj','V:7'],progB:['bVI:maj','bII:maj','I:m','V:7','IV:m6','bVI:maj','II:m7b5','V:7b9']},
 home:{t:'돌아온 집',st:'lied',key:3,mode:'major',bpm:72,rub:.08,lead:['piano','cello','strings'],color:'harp',bass:'cello',drums:'soft',peak:3,rv:'hall',wet:.35,
  prog:['I:maj','VI:m7','II:m7','V:7','I:maj','IV:maj','IV:m6','V:7'],progB:['VI:m','III:m','IV:maj','I:maj','bVI:maj','IV:m','V:7sus4','V:7']},
 cross:{t:'세 개의 십자가',st:'chorale',key:7,mode:'minor',bpm:54,rub:.15,lead:['organ','choir','choir'],choir:true,ped:true,drums:'soft',peak:3,rv:'church',wet:.55,
  prog:['I:m','bIII:maj','IV:m','V:maj','I:m','bVI:maj','IV:m','V:maj'],progB:['bIII:maj','bVII:maj','I:m','V:maj','bVI:maj','bIII:maj','IV:m','V:maj']},
 beatrice:{t:'창가의 초상',st:'nocturne',key:8,mode:'major',m:3,bpm:63,rub:.1,lead:['piano','violin','strings'],color:'harp',bass:'cello',drums:'soft',peak:3,rv:'hall',wet:.4,
  prog:['I:maj','VI:m','II:m','V:7','III:m','VI:7','II:m','V:7'],progB:['IV:maj','IV:m6','I:maj','VI:7','II:m','V:7','I:maj','V:7']},
 egg:{t:'알은 세계다',st:'pulse',key:4,mode:'minor',bpm:80,lead:['horn','strings','choir'],pad:'choir',choir:true,brass:true,bass:'sub',drums:'cine',peak:3,rv:'church',wet:.4,
  prog:['I:m','bVI:maj','bIII:maj','bVII:maj','I:m','bVI:maj','IV:m','V:sus4'],progB:['bVI:maj','bVII:maj','I:m','I:m','bVI:maj','bVII:maj','IV:maj','V:maj']},
 fire:{t:'벽난로와 오르간',st:'passacaglia',key:2,mode:'minor',bpm:63,lead:['organ','organ','organ'],ped:true,choir:true,drums:'none',peak:3,rv:'church',wet:.5,amb:'fire',
  prog:['I:m','bVII:maj','bVI:maj','V:maj','I:m','bVII:maj','bVI:maj','V:7'],progB:['I:m','bVII:7','bVI:maj','V:7','I:m','bVII:maj','bVI:maj','V:7b9']},
 dawn:{t:'새벽의 첫 빛',st:'pulse',key:7,mode:'major',bpm:72,lead:['violin','cello','strings'],pulse:'str',color:'harp',brass:true,bass:'sub',drums:'soft',peak:3,rv:'hall',wet:.4,
  prog:['I:maj','III:m7','IV:maj','I:maj','VI:m7','II:7','V:sus4','V:7'],progB:['VI:m','IV:maj','I:maj','V:maj','bVII:maj','IV:maj','II:m7','V:7']},
 star:{t:'바다 위의 별',st:'nocturne',key:1,mode:'major',bpm:58,rub:.12,lead:['piano','violin','choir'],pad:'choir',color:'celesta',choir:true,bass:'sub',drums:'soft',peak:3,rv:'hall',wet:.5,
  prog:['I:maj','IV:maj','VI:m','III:m','IV:maj','I:maj','II:m7','V:7'],progB:['bVI:maj','bVII:7','I:maj','VI:m','IV:maj','IV:m6','II:m7','V:7']},
 mirror:{t:'검은 거울',st:'requiem',key:10,mode:'minor',bpm:56,lead:['cello','violin','strings'],brass:true,choir:true,bass:'sub',drums:'march',peak:3,rv:'church',wet:.45,amb:'wind',
  prog:['I:m','bVI:maj','IV:m','V:maj','I:m','bII:maj','V:7','I:m'],progB:['bIII:maj','bVII:maj','bVI:maj','V:maj','IV:m','bVI:maj','II:m7b5','V:7']}
};
window.BOOK.playlists=[
 {id:'scene',t:'장면 따라 듣기',d:'장이 바뀌면 음악도 바뀌어요. 장면마다 양식과 조성을 달리해 지은 열네 곡.',cover:'img/c1.webp'},
 {id:'piano',t:'밤의 피아노',d:'피아노가 주제를 열고 첼로와 바이올린이 받아 부르다, 절정에서 현악이 차오르는 녹턴과 가곡.',cover:'img/c0.webp',tracks:['arch','road','rain','home','beatrice','star']},
 {id:'epic',t:'알을 깨고',d:'낮은 현이 걸음을 재촉하고, 북과 호른과 합창이 차오르는 장면들. 다리 밑의 위협, 알을 깨는 새, 전쟁.',cover:'img/c8.webp',tracks:['egg','bridge','mirror','dawn']},
 {id:'organ',t:'저녁 교회의 오르간',d:'피스토리우스가 저녁 교회에서 들려주던 북스테후데의 파사칼리아처럼 같은 저음 위에 변주를 쌓은 곡, 그리고 코랄과 합창.',cover:'img/c9.webp',tracks:['fire','cross','mark']},
 {id:'dawn',t:'새벽 현악',d:'빗소리 속 첼로, 천천히 밝아 오는 현악과 하프, 오르골 왈츠. 마지막 장을 덮은 뒤에.',cover:'img/c4.webp',tracks:['dawn','rain','lamp','beatrice']}
];
/* 책 소개·출처 — 앱 화면이 책마다 읽어 쓰는 정보 */
Object.assign(window.BOOK,{
 authorShort:'헤세',authorEn:'Hermann Hesse',titleEn:'Demian',tag:'고전 소설 · 독일 · 1919',
 banner:'img/c1.webp',feature:9,
 source:'Hermann Hesse, 『Demian』(1919), Project Gutenberg #41907',sourceUrl:'https://gutenberg.pglaf.org/cache/epub/41907/pg41907.txt',
 art:'삽화: 오래된 문장 편집부',
 intro:[
  '“새는 알에서 나오려고 싸운다. 알은 세계다.” 이 한 문장으로 기억되는 소설. 밝고 반듯한 부모님의 집과 그 문밖의 어둡고 수상한 골목, 두 세계 사이에서 흔들리던 소년 에밀 싱클레어가 이마에 ‘표식’을 지닌 친구 막스 데미안을 만나 자기 자신에게로 가는 길을 걷기 시작합니다.',
  '『데미안』은 1919년 ‘에밀 싱클레어’라는 이름으로 처음 나왔습니다. 헤세는 이야기 속 주인공의 이름 뒤에 숨어 이 책을 세상에 내보냈고, 제1차 세계대전을 막 지나온 젊은 독자들은 이 책을 자기 이야기처럼 읽었습니다.',
  '이 판은 원작의 줄거리와 결정적인 문장을 따라가며 분량을 줄였습니다. 원문을 옮긴 문장에는 점선 밑줄을 그어 두었고, 장마다 오늘을 사는 우리에게 건네는 짧은 글을 붙였습니다.']
});
(window.BOOKS=window.BOOKS||{})[window.BOOK.id]=window.BOOK;
