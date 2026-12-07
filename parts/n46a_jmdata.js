/* ================= 선계주막 · 데이터 (v296) =================
   등급: 요리·음료·술·가공품·간식은 5등급(기본) → 1등급(최상) · 재료·물고기는 하급(0) → 진귀(4) (하급=5등급 요리용 … 진귀=1등급 요리용)
   그림: jm/jm_i_*(재료) · jm_f_*(물고기) · jm_p_*(가공품) · jm_d_*(음료) · jm_s_*(술) · jm_n_*(간식) · jm_m_*(요리) */
const JM_TIERN=['하급','중급','상급','특급','진귀'];
/* 재료: 키 → [이름, 나오는 곳, 등급(0~4), 뽑기 가중치] */
const JM_ING={
 rice:['쌀','gather',0,3],barley:['보리','gather',0,2],soybean:['콩','gather',0,2],mugwort:['쑥','gather',0,1],wildgreens:['산나물','gather',0,1.5],ginger:['생강','gather',0,1],garlic:['마늘','gather',0,1],
 glutinous:['찹쌀','gather',1,2],chestnut:['밤','gather',1,1.5],bellflower:['도라지','gather',1,1],shiitake:['표고버섯','gather',1,1],sesame:['참깨','gather',1,1.5],sancho:['산초','gather',1,1],chopi:['초피','gather',1,1],
 deodeok:['더덕','gather',2,1],matsutake:['송이버섯','gather',2,1],ginseng:['인삼','gather',2,1],angelica:['당귀','gather',2,1],
 lingzhi:['영지버섯','gather',3,1],cloudflower:['구름이슬꽃','gather',3,1],seonherb:['선계 향초','gather',3,1],
 oldginseng:['천년산삼','gather',4,1],moonherb:['월하선초','gather',4,1],borneol:['용뇌향','gather',4,1],
 pheasant:['꿩고기','hunt',0,1],rabbit:['토끼고기','hunt',0,1],quailegg:['메추리알','hunt',0,1],
 duck:['오리고기','hunt',1,1],boar:['멧돼지고기','hunt',1,1],venison:['사슴고기','hunt',1,1],
 goat:['산양고기','hunt',2,1],cloudrib:['구름멧돼지 갈비','hunt',2,1],bluesteak:['청우 등심','hunt',3,1],goldegg:['금계 알','hunt',3,1],skydeer:['천록 안심','hunt',4,1],
 apple:['사과','orchard',0,1],pear:['배','orchard',0,1],jujube:['대추','orchard',0,1],
 persimmon:['감','orchard',1,1],peach:['복숭아','orchard',1,1],plum:['매실','orchard',1,1],yuja:['유자','orchard',1,1],
 pomegranate:['석류','orchard',2,1],omija:['오미자','orchard',2,1],wildgrape:['머루','orchard',2,1],bokbunja:['복분자','orchard',2,1],
 skypeach:['천도복숭아','orchard',3,1],cloudgrape:['구름포도','orchard',3,1],bando:['반도 선과','orchard',4,1]};
/* 물고기: 키 → [이름, 곳, 등급] · 테마섬은 나중에 그 섬이 있으면 열어요 */
const JM_FISH={
 crucian:['붕어','pond',0],loach:['미꾸라지','pond',0],shrimp:['민물새우','pond',0],carp:['잉어','pond',1],catfish:['메기','pond',1],mandarin:['쏘가리','pond',2],eel:['장어','pond',2],goldcarp:['금잉어','pond',3],dragoncarp:['용궁잉어','pond',4],
 smelt:['빙어','snow',0],masu:['산천어','snow',1],lenok:['열목어','snow',2],trout:['설빙송어','snow',3],icedragon:['빙룡어','snow',4],
 sweetfish:['은어','blossom',0],sakuratrout:['벚꽃송어','blossom',1],flowershrimp:['꽃새우','blossom',2],peachfish:['도화어','blossom',3],springgold:['춘풍금붕어','blossom',4],
 silvercrucian:['은빛붕어','moon',0],glowcat:['야광메기','moon',1],mooneel:['달빛장어','moon',2],moonmandarin:['월광쏘가리','moon',3],rabbitfish:['옥토어','moon',4],
 kkeokji:['꺽지','maple',0],maplecarp:['단풍잉어','maple',1],redtrout:['홍송어','maple',2],goldmaple:['황금단풍메기','maple',3],autumndragon:['추월용잉어','maple',4]};
