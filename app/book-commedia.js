/* 『신곡』 원고 데이터 — 한 책 = 한 파일. 그림: 장면 삽화 67장+표지(sources/commedia-ill.json, 시에나 필사본 템페라 화풍), 음악: 퍼블릭 도메인 실연 녹음(sources/music.json)
   ⟦한국어|원문⟧ : 단테의 이탈리아어 원문(Project Gutenberg #1000)을 직접 옮긴 문장. 원문은 scripts/verify_quotes.py로 대조 검증.
   ⟪…⟫ 핵심 문장, ⟪!…⟫ 반전 문장(⟦⟧ 단위를 통째로 감쌈).
   표시 없는 문장 : 원작 장면을 줄여 다시 쓴 부분(원작에 없는 사건·대사는 넣지 않음).
   note : 「지금, 나에게」 — 편집자가 쓴 현대인을 위한 해설(단테의 말이 아님).
   풀이 근거 sources/commedia-gloss.json, 사실 근거 sources/commedia-facts.json */
window.BOOK = {
id:'commedia',
title:'신곡',
sub:'지옥편 · 연옥편 · 천국편',
author:'단테 알리기에리',
year:1321,
lang:'it',
langName:'이탈리아어',
cover:{img:'img/dc0000.webp',w:853,h:1280,alt:'아래는 불꽃이 이는 어두운 골짜기, 가운데는 새벽 바다에 솟은 계단 모양의 산, 위는 별과 빛의 둥근 고리가 걸린 맑은 하늘. 바위 위에서 올려다보는 베르길리우스와 단테',f:[0.5,0.55],c:'#2b2a33',o:'La Divina Commedia',q:{ko:'두려워해야 할 것은 남을 해칠 힘을 가진 것들뿐이다. 다른 것들은 그렇지 않다. 두려울 것이 없으니까.',it:'Temer si dee di sole quelle cose c’hanno potenza di fare altrui male; de l’altre no, ché non son paurose.',who:'『신곡』 지옥편 제2곡 · 베아트리체의 말'}},
take:[
 ['가장 깊은 곳을 지나는 길','지름길이 막혔을 때 단테는 가장 낮은 곳까지 내려갔다가 그 반대편으로 올라왔다.'],
 ['바람 같은 이름','세상의 명성은 이쪽에서 불다 저쪽에서 부는 바람. 방향이 바뀌면 이름도 바뀐다.'],
 ['별을 움직이는 사랑','지옥의 바닥에도, 연옥의 꼭대기에도, 천국의 끝에도 ‘별’이 있다. 세 편은 모두 그 낱말로 끝난다.']
],
ch:[
{t:'어두운 숲',sub:'지옥편 제1~2곡에서',when:'어느 봄날 새벽 · 어두운 숲',brk:[4],img:'img/dc0100.webp',pics:[
  {at:0,img:"img/dc0100.webp",alt:"밤의 어둡고 빽빽한 숲 속에서 길을 잃고 홀로 선 단테",f:[0.5,0.5],w:1280,h:853},
  {at:1,img:"img/dc0101.webp",alt:"첫 햇살이 어깨에 걸린 언덕을 오르는 단테 앞을 막아선 표범과 사자와 여윈 암늑대",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:2,img:"img/dc0102.webp",alt:"암늑대에게 밀려 비탈을 미끄러지는 단테 앞에 나타난 베르길리우스의 그림자",f:[0.5,0.5],w:1280,h:853,s:[[0.84,0.12]],tr:"slide"},
  {at:4,img:"img/dc0104.webp",alt:"날이 저무는 어스름 속, 길 앞에서 머뭇거리는 단테와 그를 돌아보는 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:5,img:"img/dc0105.webp",alt:"매달린 듯 머무는 이들 사이의 베르길리우스에게 하늘에서 내려와 눈물 머금고 부탁하는 베아트리체",f:[0.5,0.5],w:1280,h:853,s:[[0.31,0.43]],tr:"dark"}],
 p:[
 '⟪⟦우리 인생길의 한가운데에서 정신을 차려 보니 나는 어두운 숲속에 있었다. 곧은 길을 잃었던 것이다.|Nel mezzo del cammin di nostra vita mi ritrovai per una selva oscura, ché la diritta via era smarrita.⟧⟫ 이렇게 고백하는 사람은 피렌체의 시인 단테다. ⟦아, 그 숲이 어떠했는지 말하기란 얼마나 힘든가. 거칠고 험하고 사나운 그 숲은 생각만 해도 두려움이 되살아난다!|Ahi quanto a dir qual era è cosa dura esta selva selvaggia e aspra e forte che nel pensier rinova la paura!⟧ 어떻게 들어갔는지도 그는 잘 기억하지 못했다. 그때 그는 잠에 그토록 취해 있었다.',
 '숲이 끝나는 골짜기에서 언덕 하나를 올려다보니, 그 어깨가 이미 햇살을 두르고 있었다. 밤새 떨던 마음이 조금 가라앉아 그는 비탈을 오르기 시작했다. 그런데 얼룩 가죽의 날랜 표범이 앞을 막았고, 머리를 치켜든 사자가 달려들 듯했고, 마지막으로 ⟦여윈 몸에 온갖 탐욕을 잔뜩 실은 듯한 암늑대 한 마리|Ed una lupa, che di tutte brame sembiava carca ne la sua magrezza⟧가 나타났다. 늑대는 한 걸음씩 다가와 그를 ⟦해가 입을 다무는 곳|là dove ’l sol tace⟧으로 도로 밀어 냈다.',
 '굴러떨어지던 그의 눈앞에 누군가 나타났다. 오랜 침묵 탓에 목소리가 희미해진 듯한 이였다. 단테는 외쳤다. ⟦“나를 불쌍히 여기소서. 그림자든 산 사람이든, 당신이 누구든!”|«Miserere di me», gridai a lui, «qual che tu sii, od ombra od omo certo!»⟧ 그림자가 답했다. ⟦“사람은 아니다. 한때 사람이었지.”|Non omo, omo già fui⟧ 그는 부모가 모두 만토바 사람이었고 아우구스투스 황제 때 로마에 살았고, 불타는 트로이에서 빠져나온 아이네이아스를 노래한 시인이라고 했다. 베르길리우스였다. 단테는 부끄러운 낯으로 말했다. ⟦“당신은 나의 스승, 나의 작가이십니다. 나를 영예롭게 한 아름다운 문체를 나는 오직 당신에게서 얻었습니다.”|Tu se’ lo mio maestro e ’l mio autore, tu se’ solo colui da cu’ io tolsi lo bello stilo che m’ha fatto onore.⟧',
 '베르길리우스는 그 늑대가 누구도 지나가게 두지 않는다고 했다. 그 짐승은 욕심이 결코 채워지지 않아 ⟦먹고 나면 전보다 더 굶주린다|e dopo ’l pasto ha più fame che pria⟧고. 그러니 다른 길로 가야 한다. 그가 영원한 곳으로 데려가겠다고 했다. 먼저 절망한 비명이 들리는 곳을, 다음에는 불 속에 있어도 언젠가 복된 이들에게 가리라 희망해서 만족하는 이들을 보여 주겠다고. 그보다 더 높이 오르려면 자기보다 더 걸맞은 영혼이 이끌 것이라 했다. 자신은 그 나라를 다스리는 이의 법을 거스른 자라 그 도성에 들어갈 수 없다고. ⟦그가 움직였고, 나는 그 뒤를 따랐다.|Allor si mosse, e io li tenni dietro.⟧',
 '⟦날이 저물고 있었다. 어스름한 공기가 땅 위의 생명들을 하루의 수고에서 풀어 주는데, 나 홀로|Lo giorno se n’andava, e l’aere bruno toglieva li animai che sono in terra da le fatiche loro; e io sol uno⟧ 길과 연민의 싸움을 앞두고 있었다. 막상 떠나려니 단테는 겁이 났다. 살아서 저세상에 다녀온 이로는 트로이의 영웅과 사도 바울이 있었지만, ⟦나는 아이네이아스가 아니고 바울도 아닙니다.|Io non Enëa, io non Paulo sono⟧',
 '베르길리우스는 그 마음을 비겁함이라 부르고, 자기가 온 까닭을 들려주었다. 매달린 듯 머무는 이들 사이에 있을 때, 별보다 눈이 빛나는 여인이 그를 불렀다. ⟪⟦“나는 베아트리체, 그대를 보내는 이다. 내가 돌아가고 싶은 곳에서 왔다. 사랑이 나를 움직였고, 사랑이 나를 말하게 한다.”|I’ son Beatrice che ti faccio andare; vegno del loco ove tornar disio; amor mi mosse, che mi fa parlare.⟧⟫ 하늘의 한 고귀한 여인이 단테의 처지를 가엾게 여겨 성녀 루치아를 불러 그를 부탁했고, 루치아가 베아트리체에게 일렀다. ⟦“너를 그토록 사랑해서, 너 때문에 평범한 무리를 벗어났던 그를 왜 돕지 않느냐?”|ché non soccorri quei che t’amò tanto, ch’uscì per te de la volgare schiera?⟧ 단테가 젊은 날 사랑한 여인, 이제는 하늘에 있는 베아트리체는 그 말에 내려와 빛나는 눈에 눈물을 머금고 베르길리우스에게 부탁했다.',
 '세 여인이 하늘에서 그를 걱정한다는 말에 단테는 되살아났다. ⟦밤 추위에 고개 숙이고 오므렸던 꽃들이 햇살이 하얗게 비추면 줄기 위에 모두 활짝 일어서듯|Quali fioretti dal notturno gelo chinati e chiusi, poi che ’l sol li ’mbianca, si drizzan tutti aperti in loro stelo⟧, 꺾였던 그의 힘도 그렇게 일어섰다. ⟦“이제 가십시오. 우리 둘의 뜻은 하나입니다. 당신이 길잡이, 당신이 주인, 당신이 스승입니다.”|Or va, ch’un sol volere è d’ambedue: tu duca, tu segnore e tu maestro».⟧'
 ],
 q:{ko:'원했던 것을 원하지 않게 되고, 새 생각이 들 때마다 뜻을 바꾸어, 시작에서 아주 물러나 버리는 사람처럼.',it:'E qual è quei che disvuol ciò che volle e per novi pensier cangia proposta, sì che dal cominciar tutto si tolle',who:'지옥편 제2곡'},qAt:5,
 note:'인생의 한가운데에서 길을 잃었다는 고백으로 이 긴 시는 시작한다. 혼자 오르던 길이 막히자 단테가 한 일은 소리쳐 도움을 청하는 것이었다. 그리고 눈앞의 언덕 대신 가장 깊은 곳을 지나 돌아가는 길을 받아들였다. 그날 저녁에도 겁이 나 한 번 주저앉았다. 막다른 언덕 앞에서 나는 누구의 이름을 부를까?'},

{t:'문 위의 글',sub:'지옥편 제3~4곡에서',when:'그날 저녁 · 지옥의 문',prev:'인생의 한가운데 어두운 숲에서 길을 잃은 단테 앞에 로마 시인 베르길리우스가 나타났다. 하늘의 베아트리체가 그를 보냈다. 두 사람은 저승길에 나섰다.',brk:[3],img:'img/dc0200.webp',pics:[
  {at:0,img:"img/dc0200.webp",alt:"꼭대기에 어두운 글이 새겨진 지옥의 문 앞, 단테의 손을 잡고 들어서는 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:1,img:"img/dc0201.webp",alt:"쉬지 않고 도는 깃발을 쫓아 달리는 벌거벗은 영혼 무리와 말벌",f:[0.5,0.5],w:1280,h:853},
  {at:2,img:"img/dc0202.webp",alt:"아케론강 기슭에서 배를 저어 오는 흰 머리의 뱃사공 카론과 하나씩 배로 내려가는 영혼들",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:3,img:"img/dc0203.webp",alt:"한숨만 있는 첫째 원 림보, 그림자들 사이를 지나는 베르길리우스와 단테",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:4,img:"img/dc0204.webp",alt:"일곱 겹 성벽의 성과 푸른 풀밭, 단테를 맞아들이는 옛 시인 넷",f:[0.5,0.5],w:1280,h:853,tr:"push"}],
 p:[
 '⟪⟦나를 지나 고통의 도시로 가고, 나를 지나 영원한 고통으로 가고, 나를 지나 길 잃은 무리 속으로 간다.|Per me si va ne la città dolente, per me si va ne l’etterno dolore, per me si va tra la perduta gente.⟧⟫ 문 꼭대기에 어두운 빛깔로 새겨진 글은 이렇게 끝났다. ⟦여기 들어오는 너희는 모든 희망을 버려라.|Lasciate ogne speranza, voi ch’intrate⟧ 단테가 말했다. ⟦“스승님, 저 말의 뜻이 저에게는 가혹합니다.”|«Maestro, il senso lor m’è duro»⟧ 베르길리우스가 답했다. ⟦“여기서는 모든 의심을 버려야 한다. 모든 비겁함은 여기서 죽어야 한다.”|Qui si convien lasciare ogne sospetto; ogne viltà convien che qui sia morta.⟧ 그리고 밝은 얼굴로 단테의 손을 잡아 ⟦감추어진 것들 속으로 나를 들여보냈다.|mi mise dentro a le segrete cose.⟧',
 '별 없는 공기 속에 한숨과 울음과 비명이 울렸다. 문 바로 안쪽에서 처음 만난 무리는 ⟦치욕도 칭찬도 없이 산 자들|che visser sanza ’nfamia e sanza lodo⟧이었다. 하느님을 거역하지도 섬기지도 않고 자기만 챙긴 천사들도 그 속에 섞여 있었다. 하늘은 아름다움이 흐려질까 봐 그들을 내쫓고, 깊은 지옥은 죄인들이 그들 앞에서 우쭐할까 봐 받지 않는다. 그들은 벌거벗은 채 쉬지 않고 도는 깃발을 뒤쫓으며 말벌과 쇠파리에 찔렸다. ⟦“그들 얘기는 말자. 보고 지나가거라.”|non ragioniam di lor, ma guarda e passa⟧',
 '아케론강 기슭에 영혼들이 모여 있었다. 배를 저어 오는 ⟦오래된 털이 하얗게 센 노인|un vecchio, bianco per antico pelo⟧은 ⟦눈가에 불꽃 바퀴를 두른|che ’ntorno a li occhi avea di fiamme rote⟧ 뱃사공 카론이었다. 그는 영혼들을 ⟦영원한 어둠 속으로, 뜨거움과 얼음 속으로|ne le tenebre etterne, in caldo e ’n gelo⟧ 건네주겠다고 외치며, 살아 있는 단테에게는 다른 길로 가라고 했다. 베르길리우스가 나섰다. ⟦“원하는 것을 할 수 있는 곳에서 그렇게 원하셨다. 더는 묻지 마라.”|vuolsi così colà dove si puote ciò che si vuole, e più non dimandare⟧ 가을에 잎이 하나 뒤에 또 하나 떨어져 가지가 제 옷을 모두 땅에 내주듯, 지치고 벌거벗은 영혼들은 이를 덜덜 떨며 하느님과 부모와 제가 태어난 때와 곳을 저주하다가, 손짓 하나에 하나씩 배로 몸을 던졌다. 그때 어두운 들판이 흔들리고 붉은빛이 번쩍여, ⟦나는 잠에 사로잡힌 사람처럼 쓰러졌다.|e caddi come l’uom cui sonno piglia.⟧',
 '천둥소리에 깨어 보니 그는 강 건너, 고통의 골짜기 가장자리에 서 있었다. 지옥은 여기서부터 여러 겹의 둥근 원을 그리며 아래로 내려간다. 첫째 원 림보에는 울음이 없고 한숨만 있었다. 죄를 짓지 않았지만 세례를 받지 못한 이들, 그리스도 이전에 살아 하느님을 마땅히 섬기지 못한 이들이었다. 베르길리우스는 덧붙였다. ⟦“나 자신도 그 가운데 하나다.”|e di questi cotai son io medesmo⟧ ⟪⟦“우리는 희망 없이 그리움 속에 산다.”|che sanza speme vivemo in disio⟧⟫ 단테가 이곳에서 나간 이는 없느냐고 묻자, 베르길리우스는 자기가 여기 온 지 얼마 안 되었을 때 승리의 관을 쓴 힘센 이가 내려와 아담과 아벨, 노아와 모세, 아브라함과 다윗 같은 이들을 데리고 올라갔다고 했다. 그 전에는 구원받은 사람이 하나도 없었다고.',
 '어둠을 이기는 불빛 하나가 보였다. 호메로스를 앞세운 옛 시인 넷이 베르길리우스를 맞으러 왔다. 그들은 단테에게도 인사하더니 그를 자기들 무리에 넣어 주었다. ⟦그토록 큰 지혜들 사이에서 나는 여섯째가 되었다.|sì ch’io fui sesto tra cotanto senno.⟧ 일곱 겹 성벽 안 푸른 풀밭에는 옛 영웅과 철학자들이 무게 있는 눈으로 드물게 말하고 있었다. 소크라테스와 플라톤도 거기 있었다. 여섯 일행은 둘로 나뉘었다. 베르길리우스는 단테를 고요한 곳에서 떨리는 공기 속으로 데려갔고, 그는 ⟦빛나는 것이 하나도 없는 곳|in parte ove non è che luca⟧에 이르렀다.'
 ],
 q:{ko:'이들에게는 죽음이라는 희망조차 없고, 그 눈먼 삶은 너무도 낮아 다른 어떤 운명이든 부러워한다.',it:'Questi non hanno speranza di morte, e la lor cieca vita è tanto bassa, che ’nvidïosi son d’ogne altra sorte.',who:'지옥편 제3곡 · 베르길리우스의 말'},qAt:2,
 note:'지옥문 안쪽에서 단테가 처음 본 이들은 큰 죄인이 아니었다. 칭찬도 욕도 받지 않고 살며 끝내 어느 편에도 서지 않은 사람들이다. 하늘도 지옥도 그들을 받지 않고, 세상은 그 이름을 남기지 않는다. 베르길리우스는 보고 지나가라고만 한다. 내가 미뤄 둔 선택은 무엇일까?'},

{t:'바람에 실린 두 사람',sub:'지옥편 제5곡에서',when:'지옥 제2원 · 그치지 않는 폭풍',prev:'지옥문에는 ‘모든 희망을 버려라’라고 적혀 있었다. 단테는 아케론강을 건너, 세례를 받지 못한 옛 시인과 철학자들이 한숨짓는 첫째 원 림보를 지났다.',brk:[],img:'img/dc0300.webp',pics:[
  {at:0,img:"img/dc0300.webp",alt:"둘째 원 입구에서 꼬리로 제 몸을 감고 영혼을 심판하는 미노스",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:1,img:"img/dc0301.webp",alt:"빛 없는 폭풍 속에 찌르레기 떼처럼 휩쓸려 날리는 영혼들",f:[0.5,0.5],w:1280,h:853,amb:"wind"},
  {at:2,img:"img/dc0302.webp",alt:"바람에 실려 함께 다가오는 두 영혼과 그들에게 말을 거는 단테",f:[0.5,0.5],w:1280,h:853,s:[[0.3,0.21],[0.74,0.13]],amb:"wind"},
  {at:5,img:"img/dc0305.webp",alt:"어느 날 함께 랜슬롯 이야기를 읽다 마주 보는 두 사람(회상)",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:6,img:"img/dc0306.webp",alt:"정신을 잃고 죽은 몸처럼 쓰러지는 단테와 곁의 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark",amb:"wind"}],
 p:[
 '둘째 원은 첫째 원보다 좁고, 고통은 그만큼 더 크다. 입구에서는 미노스가 으르렁거리며 지키고 있었다. 영혼은 그 앞에서 죄를 모두 털어놓고, 미노스는 그 영혼이 지옥 어디에 있을지 알아본다. ⟦그는 꼬리로 제 몸을 감는다. 그 영혼을 아래로 내려보내려는 단계만큼.|cignesi con la coda tante volte quantunque gradi vuol che giù sia messa.⟧ 미노스가 단테를 보고 쉽게 들어왔다고 믿지 말라며 경고하자, 베르길리우스는 카론에게 했던 말을 그대로 되풀이했다.',
 '⟦나는 모든 빛이 말을 잃은 곳에 이르렀다. 그곳은 거꾸로 부는 바람에 시달리는 폭풍 속 바다처럼 울부짖었다.|Io venni in loco d’ogne luce muto, che mugghia come fa mar per tempesta, se da contrari venti è combattuto.⟧ ⟦지옥의 폭풍은 결코 쉬지 않고|La bufera infernal, che mai non resta⟧ 영혼들을 휩쓸어 이리저리 내동댕이쳤다. 여기 벌받는 이들은 ⟦이성을 욕망 아래 둔|che la ragion sommettono al talento⟧ 육욕의 죄인들이었다. 그들은 겨울 찌르레기 떼처럼, 길게 줄지어 우는 학처럼 날려 다녔다. 베르길리우스가 헬레네와 클레오파트라, 아킬레우스와 트리스탄을 가리키며 사랑 때문에 목숨을 잃은 이들의 이름을 천 명도 넘게 불러 주었다.',
 '단테는 함께 다니는, 바람에 유난히 가볍게 실린 두 영혼과 이야기하고 싶었다. 바람이 그들을 가까이 데려왔을 때 그가 불렀다. ⟦그리움에 불린 비둘기들이 날개를 들어 펼친 채 다정한 둥지로 하늘을 날아오듯|Quali colombe dal disio chiamate con l’ali alzate e ferme al dolce nido vegnon per l’aere⟧, 둘이 무리에서 나와 다가왔다. 여자는 포강이 바다로 흘러드는 바닷가 도시에서 태어났다고 했다.',
 '⟦사랑은 고운 마음에 재빨리 붙는 것. 그 사랑이 이 사람을 사로잡았어요. 내게서 빼앗긴 이 아름다운 몸 때문에.|Amor, ch’al cor gentil ratto s’apprende, prese costui de la bella persona che mi fu tolta⟧ ⟪⟦사랑받는 이가 사랑하지 않는 것을 결코 용서하지 않는 사랑이, 이 사람의 기쁨으로 나를 그토록 세게 사로잡아, 보시다시피 아직도 나를 놓지 않아요.|Amor, ch’a nullo amato amar perdona, mi prese del costui piacer sì forte, che, come vedi, ancor non m’abbandona.⟧⟫ ⟦사랑이 우리를 하나의 죽음으로 이끌었어요.|Amor condusse noi ad una morte.⟧ 그리고 그들의 목숨을 끊은 자는 카이나, 피붙이를 죽인 자들이 갇힐 지옥 밑바닥이 기다린다고 했다. 두 사람은 한 집안의 인척이었다.',
 '단테는 고개를 숙이고 오래 들지 못했다. ⟦“아, 얼마나 많은 달콤한 생각이, 얼마나 큰 그리움이 이들을 이 고통의 길로 이끌었나!”|«Oh lasso, quanti dolci pensier, quanto disio menò costoro al doloroso passo!»⟧ 그는 여자를 프란체스카라고 이름으로 부르며, 달콤한 한숨의 시절에 사랑이 어떻게 서로의 마음을 알게 했는지 물었다.',
 '⟪⟦“비참 속에서 행복했던 때를 떠올리는 것보다 더 큰 고통은 없어요.”|Nessun maggior dolore che ricordarsi del tempo felice nella miseria⟧⟫ 그래도 그녀는 울면서 말했다. 어느 날 둘이 기사 랜슬롯의 사랑 이야기를 읽고 있었다고. 몇 번이나 눈이 마주쳤고 얼굴빛이 바랬지만, 그들을 무너뜨린 것은 한 대목이었다. 그리던 미소에 그 이름난 연인이 입 맞추는 대목을 읽었을 때, ⟦이 사람이, 나와 영영 떨어지지 않을 이 사람이 온몸을 떨며 내 입에 입 맞췄어요.|questi, che mai da me non fia diviso, la bocca mi basciò tutto tremante.⟧ ⟦그 책과 그것을 쓴 이가 우리의 갈레오토였어요. 그날 우리는 더는 읽지 못했어요.|Galeotto fu ’l libro e chi lo scrisse: quel giorno più non vi leggemmo avante⟧',
 '그녀가 말하는 동안 다른 영혼은 내내 울었다. 단테는 가엾음에 죽는 사람처럼 정신이 아득해졌다. ⟪⟦그리고 나는 죽은 몸이 쓰러지듯 쓰러졌다.|E caddi come corpo morto cade.⟧⟫'
 ],
 q:{ko:'어느 날 우리는 재미 삼아 랜슬롯이 사랑에 사로잡힌 이야기를 읽고 있었어요. 우리 둘뿐이었고, 아무 의심도 없었지요.',it:'Noi leggiavamo un giorno per diletto di Lancialotto come amor lo strinse; soli eravamo e sanza alcun sospetto.',who:'지옥편 제5곡 · 프란체스카의 말'},qAt:5,
 note:'단테는 프란체스카를 꾸짖지 않는다. 울고, 쓰러진다. 그녀를 지옥에 둔 판결과 그 앞에서 무너지는 마음이 한 장면에 나란히 있다. 그녀는 사랑과 한 권의 책을 탓했다. 내 마음을 움직인 이야기는 나를 어디까지 데려갔을까? 책을 덮을 때를 나는 알고 있었나?'},

{t:'불타는 무덤들',sub:'지옥편 제6~10곡에서',when:'지옥 제3원 · 차가운 비',prev:'바람에 휩쓸려 다니는 육욕의 원에서 단테는 프란체스카가 들려준 사랑과 죽음의 이야기를 듣다가 정신을 잃고 쓰러졌다.',brk:[2,4],img:'img/dc0400.webp',pics:[
  {at:0,img:"img/dc0400.webp",alt:"차갑고 무거운 비와 우박 속, 케르베로스 목구멍에 흙을 던지는 베르길리우스",f:[0.5,0.5],w:1280,h:853,fx:"rain",amb:"rain"},
  {at:1,img:"img/dc0401.webp",alt:"스틱스 늪 건너 붉은 첨탑의 디스 성, 성문 위의 쫓겨난 천사들과 문이 닫혀 돌아오는 베르길리우스",f:[0.5,0.5],w:1280,h:853,s:[[0.34,0.8]],tr:"slide"},
  {at:3,img:"img/dc0403.webp",alt:"탑 위의 세 복수의 여신, 늪을 건너와 성문을 여는 하늘의 사자를 지켜보는 베르길리우스와 단테",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:4,img:"img/dc0404.webp",alt:"불길이 흩어진 무덤의 들판, 열린 관에서 가슴을 펴고 일어선 파리나타",f:[0.5,0.5],w:1280,h:853,fx:"embers:50,60",amb:"fire"},
  {at:5,img:"img/dc0405.webp",alt:"같은 무덤 위로 턱까지 일어나 아들을 묻는 다른 그림자와, 꼿꼿이 선 파리나타",f:[0.5,0.5],w:1280,h:853,s:[[0.69,0.43]],fx:"embers:50,60",amb:"fire"}],
 p:[
 '정신이 돌아오니 셋째 원이었다. ⟦영원하고 저주받은, 차갑고 무거운 비|de la piova etterna, maladetta, fredda e greve⟧가 우박과 눈과 섞여 내렸다. 머리 셋 달린 개 케르베로스가 짖어 대자 베르길리우스는 흙을 두 주먹 가득 쥐어 그 목구멍에 던졌다. 탐식의 죄로 진창에 누운 영혼 하나가 일어나 자기를 알아보겠느냐고 물었다. ⟦“너희 시민들은 나를 차코라 불렀지.”|Voi cittadini mi chiamaste Ciacco⟧ 피렌체 사람이었다. 단테가 두 패로 갈라진 고향의 앞날과 불화의 까닭을 묻자, 그는 피를 부를 싸움을 예언하고 까닭을 이렇게 말했다. ⟦교만, 질투, 탐욕. 이 세 불씨가 사람들 마음에 불을 질렀다.|superbia, invidia e avarizia sono le tre faville c’hanno i cuori accesi⟧',
 '재물을 움켜쥐거나 헤프게 쓴 이들이 무거운 짐을 굴리며 서로 부딪치는 넷째 원을 지나, 두 사람은 분노한 이들이 진흙 속에서 서로를 물어뜯는 스틱스 늪을 배로 건넜다. 늪 건너편에는 지옥 깊은 곳을 두르는 디스의 성이 있었다.',
 '성문 위에는 ⟦하늘에서 비처럼 떨어진 천도 넘는 자들|più di mille in su le porte da ciel piovuti⟧, 곧 하늘에서 쫓겨난 천사들이 성난 목소리로 외쳤다. ⟦“죽지도 않고 죽은 자들의 나라를 지나가는 이자는 누구냐?”|Chi è costui che sanza morte va per lo regno de la morta gente?⟧ 그자는 혼자 왔던 길로 돌아가라고. ⟦독자여, 생각해 보라. 내가 얼마나 낙심했는지.|Pensa, lettor, se io mi sconfortai⟧ 베르길리우스는 혼자 가서 말을 걸었지만, 그들은 그의 가슴 앞에서 문을 닫아 버렸다. 그는 ⟦눈을 땅에 박고 눈썹에서 자신감을 모두 잃은 채|Li occhi a la terra e le ciglia avea rase d’ogne baldanza⟧ 느린 걸음으로 돌아와 한숨 섞어 말했다. ⟦“누가 내게 고통의 집들을 막는가!”|«Chi m’ha negate le dolenti case!»⟧',
 '탑 꼭대기에 피에 물든 세 복수의 여신이 나타나 메두사를 불러 이 사람을 돌로 만들자고 외쳤다. 베르길리우스는 단테를 돌려세우고 그의 손 위에 제 손을 겹쳐 눈을 가렸다. 그때 숲을 쓰러뜨리는 돌풍 같은 소리가 늪을 건너왔다. 뱀 앞의 개구리 떼처럼 천 넘는 영혼이 흩어지는 가운데, 한 사람이 ⟦발도 적시지 않고 스틱스를 건너고 있었다.|passava Stige con le piante asciutte.⟧ 하늘에서 보낸 이였다. 그는 문 앞에 와서 ⟦작은 막대로|con una verghetta⟧ 문을 열었다. 아무것도 그를 막지 못했다.',
 '성안은 끝없는 무덤의 들판이었다. 무덤들 사이에 흩어진 불길이 관을 달구었고, 뚜껑이 열린 관 속에서 이단자들이 신음했다. 한 무덤에서 소리가 났다. 단테의 말투에서 고향을 알아본 목소리였다. 피렌체의 옛 우두머리 파리나타가 일어서 있었다. ⟪⟦그는 가슴과 이마를 꼿꼿이 세우고 있었다. 마치 지옥을 크게 업신여기는 듯이.|ed el s’ergea col petto e con la fronte com’ avesse l’inferno a gran dispitto.⟧⟫ 그는 단테를 잠시 보더니 업신여기듯 물었다. ⟦“네 조상은 누구였느냐?”|«Chi fuor li maggior tui?»⟧ 단테의 집안은 그의 원수였고, 그는 그들을 두 번이나 도시에서 쫓아냈다. 단테가 맞받았다. 그들은 두 번 다 돌아왔다고, ⟦“그러나 당신네는 그 기술을 잘 배우지 못했지요.”|ma i vostri non appreser ben quell’ arte⟧',
 '그때 열린 무덤 위로 그의 곁에서 다른 그림자가 턱까지 몸을 일으켰다. 단테의 벗 귀도의 아버지였다. 그는 울며 아들이 왜 함께 오지 않았는지 물었다. 단테가 저기서 기다리는 이가 자기를 이끄는데 귀도는 어쩌면 그를 “업신여겼었다”고 지난 일처럼 말하자 그가 벌떡 일어났다. ⟦“‘했었다’고 했느냐? 그 애는 아직 살아 있지 않으냐? 달콤한 빛이 그 눈을 비추지 않느냐?”|dicesti “elli ebbe”? non viv’ elli ancora? non fiere li occhi suoi lo dolce lume?⟧ 단테가 머뭇거리자 그는 뒤로 쓰러져 다시 나오지 않았다.',
 '파리나타는 얼굴빛 하나 바꾸지 않고 하던 말을 이었다. 쫓겨났다가 돌아오는 그 기술이 얼마나 어려운지 단테도 곧 알게 되리라는 것이었다. ⟪!⟦그러나 여기를 다스리는 여인의 얼굴이 쉰 번 다시 밝혀지기 전에, 너도 그 기술이 얼마나 무거운지 알게 되리라.|Ma non cinquanta volte fia raccesa la faccia de la donna che qui regge, che tu saprai quanto quell’ arte pesa.⟧⟫ 지옥의 영혼들은 먼 앞날은 보지만, 지금 일어나는 일은 알지 못한다고 그가 말했다. 단테는 귀도가 살아 있다고 그 아버지에게 꼭 전해 달라고 했다. 돌아가는 길에 베르길리우스는 이 말을 기억해 두라고 일렀다. 모든 것을 보는 아름다운 눈 앞에 서면 ⟦그녀에게서 네 삶의 여정을 알게 되리라|da lei saprai di tua vita il vïaggio⟧고.'
 ],
 q:{ko:'일이 가까워지거나 지금 벌어지면 우리 지성은 아무 소용이 없다. 누가 전해 주지 않으면 너희 인간 세상의 사정을 우리는 하나도 모른다.',it:'Quando s’appressano o son, tutto è vano nostro intelletto; e s’altri non ci apporta, nulla sapem di vostro stato umano.',who:'지옥편 제10곡 · 파리나타의 말'},qAt:6,
 note:'파리나타는 불타는 무덤 속에서도 고향의 당파 싸움 이야기부터 꺼낸다. 바로 곁의 아버지는 아들의 안부를 묻다가 ‘했었다’는 한마디에 무너진다. 자존심과 걱정이 같은 들판에 나란히 누워 있다. 그리고 둘 다 먼 앞날은 보면서 지금 일어나는 일은 모른다. 내가 오래 붙들고 있는 싸움은 지금 여기의 일일까?'},

{t:'자살자의 숲',sub:'지옥편 제11~13곡에서',when:'디스 성안 · 낭떠러지 끝',prev:'단테는 차가운 비의 원과 스틱스 늪을 지났다. 하늘의 사자가 닫힌 디스의 성문을 열었고, 불타는 무덤 속의 피렌체 사람 파리나타가 단테가 머지않아 겪을 고난을 넌지시 일러 주었다.',brk:[2],img:'img/dc0500.webp',pics:[
  {at:0,img:"img/dc0500.webp",alt:"큰 무덤 뚜껑 뒤에 앉아 남은 지옥의 짜임을 들려주는 베르길리우스",f:[0.5,0.5],w:1280,h:853,s:[[0.12,0.45]]},
  {at:2,img:"img/dc0502.webp",alt:"벼랑 아래 피가 끓는 강과 활을 든 켄타우로스들",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:3,img:"img/dc0503.webp",alt:"뒤틀린 가시나무 숲에서 잔가지를 꺾고 놀라 물러서는 단테, 가지 위의 하르피이아",f:[0.5,0.5],w:1280,h:853,s:[[0.41,0.12]],tr:"push"},
  {at:5,img:"img/dc0505.webp",alt:"잎을 뜯어 먹는 하르피이아들과 신음하는 가시나무 숲",f:[0.5,0.5],w:1280,h:853},
  {at:6,img:"img/dc0506.webp",alt:"흩어진 잎을 모아 작은 덤불 발치에 돌려주는 단테",f:[0.5,0.5],w:1280,h:853,tr:"slide"}],
 p:[
 '깊은 바닥에서 올라오는 악취가 지독해서 두 사람은 큰 무덤 뒤에 잠시 머물렀다. 시간을 헛되이 보내지 않으려고 베르길리우스는 남은 지옥의 생김새를 들려주었다. ⟦하늘이 미워하는 모든 악의는 해침을 목적으로 하고, 그런 목적은 모두 힘이나 속임수로 남을 괴롭힌다.|D’ogne malizia, ch’odio in cielo acquista, ingiuria è ’l fine, ed ogne fin cotale o con forza o con frode altrui contrista.⟧ ⟦그러나 속임수는 인간에게만 있는 악이라 하느님의 마음을 더 상하게 한다. 그래서 속인 자들이 더 아래에 있다.|Ma perché frode è de l’uom proprio male, più spiace a Dio; e però stan di sotto li frodolenti⟧',
 '그러니 일곱째 원은 폭력의 원이다. 이웃에게, 자기 자신에게, 하느님에게 힘을 쓴 자들이 세 둘레에 나뉘어 있다. 여덟째 원에는 자기를 믿지 않는 이를 속인 자들이, 맨 밑의 가장 작은 아홉째 원에는 자기를 믿은 이를 배반한 자들이 있다. 성벽 바깥의 위쪽 원들, 곧 육욕과 탐식과 탐욕과 분노의 원은 욕망을 다스리지 못한 죄라 하느님을 덜 거스른다고 했다. 지옥은 내려갈수록 무거워진다.',
 '벼랑 끝에서는 크레타의 수치, 반은 소이고 반은 사람인 미노타우로스가 분에 겨워 제 몸을 물어뜯고 있었다. 그 틈에 내려가자 피가 끓는 강이 보였다. ⟦오, 눈먼 탐욕이여, 미친 분노여. 짧은 삶에서는 우리를 그토록 몰아대고|Oh cieca cupidigia e ira folle, che sì ci sproni ne la vita corta⟧, 영원한 삶에서는 이렇게 끓는 피에 잠기게 하는구나. 그 강에 이웃을 해친 폭군과 살인자들이 잠겨 있었다. 활을 든 켄타우로스들이 강가를 달리며 지켰고, 그중 하나가 두 사람을 얕은 여울까지 안내했다. 강을 건너자 길 없는 숲이 나왔다. ⟦푸른 잎이 아니라 거무스름한 잎, 곧은 가지가 아니라 마디지고 뒤틀린 가지, 열매는 없고 독 묻은 가시뿐.|Non fronda verde, ma di color fosco; non rami schietti, ma nodosi e ’nvolti; non pomi v’eran, ma stecchi con tòsco.⟧ 사람 얼굴을 한 새 하르피이아들이 그 위에 둥지를 틀고 울었다. 사방에서 신음이 들리는데 아무도 보이지 않았다. 베르길리우스가 가지 하나를 꺾어 보라고 했다.',
 '단테가 큰 가시나무에서 잔가지 하나를 꺾자 ⟦그 둥치가 외쳤다. “왜 나를 꺾느냐?”|e ’l tronco suo gridò: «Perché mi schiante?»⟧ 꺾인 자리가 검붉은 피로 물들더니 다시 말했다. ⟪⟦“우리는 사람이었다. 이제는 덤불이 되었다.”|Uomini fummo, e or siam fatti sterpi⟧⟫ 단테는 가지 끝을 떨어뜨리고 겁에 질려 서 있었다.',
 '나무는 황제 페데리코의 마음을 여닫는 두 열쇠를 쥐었던 사람이었다. 그는 그 영광스러운 직무에 충성을 다하느라 잠도 맥박도 잃었다고 했다. 궁정의 악덕인 시기가 모두의 마음에 불을 질렀고, 그 불이 황제에게까지 옮겨붙어 기쁜 영예가 슬픈 애도로 바뀌었다. ⟦내 마음은 울분에 차서, 죽음으로 업신여김을 피하리라 믿고, 의로운 나를 나 자신에게 불의하게 만들었다.|L’animo mio, per disdegnoso gusto, credendo col morir fuggir disdegno, ingiusto fece me contra me giusto.⟧ 그는 이 나무의 새 뿌리를 걸고, 주인에게 한 번도 신의를 저버린 적이 없다고 맹세했다. 세상에 돌아가면 시기에 맞아 쓰러진 자기 이름을 일으켜 달라고 했다.',
 '단테는 연민이 가슴을 조여 더 묻지 못했고, 베르길리우스가 대신 물었다. 영혼이 어떻게 이 옹이 속에 묶이는가. 나무가 답했다. 스스로 몸을 떠난 영혼은 미노스가 일곱째 원으로 보낸다. ⟦숲에 떨어지되 고른 자리가 없다. 운명이 내던진 곳, 거기서 밀알처럼 싹이 튼다.|Cade in la selva, e non l’è parte scelta; ma là dove fortuna la balestra, quivi germoglia come gran di spelta.⟧ 하르피이아들이 그 잎을 뜯어 먹어 고통을 주고, 그 상처가 고통의 창이 된다. 마지막 날에도 그들은 몸을 다시 입지 못한다. ⟪⟦스스로 버린 것을 다시 가지는 것은 옳지 않기 때문이다.|ché non è giusto aver ciò ch’om si toglie.⟧⟫',
 '숲의 작은 덤불 하나는 피렌체 사람이었다. 검은 암캐 떼에 쫓기던 벌거벗은 영혼 하나가 그 덤불 뒤에 숨었고, 개들이 그를 갈기갈기 찢는 바람에 덤불의 잎도 찢겨 흩어졌다. 그는 떨어진 잎을 제 발치에 모아 달라고 부탁했다. ⟦고향을 향한 사랑이 나를 붙들어, 나는 흩어진 잎을 모았다.|Poi che la carità del natio loco mi strinse, raunai le fronde sparte⟧ 그리고 이미 목소리가 희미해진 그에게 돌려주었다.'
 ],
 q:{ko:'한쪽 끝이 타는 생나무 장작이 다른 끝에서 신음하며 빠져나가는 바람에 피식거리듯, 부러진 가지에서는 말과 피가 함께 흘러나왔다.',it:'Come d’un stizzo verde ch’arso sia da l’un de’ capi, che da l’altro geme e cigola per vento che va via, sì de la scheggia rotta usciva insieme parole e sangue',who:'지옥편 제13곡'},qAt:4,
 note:'이 숲에서 단테가 한 일은 많지 않다. 가지를 꺾었다가 피가 흐르자 손을 놓았고, 연민에 목이 메어 질문을 스승에게 넘겼고, 떠나기 전 흩어진 잎을 주워 덤불 발치에 돌려주었다. 무너진 사람의 말을 나는 끝까지 들어 본 적이 있나? 마음이 힘들 때는 109에 전화할 수 있다.'},

{t:'마지막 항해',sub:'지옥편 제14~26곡에서',when:'지옥 제7원 · 불비 내리는 모래밭',prev:'디스 성안에서 베르길리우스는 지옥의 짜임을 들려주었다. 단테는 피의 강을 건너, 스스로 목숨을 끊은 이들이 가시나무가 된 숲을 지났다.',brk:[3],img:'img/dc0600.webp',pics:[
  {at:0,img:"img/dc0600.webp",alt:"불꽃 조각이 눈처럼 내리는 모래밭과 낭떠러지에서 떠오른 괴물 게리온",f:[0.5,0.5],w:1280,h:853,fx:"embers:50,40",amb:"fire"},
  {at:1,img:"img/dc0601.webp",alt:"게리온의 등에 탄 단테와 그를 감싸 안은 베르길리우스, 어두운 허공을 돌며 내려감",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:2,img:"img/dc0602.webp",alt:"쇳빛 돌의 열 겹 구렁 말레볼제와 그 위를 건너는 돌다리",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:3,img:"img/dc0603.webp",alt:"반딧불처럼 불꽃이 가득한 여덟째 구렁, 끝이 둘로 갈라진 불꽃",f:[0.5,0.5],w:1280,h:853,fx:"embers:50,70",amb:"fire"},
  {at:4,img:"img/dc0604.webp",alt:"좁은 해협을 지나 넓은 바다로 나아가는 한 척의 배와 늙은 동료들",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:5,img:"img/dc0605.webp",alt:"멀리 나타난 높은 산과 배를 삼키는 회오리",f:[0.5,0.5],w:1280,h:853,tr:"push"}],
 p:[
 '숲 너머는 풀 한 포기 없는 모래밭이었다. 벌거벗은 영혼 무리 위로 ⟦바람 없는 알프스에 눈이 내리듯, 넓은 불꽃 조각들이 천천히 떨어졌다.|piovean di foco dilatate falde, come di neve in alpe sanza vento.⟧ 모래밭 끝, 아래가 보이지 않는 낭떠러지에서 베르길리우스가 괴물 하나를 불러올렸다. 속임수의 더러운 형상, 게리온이었다. ⟦그 얼굴은 의로운 사람의 얼굴이었다.|La faccia sua era faccia d’uom giusto⟧ 겉가죽은 그토록 너그러워 보였지만 나머지 몸은 뱀이었고, 꼬리 끝에는 전갈 같은 독침이 있었다.',
 '베르길리우스가 먼저 그 등에 올라 단테를 앞에 태우고 두 팔로 감싸 안았다. 하늘에서 고삐를 놓친 파에톤도, 밀랍이 녹아 깃털이 빠지던 이카로스도 그보다 무섭지는 않았으리라. ⟦사방이 허공이었고, 짐승 말고는 아무것도 보이지 않았다.|ne l’aere d’ogne parte, e vidi spenta ogne veduta fuor che de la fera.⟧ ⟦그것은 천천히, 천천히 헤엄쳐 가며 돌고 내려갔다.|Ella sen va notando lenta lenta; rota e discende⟧ 바닥에 두 사람을 내려놓자 게리온은 활시위를 떠난 화살처럼 사라졌다.',
 '⟦지옥에 말레볼제라 불리는 곳이 있다. 온통 쇳빛 돌로 된.|Luogo è in inferno detto Malebolge, tutto di pietra di color ferrigno⟧ 성을 둘러싼 해자처럼 열 겹의 구렁이 패어 있고, 그 위로 돌다리가 걸쳐 있었다. 두 사람은 대개 돌다리 위에서 내려다보며 건너갔다. 아첨꾼은 오물에 잠겨 있고, 성직을 사고판 자들은 구멍에 거꾸로 박혀 발바닥이 타고, 위선자들은 겉에 금을 입힌 납 외투를 걸치고 걸었고, 도둑들은 뱀에 감겨 있었다.',
 '여덟째 구렁은 반딧불이 가득한 여름 골짜기처럼 불꽃으로 빛났다. 불꽃마다 죄인 하나를 삼켜 감추고 있었다. 끝이 둘로 갈라진 불꽃 속에는 오디세우스와 디오메데스가 함께 있었다. 트로이를 무너뜨린 목마의 꾀를 비롯해, 남을 속인 계책 때문이었다. 그리스 사람이니 네 말을 꺼릴지도 모른다며 베르길리우스가 대신 말을 걸었다. ⟦옛 불꽃의 더 큰 뿔이|Lo maggior corno de la fiamma antica⟧ 바람에 시달리듯 흔들리다가, 혀처럼 끝을 놀리며 말하기 시작했다.',
 '키르케 곁을 떠난 뒤였다. 그녀는 그를 한 해 넘게 붙잡아 두었다. ⟦아들을 향한 다정함도, 늙은 아버지를 향한 효심도, 페넬로페를 기쁘게 해야 할 마땅한 사랑도, 세상을 겪어 알고 싶은 내 안의 열망을 이기지 못했다.|né dolcezza di figlio, né la pieta del vecchio padre, né ’l debito amore lo qual dovea Penelopè far lieta, vincer potero dentro a me l’ardore ch’i’ ebbi a divenir del mondo esperto⟧ 그는 배 한 척과 끝까지 곁을 지킨 몇 안 되는 동료를 데리고 넓은 바다로 나섰다. 사람이 더 나아가지 못하게 헤라클레스가 표시를 세운 좁은 해협에 닿았을 때, 그들은 모두 늙고 굼떴다. 그가 짧게 말했다.',
 '⟪⟦“그대들이 어디서 났는지 생각하라. 그대들은 짐승처럼 살려고 태어나지 않았다. 덕과 앎을 따르려고 태어났다.”|Considerate la vostra semenza: fatti non foste a viver come bruti, ma per seguir virtute e canoscenza⟧⟫ 동료들은 더는 붙잡을 수 없을 만큼 들떴다. ⟦우리는 노를 날개 삼아 미친 비행을 했다.|de’ remi facemmo ali al folle volo⟧ 달이 다섯 번 차고 기운 뒤, 멀어서 거무스름한 산 하나가 나타났다. ⟦내가 본 어느 산보다 높아 보였다.|parvemi alta tanto quanto veduta non avëa alcuna.⟧ 기쁨은 금세 울음으로 바뀌었다. 그 새 땅에서 회오리가 일어 배를 세 번 돌리더니, 네 번째에는 고물을 들어 올리고 뱃머리를 끌어내렸다. ⟪!⟦다른 이의 뜻대로, 마침내 바다가 우리 위로 닫혔다.|com’ altrui piacque, infin che ’l mar fu sovra noi richiuso⟧⟫'
 ],
 q:{ko:'형제들이여, 십만 가지 위험을 넘어 서쪽 끝에 이른 그대들이여, 우리 감각에 남은 이 짧은 깨어 있음에게, 해를 따라가 사람 없는 세계를 겪는 일을 거절하지 말라.',it:'O frati … che per cento milia perigli siete giunti a l’occidente, a questa tanto picciola vigilia d’i nostri sensi ch’è del rimanente non vogliate negar l’esperïenza, di retro al sol, del mondo sanza gente.',who:'지옥편 제26곡 · 오디세우스의 말'},qAt:5,
 note:'오디세우스는 가족도 의무도 뒤로하고 ‘덕과 앎’을 좇아 아무도 가지 않은 바다로 나갔다. 단테는 그 연설에 가장 빛나는 문장을 주고도 그를 속인 자들의 구렁에 두었다. 알고 싶은 마음은 사람을 사람답게 하지만 노를 날개로 바꾸게도 한다. 지금 나를 바다로 내모는 열망은 무엇일까?'},

{t:'얼음 호수, 그리고 별',sub:'지옥편 제32~34곡에서',when:'지옥 맨 밑 · 얼어붙은 호수',prev:'단테는 괴물 게리온의 등을 타고 속인 자들의 열 겹 구렁으로 내려갔다. 불꽃 속의 오디세우스가 덕과 앎을 좇아 떠난 마지막 항해와 난파를 들려주었다.',brk:[4],img:'img/dc0700.webp',pics:[
  {at:0,img:"img/dc0700.webp",alt:"거인 안타이오스가 손에 쥔 두 사람을 지옥 밑바닥에 내려놓음",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:1,img:"img/dc0701.webp",alt:"유리처럼 언 호수에 머리만 내민 영혼들 사이를 조심스레 걷는 베르길리우스와 단테",f:[0.5,0.5],w:1280,h:853,fx:"snow"},
  {at:2,img:"img/dc0702.webp",alt:"얼음에 가슴까지 갇힌 채 고개를 들어 이야기를 시작하는 우골리노",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:3,img:"img/dc0703.webp",alt:"탑 안 좁은 틈으로 드는 빛 속, 말없이 아이들을 바라보는 아버지(회상)",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:4,img:"img/dc0704.webp",alt:"가슴까지 얼음에 묻힌 세 얼굴의 루시퍼와 박쥐 날개, 얼음 속에 비치는 영혼들",f:[0.5,0.5],w:1280,h:853,fx:"snow"},
  {at:5,img:"img/dc0705.webp",alt:"둥근 틈으로 나와 별 하늘을 다시 보는 단테와 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark",fx:"stars"}],
 p:[
 '구렁들 끝의 우물에 서 있던 거인 안타이오스가 두 사람을 손에 쥐어 ⟦루시퍼와 유다를 삼키는 바닥|al fondo che divora Lucifero con Giuda⟧에 가볍게 내려놓았다. 단테는 여기서 붓을 멈칫한다. ⟦우주의 바닥을 그려 내는 일은 장난삼아 할 일이 아니고, 엄마 아빠를 부르는 혀로 할 일도 아니다.|ché non è impresa da pigliare a gabbo discriver fondo a tutto l’universo, né da lingua che chiami mamma o babbo.⟧',
 '발아래는 ⟦얼어서 물이 아니라 유리처럼 보이는 호수|un lago che per gelo avea di vetro e non d’acqua sembiante⟧였다. 지옥의 마지막 아홉째 원, 자기를 믿은 이를 배반한 자들이 얼음에 갇혀 황새가 부리를 딱딱거리듯 이를 부딪쳤다. 한 구멍에 둘이 얼어, 한 머리가 다른 머리의 모자처럼 얹혀 있었다. ⟦굶주린 사람이 빵을 먹듯|e come ’l pan per fame si manduca⟧ 위의 자가 아래 자의 뒤통수를 물어뜯고 있었다.',
 '⟦그 죄인은 사나운 식사에서 입을 들었다.|La bocca sollevò dal fiero pasto quel peccator⟧ 망가뜨린 머리의 머리카락에 입을 닦고 그가 말했다. 나는 우골리노 백작이고 이자는 대주교 루제리다. 이자를 믿었다가 붙잡혀 죽은 것은 모두가 안다. 그러나 그 죽음이 얼마나 잔인했는지는 모를 것이다. 그는 어린 자식들과 함께 탑에 갇혀 있었다. 좁은 틈으로 달이 여러 번 바뀌는 것을 본 뒤, 앞날을 찢어 보이는 나쁜 꿈을 꾸었다. 새벽에 깨니 잠든 아이들이 빵을 달라며 울고 있었다.',
 '음식이 올 시간이었다. ⟦그때 그 끔찍한 탑 아래 문에 못 박는 소리가 들렸다.|e io senti’ chiavar l’uscio di sotto a l’orribile torre⟧ 그는 아무 말 없이 아이들의 얼굴을 보았다. ⟦나는 울지 않았다. 속이 그만큼 돌이 되어 있었다. 아이들이 울었다.|Io non piangëa, sì dentro impetrai: piangevan elli⟧ 이튿날 네 얼굴에서 제 모습을 보고 그는 괴로워 두 손을 깨물었다. 아이들은 아버지가 배가 고파 그러는 줄 알고 일어섰다. ⟦“아버지, 저희를 드시면 저희가 덜 아플 거예요. 이 가엾은 살을 입혀 주신 분이 아버지이시니, 벗겨 가세요.”|Padre, assai ci fia men doglia se tu mangi di noi: tu ne vestisti queste misere carni, e tu le spoglia⟧ 넷째 날 아들 가도가 발치에 쓰러져 왜 도와주지 않느냐고 묻고는 죽었다. 다섯째 날과 여섯째 날 사이에 나머지 셋도 하나씩 쓰러졌다. 이미 눈이 먼 그는 이틀 동안 아이들을 더듬으며 이름을 불렀다. ⟪!⟦그다음엔 슬픔보다 굶주림이 더 힘이 셌다.|Poscia, più che ’l dolor, poté ’l digiuno⟧⟫ 말을 마친 그는 눈을 흘기며 그 가엾은 해골을 개처럼 다시 물었다.',
 '안개 너머 바람에 도는 풍차 같은 것이 보였다. 더 다가가니 영혼들이 얼음 속에 통째로 묻혀 ⟦유리 속 지푸라기처럼 비쳐 보였다.|e trasparien come festuca in vetro.⟧ 베르길리우스가 비켜서며 말했다. ⟦“보아라, 디스다.”|«Ecco Dite»⟧ 한때 아름다운 모습을 지녔던 천사, 루시퍼였다. ⟦나는 죽지도 않았고 살아 있지도 않았다.|Io non mori’ e non rimasi vivo⟧ 고통의 왕국의 황제는 가슴 아래를 얼음에 묻고 있었다. 머리에 얼굴이 셋이었고, 얼굴마다 아래로 박쥐 같은 날개가 두 개씩 돋아 쉬지 않고 퍼덕였다. 거기서 세 줄기 바람이 일어 ⟦코키토스 전체가 얼어붙었다.|quindi Cocito tutto s’aggelava.⟧ 여섯 눈으로 울면서, 세 입으로 각각 죄인 하나씩을 씹고 있었다. 스승을 판 유다, 카이사르를 죽인 브루투스와 카시우스였다.',
 '단테는 베르길리우스의 목에 매달렸다. 베르길리우스는 날개가 벌어진 틈을 타 루시퍼의 털을 붙잡고 내려가다, 허벅지가 꺾이는 곳에서 숨을 헐떡이며 머리와 발을 뒤집어 거꾸로 올라가기 시작했다. 땅의 한가운데를 지난 것이다. 바위틈의 작은 시냇물 소리를 따라 숨은 길로 들어선 두 사람은 ⟦쉴 생각도 없이 올라갔다. 그가 먼저, 내가 뒤에.|e sanza cura aver d’alcun riposo, salimmo sù, el primo e io secondo⟧ 이윽고 둥근 틈으로 하늘이 품은 아름다운 것들이 보였다. ⟪⟦그리고 거기서 우리는 나왔다. 다시 별들을 보려고.|E quindi uscimmo a riveder le stelle.⟧⟫'
 ],
 q:{ko:'그가 지금 추한 만큼 한때 아름다웠고, 그런데도 자기를 지은 이에게 눈썹을 치켜들었다면, 모든 슬픔이 그에게서 나오는 것도 마땅하다.',it:'S’el fu sì bel com’ elli è ora brutto, e contra ’l suo fattore alzò le ciglia, ben dee da lui procedere ogne lutto.',who:'지옥편 제34곡'},qAt:5,
 note:'지옥의 바닥은 불이 아니라 얼음이다. 루시퍼가 날개를 퍼덕일수록 바람이 일어 호수가 언다. 그 몸짓이 제 감옥을 더 단단하게 만드는 셈이다. 단테는 가장 무서운 것을 피하지 않고 그 몸을 타고 내려간 끝에 위로 올라왔다. 나는 어떤 바람으로 내 호수를 얼리고 있을까?'},

{t:'바닷가의 새벽',sub:'연옥편 제1~3곡에서',when:'새벽 · 연옥산 아래 바닷가',prev:'얼음 호수 밑바닥에서 단테는 배반자들과 세 얼굴의 루시퍼를 보았다. 베르길리우스의 목에 매달려 루시퍼의 털을 타고 땅의 한가운데를 지나 좁은 길을 올라, 마침내 다시 별을 보았다.',brk:[4],img:'img/dc0800.webp',pics:[
  {at:0,img:"img/dc0800.webp",alt:"새벽 바다 위의 연옥산 섬과 동녘의 금성, 남쪽 하늘의 네 별",f:[0.5,0.5],w:1280,h:853,s:[[0.7,0.3]],tr:"dark",fx:"stars"},
  {at:2,img:"img/dc0802.webp",alt:"네 별빛을 받은 흰 수염의 노인 카토와 무릎 꿇은 단테",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:3,img:"img/dc0803.webp",alt:"이슬 젖은 풀에 손을 적셔 단테의 얼굴을 씻기는 베르길리우스, 바닷가의 갈대",f:[0.5,0.5],w:1280,h:853},
  {at:4,img:"img/dc0804.webp",alt:"흰 날개의 천사가 모는 배로 온 영혼들, 단테를 안으려는 카셀라",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:5,img:"img/dc0805.webp",alt:"바닷가에서 노래하는 카셀라와 넋을 놓고 듣는 영혼들, 외치며 다가오는 노인 카토",f:[0.5,0.5],w:1280,h:853},
  {at:6,img:"img/dc0806.webp",alt:"산기슭에서 가슴의 상처를 보여 주는 금발의 영혼 만프레디",f:[0.5,0.5],w:1280,h:853,tr:"push"}],
 p:[
 '⟪⟦더 나은 물을 달리려고 내 재주의 작은 배가 이제 돛을 올린다. 그토록 잔혹한 바다를 뒤에 남기고.|Per correr miglior acque alza le vele omai la navicella del mio ingegno, che lascia dietro a sé mar sì crudele⟧⟫ 이제 단테가 노래할 곳은 ⟦인간의 영혼이 스스로를 씻어 하늘에 오를 만해지는 둘째 왕국|quel secondo regno dove l’umano spirito si purga e di salire al ciel diventa degno⟧, 연옥이다. 지옥과 반대편 바다 한가운데에 솟은 산이다.',
 '⟦동쪽 사파이어의 고운 빛깔이|Dolce color d’orïental zaffiro⟧ 죽은 공기에 지친 눈을 다시 기쁘게 했다. 사랑을 북돋는 아름다운 별이 동녘 하늘을 온통 웃게 하고 있었다. 오른쪽으로 돌아 남쪽 하늘을 보니 첫 사람들 말고는 아무도 본 적 없는 네 별이 떠 있었다.',
 '가까이에 홀로 선 노인이 있었다. 흰 털이 섞인 긴 수염에, 같은 빛의 머리카락이 가슴까지 두 갈래로 늘어져 있었고, 네 별빛이 그 얼굴을 해처럼 비췄다. 산을 지키는 카토였다. 그는 영원한 감옥에서 도망쳐 온 너희는 누구냐고 물었다. 베르길리우스는 단테를 무릎 꿇리고, 하늘의 여인이 자기를 보냈다고 답했다. ⟪⟦“그는 자유를 찾아가고 있습니다. 그것을 위해 목숨을 버리는 이가 알듯, 자유는 그토록 귀합니다.”|libertà va cercando, ch’è sì cara, come sa chi per lei vita rifiuta.⟧⟫ 카토는 베르길리우스에게 단테의 허리에 매끈한 갈대를 둘러 주고 얼굴을 씻겨 주라고 일렀다.',
 '이슬이 아직 햇볕에 지지 않은 풀밭에서 베르길리우스는 두 손을 펴 풀 위에 가만히 얹었다. 단테가 눈물 젖은 뺨을 내밀자, 그 손이 ⟦지옥이 내게서 감추었던 그 빛깔|quel color che l’inferno mi nascose⟧을 되찾아 주었다. 그들이 닿은 쓸쓸한 기슭은 ⟦그 물을 항해하고서 돌아올 줄 안 사람을 본 적이 없는|che mai non vide navicar sue acque omo, che di tornar sia poscia esperto⟧ 곳이었다. 베르길리우스가 갈대 하나를 뽑자 그 자리에 똑같은 갈대가 곧바로 다시 돋았다.',
 '해가 떠오를 무렵 바다 위로 빛 하나가 빠르게 다가왔다. 천사가 노도 돛도 없이 흰 날개로 모는 가벼운 배였고, 백 명 넘는 영혼이 한목소리로 노래하며 타고 있었다. 기슭에 내린 영혼들 가운데 하나가 단테에게 달려와 끌어안으려 했다. ⟦세 번 그 뒤로 두 손을 감았고, 세 번 빈손으로 내 가슴에 돌아왔다.|tre volte dietro a lei le mani avvinsi, e tante mi tornai con esse al petto.⟧ 그림자가 웃으며 물러섰다. 노래로 단테의 괴로움을 달래 주던 벗, 카셀라였다.',
 '단테가 그 노래를 청하자 카셀라는 단테가 지은 노래 ⟦‘내 마음속에서 내게 말하는 사랑’|Amor che ne la mente mi ragiona⟧을 부르기 시작했다. 그 달콤함은 지금도 그의 안에서 울린다고 한다. 모두가 넋을 놓고 듣는데 노인 카토가 외쳤다. ⟦“이게 무슨 일이냐, 굼뜬 영혼들아!”|«Che è ciò, spiriti lenti?»⟧ 산으로 달려가 하느님을 가리는 허물을 벗으라는 말에, 영혼들은 놀란 비둘기 떼처럼 모이를 두고 흩어졌다.',
 '산기슭에서는 파문당한 채 죽은 이들이 산을 오르지 못하고 기슭 밖에 머물러 있었다. 그 가운데 금발에 눈썹 하나가 상처로 갈라진 영혼이 가슴의 상처를 보이며 자기는 만프레디라고 했다. 두 번 치명상을 입고 쓰러진 그는 울며 하느님께 몸을 맡겼다. ⟪⟦내 죄는 끔찍했지만, 무한한 선은 그토록 큰 팔을 지녀 자기에게 돌아서는 것은 무엇이든 받아들인다.|Orribil furon li peccati miei; ma la bontà infinita ha sì gran braccia, che prende ciò che si rivolge a lei.⟧⟫'
 ],
 q:{ko:'우리는 외딴 들판을 걸어갔다. 잃어버린 길로 돌아가는 사람처럼, 그 길에 닿기까지는 걸음마다 헛걸음 같기만 한.',it:'Noi andavam per lo solingo piano com’ om che torna a la perduta strada, che ’nfino ad essa li pare ire in vano.',who:'연옥편 제1곡'},qAt:3,
 note:'천사의 배에서 막 내린 영혼들과 단테가 맨 먼저 한 일은 바닷가에 모여 단테의 옛 벗 카셀라의 노래를 듣는 것이었다. 카토는 그들을 꾸짖는다. 노래가 나빠서가 아니라 산을 오를 시간에 멈춰 섰기 때문이다. 쉬는 것과 주저앉는 것은 겉으로 비슷하다. 지금 나를 바닷가에 붙잡는 다정한 노래는 무엇일까?'},

{t:'이마의 일곱 글자',sub:'연옥편 제9~17곡에서',when:'밤에서 아침 · 연옥의 문 아래',prev:'연옥산 아래 바닷가에서 단테는 산지기 카토를 만나 얼굴을 씻었다. 천사의 배로 온 영혼들과 옛 벗 카셀라, 끝에 뉘우친 만프레디를 만났다.',brk:[5],img:'img/dc0900.webp',pics:[
  {at:0,img:"img/dc0900.webp",alt:"바위 틈 같은 문과 빛깔이 다른 세 계단, 칼을 든 문지기 천사",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:1,img:"img/dc0901.webp",alt:"칼끝으로 단테의 이마에 일곱 개의 P를 새기는 천사",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:2,img:"img/dc0902.webp",alt:"등에 큰 바위를 지고 무릎을 가슴에 붙인 채 걷는 교만한 이들",f:[0.5,0.5],w:1280,h:853},
  {at:3,img:"img/dc0903.webp",alt:"함께 허리를 숙이고 걸으며 바위 밑의 채식사 오데리시와 말하는 단테",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:4,img:"img/dc0904.webp",alt:"천사의 날개가 이마를 스친 뒤 이마를 더듬으며 계단을 오르는 단테",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:5,img:"img/dc0905.webp",alt:"밤의 넷째 둘레에서 사랑에 대해 들려주는 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark",fx:"stars"}],
 p:[
 '산기슭에서 밤을 맞은 단테는 풀밭에서 잠들었다. 베르길리우스의 말로는, 새벽에 성녀 루치아가 와서 말했다고 한다. ⟦“나는 루치아다. 잠든 이 사람을 내가 데려가게 해 다오.”|I’ son Lucia; lasciatemi pigliar costui che dorme⟧ 그녀가 그를 안고 산 위로 올라, 문이 보이는 곳에 내려놓았다. 깨어 보니 바위가 갈라진 틈 같은 자리에 문 하나가 있었다. 그 아래 세 계단은 빛깔이 달랐다. 첫째는 매끈한 흰 대리석이라 ⟦나는 거기 비친 내 모습을 보았다|ch’io mi specchiai in esso qual io paio⟧. 둘째는 짙고 거칠게 그을린 채 가로세로 갈라진 돌, 셋째는 혈관에서 솟는 피처럼 붉은 반암이었다. 맨 위에 천사가 칼을 들고 앉아 있었다.',
 '단테는 엎드려 ⟦먼저 세 번 가슴을 친 뒤|ma tre volte nel petto pria mi diedi⟧ 문을 열어 달라고 빌었다. ⟦그는 칼끝으로 내 이마에 일곱 개의 P를 새기고 말했다. “안에 들어가면 이 상처들을 씻도록 하라.”|Sette P ne la fronte mi descrisse col punton de la spada, e «Fa che lavi, quando se’ dentro, queste piaghe» disse.⟧ 천사는 베드로에게서 받았다는 금 열쇠와 은 열쇠로 문을 열고 일렀다. ⟦“들어가라. 그러나 일러두니, 뒤를 돌아보는 자는 밖으로 돌아간다.”|Intrate; ma facciovi accorti che di fuor torna chi ’n dietro si guata⟧',
 '첫째 둘레에서 사람 같지 않은 것들이 다가왔다. 교만한 이들이 등에 큰 바위를 지고 오는 것이었다. 시인은 여기서 교만한 그리스도인들을 향해 외친다. ⟦우리가 애벌레임을 모르는가? 천사 같은 나비가 되려고 태어난.|non v’accorgete voi che noi siam vermi nati a formar l’angelica farfalla⟧ 그들은 기둥을 받치는 조각처럼 무릎을 가슴에 붙인 채 걷고 있었다. 가장 참을성 있어 보이는 이조차 울며 말하는 것 같았다. ⟦‘더는 못 하겠다.’|‘Più non posso’⟧',
 '단테도 그들처럼 허리를 숙이고 걸었다. 바위 밑에서 몸을 비튼 하나가 그를 알아보았다. 책에 빛깔을 입히던 채식사 오데리시였다. 그는 지금은 볼로냐의 프랑코가 그린 책장이 더 웃는다고, 영예는 이제 다 그의 것이고 자기 몫은 일부뿐이라고 했다. 살아서는 으뜸이 되고 싶은 마음 때문에 그렇게 너그럽지 못했다. ⟦오, 인간 재능의 헛된 영광이여!|Oh vana gloria de l’umane posse!⟧ 치마부에는 그림에서 으뜸이라 믿었으나 이제는 조토가 이름을 얻었다. ⟪⟦세상의 명성은 한 줄기 바람일 뿐, 이쪽에서 불다가 저쪽에서 불고, 방향이 바뀌면 이름도 바뀐다.|Non è il mondan romore altro ch’un fiato di vento, ch’or vien quinci e or vien quindi, e muta nome perché muta lato.⟧⟫',
 '둘레를 떠날 때 천사가 날개로 단테의 이마를 쳤다. 이어 ‘마음이 가난한 이는 복되다’는 노래가 들렸다. ⟦아, 이 길목들은 지옥의 길목과 얼마나 다른가! 여기서는 노래 속으로 들어가고, 저 아래서는 사나운 울부짖음 속으로 들어갔다.|Ahi quanto son diverse quelle foci da l’infernali! ché quivi per canti s’entra, e là giù per lamenti feroci.⟧ 계단을 오르는데 평지를 걸을 때보다 몸이 가벼웠다. 베르길리우스가 P 하나가 지워졌다고 일러 주었다. 머리에 뭐가 얹힌 줄 모르는 사람이 손으로 더듬어 보듯, ⟪⟦오른손 손가락을 펴 더듬어 보니 열쇠 가진 이가 새긴 글자는 여섯뿐이었다. 그것을 보고 나의 길잡이가 웃었다.|e con le dita de la destra scempie trovai pur sei le lettere che ’ncise quel da le chiavi a me sovra le tempie: a che guardando, il mio duca sorrise.⟧⟫',
 '산은 일곱 둘레로 되어 있었다. 질투한 이들이 쇠줄로 눈꺼풀을 꿰맨 채 서로 기대앉은 둘째 둘레, 분노한 이들이 검은 연기 속을 걷는 셋째 둘레를 지나 넷째 둘레에서 밤을 맞았다. 이 둘레에서 무슨 죄를 씻는지 묻자 베르길리우스는 사랑 이야기부터 꺼냈다. 창조주도 피조물도 사랑 없이 있었던 적은 없다고. ⟪⟦그러니 알 수 있으리라. 사랑은 너희 안에서 모든 덕의 씨앗이고, 벌받아 마땅한 모든 행위의 씨앗이기도 하다는 것을.|Quinci comprender puoi ch’esser convene amor sementa in voi d’ogne virtute e d’ogne operazion che merta pene.⟧⟫ 사랑이 남이 잘못되기를 향하면 교만과 질투와 분노가 되고, 참된 선을 향하되 너무 느리면 게으름이 되고, 다른 좋은 것에 지나치게 매달리면 남은 세 둘레의 죄가 된다고 했다.'
 ],
 q:{ko:'너희의 명성은 풀빛과 같다. 왔다가 가고, 그것을 땅에서 풋풋하게 돋게 한 바로 그 해가 그 빛을 바래게 한다.',it:'La vostra nominanza è color d’erba, che viene e va, e quei la discolora per cui ella esce de la terra acerba',who:'연옥편 제11곡 · 오데리시의 말'},qAt:4,
 note:'오데리시는 다른 채식사의 책장이 더 웃는다고 먼저 인정하고, 살아서는 남보다 앞서려는 마음 때문에 너그럽지 못했다고 고백한다. 명성을 바람에 견주는 말은 흔해도, 등에 바위를 진 사람이 하면 다르게 들린다. 내 이마에 새겨진 글자 가운데 가장 깊은 것은 무엇일까?'},

{t:'불의 벽 너머',sub:'연옥편 제27~33곡에서',when:'해 질 녘 · 연옥 일곱째 둘레의 불길',prev:'연옥의 문에서 천사가 단테의 이마에 죄(peccatum)의 머리글자로 읽는 P 일곱 개를 새겼다. 둘레를 하나 지날 때마다 글자가 하나씩 지워졌고, 단테는 산을 올랐다.',brk:[3],img:'img/dc1000.webp',pics:[
  {at:0,img:"img/dc1000.webp",alt:"마지막 둘레를 막은 불의 벽과 노래하는 천사, 깍지 끼고 머뭇거리는 단테",f:[0.5,0.5],w:1280,h:853,s:[[0.63,0.12]],tr:"dark",fx:"embers:50,55",amb:"fire"},
  {at:2,img:"img/dc1002.webp",alt:"새벽 맨 위 계단에서 단테를 바라보며 마지막 말을 하는 베르길리우스",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:3,img:"img/dc1003.webp",alt:"강 건너 꽃구름 속에 나타난 베아트리체",f:[0.5,0.5],w:1280,h:853,tr:"push",fx:"petals"},
  {at:4,img:"img/dc1004.webp",alt:"왼쪽으로 돌아섰으나 베르길리우스가 사라진 빈자리 앞의 단테, 강 건너의 베아트리체",f:[0.5,0.5],w:1280,h:853,s:[[0.74,0.13]],tr:"slide"},
  {at:6,img:"img/dc1006.webp",alt:"강가의 여인이 단테를 목까지 레테 강물에 담가 건네줌",f:[0.5,0.5],w:1280,h:853,tr:"slide"}],
 p:[
 '마지막 둘레에서 불길이 길을 막았다. 천사가 노래하듯 말했다. ⟦“불이 먼저 물기 전에는 더 갈 수 없다, 거룩한 영혼들이여. 그 속으로 들어가라.”|Più non si va, se pria non morde, anime sante, il foco: intrate in esso⟧ 단테는 깍지 낀 두 손 위로 몸을 내밀고 불을 바라보았다. 언젠가 본 불에 타던 사람들의 몸이 눈앞에 떠올랐다. 베르길리우스가 말했다. ⟦“여기에는 고통은 있어도 죽음은 없다.”|qui può esser tormento, ma non morte⟧ “기억하라, 기억하라!” 게리온의 등 위에서도 지켜 주었는데 하느님께 더 가까운 여기서 무엇을 못 하겠느냐고. 그래도 단테는 꼼짝하지 않았다.',
 '⟪⟦“보아라, 아들아. 베아트리체와 너 사이에 이 벽이 있다.”|Or vedi, figlio: tra Bëatrice e te è questo muro⟧⟫ 그 이름에 단테의 굳은 마음이 풀렸다. 베르길리우스는 고개를 저으며 “이쪽에 그냥 있겠다는 거냐?” 하더니 ⟦사과에 넘어간 아이에게 하듯 웃었다.|indi sorrise come al fanciul si fa ch’è vinto al pome.⟧ 불 속은 ⟦끓는 유리에 몸을 던지면 시원하겠다 싶을 만큼|in un bogliente vetro gittato mi sarei per rinfrescarmi⟧ 뜨거웠다. 베르길리우스는 내내 베아트리체 이야기를 하며 걸었다. “그녀의 눈이 벌써 보이는 것 같구나.”',
 '바위 계단에서 밤을 보내고 새벽에 맨 위 계단에 오르자 베르길리우스가 단테를 똑바로 보며 말했다. ⟦“한때의 불과 영원한 불을 너는 보았다, 아들아. 이제 너는 내 힘으로는 더 내다볼 수 없는 곳에 왔다.”|Il temporal foco e l’etterno veduto hai, figlio; e se’ venuto in parte dov’ io per me più oltre non discerno.⟧ 이제부터는 네 기쁨을 길잡이로 삼으라고 했다. ⟦“네 이마에 비치는 해를 보아라. 이 땅이 저절로 피워 내는 풀과 꽃과 작은 나무들을 보아라.”|Vedi lo sol che ’n fronte ti riluce; vedi l’erbette, i fiori e li arbuscelli che qui la terra sol da sé produce.⟧ 기다리던 아름다운 눈이 오기까지 그 사이를 앉아 있어도 거닐어도 좋다고. ⟦“네 뜻은 자유롭고 곧고 건강하다. 그 뜻대로 하지 않는 것이 잘못이리라. 그러므로 나는 너를 너 자신 위에 왕으로 세우고 관을 씌운다.”|libero, dritto e sano è tuo arbitrio, e fallo fora non fare a suo senno: per ch’io te sovra te corono e mitrio⟧',
 '산꼭대기는 숲이 우거진 지상 낙원이었다. 강 건너편으로 하늘의 행렬이 다가왔고, 천사들이 뿌리는 꽃구름 속에 ⟦흰 너울 위에 올리브 관을 쓰고, 초록 망토 아래 살아 있는 불꽃 빛깔 옷을 입은 여인이 나타났다.|sovra candido vel cinta d’uliva donna m’apparve, sotto verde manto vestita di color di fiamma viva.⟧ 얼굴을 알아보기도 전에 단테의 영혼은 ⟦옛사랑의 큰 힘을 느꼈다.|d’antico amor sentì la gran potenza.⟧ 아직 어린아이였던 그를 꿰뚫었던 바로 그 힘이었다.',
 '단테는 겁먹은 아이가 엄마에게 달려가듯 왼쪽으로 돌아서 베르길리우스에게 말하려 했다. ⟪⟦“떨지 않는 피는 한 방울도 남지 않았습니다. 옛 불꽃의 자국을 알아보겠습니다.”|Men che dramma di sangue m’è rimaso che non tremi: conosco i segni de l’antica fiamma⟧⟫ ⟪!⟦그러나 베르길리우스는 우리를 남겨 두고 떠나 버렸다. 베르길리우스, 가장 다정한 아버지, 내 구원을 위해 내가 나를 맡겼던 베르길리우스는.|Ma Virgilio n’avea lasciati scemi di sé, Virgilio dolcissimo patre, Virgilio a cui per mia salute die’mi⟧⟫',
 '⟦“단테, 베르길리우스가 떠난다고 아직 울지 마라. 아직은 울지 마라. 다른 칼에 울어야 하니.”|«Dante, perché Virgilio se ne vada, non pianger anco, non piangere ancora; ché pianger ti conven per altra spada»⟧ 여인이 너울 너머로 말했다. ⟦“나를 잘 보아라. 나다, 정말 나 베아트리체다.”|Guardaci ben! Ben son, ben son Beatrice.⟧ 그녀는 천사들 앞에서 단테의 지난날을 꾸짖었다. 자신이 살아 있을 때 그는 그 눈을 따라 바른길을 걸었으나, 자신이 세상을 떠나자 그는 자신에게서 돌아서 다른 이에게 자기를 주었다고. 그가 너무 깊이 떨어져, 잃어버린 영혼들을 보여 주는 것 말고는 길이 없었다고. 그래서 자신이 죽은 이들의 문까지 찾아가 울며 부탁했다고.',
 '단테는 겨우 “예”라고 했다. 입 모양을 보아야 알아들을 만한 소리였다. 그러고는 눈물과 한숨이 터졌다. ⟦“눈앞의 것들이 거짓 기쁨으로 내 발길을 돌렸습니다. 당신의 얼굴이 숨겨지자마자.”|Le presenti cose col falso lor piacer volser miei passi, tosto che ’l vostro viso si nascose⟧ 뉘우침에 쓰러졌다 깨어나니, 지상 낙원의 강가에서 꽃을 따며 노래하던 여인이 그를 망각의 강 레테에 목까지 담가 건네주고 있었다. 마지막으로 좋은 기억을 되살리는 에우노에 강물까지 마신 뒤 그가 말한다. ⟦가장 거룩한 물에서 나는 돌아왔다. 새 잎으로 새로워진 어린 나무처럼 다시 지어져, 맑게, 별들에 오를 채비를 하고.|Io ritornai da la santissima onda rifatto sì come piante novelle rinovellate di novella fronda, puro e disposto a salire a le stelle.⟧'
 ],
 q:{ko:'내가 살에서 영으로 올라가, 아름다움과 덕이 더 자랐을 때, 나는 그에게 덜 소중하고 덜 반가운 사람이 되었다.',it:'Quando di carne a spirto era salita, e bellezza e virtù cresciuta m’era, fu’ io a lui men cara e men gradita',who:'연옥편 제30곡 · 베아트리체의 말'},qAt:5,
 note:'베르길리우스는 작별 인사도 없이 떠난다. 마지막 말은 이제 네 뜻대로 하라는 것이었다. 가르치는 사람의 일은 결국 자기가 필요 없어지게 만드는 것이다. 단테는 그 이름을 세 번 되뇌며 울지만, 베아트리체는 아직 울지 말라고 한다. 고맙다는 말을 다 전하지 못한 스승이 내게도 있나?'},

{t:'달의 하늘',sub:'천국편 제1~3곡에서',when:'아침 · 지상 낙원에서 하늘로',prev:'불의 벽을 지나 산꼭대기 지상 낙원에서 베아트리체가 나타나자 베르길리우스가 조용히 떠났다. 단테는 베아트리체를 다시 만나 꾸중을 듣고 울며 고백한 뒤 망각의 강을 건넜다.',brk:[4],img:'img/dc1100.webp',pics:[
  {at:0,img:"img/dc1100.webp",alt:"온 우주를 꿰뚫어 퍼지는 빛, 어느 곳은 더 밝고 어느 곳은 덜 밝게",f:[0.5,0.5],w:1280,h:853},
  {at:1,img:"img/dc1101.webp",alt:"해를 바라보는 베아트리체와 그녀를 바라보는 단테, 떠오르기 시작함",f:[0.5,0.5],w:1280,h:853,s:[[0.45,0.6]],tr:"push"},
  {at:3,img:"img/dc1103.webp",alt:"노래하며 나아가는 큰 배를 따라오는 작은 배들",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:4,img:"img/dc1104.webp",alt:"물에 비친 듯 희미한 얼굴들이 있는 달의 하늘, 미소 짓는 피카르다",f:[0.5,0.5],w:1280,h:853,s:[[0.26,0.52]],tr:"dark"}],
 p:[
 '⟦모든 것을 움직이는 이의 영광이 온 우주를 꿰뚫고, 어느 곳에서는 더, 다른 곳에서는 덜 빛난다.|La gloria di colui che tutto move per l’universo penetra, e risplende in una parte più e meno altrove.⟧ ⟦그 빛을 가장 많이 받는 하늘에 나는 있었고, 거기서 내려온 이가 다시 말할 줄도 말할 수도 없는 것들을 보았다.|Nel ciel che più de la sua luce prende fu’ io, e vidi cose che ridire né sa né può chi di là sù discende⟧ 그래도 마음속에 보물처럼 간직한 만큼은 노래하겠다고 단테는 말한다.',
 '지상 낙원의 아침, 베아트리체가 왼쪽으로 돌아서서 해를 바라보았다. ⟦독수리도 그토록 해를 똑바로 본 적은 없다.|aguglia sì non li s’affisse unquanco.⟧ 그녀를 따라 해를 보던 단테는 하늘에 해가 하나 더 뜬 듯 낮에 낮이 더해지는 것을 보았다. 이윽고 그는 그녀의 눈을 바라보았고, 그 눈을 보는 사이 안에서부터 바뀌었다. ⟦인간을 넘어서는 일을 말로 나타낼 수는 없다.|Trasumanar significar per verba non si poria⟧',
 '처음 듣는 소리와 큰 빛에 놀란 단테에게 베아트리체가 묻기도 전에 답했다. ⟦“너는 네가 믿듯 땅 위에 있지 않다. 제자리를 떠나 달아나는 번개도, 제자리로 돌아가는 너만큼 빠르게 달리지는 않았다.”|Tu non se’ in terra, sì come tu credi; ma folgore, fuggendo il proprio sito, non corse come tu ch’ad esso riedi⟧ 그들은 하늘로 오르고 있었다.',
 '여기서 시인은 우리를 돌아보며 경고한다. ⟪⟦작은 배를 타고, 들어 보고 싶어 노래하며 나아가는 내 배를 따라온 너희여, 너희 기슭으로 돌아가라.|O voi che siete in piccioletta barca, desiderosi d’ascoltar, seguiti dietro al mio legno che cantando varca, tornate a riveder li vostri liti⟧⟫ 넓은 바다에 나서면 그를 놓쳐 길을 잃을지 모른다고. 다만 일찍부터 ‘천사들의 빵’을 바라 고개를 든 몇 안 되는 이는 그 뱃길을 따라와도 좋다고 했다.',
 '첫 하늘은 달이었다. 물에 비친 듯 희미한 얼굴들 가운데 하나가 말하고 싶어 했다. ⟦“나는 세상에서 동정의 수녀였어요.”|I’ fui nel mondo vergine sorella⟧ 피카르다였다. 지키지 못한 서원 때문에 가장 느린 하늘에 있다고 했다. 단테가 더 높은 자리를 바라지 않느냐고 묻자 그녀는 웃으며 답했다. ⟦“형제여, 사랑의 힘이 우리 뜻을 잠잠하게 하여, 가진 것만 바라고 다른 것에 목마르지 않게 합니다.”|Frate, la nostra volontà quïeta virtù di carità, che fa volerne sol quel ch’avemo, e d’altro non ci asseta.⟧',
 '⟪⟦“그분의 뜻 안에 우리의 평화가 있습니다.”|E ’n la sua volontade è nostra pace⟧⟫ ⟦그때 나는 분명히 알았다. 하늘의 어디든 천국이라는 것을.|Chiaro mi fu allor come ogne dove in cielo è paradiso⟧ 피카르다는 이어 제 이야기를 했다. 젊어서 수녀원에 들어가 서원했으나, 선보다 악에 익숙한 사람들이 그녀를 그 다정한 수도원에서 끌어냈다고. ⟦“그 뒤 내 삶이 어떠했는지는 하느님이 아십니다.”|Iddio si sa qual poi mia vita fusi.⟧ 그러고는 ‘아베 마리아’를 부르기 시작했고, 노래하며 ⟦깊은 물속에 무거운 것이 가라앉듯|come per acqua cupa cosa grave⟧ 사라졌다. 단테의 눈은 그녀를 따라갈 수 있는 데까지 따라가다가 베아트리체에게로 돌아갔다.'
 ],
 q:{ko:'우리의 지성은 그리워하던 것에 다가갈수록 깊이 빠져들어, 기억이 그 뒤를 따라가지 못한다.',it:'perché appressando sé al suo disire, nostro intelletto si profonda tanto, che dietro la memoria non può ire.',who:'천국편 제1곡'},qAt:1,
 note:'피카르다는 가장 느린 하늘에 있으면서도 더 높은 자리를 바라지 않는다고 웃으며 말한다. 체념처럼 들리지만, 그녀의 말로는 바라는 것과 가진 것이 어긋나지 않는 상태다. 남과 견주는 순간 내 자리는 언제나 가장 낮은 곳이 된다. 나는 지금 무엇에 목말라하고 있나?'},

{t:'남의 빵은 짜다',sub:'천국편 제15~17곡에서',when:'화성의 하늘 · 빛의 십자가',prev:'베아트리체의 눈을 따라 단테는 하늘로 올랐다. 첫 하늘인 달에서 수녀였던 피카르다는 그분의 뜻 안에 우리의 평화가 있다고 말했다.',brk:[2],img:'img/dc1200.webp',pics:[
  {at:0,img:"img/dc1200.webp",alt:"화성의 붉은 하늘, 빛들이 이룬 큰 십자가와 그 오른팔에서 내려오는 별",f:[0.5,0.5],w:1280,h:853,s:[[0.41,0.6]],tr:"dark",fx:"stars"},
  {at:2,img:"img/dc1202.webp",alt:"고향 피렌체의 성문을 나서 떠나는 단테(카차구이다의 예언)",f:[0.5,0.5],w:1280,h:853,tr:"dark"},
  {at:3,img:"img/dc1203.webp",alt:"남의 집 계단을 오르는 단테(남의 빵의 짠맛)",f:[0.5,0.5],w:1280,h:853,tr:"slide"},
  {at:4,img:"img/dc1204.webp",alt:"햇살 받은 금거울처럼 번쩍이는 카차구이다의 빛과 바람에 꺾이는 높은 산꼭대기",f:[0.5,0.5],w:1280,h:853,s:[[0.65,0.87]],tr:"push"}],
 p:[
 '하늘에서 하늘로 오를 때마다 베아트리체는 더 아름다워졌다. 붉은 화성의 하늘에서는 빛들이 모여 커다란 십자가를 이루고 있었다. 그 십자가의 오른팔에서 별 하나가 미끄러져 내려와, 옛날 저승에서 아들을 알아본 아이네이아스의 아버지처럼 다정하게 몸을 내밀었다. 라틴어로 ⟦“오, 내 핏줄이여|O sanguis meus⟧” 하고 부르는 소리에 놀라 베아트리체를 돌아보니, ⟦그녀의 눈 속에 미소가 타오르고 있어 나는 내 눈으로 내 영광과 내 천국의 바닥에 닿은 줄 알았다.|ché dentro a li occhi suoi ardeva un riso tal, ch’io pensai co’ miei toccar lo fondo de la mia gloria e del mio paradiso.⟧',
 '⟦“오, 내 잎이여, 너를 기다리기만 해도 기뻤다. 나는 너의 뿌리였다.”|O fronda mia in che io compiacemmi pur aspettando, io fui la tua radice⟧ 그는 단테의 증조부의 아버지, 고조부 카차구이다였다. 그는 자기가 살던 옛 피렌체를 이야기했다. ⟦옛 성벽 안의 피렌체는 … 평화로웠고, 검소하고 정숙했다.|Fiorenza dentro da la cerchia antica … si stava in pace, sobria e pudica.⟧ 그는 황제 코라도를 따라 기사가 되었고, 먼 곳에서 싸우다 거짓된 세상에서 풀려났다. ⟦그리고 순교에서 이 평화로 왔다.|e venni dal martiro a questa pace⟧',
 '단테는 지옥과 연옥을 지나며 ⟦내 앞날에 대한 무거운 말들|dette mi fuor di mia vita futura parole gravi⟧을 들었다. 운명의 타격 앞에 네모반듯이 버틸 각오는 되어 있지만, 그 일이 무엇인지 알고 싶다고 했다. ⟦미리 본 화살은 더 느리게 오니까.|ché saetta previsa vien più lenta⟧ 카차구이다는 비유 없이 또렷하게 답했다. 아테네에서 쫓겨난 히폴리토스처럼 ⟦너는 피렌체를 떠나야 한다.|tal di Fiorenza partir ti convene.⟧',
 '⟦너는 가장 아끼는 모든 것을 버리게 되리라. 이것이 추방의 활이 맨 먼저 쏘는 화살이다.|Tu lascerai ogne cosa diletta più caramente; e questo è quello strale che l’arco de lo essilio pria saetta.⟧ ⟪⟦남의 빵이 얼마나 짠지, 남의 계단을 오르내리는 길이 얼마나 고된지 너는 겪어 알게 되리라.|Tu proverai sì come sa di sale lo pane altrui, e come è duro calle lo scendere e ’l salir per l’altrui scale.⟧⟫ 어깨를 더 무겁게 할 것은 함께 쫓겨난 어리석고 못된 동료들일 것이다. 그들이 모두 그에게 등을 돌리겠지만, 결국 ⟦너 혼자서 한 편이 된 것이 네게는 아름다운 일이 되리라.|sì ch’a te fia bello averti fatta parte per te stesso.⟧',
 '단테는 두려움을 털어놓았다. 지옥과 산과 하늘에서 배운 것을 그대로 말하면 ⟦많은 이에게 쓴맛이 나리라|a molti fia sapor di forte agrume⟧. 그렇다고 진실 앞에서 겁 많은 벗이 되면, 지금을 옛날이라 부를 후대 사람들 사이에서 살 자리를 잃을 것이다. 카차구이다의 빛이 햇살을 받은 금거울처럼 번쩍였다. ⟪⟦“모든 거짓을 치우고 네가 본 것을 다 드러내라. 가려운 데는 긁게 내버려 두어라.”|rimossa ogne menzogna, tutta tua visïon fa manifesta; e lascia pur grattar dov’ è la rogna.⟧⟫',
 '⟦처음 맛에는 성가셔도 삭이고 나면 살리는 양식을 남기리라.|Ché se la voce tua sarà molesta nel primo gusto, vital nodrimento lascerà poi, quando sarà digesta.⟧ ⟦너의 이 외침은 바람처럼 가장 높은 꼭대기를 가장 세게 칠 것이다.|Questo tuo grido farà come vento, che le più alte cime più percuote⟧ 그래서 저승 길 내내 이름난 영혼들만 보여 주었다고 그는 말했다. 듣는 사람은 뿌리가 숨겨진 낯선 본보기로는 마음을 놓지도, 믿음을 굳히지도 않기 때문이다.'
 ],
 q:{ko:'그래서 이 하늘들에서도, 산에서도, 고통의 골짜기에서도 네게는 이름난 영혼들만 보였다.',it:'Però ti son mostrate in queste rote, nel monte e ne la valle dolorosa pur l’anime che son di fama note',who:'천국편 제17곡 · 카차구이다의 말'},qAt:6,
 note:'단테는 이 시를 고향에서 쫓겨난 채 썼다. 카차구이다의 예언은 이야기 속에서는 앞날이지만 시인에게는 이미 겪은 일이었다. 남의 빵이 짜다는 말에는 그 세월이 들어 있다. 그런 그가 들은 대답은 다 말하라는 것이었다. 나는 듣기 싫었던 말을 몇 번이나 곱씹어 보았나?'},

{t:'태양과 다른 별들을 움직이는 사랑',sub:'천국편 제30~33곡에서',when:'가장 높은 하늘 · 순수한 빛',prev:'화성의 하늘에서 고조부 카차구이다는 단테에게 피렌체에서 쫓겨날 앞날을 일러 주고, 본 것을 숨김없이 쓰라고 했다. 단테는 별들의 하늘을 지나 더 높이 올랐다.',brk:[3],img:'img/dc1300.webp',pics:[
  {at:0,img:"img/dc1300.webp",alt:"두 기슭이 봄꽃으로 물든 빛의 강",f:[0.5,0.5],w:1280,h:853,tr:"dark",fx:"flecks"},
  {at:1,img:"img/dc1301.webp",alt:"천 겹이 넘는 층에 흰옷의 영혼들이 앉은 거대한 흰 장미",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:2,img:"img/dc1302.webp",alt:"베아트리체 대신 나타난 흰옷의 노인과, 높은 자리에서 웃으며 돌아보는 베아트리체",f:[0.5,0.5],w:1280,h:853,s:[[0.42,0.62]],tr:"slide"},
  {at:4,img:"img/dc1304.webp",alt:"빛 속을 바라보는 단테와 기도하는 노인",f:[0.5,0.5],w:1280,h:853,tr:"push"},
  {at:5,img:"img/dc1305.webp",alt:"세 가지 빛깔의 같은 크기 세 둘레와 그 속의 사람 모습",f:[0.5,0.5],w:1280,h:853,s:[[0.55,0.59]],tr:"dark"}],
 p:[
 '베아트리체가 길잡이다운 목소리로 말했다. ⟪⟦“우리는 가장 큰 몸을 벗어나 순수한 빛인 하늘에 왔다. 사랑으로 가득한 지성의 빛, 기쁨으로 가득한 참된 선의 사랑, 모든 달콤함을 넘어서는 기쁨.”|Noi siamo usciti fore del maggior corpo al ciel ch’è pura luce: luce intellettüal, piena d’amore; amor di vero ben, pien di letizia; letizia che trascende ogne dolzore.⟧⟫ 번개처럼 빛이 감싸 단테는 아무것도 보지 못했다. 그러다 새로운 눈이 뜨이자 ⟦강의 모습을 한 빛|lume in forma di rivera⟧이 보였다. 두 기슭은 놀라운 봄으로 물들어 있었다.',
 '그 빛은 둥글게 펼쳐져 해를 두르고도 남을 만큼 넓었고, 그 둘레에 천 겹이 넘는 층으로 하늘에 돌아온 이들이 앉아 있었다. 거대한 흰 장미였다. ⟦거기서는 가깝고 먼 것이 아무것도 더하거나 덜지 않는다.|Presso e lontano, lì, né pon né leva⟧ 베아트리체는 그를 장미의 노란 한가운데로 이끌며 흰옷 입은 이들의 모임이 얼마나 큰지 보라고 했다.',
 '천국의 모습을 다 둘러본 단테가 그녀에게 묻고 싶은 것이 생겨 돌아섰다. 그런데 베아트리체 대신 흰옷 입은 노인이 아버지 같은 다정한 얼굴로 서 있었다. ⟦“그녀는 어디 계십니까?”|«Ov’ è ella?»⟧ 노인은 그녀가 자기를 보냈다며 위를 올려다보라고 했다. 맨 위에서 세 번째 줄, 그녀는 제자리에 앉아 영원한 빛을 되비추고 있었다.',
 '단테는 그 먼 자리를 향해 기도했다. ⟦“당신은 나를 종에서 자유로 이끌어 주셨습니다.”|Tu m’hai di servo tratto a libertate⟧ ⟪!⟦그녀는 그토록 멀리 있는 듯했지만 웃으며 나를 보았다. 그리고 영원한 샘으로 돌아섰다.|e quella, sì lontana come parea, sorrise e riguardommi; poi si tornò a l’etterna fontana.⟧⟫ 노인은 하늘의 여왕을 섬기는 베르나르도였다. 그는 단테를 위해 성모에게 기도했다. ⟦“동정녀이신 어머니, 당신 아드님의 딸이시여.”|Vergine Madre, figlia del tuo figlio⟧ ⟦“은총을 바라면서 당신께 기대지 않는 이는 날개 없이 날려는 것과 같습니다.”|che qual vuol grazia e a te non ricorre, sua disïanza vuol volar sanz’ ali.⟧ 이 사람이 우주의 가장 낮은 웅덩이에서 여기까지 영혼들의 삶을 하나하나 보았으니, 이제 마지막 구원을 향해 눈을 더 높이 들 힘을 달라고. 베아트리체와 수많은 복된 이들이 함께 두 손을 모았다.',
 '단테의 눈은 점점 맑아져 스스로 참된 그 높은 빛 속으로 더 깊이 들어갔다. ⟦그 뒤로 내가 본 것은 말이 보여 줄 수 있는 것보다 컸다.|Da quinci innanzi il mio veder fu maggio che ’l parlar mostra⟧ 기억도 그 앞에서 물러난다. 꿈에서 깬 사람이 무엇을 보았는지는 잊어도 그때의 느낌은 남아 있듯, ⟦환상은 거의 다 사라졌어도 거기서 난 달콤함이 아직 내 마음에 방울져 떨어진다.|ché quasi tutta cessa mia visïone, e ancor mi distilla nel core il dolce che nacque da essa.⟧ 환상은 그렇게 풀려 사라졌다. ⟦눈이 햇볕에 녹듯이.|Così la neve al sol si disigilla⟧',
 '그 빛의 깊은 곳에서 그는 보았다. ⟪⟦온 우주에 낱장으로 흩어진 것들이 사랑으로 묶여 한 권의 책이 되어 있었다.|legato con amore in un volume, ciò che per l’universo si squaderna⟧⟫ 이윽고 빛 속에 세 가지 빛깔에 크기가 같은 세 둘레가 나타났고, 그 하나 안에 사람의 모습이 그려져 있었다. 원의 넓이를 재려다 실마리를 찾지 못하는 기하학자처럼, 단테는 그 모습이 어떻게 원과 하나인지 알고 싶었다. 그의 날개로는 거기까지 갈 수 없었다. 그때 마음에 번개가 쳤고, 그가 바라던 것이 왔다.',
 '⟪⟦높은 환상은 여기서 힘이 다했다. 그러나 이미 내 그리움과 뜻을, 고르게 돌아가는 바퀴처럼 돌리고 있었다. 태양과 다른 별들을 움직이는 사랑이.|A l’alta fantasia qui mancò possa; ma già volgeva il mio disio e ’l velle, sì come rota ch’igualmente è mossa, l’amor che move il sole e l’altre stelle.⟧⟫'
 ],
 q:{ko:'꿈에서 무언가를 본 사람이 깨어난 뒤 마음에 새겨진 느낌은 남아 있어도 나머지는 떠오르지 않듯이.',it:'Qual è colüi che sognando vede, che dopo ’l sogno la passione impressa rimane, e l’altro a la mente non riede',who:'천국편 제33곡'},qAt:6,
 note:'단테는 순례의 마지막 장면을 다 말할 수 없다고 한다. 본 것은 사라지고 달콤함만 남았다고. 그래서 흩어진 낱장이 사랑으로 한 권에 묶여 있었다는 문장이 더 오래 남는다. 이 책도 백 곡을 열세 장으로 묶은 얇은 다발이다. 다 읽은 지금, 마음에 방울져 남은 한 줄은 무엇일까?'}
],
cast:[
 {n:'단테',o:'Dante Alighieri',r:'저승을 지나가는 시인',ch:1,main:1,a:['단테'],d:'피렌체의 시인. 인생의 한가운데에서 어두운 숲에 들어섰다가, 살아 있는 몸으로 지옥과 연옥과 천국을 지나간다. 이 시를 쓴 사람이자 시 속의 순례자다.'},
 {n:'베르길리우스',o:'Virgilio',r:'로마의 시인, 단테의 길잡이',ch:1,main:1,a:['베르길리우스'],d:'아우구스투스 황제 시대 로마의 시인으로, 트로이에서 온 아이네이아스를 노래했다. 단테가 ‘나의 스승, 나의 작가’라 부르는 사람이다. 베아트리체의 부탁을 받고 단테를 이끈다. 세례를 받지 못해 지옥 첫째 원에 머문다.'},
 {n:'베아트리체',o:'Beatrice',r:'단테가 사랑한 여인',ch:1,main:1,a:['베아트리체'],d:'단테가 젊은 날 사랑한 여인. 세상을 떠나 하늘에 있다. 숲에서 길을 잃은 단테를 구하려고 지옥 첫째 원까지 내려와 베르길리우스를 보낸다.'},
 {n:'프란체스카',o:'Francesca',r:'바람에 실려 다니는 연인',ch:3,main:1,a:['프란체스카'],d:'포강이 바다로 흘러드는 도시에서 태어난 여인. 한 집안의 인척인 남자와 사랑에 빠져 함께 죽임을 당했고, 둘은 지옥 둘째 원의 폭풍 속을 함께 떠돈다.'},
 {n:'파리나타',o:'Farinata',r:'피렌체의 옛 우두머리',ch:4,a:['파리나타'],d:'불타는 무덤 속에서도 꼿꼿이 선 피렌체 사람. 단테의 집안과 원수였던 당파의 우두머리로, 그들을 두 번 도시에서 쫓아냈다.'},
 {n:'오디세우스',o:'Ulisse',r:'트로이 전쟁의 영웅',ch:6,a:['오디세우스'],d:'트로이 전쟁의 그리스 영웅. 목마의 꾀 등 남을 속인 계책 때문에 디오메데스와 한 불꽃 속에서 벌받는다. 세상을 알고 싶어 마지막 항해에 나섰던 이야기를 들려준다.'},
 {n:'우골리노',o:'conte Ugolino',r:'얼음 호수의 백작',ch:7,a:['우골리노'],d:'지옥 맨 밑 얼음 호수에서 대주교 루제리의 머리를 물어뜯고 있는 백작. 루제리를 믿었다가 붙잡혀 아이들과 함께 탑에 갇혀 굶어 죽었다.'},
 {n:'루시퍼',o:'Lucifero',r:'지옥의 왕',ch:7,a:['루시퍼'],d:'한때 아름다웠으나 자기를 지은 이에게 눈썹을 치켜든 천사. 지옥 맨 밑에 가슴까지 얼음에 묻혀, 세 얼굴과 여섯 날개로 운다. 원문은 그를 ‘디스’라고도 부른다.'},
 {n:'카토',o:'Catone',r:'연옥산의 문지기 노인',ch:8,a:['카토'],d:'연옥산 아래 바닷가를 지키는 흰 수염의 노인. 자유를 위해 목숨을 버린 사람으로, 지옥에서 올라온 두 사람을 맞는다.'},
 {n:'카셀라',o:'Casella',r:'단테의 벗, 음악가',ch:8,a:['카셀라'],d:'단테의 옛 벗. 노래로 그의 괴로움을 달래 주곤 했다. 천사의 배를 타고 연옥에 와서 단테의 노래를 다시 불러 준다.'},
 {n:'만프레디',o:'Manfredi',r:'뉘우친 왕',ch:8,a:['만프레디'],d:'황후 콘스탄차의 손자. 교회에서 파문당한 채 싸움터에서 두 번 치명상을 입고 죽었지만, 마지막에 울며 하느님께 몸을 맡겨 연옥에 왔다.'},
 {n:'오데리시',o:'Oderisi',r:'채식사',ch:9,a:['오데리시'],d:'책에 빛깔과 그림을 입히던 채식사. 이름난 솜씨를 뽐내던 교만 때문에 연옥 첫째 둘레에서 바위를 지고 걷는다.'},
 {n:'피카르다',o:'Piccarda',r:'달의 하늘의 수녀',ch:11,a:['피카르다'],d:'젊어서 수녀원에 들어갔다가 사람들에게 억지로 끌려 나온 여인. 지키지 못한 서원 때문에 가장 느린 하늘인 달에 있지만, 더 높은 자리를 바라지 않는다.'},
 {n:'카차구이다',o:'Cacciaguida',r:'단테의 고조부',ch:12,a:['카차구이다'],d:'단테의 고조부. 옛 피렌체에서 태어나 황제 코라도를 따라 기사가 되었고, 싸우다 순교했다. 화성의 하늘에서 단테의 앞날을 일러 준다.'},
 {n:'베르나르도',w:'흰옷 입은 노인',o:'Bernardo',r:'마지막 길잡이',ch:13,a:['베르나르도'],d:'베아트리체가 제자리로 돌아간 뒤 단테 곁에 나타난 노인. 하늘의 여왕 성모를 섬기는 사람으로, 단테를 위해 성모에게 기도한다.'}
],
after:{
 plot:[
  '인생의 한가운데에서 길을 잃은 단테는 어두운 숲에서 세 짐승에게 쫓기다 로마 시인 베르길리우스를 만난다. 하늘에 있는 베아트리체가 그를 보낸 것이다. 두 사람은 ‘모든 희망을 버려라’라고 적힌 문을 지나 지옥으로 내려간다. 사랑 때문에 죽은 프란체스카, 불타는 무덤의 파리나타, 가시나무가 된 자살자, 마지막 항해를 떠났던 오디세우스, 탑에서 아이들과 굶어 죽은 우골리노를 만나고, 맨 밑 얼음 호수의 루시퍼를 타고 내려가 땅의 반대편으로 나와 다시 별을 본다.',
  '바다 한가운데 솟은 연옥산 아래에서 노인 카토가 그들을 맞는다. 문을 지키는 천사는 단테의 이마에 일곱 개의 P를 새기고, 그는 교만·질투·분노 같은 죄를 씻는 일곱 둘레를 오르며 글자를 하나씩 지운다. 마지막 둘레의 불길을 베아트리체의 이름 하나로 건넌 뒤, 베르길리우스는 이제 네 뜻대로 하라는 말을 남기고, 지상 낙원에 베아트리체가 나타나자 사라진다. 다시 만난 베아트리체는 그를 꾸짖고, 단테는 울며 고백한 뒤 망각의 강을 건넌다.',
  '베아트리체의 눈을 따라 그는 하늘로 오른다. 달의 하늘의 피카르다는 그분의 뜻 안에 평화가 있다고 말하고, 화성의 하늘의 고조부 카차구이다는 고향에서 쫓겨날 앞날을 일러 주며 본 것을 숨김없이 쓰라고 한다. 가장 높은 하늘에서 베아트리체는 흰 장미 속 제자리로 돌아가고, 노인 베르나르도의 기도로 단테는 빛 속을 본다. 그 환상은 말과 기억을 넘어서고, 마지막에 남은 것은 태양과 다른 별들을 움직이는 사랑이다.'
 ],
 says:[
  {h:'어둠을 끝까지 지나야 빛에 닿는다',p:'단테는 눈앞의 언덕을 곧장 오르지 못한다. 베르길리우스는 다른 길로 가야 한다고 했고, 그 길은 지옥의 가장 낮은 곳을 지나 땅의 반대편으로 나가는 길이었다. 시는 “그리고 거기서 우리는 나왔다. 다시 별들을 보려고.”로 지옥편을 끝낸다.'},
  {h:'사랑은 덕의 씨앗이자 죄의 씨앗',p:'연옥 한가운데에서 베르길리우스는 모든 행위의 뿌리를 사랑이라고 말한다. 사랑은 “너희 안에서 모든 덕의 씨앗이고, 벌받아 마땅한 모든 행위의 씨앗이기도 하다”. 이 말대로 읽으면 지옥의 프란체스카도, 연옥의 교만한 이들도 무엇을 어떻게 사랑했느냐의 문제였다고 볼 수 있다.'},
  {h:'본 것을 숨기지 말 것',p:'고향에서 쫓겨날 단테에게 카차구이다는 말한다. “모든 거짓을 치우고 네가 본 것을 다 드러내라.” 처음엔 쓴맛이 나도 삭이면 양식이 된다는 것이다. 지옥과 연옥과 천국에서 단테가 만난 사람들이 대개 실제로 이름난 사람인 까닭도 그 자리에서 설명된다.'}
 ],
 lessons:[
  '막힌 언덕 앞에서 혼자 버티지 말자. 단테가 처음 한 일은 “나를 불쌍히 여기소서”라고 소리친 것이었다. 도움을 청할 사람 하나를 떠올리고, 이번 주에 연락해 보자.',
  '명성과 비교에 지칠 때 오데리시의 말을 기억하자. 명성은 바람처럼 방향이 바뀌면 이름도 바뀐다. 남이 아는 내가 아니라 내가 아는 나를 한 줄로 적어 보자.',
  '쓴소리를 바로 뱉어 내지 말고 삭여 보자. 처음엔 성가셔도 삭이고 나면 양식이 된다고 카차구이다는 말했다. 최근에 들은 불편한 말 하나를 다시 꺼내 그 안의 쓸모를 찾아보자.'
 ],
 readings:[
  {h:'한 사람의 길로 읽기',p:'시는 ‘우리’ 인생길의 한가운데로 시작해서 ‘나’의 그리움과 뜻을 돌리는 사랑으로 끝난다. 편집부는 이 시를 저승의 지도보다는 한 사람이 길을 잃고, 안내를 받고, 마침내 스스로 걷게 되는 이야기로 읽는다. 베르길리우스가 마지막에 단테에게 관을 씌우는 장면이 그 이음매다.'},
  {h:'추방된 사람의 시로 읽기',p:'단테는 1302년 피렌체에서 쫓겨난 뒤 이 시를 썼다. 파리나타의 예언, 카차구이다의 ‘남의 빵’은 이야기 속에서는 앞날이지만 시인에게는 이미 겪은 일이었다. 지옥 곳곳에 피렌체 사람이 그토록 많은 까닭도 이렇게 읽으면 다르게 보인다.'},
  {h:'두 길잡이로 읽기',p:'베르길리우스는 사람의 이성과 시를, 베아트리체는 그것을 넘어서는 사랑과 믿음을 맡은 길잡이로 흔히 읽힌다. 베르길리우스는 연옥 꼭대기에서 “내 힘으로는 더 내다볼 수 없는 곳”이라며 물러난다. 편집부의 읽기이며, 단테가 시 안에서 이렇게 밝힌 것은 아니다.'}
 ],
 facts:[
  {t:'원래 제목은 ‘코메디아’',p:'단테는 시 안에서 이 작품을 ‘이 코메디아’, ‘나의 코메디아(comedìa)’라고 부른다(지옥편 제16곡·제21곡). ‘신성한(Divina)’이라는 말은 1555년 베네치아에서 나온 판에 처음 제목으로 붙었다.'},
  {t:'백 곡, 세 줄씩',p:'지옥편 34곡, 연옥편 33곡, 천국편 33곡으로 모두 100곡이다. 시행은 세 줄씩 묶여 운이 사슬처럼 이어지는 ‘테르차 리마’로 되어 있다. 그리고 세 편은 모두 ‘별들(stelle)’이라는 낱말로 끝난다.'},
  {t:'라틴어가 아닌 말로',p:'단테는 학자들의 말인 라틴어가 아니라 고향 토스카나의 말로 이 시를 썼다. 단테는 1321년 망명지 라벤나에서 세상을 떠났다. 그의 무덤은 지금도 라벤나에 있다.'}
 ],
 ask:[
  '지옥, 연옥, 천국 가운데 가장 오래 마음에 남은 장면은 어디였나요?',
  '베르길리우스처럼 나를 어느 지점까지 데려다주고 조용히 물러나 준 사람이 있었나요?',
  '단테가 만난 영혼들 가운데 가장 이해되는 사람, 가장 이해되지 않는 사람은 누구였나요?'
 ]
},
scene:[{t:'#1b1a20',bgm:'k465a'},{t:'#14171c',bgm:'k465a'},{t:'#18141a',bgm:'k421a'},{t:'#1a1420',bgm:'men3'},{t:'#21140f',bgm:'men2'},{t:'#141a14',bgm:'lv18d'},{t:'#22160d',bgm:'men4'},{t:'#121a22',bgm:'pat4'},{t:'#1b2530',bgm:'lark'},{t:'#24211b',bgm:'k421b'},{t:'#2a1d16',bgm:'k465b'},{t:'#2b2c35',bgm:'lv18b'},{t:'#33221a',bgm:'bor1b'},{t:'#35322a',bgm:'suk'}],
tracks:{
 k465a:{"t":"현악 사중주 19번 「불협화음」 1악장 아다지오–알레그로","by":"모차르트","perf":"Musopen String Quartet","src":"music/k465a.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 k421a:{"t":"현악 사중주 15번 라단조 1악장 알레그로 모데라토","by":"모차르트","perf":"Musopen String Quartet","src":"music/k421a.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 men3:{"t":"현악 사중주 6번 바단조 3악장 아다지오","by":"멘델스존","perf":"Musopen String Quartet","src":"music/men3.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 men2:{"t":"현악 사중주 6번 바단조 2악장 알레그로 아사이","by":"멘델스존","perf":"Musopen String Quartet","src":"music/men2.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 lv18d:{"t":"현악 사중주 6번 4악장 「라 말린코니아(우울)」","by":"베토벤","perf":"Musopen String Quartet","src":"music/lv18d.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 men4:{"t":"현악 사중주 6번 바단조 4악장 피날레: 알레그로 몰토","by":"멘델스존","perf":"Musopen String Quartet","src":"music/men4.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 pat4:{"t":"교향곡 6번 나단조 「비창」 4악장 아다지오 라멘토소","by":"차이콥스키","perf":"Czech National Symphony Orchestra","src":"music/pat4.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 lark:{"t":"현악 사중주 「종달새」 2악장 아다지오 칸타빌레","by":"하이든","perf":"Musopen String Quartet","src":"music/lark.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 k421b:{"t":"현악 사중주 15번 라단조 2악장 안단테","by":"모차르트","perf":"Musopen String Quartet","src":"music/k421b.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 k465b:{"t":"현악 사중주 19번 「불협화음」 2악장 안단테 칸타빌레","by":"모차르트","perf":"Musopen String Quartet","src":"music/k465b.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 lv18b:{"t":"현악 사중주 6번 내림나장조 2악장 아다지오 마 논 트로포","by":"베토벤","perf":"Musopen String Quartet","src":"music/lv18b.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 bor1b:{"t":"현악 사중주 1번 2악장 안단테 콘 모토","by":"보로딘","perf":"Musopen String Quartet","src":"music/bor1b.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"},
 suk:{"t":"옛 체코 코랄 「성 바츨라프」에 의한 명상","by":"수크","perf":"Musopen String Quartet","src":"music/suk.mp4","url":"https://archive.org/details/MusopenCollectionAsFlac","lic":"퍼블릭 도메인(Public Domain Mark 1.0)"}
},
playlists:[
 {id:'scene',t:'장면 따라 듣기',d:'장이 바뀌면 곡도 바뀌어요.',cover:'@1'},
 {id:'dark',t:'어둠 속의 현악',d:'지옥편의 어두운 장들에 맞춘 곡.',cover:'@3',tracks:['k465a','k421a','men3','men2','lv18d','men4','pat4']},
 {id:'light',t:'빛을 향해',d:'연옥과 천국의 느린 곡.',cover:'@11',tracks:['lark','k421b','k465b','lv18b','bor1b','suk']}
],
authorShort:'단테',
banner:'img/dc0102.webp',feature:1,
art:'그림: 본문 장면에 맞춰 AI 이미지 생성기로 그린 삽화(15세기 시에나 필사본 채색을 본뜬 화풍)',
artNote:'그림은 사람이 그린 것이 아니라, 본문 장면에 맞춰 AI 이미지 생성기로 그린 삽화입니다. 화풍은 1440년대 시에나의 화가 조반니 디 파올로가 『신곡』 필사본에 그린 템페라 채색을 본떴습니다.',
authorEn:'Dante Alighieri',
titleEn:'The Divine Comedy',
tag:'고전 시 · 이탈리아 · 1321',
source:'Dante Alighieri, 『La Divina Commedia』(1321), Project Gutenberg #1000',
sourceUrl:'https://gutenberg.pglaf.org/cache/epub/1000/pg1000.txt',
warn:'이 책에는 지옥의 형벌과 폭력, 굶주림 속의 죽음, 스스로 목숨을 끊은 이들의 숲이 나옵니다. 마음이 힘들 때는 혼자 견디지 말고 자살예방 상담전화 109(24시간)에 연락하세요.',
intro:[
 '인생의 한가운데에서 어두운 숲에 들어선 한 시인이, 먼저 간 로마의 시인을 길잡이 삼아 지옥의 밑바닥까지 내려갔다가 연옥의 산을 오르고, 젊은 날 사랑한 여인의 눈을 따라 하늘 끝까지 올라갑니다. 칠백 년 전 피렌체 사람 단테 알리기에리가 쓴 이 백 곡의 노래는 저승의 지도이면서, 길을 잃은 한 사람이 다시 별을 보기까지의 이야기입니다.',
 '단테는 이 시를 고향 피렌체에서 쫓겨난 뒤 떠돌며 썼고, 죽기 직전인 1321년 무렵 마쳤습니다. 학자들의 말인 라틴어가 아니라 고향 사람들이 쓰던 말로 썼고, 지옥편 34곡과 연옥편 33곡, 천국편 33곡이 세 줄씩 운으로 이어집니다. 단테는 이 작품을 그저 ‘코메디아’라고 불렀습니다.',
 '이 판은 원작 백 곡 가운데 이야기의 뼈대가 되는 곡들을 골라 열세 장으로 줄였습니다. 지옥에 일곱 장, 연옥과 천국에 세 장씩을 두었고, 장마다 원작 몇 곡에서인지 밝혔습니다. 원문을 옮긴 문장은 설정(Aa)의 「이탈리아어 원문 함께 보기」로 원문과 나란히 볼 수 있고, 낯선 인물과 지옥의 짜임, 건너뛴 곡에는 편집부 풀이를 달았습니다. 장마다 오늘을 사는 우리에게 건네는 짧은 글 「지금, 나에게」를 붙였습니다.'
],
gloss:[
 {w:'인생길의 한가운데',ch:1,k:'말뜻',d:'원문 Nel mezzo del cammin di nostra vita. 성경(시편 90편)이 사람의 수명을 일흔 해로 잡는 데 기대어, 흔히 서른다섯 살 무렵으로 읽는다. 1265년에 태어난 단테는 1300년에 그 나이가 된다. 시 속 여행은 1300년 봄의 일로 읽힌다(지옥편 제21곡의 햇수 계산).'},
 {w:'피렌체',ch:1,k:'시대',d:'단테(1265~1321)가 태어난 이탈리아 토스카나의 도시. 그는 이 도시의 정치에 뛰어들었다가 1302년 추방 판결을 받고 끝내 돌아가지 못했다. 『신곡』에는 피렌체 사람이 유난히 많이 나온다.'},
 {w:'표범',ch:1,k:'말뜻',d:'원문 lonza. 얼룩 가죽의 날랜 짐승이라는 것만 원문에 나온다. 표범인지 스라소니인지는 학자마다 다르다. 표범·사자·암늑대 세 짐승이 무엇을 뜻하는지(흔히 음욕·교만·탐욕)도 원문은 밝히지 않는다.'},
 {w:'아이네이아스',ch:1,k:'인물',d:'원문 Enëa. 트로이가 무너질 때 빠져나와 이탈리아로 건너간 영웅. 베르길리우스의 서사시 『아이네이스』의 주인공으로, 살아서 저승에 내려가 아버지를 만난다. 로마는 그의 후손이 세웠다고 전한다.'},
 {w:'사도 바울',ch:1,k:'종교',d:'원문 Paulo. 신약성경에서 바울은 셋째 하늘까지 이끌려 올라가 말로 할 수 없는 것을 들었다고 쓴다(고린도후서 12장). 원문은 그를 ‘택함받은 그릇(Vas d’elezïone)’이라고도 부른다.'},
 {w:'하늘의 한 고귀한 여인',ch:1,k:'종교',d:'원문 Donna è gentil nel ciel. 원문은 이름을 부르지 않는다. 대개 성모 마리아로 읽는다. 지옥편에서는 성모와 그리스도의 이름을 직접 부르지 않는다.'},
 {w:'성녀 루치아',ch:1,k:'종교',d:'원문 Lucia. 시칠리아 시라쿠사의 순교 성녀(4세기 초). 눈병을 앓는 이들이 기도하던 성녀로 이름이 높다. 연옥편 제9곡에서 잠든 단테를 안아 연옥의 문 앞까지 데려다준다.'},

 {w:'아케론강',ch:2,k:'시대',d:'원문 Acheronte. 그리스 신화에서 산 자의 땅과 저승을 가르는 강. 늙은 뱃사공 카론이 죽은 이들을 건네준다. 단테는 이 강을 지옥 첫째 원 앞에 두었다.'},
 {w:'천둥소리에 깨어 보니',ch:2,k:'흐름',d:'단테가 아케론강을 어떻게 건넜는지 원문은 말하지 않는다. 붉은 빛에 쓰러졌다가 천둥소리에 깨어 보니 이미 건너편에 있었다(지옥편 제3곡 끝~제4곡 처음).'},
 {w:'림보',ch:2,k:'종교',d:'원문 limbo. 라틴어로 ‘가장자리’. 지옥의 맨 바깥 원으로, 죄는 없지만 세례를 받지 못한 이들과 그리스도 이전의 의로운 이교도들이 벌 없이 한숨만 짓는 곳으로 그려진다.'},
 {w:'승리의 관을 쓴 힘센 이',ch:2,k:'종교',d:'원문 un possente, con segno di vittoria coronato. 그리스도가 죽은 뒤 저승에 내려가 옛 의인들을 데려갔다는 전승(지옥 정복)을 가리킨다. 지옥편에서는 그리스도의 이름을 직접 부르지 않는다.'},

 {w:'미노스',ch:3,k:'인물',d:'원문 Minòs. 그리스 신화의 크레타 왕으로, 죽은 뒤 저승의 재판관이 되었다고 전한다. 단테는 그를 꼬리 달린 괴물로 그려, 꼬리를 감은 횟수로 죄인이 내려갈 원을 정하게 했다.'},
 {w:'포강이 바다로 흘러드는 바닷가 도시',ch:3,k:'시대',d:'원문 la terra dove nata fui su la marina dove ’l Po discende. 이탈리아 북동부의 라벤나로 읽는다. 단테는 말년을 이 도시에서 보내고 여기 묻혔다.'},
 {w:'카이나',ch:3,k:'말뜻',d:'원문 Caina. 동생 아벨을 죽인 카인의 이름에서 딴 곳. 지옥 맨 밑 얼음 호수에서 피붙이를 배반하거나 죽인 자들이 갇히는 구역이다(지옥편 제32곡).'},
 {w:'한 집안의 인척',ch:3,k:'흐름',d:'다음 곡 첫머리에서 단테는 둘을 ‘두 인척(i due cognati)’이라 부른다. 원문은 남자의 이름을 끝내 밝히지 않는다. 옛 주석가들은 리미니 영주 집안 잔치오토의 아내 프란체스카가 남편의 동생 파올로와 사랑하다 남편에게 함께 죽임을 당했다고 전한다.'},
 {w:'랜슬롯',ch:3,k:'시대',d:'원문 Lancialotto. 아서왕 이야기의 기사로, 왕비 귀네비어를 사랑했다. 단테 시대에 고대 프랑스어 산문 이야기로 널리 읽혔다.'},
 {w:'갈레오토',ch:3,k:'말뜻',d:'원문 Galeotto. 랜슬롯 이야기에서 랜슬롯과 왕비 귀네비어를 처음 이어 준 기사의 이름. 프란체스카는 그 책이 둘을 이어 준 ‘갈레오토’였다고 말한다.'},

 {w:'두 패로 갈라진 고향',ch:4,k:'시대',d:'원문 la città partita. 단테 시대의 피렌체는 교황 편에 선 겔프당이 다스렸지만, 그 안에서 다시 흑당과 백당으로 갈라져 싸웠다. 백당 쪽이던 단테는 1302년 흑당이 권력을 잡은 뒤 추방되었다.'},
 {w:'디스의 성',ch:4,k:'말뜻',d:'원문 la città c’ha nome Dite. 디스는 로마 신화의 저승 신 이름. 단테는 지옥 아래쪽을 두른 성의 이름이자 루시퍼를 부르는 이름으로 쓴다. 이 성벽 안쪽부터 무거운 죄의 원들이 시작된다.'},
 {w:'세 복수의 여신',ch:4,k:'인물',d:'원문 Erine. 그리스 신화의 에리니에스. 원문은 메가이라, 알렉토, 티시포네의 이름을 들고, 머리카락이 뱀이라고 쓴다. 메두사는 보는 이를 돌로 만드는 괴물이다.'},
 {w:'이단자들',ch:4,k:'종교',d:'원문 eresïarche(이단의 우두머리들). 다음 곡에서 베르길리우스는 이 구역에 ‘영혼이 몸과 함께 죽는다’고 한 에피쿠로스와 그 추종자들이 있다고 말한다.'},
 {w:'피렌체의 옛 우두머리',ch:4,k:'시대',d:'파리나타 델리 우베르티(1264년 사망). 황제 편 기벨리니당의 우두머리로, 1260년 아르비아강 가의 몬타페르티 전투에서 피렌체 겔프당을 크게 무찔렀다. 원문에서 그는 그 뒤 피렌체를 없애자는 자리에서 홀로 맞서 도시를 지켰다고 말한다.'},
 {w:'귀도',ch:4,k:'인물',d:'원문 Guido. 단테의 벗이자 시인인 귀도 카발칸티. 원문은 그 아버지의 이름을 부르지 않지만, 옛 주석은 카발칸테 데 카발칸티로 본다. 이야기 속 시점인 1300년 봄에 귀도는 아직 살아 있었고, 그해 여름에 죽었다.'},
 {w:'여기를 다스리는 여인',ch:4,k:'말뜻',d:'원문 la donna che qui regge. 원문은 이름을 밝히지 않지만, 흔히 지옥의 여왕 프로세르피나로 읽는다. 그녀는 달의 여신과 같은 신으로 여겨졌다. 그 얼굴이 쉰 번 다시 밝혀진다는 것은 쉰 달, 곧 네 해 남짓을 뜻한다. 그사이 단테는 추방되어 다시는 돌아가지 못했다.'},

 {w:'일곱째 원',ch:5,k:'흐름',d:'지옥은 모두 아홉 원이다. 1원은 세례를 받지 못한 이들의 림보, 성벽 밖 2~5원은 욕망을 다스리지 못한 죄, 디스 성안(6원)은 이단, 그 아래 7원은 폭력, 8원은 속임수, 9원은 배반이다. 베르길리우스가 지옥편 제11곡에서 이 짜임을 설명한다.'},
 {w:'하르피이아',ch:5,k:'인물',d:'원문 Arpie. 그리스·로마 신화에서 사람 얼굴에 새의 몸을 한 괴물. 『아이네이스』에서 트로이 사람들을 섬에서 쫓아내며 불길한 예언을 했다고 원문도 적는다.'},
 {w:'황제 페데리코',ch:5,k:'인물',d:'원문 Federigo. 신성 로마 황제 프리드리히 2세(1194~1250). 원문은 나무가 된 사람의 이름을 밝히지 않는다. 옛 주석은 황제의 측근이었다가 반역 혐의로 몰락한 피에르 델라 비냐로 본다.'},
 {w:'마지막 날',ch:5,k:'종교',d:'그리스도교의 최후의 심판. 그날 모든 영혼이 몸을 되찾는다고 믿었다. 원문은 이 숲의 영혼들만은 몸을 되찾아 입지 못하고, 자기 나무에 몸을 매달게 된다고 쓴다.'},

 {w:'게리온',ch:6,k:'인물',d:'원문 Gerïon. 그리스 신화에서 헤라클레스가 무찌른 거인. 단테는 그를 사람의 얼굴, 뱀의 몸, 전갈의 꼬리를 한 ‘속임수의 형상’으로 바꾸어 속인 자들의 원으로 내려가는 탈것으로 삼았다.'},
 {w:'말레볼제',ch:6,k:'말뜻',d:'원문 Malebolge. ‘나쁜(male) 주머니들(bolge)’이라는 뜻으로 단테가 지은 이름. 지옥 여덟째 원이며, 열 개의 구렁에 저마다 다른 속임수의 죄인들이 있다.'},
 {w:'오디세우스와 디오메데스',ch:6,k:'인물',d:'원문 Ulisse e Dïomede. 트로이 전쟁의 그리스 장수들. 원문은 목마의 계략, 아킬레우스를 전쟁에 끌어낸 꾀, 트로이의 수호 신상 팔라디온을 훔친 일을 든다. 오디세우스의 마지막 항해는 호메로스에는 없는 이야기로, 흔히 단테가 새로 그린 것으로 본다.'},
 {w:'헤라클레스가 표시를 세운 좁은 해협',ch:6,k:'시대',d:'지중해와 대서양을 잇는 지브롤터 해협. 사람이 더 가지 말라는 표시로 헤라클레스가 기둥을 세웠다고 전한다. 원문은 오른쪽에 세비야, 왼쪽에 세우타를 두고 지났다고 쓴다.'},
 {w:'산 하나',ch:6,k:'흐름',d:'원문은 그 산의 이름을 말하지 않는다. 많은 주석가는 남반구 바다 한가운데 솟은 연옥산으로 읽는다. 연옥편 제1곡에서 단테가 닿는 바닷가는 ‘그 물을 항해하고 돌아온 사람이 없는’ 곳이다.'},

 {w:'안타이오스',ch:7,k:'인물',d:'원문 Antëo. 그리스 신화에서 헤라클레스와 씨름한 거인. 지옥 맨 밑 우물 둘레에 선 거인들 가운데 그가 두 사람을 손에 쥐어 얼음 호수에 내려놓는다(지옥편 제31곡).'},
 {w:'아홉째 원',ch:7,k:'말뜻',d:'원문은 이 얼음 호수를 코키토스(Cocito, 그리스 신화의 ‘탄식의 강’)라 부른다. 피붙이를 배반한 카이나, 나라를 배반한 안테노라, 손님을 배반한 톨로메아, 은인을 배반한 주데카 네 구역으로 나뉜다.'},
 {w:'대주교 루제리',ch:7,k:'인물',d:'원문 l’arcivescovo Ruggieri. 13세기 피사의 대주교. 우골리노 백작(1289년 사망)은 피사를 다스리다 그와 손잡았는데, 루제리가 그를 배반해 아들들, 손자들과 함께 탑에 가두었다고 전한다. 원문은 아이들을 모두 ‘아들(figliuoli)’이라 부른다.'},
 {w:'슬픔보다 굶주림이 더 힘이 셌다',ch:7,k:'흐름',d:'원문 Poscia, più che ’l dolor, poté ’l digiuno. 슬픔으로도 죽지 않던 그를 마침내 굶주림이 죽였다는 뜻으로 흔히 읽는다. 굶주림에 못 이겨 아이들의 몸을 먹었다는 뜻으로 읽는 이들도 있다. 원문은 어느 쪽인지 밝히지 않는다.'},
 {w:'브루투스와 카시우스',ch:7,k:'인물',d:'원문 Bruto, Cassio. 기원전 44년 율리우스 카이사르를 암살한 로마인들. 단테는 그리스도를 판 유다와 함께 그들을 지옥의 가장 밑, 루시퍼의 세 입 속에 두었다.'},
 {w:'땅의 한가운데를 지난',ch:7,k:'흐름',d:'단테의 우주는 지구가 한가운데 있고 그 중심에 루시퍼가 박혀 있다. 루시퍼의 허리께에서 몸을 뒤집은 것은 지구 중심을 지나 반대편 반구로 넘어갔다는 뜻이다. 그래서 원문에서 단테는 저녁이던 시간이 갑자기 아침이 되었다며 어리둥절해한다.'},

 {w:'연옥',ch:8,k:'종교',d:'원문 Purgatorio. 가톨릭에서 구원받을 영혼이 천국에 들기 전에 남은 죄의 자국을 씻는 곳. 단테는 이를 남반구 바다 한가운데 솟은 산으로 그렸다. 기슭과 일곱 둘레, 꼭대기의 지상 낙원으로 되어 있다.'},
 {w:'카토',ch:8,k:'인물',d:'원문 Catone. 로마 공화정의 정치가 카토(기원전 95~46). 카이사르에 맞서다 북아프리카의 우티카에서 죽었다. 원문은 그가 자유를 위해 그곳에서 죽었다고 말하고, 그의 아내 마르키아를 림보에 둔다.'},
 {w:'내 마음속에서 내게 말하는 사랑',ch:8,k:'시대',d:'원문 Amor che ne la mente mi ragiona. 단테 자신이 지은 칸초네(노래 형식의 시)의 첫 줄로, 그의 산문 『향연(Convivio)』 제3권에 실려 있다.'},
 {w:'파문',ch:8,k:'종교',d:'교회가 신자를 성사와 공동체에서 끊어 내는 벌. 만프레디(1232~1266)는 황제 프리드리히 2세의 아들로 시칠리아의 왕이었고, 교황과 맞서다 파문당한 채 베네벤토 전투에서 죽었다. 원문은 파문당한 이는 뉘우쳤어도 버틴 세월의 서른 배를 기슭에서 기다린다고 쓴다.'},

 {w:'일곱 개의 P',ch:9,k:'말뜻',d:'P는 라틴어 peccatum(죄)의 머리글자로 읽는다. 연옥의 일곱 둘레는 교만, 질투, 분노, 게으름, 탐욕, 탐식, 음욕을 차례로 씻는 곳이고, 둘레를 하나 지날 때마다 천사가 글자를 하나씩 지운다.'},
 {w:'베드로',ch:9,k:'종교',d:'원문 Pier. 예수의 첫째 제자로, 하늘나라의 열쇠를 받았다고 성경은 전한다(마태복음 16장). 문지기 천사는 그에게서 받은 두 열쇠로, 닫아 두기보다 차라리 잘못 열어 주라는 말을 들었다고 한다.'},
 {w:'채식사',ch:9,k:'말뜻',d:'원문은 그 일을 ‘파리에서 일루미나시옹이라 부르는 기술’이라 쓴다. 손으로 베낀 책의 첫 글자와 가장자리에 금박과 빛깔로 그림을 그려 넣던 사람이다. 오데리시는 이탈리아 구비오 출신이다.'},
 {w:'조토',ch:9,k:'인물',d:'원문 Giotto. 피렌체의 화가 조토 디 본도네. 그의 스승으로 전하는 치마부에를 넘어 이름을 떨쳤다. 원문은 같은 대목에서 시의 명성도 한 귀도가 다른 귀도에게서 빼앗았고, 둘을 둥지에서 몰아낼 이가 이미 태어났을지 모른다고 덧붙인다.'},

 {w:'지상 낙원',ch:10,k:'종교',d:'성경에서 아담과 하와가 살던 에덴동산. 단테는 이를 연옥산 꼭대기에 두었다. 베르길리우스는 이곳까지만 함께 온다.'},
 {w:'관을 씌운다',ch:10,k:'말뜻',d:'원문 corono e mitrio. 왕관(corona)과 주교관(mitra)을 씌운다는 말. 이제 단테 스스로가 자기 뜻의 왕이자 사제가 되었다는 선언으로 흔히 읽는다.'},
 {w:'하늘의 행렬',ch:10,k:'흐름',d:'원작 연옥편 제29~33곡에는 일곱 촛대, 흰옷의 장로 스물넷, 그리폰이 끄는 수레, 그 수레에 닥치는 재난의 환상이 길게 이어진다. 이 판은 베아트리체가 나타나는 장면만 남겼다.'},
 {w:'단테, 베르길리우스가',ch:10,k:'흐름',d:'『신곡』 전체에서 단테의 이름이 불리는 곳은 여기 한 곳뿐이다. 원문은 ‘필요해서 여기 적는다(che di necessità qui si registra)’고 덧붙인다.'},
 {w:'레테',ch:10,k:'말뜻',d:'원문 Letè. 그리스 신화의 망각의 강. 단테의 지상 낙원에서는 죄의 기억을 씻어 낸다. 단테는 이어 좋은 일의 기억을 되살리는 에우노에(Eunoè)의 물을 마신다.'},
 {w:'꽃을 따며 노래하던 여인',ch:10,k:'인물',d:'연옥편 제28곡에서 단테가 지상 낙원의 강가에서 처음 만난 여인. 원문에는 끝 무렵 제33곡에서야 마텔다(Matelda)라는 이름이 한 번 나온다.'},

 {w:'그 빛을 가장 많이 받는 하늘',ch:11,k:'종교',d:'하느님이 계신 가장 높은 하늘 엠피레오(Empireo). 단테의 천국은 지구를 둘러싼 달·수성·금성·태양·화성·목성·토성·항성·원동천의 아홉 하늘과, 그 너머의 엠피레오로 되어 있다.'},
 {w:'인간을 넘어서는 일',ch:11,k:'말뜻',d:'원문 trasumanar. 단테가 이 자리에서 처음 지어 쓴 것으로 알려진 낱말로, ‘인간(umano)을 넘어서다’라는 뜻이다. 원문은 바로 앞에 바다의 신이 된 어부 글라우코스 이야기를 비유로 든다.'},
 {w:'천사들의 빵',ch:11,k:'종교',d:'원문 pan de li angeli. 성경(시편 78편)에서 광야의 만나를 부르는 말로, 흔히 하느님에 대한 앎(지혜)을 가리키는 말로 읽는다. ‘여기서는 그것으로 살지만 배부르지는 않는다’고 덧붙인다.'},

 {w:'화성',ch:12,k:'흐름',d:'원작은 달 다음으로 수성·금성·태양의 하늘을 지난다(천국편 제4~14곡). 수성에서는 로마 법전을 정리한 황제 유스티니아누스, 태양에서는 토마스 아퀴나스 같은 학자들을 만난다. 이 판은 그 곡들을 건너뛰었다.'},
 {w:'고조부',ch:12,k:'흐름',d:'원문에서 카차구이다는 연옥 첫째 둘레에서 백 년 넘게 돈 자기 아들이 단테의 증조부라고 말한다. 아내가 포강 골짜기에서 시집와 집안의 성이 생겼다고도 한다.'},
 {w:'황제 코라도',ch:12,k:'인물',d:'원문 lo ’mperador Currado. 흔히 제2차 십자군(1147~1149)을 이끈 독일 왕 콘라트 3세로 본다. 원문은 카차구이다가 그를 따라 ‘그 율법’의 백성과 싸우다 죽었다고 쓴다.'},
 {w:'함께 쫓겨난 어리석고 못된 동료들',ch:12,k:'시대',d:'단테와 함께 피렌체에서 추방된 백당 사람들. 그들은 무력으로 돌아가려 했고, 단테는 이 무렵 그들과 갈라섰다고 알려져 있다. 원문은 그가 ‘혼자서 한 편’이 된 것이 아름다운 일이 되리라 한다.'},

 {w:'흰 장미',ch:13,k:'종교',d:'원문 rosa sempiterna(영원한 장미). 구원받은 모든 영혼이 원형 극장처럼 층층이 앉은 자리. 단테의 천국에서 영혼들은 아홉 하늘에 흩어져 나타나지만, 실은 모두 이 장미에 자리가 있다.'},
 {w:'베르나르도',ch:13,k:'인물',d:'원문 Bernardo. 클레르보의 베르나르두스(1090~1153). 프랑스의 수도원장이자 성모에 대한 깊은 신심으로 이름난 성인이다.'},
 {w:'세 가지 빛깔에 크기가 같은 세 둘레',ch:13,k:'종교',d:'원문 tre giri di tre colori e d’una contenenza. 성부·성자·성령이 셋이면서 하나라는 삼위일체를 그린 것으로 읽는다. 그 가운데 하나에 그려진 사람의 모습은 하느님이 사람이 되었다는 성육신을 가리킨다.'},
 {w:'원의 넓이를 재려다',ch:13,k:'말뜻',d:'원문은 원을 재려다 실마리를 못 찾는 기하학자라고만 쓴다. 흔히 원과 넓이가 같은 정사각형을 자와 컴퍼스로 그리는 옛 난제(원적 문제)로 읽는다. 1882년에야 불가능하다는 것이 증명되었다.'}
]
};
(window.BOOKS=window.BOOKS||{})[window.BOOK.id]=window.BOOK;