const JM_POND={pond:'선계 연못',snow:'설경섬',blossom:'벚꽃섬',moon:'달빛섬',maple:'단풍섬'};
/* 가공품 (가공소 · 양): [이름, 등급, 재료] · 한 번에 생재료 4개(재료 수로 나눠요) → 8개 */
const JM_PRC={
 ricepowder:['쌀가루',5,['rice']],tofu:['두부',5,['soybean']],jocheong:['조청',5,['rice','barley']],
 noodle:['국수',4,['barley']],soysauce:['간장',4,['soybean']],doenjang:['된장',4,['soybean']],nuruk:['누룩',4,['barley']],
 sesameoil:['참기름',3,['sesame']],chestnutpaste:['밤소',3,['chestnut','jocheong']],yeotgangjeong:['엿강정',3,['sesame','jocheong']],
 ssiganjang:['씨간장',2,['soysauce','ginseng']],seonnuruk:['선계 누룩',2,['nuruk','cloudflower']],smokedeel:['훈제 장어',2,['eel','sesameoil']],
 goldjocheong:['금단 조청',1,['jocheong','skypeach','lingzhi']],seondan:['선단 가루',1,['oldginseng','ricepowder']]};
/* 음료(d)·술(s) (양조장 · 음): [이름, 등급, 재료, d|s] · 한 번에 6병 · 1병 = 4잔 */
const JM_BRW={
 barleytea:['보리차',5,['barley'],'d'],jujubetea:['대추차',5,['jujube'],'d'],applejuice:['사과즙',5,['apple'],'d'],
 makgeolli:['막걸리',5,['rice','nuruk'],'s'],applewine:['사과주',5,['apple','nuruk'],'s'],
 sikhye:['식혜',4,['rice','jocheong'],'d'],plumtea:['매실차',4,['plum'],'d'],yujatea:['유자차',4,['yuja'],'d'],baesuk:['배숙',4,['pear','jujube'],'d'],
 dongdongju:['동동주',4,['glutinous','nuruk'],'s'],plumwine:['매실주',4,['plum','nuruk'],'s'],yujawine:['유자주',4,['yuja','nuruk'],'s'],
 sujeonggwa:['수정과',3,['persimmon','jujube'],'d'],omijapunch:['오미자화채',3,['omija','pear'],'d'],ginsengtea:['인삼차',3,['ginseng','jujube'],'d'],
 cheongju:['청주',3,['rice','nuruk','glutinous'],'s'],bokbunjawine:['복분자주',3,['bokbunja','nuruk'],'s'],omijawine:['오미자주',3,['omija','nuruk'],'s'],wildgrapewine:['머루주',3,['wildgrape','nuruk'],'s'],
 peachpunch:['천도화채',2,['skypeach','omija'],'d'],lingzhitea:['영지차',2,['lingzhi','jujube'],'d'],dewtea:['이슬꽃차',2,['cloudflower','yuja'],'d'],
 ihwaju:['이화주',2,['ricepowder','nuruk','pear'],'s'],ginsengwine:['인삼주',2,['ginseng','cheongju'],'s'],peachwine:['천도주',2,['skypeach','seonnuruk'],'s'],
 seonokwater:['선과옥수',1,['bando','cloudflower'],'d'],oldginsengtea:['천년삼차',1,['oldginseng','jujube','jocheong'],'d'],
 bandowine:['반도선주',1,['bando','seonnuruk'],'s'],moonwine:['월하선주',1,['moonherb','seonnuruk','glutinous'],'s']};
/* 잔당 점수 [등급5..1][숙성 1~3] */
const JM_CUP={5:[2,3,3],4:[5,6,6],3:[8,10,11],2:[13,15,18],1:[18,22,25]};
/* 간식 (훈연간 · 화): [이름, 등급, 재료] · 한 번에 6개 · 인내심 회복 */
const JM_SNK={
 pheasantjerky:['꿩육포',5,['pheasant','ginger']],crucianjerky:['붕어포',5,['crucian','garlic']],smokedrabbit:['토끼 훈제',5,['rabbit','garlic']],
 smokedegg:['메추리알 훈란',4,['quailegg','sancho']],boarjerky:['멧돼지 육포',4,['boar','chopi']],catfishjerky:['메기포',4,['catfish','ginger']],smokedduck:['오리 훈제다리',4,['duck','sancho']],
 venisonjerky:['사슴 육포',3,['venison','angelica']],eeljerky:['장어포',3,['eel','sancho']],smokedmandarin:['쏘가리 훈제',3,['mandarin','angelica','garlic']],
 smokedblue:['청우 훈제육',2,['bluesteak','seonherb']],smokedgoldcarp:['금잉어 훈제',2,['goldcarp','seonherb']],smokedgoldegg:['금계 훈란',2,['goldegg','seonherb','sancho']],
 smokedskydeer:['천록 훈제육',1,['skydeer','borneol']],smokeddragoncarp:['용궁잉어 훈제',1,['dragoncarp','borneol','angelica']]};
const JM_SNK_PAT={5:20,4:30,3:40,2:50,1:60};
/* 요리 34가지: [이름, 등급, 재료, 입맛] · 정답표는 게임 안에서 ?로 가려져요 */
const JM_DISH={
 jumeokbap:['주먹밥',5,['rice'],'rice'],ssukbeomuri:['쑥버무리',5,['mugwort','ricepowder'],'tteok'],namul:['산나물무침',5,['wildgreens'],'salad'],tofufry:['두부부침',5,['tofu'],'grill'],quailgrill:['메추리알구이',5,['quailegg'],'grill'],shrimptempura:['민물새우튀김',5,['shrimp','ricepowder'],'grill'],pheasantskewer:['꿩꼬치',5,['pheasant'],'grill'],
 bibimbap:['산채비빔밥',4,['rice','wildgreens','quailegg'],'rice'],janchiguksu:['잔치국수',4,['noodle','pheasant'],'soup'],doenjangjjigae:['된장찌개',4,['doenjang','tofu','shiitake'],'soup'],rabbitstirfry:['토끼고기볶음',4,['rabbit','soysauce'],'grill'],cruciansimmer:['붕어조림',4,['crucian','soysauce'],'steam'],chestnuttteok:['밤떡',4,['glutinous','chestnut'],'tteok'],bellflowersalad:['도라지무침',4,['bellflower','sesame'],'salad'],
 smokedduckplate:['오리훈제',3,['duck','sesameoil','wildgreens'],'grill'],boarsuyuk:['멧돼지수육',3,['boar','doenjang','wildgreens'],'steam'],carpsteam:['잉어찜',3,['carp','soysauce','jujube'],'steam'],catfishstew:['메기매운탕',3,['catfish','doenjang','shiitake'],'soup'],deodeokgrill:['더덕구이',3,['deodeok','soysauce','sesameoil'],'grill'],matsutakeskewer:['송이산적',3,['matsutake','venison','soysauce'],'grill'],yaksik:['약식',3,['glutinous','chestnutpaste','jujube'],'tteok'],
 cloudgalbijjim:['구름갈비찜',2,['cloudrib','ssiganjang','chestnut'],'steam'],mandarinstew:['쏘가리매운탕',2,['mandarin','doenjang','ginseng'],'soup'],eelgrill:['장어구이',2,['smokedeel','ssiganjang'],'grill'],ginsengbaeksuk:['인삼꿩백숙',2,['pheasant','ginseng','glutinous','jujube'],'soup'],goathotpot:['산양전골',2,['goat','shiitake','tofu','ssiganjang'],'soup'],neobiani:['청우너비아니',2,['bluesteak','ssiganjang','sesameoil'],'grill'],goldeggsteam:['금계알찜',2,['goldegg','cloudflower','soysauce'],'steam'],
 sinseollo:['선계 신선로',1,['bluesteak','goldcarp','lingzhi','ssiganjang'],'soup'],skydeergrill:['천록안심구이',1,['skydeer','goldjocheong','matsutake','sesameoil'],'grill'],dragoncarpsteam:['용궁잉어찜',1,['dragoncarp','oldginseng','ssiganjang','jujube'],'steam'],bandojeonggwa:['반도정과',1,['bando','goldjocheong','chestnut','glutinous'],'tteok'],moonherbbibim:['월하선초비빔',1,['moonherb','seondan','goldegg','rice'],'rice'],gujeolpan:['오색 구절판',1,['seondan','bluesteak','lingzhi','cloudflower'],'salad']};
const JM_TASTE={rice:'밥',soup:'국물',grill:'구이',steam:'찜',tteok:'떡',salad:'무침'};
const JM_DPT={5:6,4:15,3:27,2:42,1:60},JM_DCT={5:5,4:6,3:7,2:8,1:10}; /* 요리 점수 · 기본 조리 시간(초) */
/* 아이템 정보: 창고 키 → {n, img, g(등급 1~5 또는 재료 하급~진귀), t(종류)} */
function jmInfo(k){if(JM_ING[k]){const I=JM_ING[k];return{n:I[0],img:'jm_i_'+k,t:'ing',src:I[1],tier:I[2],g:5-I[2]};}
 if(JM_FISH[k]){const I=JM_FISH[k];return{n:I[0],img:'jm_f_'+k,t:'fish',src:I[1],tier:I[2],g:5-I[2]};}
 if(JM_PRC[k]){const I=JM_PRC[k];return{n:I[0],img:'jm_p_'+k,t:'prc',g:I[1],tier:5-I[1],need:I[2]};}
 if(JM_BRW[k]){const I=JM_BRW[k];return{n:I[0],img:'jm_'+I[3]+'_'+k,t:I[3],g:I[1],need:I[2]};}
 if(JM_SNK[k]){const I=JM_SNK[k];return{n:I[0],img:'jm_n_'+k,t:'snk',g:I[1],need:I[2]};}
 if(JM_DISH[k]){const I=JM_DISH[k];return{n:I[0],img:'jm_m_'+k,t:'dish',g:I[1],need:I[2],taste:I[3]};}
 if(k==='fail')return{n:'실패한 요리',img:'jm_m_fail',t:'dish',g:6};
 return{n:k,img:'q_64',t:'?',g:5};}
const JM_EMO={ing:'🌾',fish:'🐟',prc:'🏺',d:'🍵',s:'🍶',snk:'🥓',dish:'🍲','?':'❔'};
const jmIco=(k,cls)=>ogImg(jmInfo(k).img,JM_EMO[jmInfo(k).t]||'❔',cls||'jmic');
/* 손님 종류 */
const JM_CUST={walker:{n:'길손 환수지기',pat:60,w:10,say:'편'},local:{n:'동네 도인',pat:80,w:6,say:'예'},gourmet:{n:'미식 도인',pat:42,w:3,say:'예',min:3},group:{n:'수행자 일행',pat:60,w:3,say:'예',two:1},drinker:{n:'주선 도인',pat:80,w:3,say:'예',sul:1},vip:{n:'대선인',pat:45,w:0,say:'예',vip:1}};
const JM_LINES={
 top:{편:['이건 선계에서도 못 먹어 본 맛이야!','와… 신선이 된 기분이야!'],예:['이건 선계에서도 못 먹어 본 맛이오!','허허, 천상의 맛이로다!']},
 good:{편:['맛있다! 또 올게.','음, 이 집 잘하네!'],예:['훌륭하구려.','과연 소문대로구먼.']},
 ok:{편:['음, 괜찮네.','배부르다~'],예:['음, 괜찮구려.','먹을 만하오.']},
 fail:{편:['이게… 무슨 맛이야?','으엑…'],예:['이게… 무슨 맛이오?','허, 이건 좀…']},
 late:{편:['배가 등에 붙겠어…','언제 나와요?'],예:['배가 등에 붙겠소…','한참이구려…']},
 leave:{편:['그냥 갈래!'],예:['다음에 오겠소.']}};
/* 생산 건물 (모두 중심부 5단계 · 단계 없음) */
const JM_PB={
 gather:{n:'채집터',el:'earth',out:8,kind:'raw',img:'jm_b_gather',slot:[2,3],up:{3:['gold',3000]}},
 hunt:{n:'수렵터',el:'metal',out:8,kind:'raw',img:'jm_b_hunt',slot:[1,2],up:{2:['silver',1000]}},
 orchard:{n:'과수원',el:'wood',out:8,kind:'raw',img:'jm_b_orchard',slot:[1,1],up:{}},
 process:{n:'가공소',el:'yang',out:8,kind:'prc',img:'jm_b_process',slot:[1,3],up:{2:['silver',1000],3:['jade',3000]}},
 brew:{n:'양조장',el:'yin',out:6,kind:'brw',img:'jm_b_brew',slot:[1,2],up:{2:['jade',1000]}},
 smoke:{n:'훈연간',el:'fire',out:6,kind:'snk',img:'jm_b_smoke',slot:[1,1],up:{}},
 fish:{n:'선계 연못 낚시터',el:null,kind:'fish',img:'jm_b_fish',slot:[0,0],up:{}}};
const JM_AGE_SLOT=[1,3],JM_AGE_UP={2:['silver',1000],3:['gold',3000]};
const JM_ELN={fire:'화',water:'수',wood:'목',metal:'금',earth:'토',yin:'음',yang:'양'};
/* 재료 등급 확률 [하급, 중급, 상급, 특급, 진귀] · 환수 단계 구간별 */
const JM_TIERP=[[70,30,0,0,0],[45,40,15,0,0],[25,40,28,7,0],[15,30,35,17,3],[10,25,35,22,8]];
const jmBand=st=>st>=12?4:st>=10?3:st>=7?2:st>=4?1:0;
/* 직원 단계 → 다룰 수 있는 최고 등급 (화·수) · 음양은 한 등급 낮게 */
const jmCan=st=>st>=12?1:st>=10?2:st>=7?3:st>=4?4:5;
const jmCanYY=st=>Math.min(5,jmCan(st)+1);
/* 제작 건물: 담당 속성 단계로 열리는 등급 (1→5, 4→4, 7→3, 10→2, 12→1) · 다른 속성은 5등급만 */
const jmMake=jmCan;
/* 명성 */
const JM_REP=[{n:'동',need:0,staff:3},{n:'은',need:80,staff:4},{n:'금',need:200,staff:5},{n:'옥',need:380,staff:5},{n:'황룡',need:600,staff:5}];
const JM_RK={silver:1,gold:2,jade:3,dragon:4};
/* 명성 보너스 [확률%, 최소, 최대] · 기운 · 짧은 비서(30분) · 긴 비서(8시간) · 행동력 회복 비서 */
const JM_RB=[
 {ki:[30,1,5],sh:[10,1,1],lg:[0,0,0],en:[5,1,1]},
 {ki:[40,3,10],sh:[20,1,2],lg:[2,1,1],en:[10,1,1]},
 {ki:[50,5,15],sh:[30,1,3],lg:[5,1,1],en:[15,1,2]},
 {ki:[60,10,20],sh:[40,2,4],lg:[8,1,1],en:[20,1,2]},
 {ki:[70,15,30],sh:[50,3,5],lg:[12,1,1],en:[25,1,3]}];
const JM_RB_CAP={ki:30,sh:5,lg:1,en:3},JM_RB_ITEM={sh:'tal_time',lg:'sec_t480',en:'sec_active'};
/* 물고기 교환소 [코인, 기운(하급은 3마리 → 1개)] */
const JM_FX=[[1,1/3],[2,1],[4,3],[10,8],[30,25]];
const JM_FISHP=[50,28,15,6,1];
/* 경영 */
const JM_GAME={dur:300,cust:28,rush:30,seats:8,menu:6,drinks:3,shelf:20,snk:6,maxScore:3000,fast:15,perfect:200,failPen:10,eat:5,pour:2,serve:3,clean:3,pay:2};
/* 도깨비 도둑 (도깨비 야행 그림 재사용) */
const JM_THIEF={small:{n:'꼬마 도깨비',from:60,hits:1,stay:5,img:'m_imp',take:'ing'},fast:{n:'날쌘 도깨비',from:90,hits:1,stay:2.6,img:'m_fox',take:'ing'},fat:{n:'뚱보 도깨비',from:120,hits:3,stay:7,img:'m_ogre',take:'dish'},broom:{n:'빗자루 도깨비',from:30,hits:2,stay:6,img:'m_broom',take:'mess',rep:1}};
