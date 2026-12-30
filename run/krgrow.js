/* 근두운 질주 개편 · 성장 (강화·보물·진화·보물함). 숫자는 전부 여기 모아 둬서 마지막 밸런싱 때 이 파일만 고치면 돼요 */
const KRG=(()=>{
const GN=['일반','희귀','영웅','전설','신화','태초'],GC=['#9a8f80','#3f8fd6','#a45be0','#e0962a','#e0485f','#1fa89a'];          // 보물 등급 (C·B·A·S)
const MN=GN.slice(0,5),MC=GC.slice(0,5);                        // 재료 등급 (C·B·A·S·SS)
/* 능력치 강화: 받은 표 그대로 (체력 60 · 복숭아 70 · 승천 70레벨). [그 레벨로 올리는 엽전, 값, 승천 점수%] */
const HPT=[[0,0],[800,10],[1300,15],[1800,20],[2300,25],[2800,30],[3300,35],[3800,40],[4300,45],[4800,50],[5300,55],[5800,60],[6300,65],[6800,70],[7300,75],[7800,80],[8300,85],[8800,90],[9300,95],[9800,100],[10300,105],[10800,110],[11300,115],[11800,120],[12300,125],[12800,130],[13300,135],[13800,140],[14300,145],[14800,150],[15400,155],[16000,160],[16600,165],[17200,170],[17800,175],[18400,180],[19000,185],[19600,190],[20200,195],[20800,200],[21200,203],[21600,206],[22000,209],[22400,212],[22800,215],[23200,218],[23600,221],[24000,224],[24400,227],[24800,230],[25200,233],[25600,236],[26000,239],[26400,242],[26800,246],[27200,248],[27600,251],[28000,253],[28400,256],[28800,260]],
PET=[[0,385],[800,397],[1300,412],[1800,424],[2300,438],[2800,450],[3300,465],[3800,477],[4300,491],[4800,503],[5300,516],[5800,526],[6300,536],[6800,546],[7300,556],[7800,569],[8300,579],[8800,589],[9300,599],[9800,609],[9900,618],[10000,626],[11500,634],[13000,642],[15000,650],[18000,658],[21000,667],[24000,675],[27000,683],[29800,689],[30300,695],[30800,701],[31300,705],[31800,711],[32300,716],[32800,722],[33300,728],[33800,732],[34300,738],[34800,742],[35300,746],[35800,750],[36300,754],[36800,758],[37300,762],[37800,767],[38300,771],[38800,775],[39300,779],[39800,783],[40300,787],[40800,791],[41300,795],[41800,799],[42300,803],[42800,807],[43300,812],[43800,816],[44300,820],[44800,824],[45300,830],[45800,835],[46300,840],[46800,845],[47300,850],[47800,855],[48300,860],[48800,865],[49300,870],[49800,875]],
AST=[[0,3,0],[800,3.6,0],[1300,3.9,0],[1800,4.2,0],[2300,4.5,0],[2800,4.8,0],[3300,5.1,0],[3800,5.4,0],[4300,5.7,0],[4800,6,0],[5300,6.3,0],[5800,6.6,0],[6300,6.9,0],[6800,7.2,0],[7300,7.5,0],[7800,7.8,0],[8300,8.1,0],[8800,8.4,0],[9300,8.7,0],[9800,9,0],[10300,9.2,0],[10800,9.4,0],[11300,9.6,0],[11800,9.8,0],[12300,10,0],[12800,10.2,0],[13300,10.4,0],[13800,10.6,0],[14300,10.8,0],[14800,11,0],[15300,11,1],[15800,11,2],[16300,11,3],[16800,11,4],[17300,11,5],[17800,11,6],[18300,11,7],[18800,11,8],[19300,11,9],[19800,11,10],[20300,11,11],[20800,11,12],[21300,11,13],[21800,11,14],[22300,11,15],[22800,11,16],[23300,11,17],[23800,11,18],[24300,11,19],[24800,11,20],[25300,11,21],[25800,11,22],[26300,11,23],[26800,11,24],[27300,11,25],[27800,11,26],[28300,11,27],[28800,11,28],[29300,11,29],[29800,11,30],[30300,11,31],[30800,11,32],[31300,11,33],[31800,11,34],[32300,11,35],[32800,11,36],[33300,11,37],[33800,11,38],[34300,11,39],[34800,11,40]];
const TB={hp:HPT,pe:PET,as:AST},STM={hp:HPT.length,pe:PET.length,as:AST.length};
const ST={hp:['체력 강화','추가 체력',L=>'+'+HPT[L-1][1]],pe:['떡 강화','기본 떡',L=>PET[L-1][1]+'점'],as:['승천 강화','승천 시간',L=>Math.round((AST[L-1][1]+7)*10)/10+'초'+(AST[L-1][2]?' · 승천 점수 +'+AST[L-1][2]+'%':'')]};
const stCost=(k,L)=>TB[k][L][0];   // L → L+1
/* 캐릭터·짝꿍 강화: 1→8단계, 등급별 비용, 실패해도 단계 유지 */
const CPC=[[700,1200,1700,2200,2700,3200,3700],[7000,10000,13000,16000,19000,22000,25000],[17000,19000,21000,23000,25000,29000,35000],[27000,29000,32000,34000,36000,45000,54000]],CPP=[100,100,80,65,50,40,30];
const cpOf=c=>{const g=KR2.CH[c].g;return CPC[g].map((c,i)=>[c,CPP[i]]);};
/* 보물 강화 [엽전, 성공%] (등급별 0→9강) */
const UP=[
 [[2800,100],[4200,100],[5600,100],[7000,100],[8400,100],[9800,100],[11200,100],[12500,75],[14000,75]],
 [[6600,100],[8400,100],[11200,100],[12500,75],[14600,75],[16700,75],[17200,75],[18600,75],[20000,20]],
 [[9600,100],[12300,100],[15200,100],[17000,75],[20000,75],[23000,75],[25200,75],[26000,25],[27500,20]],
 [[17000,100],[21000,100],[25000,100],[27000,50],[29000,50],[31000,50],[33000,25],[35000,20],[38000,15]]];
/* 상점: 환수코인 1개 = 엽전 400 (뽑기의 엽전·환수코인 값과 같은 비율). [환수코인, 엽전, 이름, 그림] */
const SHR=400,SH=[[10,'엽전 몇 닢'],[30,'엽전 꾸러미'],[50,'엽전 주머니'],[100,'엽전 궤짝'],[300,'엽전 보물 궤짝']].map(([h,n],i)=>({h,c:h*SHR,n,img:'sh'+(i+1)})),shBuy=(g,i)=>{const p=SH[i];if(!p)return{e:'없는 상품이에요'};if(!pay(g,'hc',p.h))return{e:'환수코인이 부족해요'};g.coin+=p.c;return{ok:1,c:p.c};};
/* 진화: 엽전(확률, 실패하면 +10%p) · 환수코인(100%, 대성공 30%부터 +10%p, 최대 80%) */
const EV={coin:[12000,26000,47000,68000],ok:[100,70,50,30],dust:[2,8,12,20],great:30,greatMax:80};
const MK=[30,150,800,4000,8000],MX=[3,15,50,120,800],TX=[8,25,60,160];                    // 선도 가루: 재료 만들기 · 재료 갈기 · 보물 갈기
/* 뽑기 */
/* 뽑기: 1번 또는 10번, 10번 묶음은 희귀 이상 1개 확정
   보물 — 엽전과 환수코인 모두 일반·희귀·영웅이 나오고, 환수코인이 살짝 더 좋음 · 어느 쪽으로 뽑아도 40번 안에 영웅 확정
   캐릭터·짝꿍 — 받은 레벨별 표에서 C=C, B=U+R, A=SR, S=SSR 이상을 더하고 레벨 1~10을 평균낸 값 (뽑기 레벨은 없음) */
const GA={tr:{n:'보물',coin:12000,hc:30,pc:[62,34,4],ph:[55,38,7],pity:40},
 pt:{n:'짝꿍',coin:18000,hc:45,P:[66,27.5,4.7,1.8]},
 ch:{n:'캐릭터',coin:24000,hc:60,P:[70.2,26.1,3.1,.6]}};
/* 픽업: 등급 확률은 그대로 두고, 같은 등급 안에서 픽업 대상이 m배 더 잘 나와요 */
/* 픽업을 바꿀 때 tt도 함께: hwansu-cards/run/tt_<이름>.webp(가로) · tt_<이름>_v.webp(세로). 비우면 기본 하늘 그림 */
const PICK={n:'서유기 일행',tt:'sy',m:3,L:['sg','sj','pj','so']};
const poolOf=(w,q)=>Object.keys(KR2.CH).filter(k=>KR2.CH[k].g===q),pw=k=>PICK.L.includes(k)?PICK.m:1;
const pickId=P=>{let r=Math.random()*P.reduce((a,k)=>a+pw(k),0);for(const k of P)if((r-=pw(k))<0)return k;return P[P.length-1];};
/* 한 번 뽑을 때 그 캐릭터·짝꿍이 나올 확률(%) */
const rateOf=(w,k)=>{const q=KR2.CH[k].g,P=poolOf(w,q);return GA[w].P[q]*pw(k)/P.reduce((a,x)=>a+pw(x),0);};
/* 보물함: 동·은·금·무지개 */
const BXC=70; /* 보물함에서 엽전이 나올 확률(%), 나머지는 재료 */
const BX=[{n:'동 보물함',c:'#c98a4e',p:45,co:[500,1500],m:[85,15,0,0,0],n2:1},{n:'은 보물함',c:'#cfe3f2',p:30,co:[1000,2500],m:[55,45,0,0,0],n2:1},{n:'금 보물함',c:'#ffd34d',p:18,co:[2000,4500],m:[20,62,18,0,0],n2:2},{n:'무지개 보물함',c:'#ff9be0',p:7,co:[4000,8000],m:[0,50,50,0,0],n2:2}];
/* 효과 설명 */
const FX={cgp:v=>'큰 엽전을 먹을 때 +'+v+'점',ho1p:v=>'호랑이 호떡이 +'+v+'점',ho2p:v=>'백호 호떡이 +'+v+'점',mt:v=>'자석 시간 +'+v+'%',ds:v=>'질주 속도 +'+v+'%',pp:v=>'짝꿍이 얻은 점수 +'+v+'%',res:v=>'구멍에서 구출 '+v+'번',hp:v=>'시작 체력 +'+v,rev:(v,n)=>'쓰러지면 체력 '+v+(/[036]$/.test(v)?'으로 ':'로 ')+(n||1)+'번 부활 (구멍 제외)',drain:v=>'체력이 '+v+'% 천천히 닳음',heal:v=>'물약 회복 +'+v+'%',dmg:v=>'부딪힐 때 피해 -'+v+'%',spd:v=>'달리는 속도 +'+v+'%',item:v=>'아이템 시간 +'+v+'%',gt:v=>'거대화 시간 +'+v+'%',dt:v=>'질주 시간 +'+v+'%',pea:v=>'모든 떡 +'+v+'점',gold:v=>'대왕 호떡이·큰 떡 +'+v+'점',fe:v=>'떡 잔치 시간 +'+v+'%',coin:v=>'엽전 +'+v+'%',cpt:v=>'엽전을 먹을 때 +'+v+'점',asc:v=>'승천 시간 +'+v+'초',ascp:v=>'승천 중 점수 +'+v+'%',smash:v=>'장애물을 부술 때 +'+v+'점',mag:v=>'미니 자력 · 떡을 끌어오는 거리 +'+v,gpt:v=>'거대화 중 떡 +'+v+'점',dpt:v=>'질주 중 떡 +'+v+'점',ki:v=>'여의주 기운 +'+v+'%',sd:v=>'장애물을 부수면 '+v+'초 질주 (9초에 한 번)',smj:v=>'장애물을 부술 때 떡 '+v+'개가 나옴',save:v=>'부딪혀도 다치지 않음 '+v+'번',magic:v=>'요술 엽전이 '+v+'% 확률로 금전'};
/* 보물: 효과와 수치는 받은 쿠키런 표(C·B·A급) 그대로예요
   [이름, 등급, 그림, 진화 전, 진화 이름, 진화 성공, 진화 대성공] · 효과 = [종류, 0강, 9강, 횟수] */
const T={
 bell:['수호 방울',0,'bell',[['hp',5,15]],'은빛 수호 방울',[['hp',15,25],['rev',10,20]],[['hp',20,30],['rev',10,20]]],
 jujube:['대추 한 알',0,'jujube',[['hp',5,15]],'꿀 대추',[['hp',10,30]],[['hp',20,40]]],
 string:['엽전 꾸러미',0,'string',[['cpt',10,20]],'비단 엽전 꾸러미',[['cpt',400,600]],[['cpt',600,800]]],
 pouch:['복주머니',0,'pouch',[['cgp',50,70]],'금실 복주머니',[['cgp',300,500]],[['cgp',500,700]]],
 basket:['선도 바구니',0,'basket',[['ho1p',10,60]],'넘치는 선도 바구니',[['ho1p',200,400]],[['ho1p',300,500]]],
 thread:['월하노인의 실',0,'thread',[['ho2p',25,70]],'붉은 인연의 실',[['ho2p',200,400]],[['ho2p',300,500]]],
 lotus:['연잎 조각',0,'lotus',[['gold',25,70]],'이슬 맺힌 연잎',[['gold',200,400]],[['gold',400,600]]],
 cone:['솔방울',0,'cone',[['asc',.3,.8]],'황금 솔방울',[['asc',1,1],['ascp',5,10]],[['asc',2,2],['ascp',5,10]]],
 pebble:['냇가 자석돌',0,'pebble',[['mt',10,20]],'반들반들 자석돌',[['mt',10,20],['pp',3,7]],[['mt',10,20],['pp',7,10]]],
 pinwheel:['바람개비',1,'pinwheel',[['spd',2,4]],'회오리 바람개비',[['spd',3,5],['item',10,10]],[['spd',4,6],['item',10,10]]],
 orb:['여의주 조각',1,'orb',[['asc',1,2]],'이어 붙인 여의주',[['asc',1,1],['ascp',5,10]],[['asc',2,2],['ascp',10,15]]],
 herb:['불로초',1,'herb',[['drain',3,4]],'천 년 불로초',[['drain',2,5]],[['drain',3,6]]],
 mirror:['청동 거울',1,'mirror',[['item',5,6]],'천도 거울',[['item',10,10],['dpt',30,130]],[['item',10,10],['dpt',50,150]]],
 bat:['도깨비 방망이',1,'bat',[['coin',3,4]],'금 도깨비 방망이',[['coin',4,5]],[['coin',6,7]]],
 toad:['금두꺼비',1,'toad',[['cgp',100,120]],'왕관 쓴 금두꺼비',[['cgp',300,500],['cpt',200,400]],[['cgp',500,1000],['cpt',300,500]]],
 lantern:['청사초롱',1,'lantern',[['ho2p',50,150]],'달빛 청사초롱',[['ho2p',100,300],['ho1p',100,200]],[['ho2p',200,400],['ho1p',200,300]]],
 shoe:['짚신 한 짝',1,'shoe',[['ds',5,10]],'비단 꽃신',[['ds',5,10],['hp',40,40]],[['ds',5,10],['hp',60,60]]],
 conch:['소라고둥',1,'conch',[['cpt',20,30]],'소라 노리개',[['cpt',500,700]],[['cpt',700,1000]]],
 sesame:['깨강정',1,'sesame',[['ho1p',20,70]],'꿀 깨강정',[['ho1p',200,500]],[['ho1p',300,600]]],
 mochi:['찹쌀떡',1,'mochi',[['gold',50,150]],'꿀 찹쌀떡',[['gold',200,400]],[['gold',400,600]]],
 shell:['거북 등껍질',2,'shell',[['dmg',5,6]],'현무 등껍질',[['dmg',5,10],['heal',2,4]],[['dmg',5,10],['heal',3,5]]],
 haetae:['해태 부적',2,'haetae',[['rev',10,20]],'불꽃 해태 부적',[['rev',10,20,2]],[['rev',10,20,3]]],
 thunder:['천둥 부적',2,'thunder',[['smash',1200,4000]],'뇌신의 부적',[['smash',4200,7000],['ds',5,10]],[['smash',4700,7500],['ds',5,10]]],
 feather:['질풍 깃털',2,'feather',[['ds',5,10]],'봉황 깃털',[['ds',5,5],['dpt',100,270]],[['ds',5,5],['dpt',130,300]]],
 glass:['유리 구름',2,'glass',[['gold',100,300]],'무지개 유리 구름',[['gold',300,500],['drain',2,3]],[['gold',500,1000],['drain',3,4]]],
 gourd:['약수 호리병',2,'gourd',[['heal',2,4]],'옥 약수 호리병',[['heal',2,4],['drain',1,2]],[['heal',3,5],['drain',2,3]]],
 drum:['장단 북',2,'drum',[['fe',10,15]],'잔치 북',[['fe',10,15],['ho1p',300,700]],[['fe',10,15],['ho1p',400,800]]],
 rouge:['연지함',2,'rouge',[['ho2p',100,300]],'모란 연지함',[['ho2p',200,400],['ho1p',100,200]],[['ho2p',300,500],['ho1p',100,200]]],
 oil:['동백기름',2,'oil',[['ho1p',50,100],['fe',10,20]],'향긋한 동백기름',[['ho1p',300,600],['fe',10,20]],[['ho1p',400,700],['fe',10,20]]],
 sundial:['해시계',2,'sundial',[['asc',.5,1]],'황금 해시계',[['asc',1,1],['ascp',5,10]],[['asc',2,2],['ascp',5,10]]],
 abacus:['놋쇠 주판',2,'abacus',[['coin',3,5]],'은빛 주판',[['coin',6,8]],[['coin',8,10]]],
 riceball:['커다란 주먹밥',2,'riceball',[['item',5,7]],'오색 주먹밥',[['item',5,5],['gpt',100,200]],[['item',5,5],['gpt',150,250]]],
 hammer:['장사의 나무망치',2,'hammer',[['smash',5300,8000]],'천하장사의 돌망치',[['smash',8300,11000],['rev',30,40]],[['smash',11300,14000],['rev',30,40]]],
 jar:['복돼지 항아리',2,'jar',[['cpt',40,60]],'배부른 복돼지 항아리',[['cpt',300,500],['cgp',300,500]],[['cpt',500,1000],['cgp',400,600]]],
 clog:['바람 나막신',2,'clog',[['spd',3,5]],'불꽃 나막신',[['spd',3,5],['rev',10,10,2]],[['spd',4,6],['rev',10,10,3]]],
 horse:['천리마 편자',2,'horse',[['ds',5,10]],'강철 천리마 편자',[['ds',10,10],['dpt',130,230]],[['ds',10,10],['dpt',150,250]]],
 /* S급은 나중에 */
 elixir:['불사의 선단',3,'elixir',[['drain',4,7]],'태상노군의 금단',[['drain',4,7],['rev',20,40]],[['drain',5,8],['rev',30,50]]],
 pearl:['용왕의 여의주',3,'pearl',[['ascp',5,10]],'승천한 여의주',[['ascp',8,13]],[['ascp',10,15]]],
 fan:['파초선',3,'fan',[['dpt',100,300]],'철선공주의 파초선',[['dpt',200,400],['dt',5,5]],[['dpt',300,500],['dt',5,5]]],
 coral:['용궁 산호',3,'coral',[['drain',3,6],['res',1,1]],'만 년 산호',[['drain',3,6],['res',2,2]],[['drain',4,7],['res',3,3]]]};
/* 만렙 보물: x+캐릭터(5성) · y+짝꿍(5단계)을 이루면 한 번씩 받아요. 뽑기에 안 나오고, 강화·갈기는 없고, 진화만 있어요.
   수치는 받은 쿠키런 표의 9강 값 기준 · 진화는 수치가 오르고, 대성공은 효과가 하나 더 붙거나 횟수가 늘어요 · 맨 끝은 진화 재료 */
const TX5={
 xcl:['근두운조각',0,'xcl',[['spd',4,4]],'황금 근두운',[['spd',5,5]],[['spd',6,6],['hp',20,20]],["paper", "pine"]],
 xps:['복숭아나무묘목',0,'xps',[['hp',20,20]],'선계 복숭아나무',[['hp',35,35]],[['hp',45,45],['heal',3,3]],["mud", "pine"]],
 xgu:['구름여의주',1,'xgu',[['asc',1.5,1.5]],'무지개 구름여의주',[['asc',2,2],['ascp',10,10]],[['asc',2.5,2.5],['ascp',15,15]],["paper", "silk", "silver"]],
 xpo:['포도송이',1,'xpo',[['smash',4000,4000]],'탱글탱글 왕포도송이',[['smash',7000,7000],['ds',5,5]],[['smash',7500,7500],['ds',10,10]],["pine", "bark", "date"]],
 xyg:['유과 고양이발바닥',1,'xyg',[['pp',7,7]],'꿀 바른 유과 발바닥',[['pp',10,10]],[['pp',15,15],['mt',20,20]],["rice", "silk", "date"]],
 xym:['약과',1,'xym',[['cpt',300,300]],'꿀 흐르는 약과',[['cpt',700,700]],[['cpt',1000,1000],['cgp',500,500]],["rice", "date", "silver"]],
 xdu:['팥 콩고물',2,'xdu',[['drain',4,4]],'꿀 버무린 팥 콩고물',[['drain',6,6]],[['drain',7,7],['heal',5,5]],["date", "amber", "ember"]],
 xsu:['식혜 한 사발',2,'xsu',[['dpt',200,200]],'살얼음 동동 식혜',[['dpt',300,300]],[['dpt',400,400],['dt',10,10]],["date", "pearlm", "amber"]],
 xto:['탐스러운 송편',2,'xto',[['heal',5,5]],'오색 꽃송편',[['heal',8,8]],[['heal',10,10],['drain',2,2]],["silk", "crane", "pearlm"]],
 xhw:['진달래 화전',2,'xhw',[['spd',4,4]],'꽃잎 가득 진달래 화전',[['spd',6,6]],[['spd',7,7],['ds',10,10]],["date", "amber", "crane"]],
 xkg:['홍시',2,'xkg',[['dmg',8,8]],'주렁주렁 곶감',[['dmg',12,12]],[['dmg',15,15],['drain',3,3]],["date", "ember", "amber"]],
 xdr:['도토리',2,'xdr',[['smj',3,3]],'황금 도토리',[['smj',4,4]],[['smj',5,5],['smash',2000,2000]],["bark", "amber", "ember"]],
 xpj:['상보심금파',2,'xpj',[['smash',8000,8000]],'빛나는 상보심금파',[['smash',11000,11000]],[['smash',13000,13000],['coin',5,5]],["tile", "ember", "amber"]],
 xso:['월아산',2,'xso',[['sd',0.8,0.8]],'물결의 월아산',[['sd',1,1]],[['sd',1.2,1.2],['dpt',150,150]],["silver", "pearlm", "crane"]],
 xsj:['삼장법사의 석장',2,'xsj',[['heal',4,4],['drain',3,3]],'구환석장',[['heal',6,6],['drain',4,4]],[['heal',7,7],['drain',5,5],['hp',30,30]],["silver", "amber", "crane"]],
 xkj:['청양고추편',3,'xkj',[['ds',10,10],['dpt',200,200]],'불타는 청양고추편',[['ds',10,10],['dpt',350,350]],[['ds',15,15],['dpt',450,450],['dt',5,5]],["ember", "amber", "crane"]],
 xmb:['매끈한 복숭아',3,'xmb',[['mag',15,15]],'말랑한 물복숭아',[['mag',20,20]],[['mag',30,30],['pea',30,30]],["pearlm", "amber", "crane"]],
 xdb:['까칠한 복숭아',3,'xdb',[['save',1,1]],'단단한 딱복숭아',[['save',1,1],['dmg',10,10]],[['save',2,2],['dmg',10,10]],["amber", "ember", "pearlm"]],
 xsg:['여의봉',3,'xsg',[['smash',7000,7000],['sd',0.8,0.8]],'여의금고봉',[['smash',10000,10000],['sd',1,1]],[['smash',12000,12000],['sd',1.1,1.1],['ds',10,10]],["ember", "amber", "crane"]],
 ycl:['구름 방석',0,'ycl',[['res',1,1]],'무지개 구름 방석',[['res',1,1],['ki',5,5]],[['res',2,2],['ki',5,5]],["paper", "rope"]],
 yps:['물뿌리개 꼭지',0,'yps',[['gt',6,6]],'금빛 물뿌리개 꼭지',[['gt',10,10],['gpt',250,250]],[['gt',10,10],['gpt',300,300],['hp',10,10]],["mud", "rope"]],
 ygu:['여의주사과 씨앗',1,'ygu',[['ki',5,5]],'싹 튼 여의주사과 씨앗',[['ki',7,7]],[['ki',8,8],['asc',1,1]],["mud", "silver", "silk"]],
 ypo:['신 포도즙 한 병',1,'ypo',[['heal',3,3]],'오래 묵힌 신 포도즙',[['heal',5,5]],[['heal',6,6],['drain',2,2]],["pine", "date", "tile"]],
 yyg:['조청 숟가락',1,'yyg',[['hp',30,30]],'은빛 조청 숟가락',[['hp',45,45]],[['hp',60,60],['heal',2,2]],["rice", "silver", "date"]],
 yym:['쌍둥이 약과틀',1,'yym',[['pea',30,30]],'금테 쌍둥이 약과틀',[['pea',50,50]],[['pea',70,70],['fe',10,10]],["rice", "bark", "date"]],
 ydu:['고물 체',2,'ydu',[['dt',10,10]],'비단 고물 체',[['dt',10,10],['dpt',170,170]],[['dt',15,15],['dpt',200,200],['ds',5,5]],["silk", "crane", "amber"]],
 ysu:['밥알 폭죽',2,'ysu',[['smash',5000,5000]],'잔치 밥알 폭죽',[['smash',7000,7000]],[['smash',7500,7500],['smj',2,2]],["silk", "ember", "crane"]],
 yto:['떡메',2,'yto',[['gold',300,300]],'달나라 떡메',[['gold',500,500]],[['gold',1000,1000],['fe',10,10]],["bark", "pearlm", "amber"]],
 yhw:['조청 단지',2,'yhw',[['drain',4,4]],'꿀빛 조청 단지',[['drain',5,5]],[['drain',6,6],['dmg',8,8]],["tile", "amber", "ember"]],
 ykg:['감꼭지 부적',2,'ykg',[['rev',20,20,1]],'금실 감꼭지 부적',[['rev',25,25,2]],[['rev',25,25,3]],["silk", "amber", "ember"]],
 ydr:['꿀떡 저글링 공',2,'ydr',[['pp',8,8]],'꿀 바른 저글링 공',[['pp',12,12]],[['pp',15,15],['pea',30,30]],["date", "pearlm", "amber"]],
 ypj:['멧돼지 엽전 주머니',2,'ypj',[['coin',5,5]],'두둑한 엽전 주머니',[['coin',8,8]],[['coin',10,10],['cpt',500,500]],["bark", "amber", "pearlm"]],
 yso:['물거북 등딱지 조각',2,'yso',[['dmg',8,8],['heal',3,3]],'옥빛 물거북 등딱지',[['dmg',10,10],['heal',5,5]],[['dmg',10,10],['heal',6,6],['drain',2,2]],["tile", "pearlm", "crane"]],
 ysj:['백룡의 비늘',2,'ysj',[['ki',8,8]],'빛나는 백룡의 비늘',[['ki',10,10]],[['ki',12,12],['ascp',10,10]],["silver", "pearlm", "crane"]],
 ykj:['고추장 단지',3,'ykj',[['smash',6000,6000]],'태양초 고추장 단지',[['smash',9000,9000]],[['smash',11000,11000],['dpt',150,150]],["ember", "amber", "pearlm"]],
 ymb:['햇살 한 줌',3,'ymb',[['drain',5,5]],'한낮의 햇살',[['drain',7,7]],[['drain',8,8],['heal',5,5]],["ember", "amber", "crane"]],
 ydb:['달빛 조각',3,'ydb',[['dmg',10,10],['hp',20,20]],'보름달 조각',[['dmg',15,15],['hp',40,40]],[['dmg',15,15],['hp',60,60],['save',1,1]],["pearlm", "crane", "amber"]],
 ysg:['분신 털 한 가닥',3,'ysg',[['smj',3,3]],'금빛 분신 털',[['smj',4,4],['pp',10,10]],[['smj',5,5],['pp',15,15],['smash',3000,3000]],["crane", "amber", "ember"]]};
Object.assign(T,TX5);const mtOf=(k,id)=>(k==='ch'?'x':'y')+id;
/* 떡 70레벨 이름 (그림 a/jel.webp, 가로 10칸 x 7줄) */
const JN='볶은 콩 모양 떡,땅콩 모양 떡,은행알 모양 떡,대추 모양 떡,밤톨 모양 떡,앵두 모양 떡,오디 모양 떡,산딸기 모양 떡,머루송이 모양 떡,도토리묵 모양 떡,살구 모양 떡,자두 모양 떡,귤 모양 떡,유자 모양 떡,참외 모양 떡,배 모양 떡,단감 모양 떡,석류 모양 떡,수박 조각 모양 떡,복숭아 모양 떡,인절미,절편,쑥 송편,분홍 송편,꿀떡,찹쌀떡,시루떡,경단 꼬치,무지개떡,꽃 송편,엿가락 모양 떡,호박엿 모양 떡,깨강정 모양 떡,쌀강정 모양 떡,매작과 모양 떡,다식 모양 떡,유과 모양 떡,연근 정과 모양 떡,약과 모양 떡,꽃 약과 모양 떡,군밤 모양 떡,군고구마 모양 떡,찐 옥수수 모양 떡,호두과자 모양 떡,꽈배기 모양 떡,호떡,붕어빵 모양 떡,떡꼬치,달고나 모양 떡,계란빵 모양 떡,곶감 모양 떡,홍시 모양 떡,양갱 모양 떡,매실 얼음 모양 떡,오미자 얼음 모양 떡,식혜 그릇 모양 떡,수정과 그릇 모양 떡,수박 화채 모양 떡,꽃 얼음 모양 떡,팥빙수 모양 떡,매화 화전 모양 떡,연꽃 다식 모양 떡,구름 솜사탕 모양 떡,별사탕 모양 떡,보름달 떡,옥토끼 떡,금가루 약과 모양 떡,봉황 알사탕 모양 떡,여의주 사탕 모양 떡,빛나는 천도복숭아 모양 떡'.split(','),JT='산에서 주운 열매,제철 과일,떡집,한과 상자,장터 간식,시원한 상,신선의 잔칫상'.split(',');
/* 체력·승천 그림 이름: 10레벨마다 (a/lhp.webp, a/las.webp) */
const LN={hp:['박 호리병','청자 호리병','옻칠 약단지','옥 호리병','수정 약병','금 봉황 호리병'],pe:JT,as:['돌 여의주','물빛 여의주','불꽃 여의주','번개 여의주','용 발톱 여의주','은하수 여의주','황룡 여의주']};
/* 진화 재료 [이름, 등급] */
const M={pine:['마른 솔잎',0],paper:['찢어진 창호지',0],rope:['새끼줄 토막',0],rice:['묵은 쌀알',0],ash:['타고 남은 향',0],mud:['황토 한 줌',0],
 date:['말린 대추',1],tile:['깨진 기와',1],silver:['은방울 조각',1],bark:['도깨비 나무껍질',1],silk:['누에고치 실',1],
 amber:['호박 보석 조각',2],crane:['학의 깃털',2],pearlm:['용궁 진주',2],ember:['꺼지지 않는 불씨',2],
 phoenix:['봉황의 꽁지깃',3],scale:['이무기 비늘',3],ginseng:['천 년 산삼',3],
 orbp:['여의주 파편',4],seed:['선도 씨앗',4]};
/* 첫 출시: 일반 9 · 희귀 11 · 영웅 16. 전설은 LATER에 두고 나중에 열어요 */
const LATER=['elixir','pearl','fan','coral'];
const MG=g=>Object.keys(M).filter(k=>M[k][1]===g),IDS=Object.keys(T).filter(k=>!LATER.includes(k)&&!TX5[k]),MAT=Object.keys(M).filter(k=>M[k][1]<=2);
const RC=[[0,0],[0,1,1],[1,2,2],[2,3,4]];
function recipe(id){if(TX5[id])return T[id][7];const g=T[id][1],n=IDS.filter(i=>T[i][1]===g).indexOf(id),used={};return RC[g].map((q,i)=>{const L=MG(q);let k=(n+i*2)%L.length;while(used[L[k]])k=(k+1)%L.length;used[L[k]]=1;return L[k];});}
const rnd=()=>Math.random()*100,pick=P=>{let r=Math.random()*P.reduce((a,b)=>a+b,0),i=0;while(i<P.length-1&&r>=P[i])r-=P[i++];return i;};
const fresh=()=>({v:2,own:{ch:['cl'],pt:[]},pc:{ch:{},pt:{}},cp:'',coin:0,hc:0,dust:0,st:{hp:1,pe:1,as:1},cur:'cl',cl:{},pl:{},tr:[],eq:[],mat:{},box:[],pity:0,gr:[30,30,30,30],uid:1,look:0});
/* 보물 효과: 강화 단계만큼 0강→9강 사이 값 */
function eff(t){const d=T[t.id],L=t.ev===2?d[6]:t.ev?d[5]:d[3];return L.map(([k,a,b,n])=>{const v=a+(b-a)*t.lv/9,f=/^(asc|drain|heal|spd|item|coin|dmg|ds|mt|fe|ascp|pp|sd)$/.test(k)?10:1;return[k,Math.round(v*f)/f,n||1];});}
const tname=t=>T[t.id][t.ev?4:0];
/* 달리기에 넣을 능력 합계 */
function mods(g){const R={rev:[],pe:PET[g.st.pe-1][1],hp:HPT[g.st.hp-1][1],asc:AST[g.st.as-1][1]-8,ascp:AST[g.st.as-1][2],ch:lv(g,'ch'),pt:lv(g,'pt')};for(const u of g.eq){const t=g.tr.find(t=>t.u===u);if(t)for(const [k,v,n] of eff(t)){if(k==='rev')for(let i=0;i<n;i++)R.rev.push(v);else R[k]=Math.round(((R[k]||0)+v)*10)/10;}}{const q=(g.ob||{})[g.cur];if(q)R.bo=q.lv;for(const [k,v] of obFx(g,g.cur))R[k]=Math.round(((R[k]||0)+v)*10)/10;}for(const [k,v] of cosFx(g,g.cur))R[k]=Math.round(((R[k]||0)+v)*10)/10;return R;}
/* 아래 동작은 모두 {ok, ...} 로 돌려줘요 */
const pay=(g,k,n)=>{if(g[k]<n)return 0;g[k]-=n;return 1;};
const stUp=(g,k)=>{const L=g.st[k];if(L>=STM[k])return{e:'최고 레벨이에요'};if(!pay(g,'coin',stCost(k,L)))return{e:'엽전이 부족해요'};g.st[k]++;return{ok:1};};
const wh=(g,k)=>k==='ch'?g.cur:g.cp,lv=(g,k)=>k==='ch'?SL[star(g,k,g.cur)]:g.pl[g.cp]||1;
const SL=[1,2,3,4,6,8];   // 별 0~5개일 때 특기 단계
const cpUp=(g,k,pc)=>{const L=lv(g,k),O=k==='ch'?g.cl:g.pl;if(L>=8)return{e:'최고 단계예요'};const w=wh(g,k);if(!w)return{e:'짝꿍이 없어요'};if(pc==='pc'){if((g.pc[k][w]||0)<L)return{e:'조각이 부족해요'};g.pc[k][w]-=L;O[w]=L+1;return{ok:1,d:k==='pt'?jogX(g,w):0};}const [c,p]=cpOf(w)[L-1];if(!pay(g,'coin',c))return{e:'엽전이 부족해요'};if(rnd()<p){O[w]=L+1;return{ok:1,d:k==='pt'?jogX(g,w):0};}return{ok:0};};
const trUp=(g,t)=>{if(TX5[t.id])return{e:'만렙 보물은 강화가 없어요'};if(t.lv>=9)return{e:'최고 단계예요'};const [c,p]=UP[tgr(t)][t.lv];if(!pay(g,'coin',c))return{e:'엽전이 부족해요'};if(rnd()<p){t.lv++;return{ok:1};}return{ok:0};};
const tgr=t=>T[t.id][1];
const evOk=t=>Math.min(100,EV.ok[tgr(t)]+(t.f||0)*10);
/* 진화: 엽전만 써요. 성공하면 그중 gr%가 대성공 (대성공이 아니면 다음 확률 +10%, 최대 80%) */
const trEv=(g,t)=>{const q=tgr(t),R=recipe(t.id);if(t.ev)return{e:'이미 진화했어요'};if(R.some(m=>!(g.mat[m]>0)))return{e:'재료가 부족해요'};if(!pay(g,'coin',EV.coin[q]))return{e:'엽전이 부족해요'};
 if(rnd()>=evOk(t)){t.f=(t.f||0)+1;g.dust+=EV.dust[q];return{ok:0,d:EV.dust[q]};}R.forEach(m=>g.mat[m]--);t.f=0;const gr=rnd()<g.gr[q]?1:0;g.gr[q]=gr?EV.great:Math.min(EV.greatMax,g.gr[q]+10);t.ev=gr?2:1;return{ok:1,great:gr};};
const mkMat=(g,m)=>{const c=MK[M[m][1]];if(!pay(g,'dust',c))return{e:'선도 가루가 부족해요'};g.mat[m]=(g.mat[m]||0)+1;return{ok:1};};
const grMat=(g,m)=>{if(!(g.mat[m]>0))return{e:'재료가 없어요'};g.mat[m]--;g.dust+=MX[M[m][1]];return{ok:1,d:MX[M[m][1]]};};
const txDust=t=>Math.round(TX[tgr(t)]*(1+.1*t.lv)+(t.ev?recipe(t.id).reduce((a,m)=>a+MX[M[m][1]],0)*(t.ev===2?3:1):0));
const grTr=(g,t)=>{if(TX5[t.id])return{e:'만렙 보물은 갈 수 없어요'};const d=txDust(t);g.dust+=d;g.tr=g.tr.filter(x=>x!==t);g.eq=g.eq.filter(u=>u!==t.u);return{ok:1,d};};
/* 곡옥과 승급: 캐릭터 뽑기는 완제(SF%) 아니면 곡옥 1~3개(SP). 해금 20개, 1~5성 20·30·50·70·100개(모두 290개)
   이미 있는 캐릭터의 완제는 곡옥 20개. 별은 곡옥 + 엽전으로 올리고(항상 성공) 특기가 세져요 */
const SOUL=[20,20,30,50,70,100],SF=10,SP=[50,30,20];
const soulN=(w,id,s)=>SOUL[s+1];
const starC=(id,s)=>{const c=CPC[KR2.CH[id].g];return[c[0],c[1],c[2],c[3]+c[4],c[5]+c[6]][s];};
const star=(g,w,id)=>(g.sr&&g.sr[w][id])||0;
const soulAdd=(g,w,id,n)=>{const P=g.pc[w];P[id]=(P[id]||0)+n;if(!g.own[w].includes(id)&&P[id]>=SOUL[0]){P[id]-=SOUL[0];g.own[w].push(id);if(w==='pt'&&!g.cp)g.cp=id;return 1;}return 0;};
const starUp=(g,w)=>{const id=wh(g,w);if(!id)return{e:'짝꿍이 없어요'};const s=star(g,w,id);if(s>=5)return{e:'최고 등급이에요'};const n=soulN(w,id,s);if((g.pc[w][id]||0)<n)return{e:'곡옥이 부족해요'};if(!pay(g,'coin',starC(id,s)))return{e:'엽전이 부족해요'};if(n)g.pc[w][id]-=n;g.sr=g.sr||{ch:{},pt:{}};g.sr[w][id]=s+1;return{ok:1};};
const HM=10,HT=72e5;
const CK={now:()=>Date.now()};   // 본 게임이 자기 시각으로 바꿔 줘요
/* t: 다음 하트를 세기 시작한 때. 가득 차 있으면 0 */
const hz=(g,now=CK.now())=>{const h=g.ht=g.ht||{n:HM,t:0};if(h.n>=HM)h.t=0;else{if(!h.t||h.t>now)h.t=now;const k=Math.min(HM-h.n,Math.floor((now-h.t)/HT));if(k>0){h.n+=k;h.t+=k*HT;if(h.n>=HM)h.t=0;}}return h;};
const hUse=g=>{const h=hz(g);if(h.n<1)return 0;h.n--;hz(g);return 1;};
const hDay=()=>new Date(CK.now()+3*36e5).toISOString().slice(0,10);   // 한국 시각 오전 6시 기준
const hSent=g=>{const d=hDay();if(!g.hs||g.hs.d!==d)g.hs={d,l:[]};return g.hs.l;};
const hSend=(g,u)=>{const L=hSent(g);if(L.includes(u))return{e:'오늘은 이미 보냈어요'};L.push(u);(g.mail=g.mail||[]).push({f:u,n:1,t:1});return{ok:1};};
const hGet=g=>{const h=hz(g),n=(g.mail||[]).reduce((a,m)=>a+m.n,0);h.n+=n;g.mail=[];return n;};
const PKP=k=>KR2.CH[k].g>=3?10:30,pkHit=()=>{let r=Math.random()*PICK.L.reduce((a,k)=>a+PKP(k),0);for(const k of PICK.L)if((r-=PKP(k))<0)return k;return PICK.L[0];};
const PKN=50,pkLeft=(g,w)=>PKN-((g.pkc&&g.pkc[w])||0);   // 픽업 천장: 50번째마다 픽업 4종 중 하나가 완제로(전설 10%, 영웅 30%씩)
const GX=[2,6,15,40];   // 5성 캐릭터의 곡옥 1개 = 선도 가루 (등급별)
const trAdd=(g,id)=>{const t={u:g.uid,id,lv:0,ev:0};if(g.tr.some(x=>x.id===id)){const d=TX[T[id][1]];g.dust+=d;t.du=d;return t;}g.uid++;g.tr.push(t);return t;};
/* 곡옥 갈기: 5성까지 키운 캐릭터의 곡옥만, 직접 눌렀을 때만 */
const grGok=(g,id,n)=>{if(!KR2.CH[id]||star(g,'ch',id)<5||!g.own.ch.includes(id))return{e:'5성까지 키운 캐릭터의 곡옥만 갈 수 있어요'};n=Math.min(Math.floor(n),g.pc.ch[id]||0);if(!(n>0))return{e:'곡옥이 없어요'};const d=n*GX[KR2.CH[id].g];g.pc.ch[id]-=n;g.dust+=d;return{ok:1,n,d};};
const jogX=(g,id)=>{if((g.pl[id]||1)<8)return 0;const n=g.pc.pt[id]||0;if(!n)return 0;const d=n*TX[KR2.CH[id].g];g.pc.pt[id]=0;g.dust+=d;return d;};
/* 만렙 보물 주기: 5성 캐릭터 · 5단계 짝꿍마다 한 번 (g.mtr에 적어 둬요) → 새로 받은 보물 목록 */
const MT5=5,mtGive=g=>{const R=g.mtr=g.mtr||{},L=[],ad=id=>{if(!T[id]||R[id])return;R[id]=1;const t={u:g.uid++,id,lv:0,ev:0};g.tr.push(t);L.push(t);};
 g.own.ch.forEach(c=>{if(star(g,'ch',c)>=5)ad(mtOf('ch',c));});g.own.pt.forEach(p=>{if((g.pl[p]||1)>=MT5)ad(mtOf('pt',p));});return L;};
/* 다 키운 짝꿍에게 남아 있던 조각을 한 번에 가루로 (들어올 때 확인) · 캐릭터 곡옥은 그대로 둬요 */
const sweep=g=>[...Object.keys(g.pc.pt).filter(k=>KR2.CH[k]).map(k=>jogX(g,k))].reduce((a,b)=>a+b,0);
/* 뽑기권 g.tk: c 엽전 · h 환수코인 + ch·pt·tr. 한 장에 그 뽑기 한 번 (확률·확정 횟수도 똑같이 쌓여요) */
const TKN={cch:'엽전 캐릭터 뽑기권',cpt:'엽전 짝꿍 뽑기권',ctr:'엽전 보물 뽑기권',hch:'환수코인 캐릭터 뽑기권',hpt:'환수코인 짝꿍 뽑기권',htr:'환수코인 보물 뽑기권'},tkN=(g,k)=>(g.tk&&g.tk[k])||0;
const pull=(g,n,hc,w='tr',tk)=>{const c=GA[w];if(tk){const k=(hc?'h':'c')+w;if(tkN(g,k)<n)return{e:'뽑기권이 부족해요'};g.tk[k]-=n;}else if(!pay(g,hc?'hc':'coin',(hc?c.hc:c.coin)*n))return{e:(hc?'환수코인':'엽전')+'이 부족해요'};const L=[];
 for(let i=0;i<n;i++){const last=n===10&&i===9&&!L.some(x=>x.q>=1);
  if(w==='tr'){let q=pick(hc?c.ph:c.pc);if(++g.pity>=c.pity)q=2;if(last)q=Math.max(q,1);if(q===2)g.pity=0;const P=IDS.filter(k=>T[k][1]===q),t=trAdd(g,P[Math.floor(Math.random()*P.length)]);L.push({q,t});continue;}
  const p=c.P;let q=last?1+pick(p.slice(1)):pick(p);g.pkc=g.pkc||{ch:0,pt:0};const hit=++g.pkc[w]>=PKN;if(hit){g.pkc[w]=0;}const id=hit?pkHit():pickId(poolOf(w,q));if(hit)q=KR2.CH[id].g;const had=g.own[w].includes(id);if(w==='pt'){if(!had){g.own.pt.push(id);if(!g.cp)g.cp=id;}else g.pc.pt[id]=(g.pc.pt[id]||0)+1;L.push({q,id,nw:!had,full:!had,dup:had,hit,du:jogX(g,id)});continue;}const full=hit||Math.random()*100<SF;
  if(full&&!had){g.own[w].push(id);if(w==='pt'&&!g.cp)g.cp=id;L.push({q,id,nw:1,full,hit});}
  else{const n=full?SOUL[0]:1+pick(SP);const nw=soulAdd(g,w,id,n);L.push({q,id,n,full,nw,un:nw,hit,du:0});}}
 return{ok:1,L};};
/* 유물: 에피소드마다 하나. 무지개 보물함에서 낮은 확률로 보석이 나오고(이미 가진 보석은 다시 안 나옴), 다 채우면 보상 하나를 무작위로 받아요.
   받은 보상은 다음에 빠지고, 13가지를 모두 받으면 그 뒤로는 엽전만 나와요. 보상: [종류, 값, 이름] · 마지막이 특별 보상 */
const RLP=30,RLC=1500;
const RL=[{k:'e1',n:'천지인 떡시루',ep:'이야기 1',img:'rl1',w:310,h:318,p:66,g:[['하늘 조각','rg0',122,135],['땅 조각','rg1',71,201],['사람 조각','rg2',169,201]],
 R:[['hc',100,'환수코인 100개'],['hc',200,'환수코인 200개'],['coin',10000,'엽전 10,000'],['coin',30000,'엽전 30,000'],['dust',500,'선도 가루 500'],['dust',800,'선도 가루 800'],['dust',2500,'선도 가루 2,500'],['m1',2,'희귀 재료 2개'],['m1',4,'희귀 재료 4개'],['m2',2,'영웅 재료 2개'],['box',3,'은 보물함 3개'],['tr',1,'희귀 보물 1개'],['tr',2,'영웅 보물 1개']]}];
const rlS=(g,e)=>{g.rl=g.rl||{};return g.rl[RL[e].k]=g.rl[RL[e].k]||{h:[],r:[],n:0};};
const rlGet=(g,e=0)=>{const s=rlS(g,e),L=RL[e].g.map((x,i)=>i).filter(i=>!s.h.includes(i));if(!L.length)return -1;const i=L[Math.floor(Math.random()*L.length)];s.h.push(i);return i;};
const rlOpen=(g,e=0)=>{const s=rlS(g,e),P=RL[e];if(s.h.length<P.g.length)return{e:'조각을 다 모으면 열 수 있어요'};s.h=[];s.n++;const L=P.R.map((x,i)=>i).filter(i=>!s.r.includes(i));if(!L.length){g.coin+=RLC;return{ok:1,t:'엽전 '+RLC.toLocaleString(),k:'coin'};}
 const i=L[Math.floor(Math.random()*L.length)],[k,v,t]=P.R[i],o={ok:1,i,k,t,sp:i===P.R.length-1};s.r.push(i);
 if(k==='m1'||k==='m2'){o.R=[];const Q=MG(k==='m1'?1:2);for(let z=0;z<v;z++){const m=Q[Math.floor(Math.random()*Q.length)];g.mat[m]=(g.mat[m]||0)+1;o.R.push(m);}}else if(k==='box')for(let z=0;z<v;z++)g.box.push(1);else if(k==='tr'){const Q=IDS.filter(d=>T[d][1]===v);o.T=trAdd(g,Q[Math.floor(Math.random()*Q.length)]);}else g[k]+=v;return o;};
const openBox=(g,i)=>{const e=0;if(g.box[i]===3&&rlS(g,e).h.length<RL[e].g.length&&rnd()<RLP){const b=BX[3];g.box.splice(i,1);return{ok:1,R:[],b,rl:RL[e].g[rlGet(g,e)]};}return openBox0(g,i);};
const openBox0=(g,i)=>{const b=BX[g.box[i]];g.box.splice(i,1);const R=[];if(rnd()<BXC){const [x,y]=b.co,c=x+Math.floor(Math.random()*((y-x)/100+1))*100;g.coin+=c;return{ok:1,R,c,b};}for(let k=0;k<b.n2;k++){const q=pick(b.m),P=MG(q),m=P[Math.floor(Math.random()*P.length)];g.mat[m]=(g.mat[m]||0)+1;R.push(m);}return{ok:1,R,b};};
/* ===== 구름보옥 =====  5성 캐릭터마다 하나. g.ob[캐릭터] = {lv 0~9, o:[{k 옵션, t 0~1 (시작값→최고값)}]}
   1·3·7강 새 옵션(겹치지 않게) · 2·4·6·8강 모든 옵션이 조금씩 오름 · 5강 특수능력 · 9강 특수능력 강해짐. 실패 없음 */
const OBC=[[[20,100],[10,200],[5,400],[5,600]],[[10,50],[5,100],[3,200],[1,300]],[[10,50],[5,100],[3,200],[2,300]],[[15,75],[8,150],[4,300],[2,450]],[[15,75],[8,150],[4,300],[2,450]],[[30,150],[15,300],[8,600],[5,900]],[[20,100],[10,200],[5,400],[3,600]],[[25,125],[12,250],[5,500],[3,750]],[[25,125],[12,250],[5,500],[3,750]],[[30,150],[15,300],[8,600],[4,900]]];
/* 옵션 [이름, 등급별 [시작, 최고], 달리기에 더할 곳] */
const OBO={h1:['호랑이 호떡이',[[30,120],[120,200],[200,340],[340,480]],['ho1p']],h2:['백호 호떡이',[[30,120],[120,200],[200,340],[340,480]],['ho2p']],pb:['기본 떡',[[15,60],[60,100],[100,170],[170,300]],['pb']],ha:['모든 호떡이',[[15,60],[60,100],[100,170],[170,240]],['ho1p','ho2p']],pa:['모든 떡',[[7,30],[30,48],[48,84],[84,120]],['pea']],co:['모든 엽전',[[55,220],[220,360],[360,640],[640,960]],['cpt','cgp']]};
const OBU=[.16,.3];   // 2·4·6·8강에 한 번 오르는 폭 (시작~최고 사이의 비율)
const obG=id=>KR2.CH[id].g,obV=(id,o)=>{const [a,b]=OBO[o.k][1][obG(id)];return Math.round(a+(b-a)*o.t);};
const obCost=(g,id)=>{const q=(g.ob||{})[id],n=q?q.lv+1:0;return n>9?null:OBC[n][obG(id)];};
const obCan=(g,id)=>{const c=obCost(g,id);return !!(c&&g.own.ch.includes(id)&&star(g,'ch',id)>=5&&(g.pc.ch[id]||0)>=c[0]&&g.dust>=c[1]);};
const obUp=(g,id)=>{if(!g.own.ch.includes(id)||star(g,'ch',id)<5)return{e:'5성이 되면 만들 수 있어요'};const c=obCost(g,id);if(!c)return{e:'최고 단계예요'};if((g.pc.ch[id]||0)<c[0])return{e:'곡옥이 부족해요'};if(g.dust<c[1])return{e:'선도 가루가 부족해요'};
 g.pc.ch[id]-=c[0];g.dust-=c[1];g.ob=g.ob||{};if(!g.ob[id]){g.ob[id]={lv:0,o:[]};return{ok:1,lv:0,L:[]};}
 const q=g.ob[id],L=[];q.lv++;if([1,3,7].includes(q.lv)){const P=Object.keys(OBO).filter(k=>!q.o.some(o=>o.k===k)),o={k:P[Math.floor(Math.random()*P.length)],t:0};q.o.push(o);L.push({k:o.k,nw:1,to:obV(id,o)});}
 else if(q.lv%2===0)for(const o of q.o){const a=obV(id,o);o.t=Math.min(1,Math.round((o.t+OBU[0]+Math.random()*(OBU[1]-OBU[0]))*1000)/1000);L.push({k:o.k,from:a,to:obV(id,o)});}
 return{ok:1,lv:q.lv,L};};
const obFx=(g,id)=>{const q=(g.ob||{})[id];return q?q.o.flatMap(o=>OBO[o.k][2].map(k=>[k,obV(id,o)])):[];};
/* 특수능력 설명 (수치는 krun.js 의 BO) */
const OBT={kj:['길어지는 활공',v=>'활공 시간이 '+v+'초 늘어나요'],mb:['복숭아 젤리 발사',v=>'슬라이딩 게이지를 채우면 앞으로 복숭아 젤리 '+v+'개를 쏴요. 장애물이 부서지고 지나간 자리에 젤리가 생겨요'],db:['끌어당기는 보호막',v=>'보호막이 있는 동안 떡을 '+(v<50?'조금':'더 멀리서')+' 끌어와요'],sg:['여의주 부르기',v=>'여의봉을 휘두를 때마다 여의주 '+v+'개를 먹은 만큼 기운이 차올라요'],du:['팥 콩고물 팡!',v=>'땅에서 나올 때 팥고물떡 '+(v+8)+'개가 터져 나와요. 둘레 장애물도 부서져요'],su:['더 긴 파도',v=>'식혜 파도를 '+v+'초 더 타요'],to:['달나라 질주',v=>'달나라로 승천하면 '+v+'초 동안 질주하면서 거대해져요'],hw:['미끄럼 질주',v=>'슬라이딩 게이지를 채우면 '+v+'초 질주해요'],kg:['구멍 탈출',v=>'구멍에 빠지면 '+v+'번 구출돼요'],dr:['꿀떡 꼬리',v=>'꿀떡을 뱉을 때 떡 '+v+'개가 생겨요'],pj:['거대한 승천',v=>'승천하면 '+v+'초 동안 거대해져요'],so:['물살 승천',v=>'승천하면 '+v+'초 동안 질주해요'],sj:['부처님 손길',v=>'가까운 떡을 늘 '+(v<30?'살짝':'더 멀리서')+' 끌어와요'],gu:['내려오며 질주',v=>'승천에서 내려오면 '+v+'초 질주해요'],po:['포도 한 번 더',v=>'슬라이딩 게이지를 채우면 포도 '+v+'개를 더 던져요'],yg:['쌀알 뻥튀기',v=>'짧은 질주가 끝나면 쌀알떡 '+(v+8)+'개가 터져 나와요. 둘레 장애물도 부서져요'],ym:['약과 모양 엽전',v=>v+'초마다 약과 모양으로 엽전이 생겨요. 둘레 장애물도 부서져요'],ps:['다시 피는 씨앗',v=>'쓰러지면 체력 '+v+'으로 한 번 부활해요'],cl:['구름 출발',v=>'시작할 때 '+v+'초 질주해요']};
/* ===== 치장 =====
   치장 재화 g.silk 로만 사요. 효과는 입고 있을 때만, 아주 작게 (fx 는 보물 효과와 같은 이름)
   g.cos {c 가진 구름, k {캐릭터: 가진 스킨}, on {c 지금 구름, k {캐릭터: 지금 스킨}}}
   새 구름은 COS.c 에, 새 캐릭터 스킨은 COS.k.<캐릭터> 에 한 줄 더하면 상점과 치장 칸에 함께 나와요 */
const SILK='오색실',COS={c:[{id:'b',n:'몽실 근두운',img:'asc3',p:0},{id:'l',n:'연꽃 구름',img:'cl_l',p:300,fx:[['heal',2]],z:[176,.62,.55,.47]},{id:'r',n:'오색 구름',img:'cl_r',p:300,fx:[['coin',2]],z:[170,.68,.2,.3]},{id:'m',n:'초승달 구름',img:'cl_m',p:300,fx:[['asc',.3]],z:[176,.665,.6,.62]},{id:'i',n:'눈꽃 구름',img:'cl_i',p:300,fx:[['drain',1]],z:[176,.5,.35,.4]},{id:'d',n:'황금 용구름',img:'asc2',p:300,fx:[['ascp',2]]}],k:{}};
const cosS=g=>{const c=g.cos=g.cos||{c:['b'],k:{},on:{c:'b',k:{}}};if(!c.c.includes('b'))c.c.unshift('b');return c;};
const cosL=ch=>ch?[{id:'',n:'기본 모습',p:0},...(COS.k[ch]||[])]:COS.c;
const cosHas=(g,ch,id)=>{const c=cosS(g);return ch?!id||(c.k[ch]||[]).includes(id):c.c.includes(id);};
const cosOn=(g,ch)=>{const c=cosS(g);return ch?c.on.k[ch]||'':c.on.c||'b';};
const cosWear=(g,ch,id)=>{if(!cosHas(g,ch,id))return{e:'아직 없는 치장이에요'};const c=cosS(g);if(ch)c.on.k[ch]=id;else c.on.c=id;return{ok:1};};
const cosBuy=(g,ch,id)=>{const x=cosL(ch).find(x=>x.id===id);if(!x||cosHas(g,ch,id))return{e:'이미 가지고 있어요'};if((g.silk||0)<x.p)return{e:SILK+'이 부족해요'};g.silk-=x.p;const c=cosS(g);if(ch)(c.k[ch]=c.k[ch]||[]).push(id);else c.c.push(id);cosWear(g,ch,id);return{ok:1,x};};
const cosFx=(g,ch)=>[cosL('').find(x=>x.id===cosOn(g,'')),cosL(ch).find(x=>x.id===cosOn(g,ch))].flatMap(x=>x&&x.fx||[]);
/* ===== 이벤트 =====
   떡시루 한 바퀴: 주사위로 32칸을 돌아요. 주사위 = 출석 1 · 달리기 2판마다 1(하루 5) · 환수코인으로 하루 3
   g.ev {k 이벤트, p 지금까지 간 칸, n 주사위, cl 받은 바퀴 보상, d 날짜, r 오늘 판 수, b 오늘 산 수}
   s 출발 · f 오색실 · c 엽전 · h 환수코인 · k 무작위 기운 · d 선도 가루 · a/p/t 캐릭터·짝꿍·보물 뽑기권 */
const EVD={k:'siru1',n:'떡시루 한 바퀴',days:28,per:2,run:5,buy:3,hc:30};
const BD='scdhpfkdcahckt'+'cdhckpcdhfakchtdck';
const BW={s:[[5000,100]],f:[[5,50],[10,30],[20,15],[50,5]],c:[[1000,20],[3000,30],[5000,25],[10000,16],[30000,7],[100000,2]],h:[[10,55],[20,25],[30,12],[50,6],[100,2]],k:[[10,55],[20,25],[30,12],[50,6],[100,2]],d:[[50,50],[100,30],[200,14],[500,6]],a:[[1,70],[3,20],[5,8],[10,2]],p:[[1,70],[3,20],[5,8],[10,2]],t:[[1,70],[3,20],[5,8],[10,2]]};
const BT={s:['엽전','ic_coin'],f:['오색실','ic_silk'],c:['엽전','ic_coin'],h:['환수코인','i_hc'],k:['무작위 기운','ic_ki'],d:['선도 가루','ic_dust'],a:['캐릭터 뽑기권','tk_cch'],p:['짝꿍 뽑기권','tk_cpt'],t:['보물 뽑기권','tk_ctr']};
/* 바퀴 보상 [바퀴, 받는 것들] · T 영웅 보물 확정 · P 영웅 이상 짝꿍 확정 · C 영웅 이상 캐릭터 확정 (영웅 90% · 전설 10%) */
const LPR=[[1,[['c',30000],['d',200],['f',20]]],[3,[['h',100],['k',50]]],[5,[['t',5],['c',50000],['f',30]]],[8,[['p',5],['d',500]]],[12,[['T',1],['f',50]]],[16,[['P',1]]],[20,[['C',1],['f',100]]]];
const evG=(g,t,n)=>{if(t==='c'||t==='s')g.coin+=n;else if(t==='h')g.hc=(g.hc||0)+n;else if(t==='d')g.dust+=n;else if(t==='f')g.silk=(g.silk||0)+n;else if(t!=='k'){const k='c'+{a:'ch',p:'pt',t:'tr'}[t];g.tk=g.tk||{};g.tk[k]=(g.tk[k]||0)+n;}};
/* 날이 바뀌면(오전 6시) 출석 주사위를 넣고 오늘 센 것을 비워요 */
const evS=g=>{const d=hDay();if(!g.ev||g.ev.k!==EVD.k)g.ev={k:EVD.k,p:0,n:0,cl:[],d:'',r:0,b:0};const e=g.ev;if(e.d<d){e.d=d;e.r=0;e.b=0;e.n++;}return e;};
const evRun=g=>{const e=evS(g);e.r++;if(e.r%EVD.per===0&&e.r/EVD.per<=EVD.run){e.n++;return 1;}return 0;};
const evBuy=g=>{const e=evS(g);if(e.b>=EVD.buy)return{e:'오늘은 다 샀어요'};if(!pay(g,'hc',EVD.hc))return{e:'환수코인이 부족해요'};e.b++;e.n++;return{ok:1};};
const evLaps=g=>Math.floor(evS(g).p/BD.length);
const evRoll=g=>{const e=evS(g);if(e.n<1)return{e:'주사위가 없어요'};e.n--;const v=1+Math.floor(Math.random()*6),from=e.p;e.p+=v;const t=BD[e.p%BD.length],n=BW[t][pick(BW[t].map(x=>x[1]))][0];evG(g,t,n);return{ok:1,v,from,t,n,lap:Math.floor(e.p/BD.length)>Math.floor(from/BD.length)};};
const evLap=(g,i)=>{const e=evS(g),[w,L]=LPR[i];if(evLaps(g)<w||e.cl.includes(w))return{e:'아직 받을 수 없어요'};e.cl.push(w);const R=[];
 for(const [t,n] of L){if(t==='T'){const P=IDS.filter(k=>T[k][1]===2);R.push({T:trAdd(g,P[Math.floor(Math.random()*P.length)])});}
  else if(t==='P'||t==='C'){const w2=t==='P'?'pt':'ch',q=Math.random()<.1?3:2,id=pickId(poolOf(w2,q)),had=g.own[w2].includes(id);let x=0;if(!had){g.own[w2].push(id);if(w2==='pt'&&!g.cp)g.cp=id;}else if(w2==='pt'){g.pc.pt[id]=(g.pc.pt[id]||0)+1;x=1;jogX(g,id);}else{x=SOUL[0];g.pc.ch[id]=(g.pc.ch[id]||0)+x;}R.push({w:w2,id,had,x});}
  else{evG(g,t,n);R.push({t,n});}}return{ok:1,R};};
/* 연속 출석 도전 (28일): 하루 5판을 달리면 도장 1개. 쉬어도 도장은 그대로예요
   g.at {k 이벤트, st 찍은 도장, cl 받은 칸, d 날짜, r 오늘 판 수, s 오늘 찍음}
   칸: [종류, 수] · 바로 뽑기는 ['*', 어떤 뽑기, 번 수, 등급 확률, 이름, 완제 여부] */
const ATD={k:'at1',n:'연속 출석 도전',days:28,run:5};
const ATR=[['a',5],['f',50],['c',30000],['t',3],['h',100],['*','ch',1,[0,26.1,3.1,.6],'희귀 이상 캐릭터 확정',1],['a',10],
['p',5],['t',5],['c',50000],['f',70],['h',100],['*','pt',1,[0,27.5,4.7,1.8],'희귀 이상 짝꿍 확정',1],['a',10],
['p',5],['c',70000],['f',80],['h',100],['c',100000],['*','ch',1,[0,0,1],'영웅 캐릭터 확정',1],['a',10],
['f',100],['d',700],['h',100],['*','pt',1,[0,0,1],'영웅 짝꿍 확정',1],['t',10],['p',10],['*','ch',10,[0,0,3.1,.6],'캐릭터 10번 뽑기 · 영웅 이상 확정',1]];
const atS=g=>{const d=hDay();if(!g.at||g.at.k!==ATD.k)g.at={k:ATD.k,st:0,cl:[],d:'',r:0,s:0};const a=g.at;if(a.d<d){a.d=d;a.r=0;a.s=0;}return a;};
const atRun=g=>{const a=atS(g);a.r++;if(!a.s&&a.r>=ATD.run&&a.st<ATD.days){a.s=1;a.st++;return a.st;}return 0;};
const atOk=(g,i)=>{const a=atS(g);return i<a.st&&!a.cl.includes(i);};
/* 확정 뽑기: 맨 마지막 한 번이 P 확률표의 완제, 나머지는 보통 뽑기와 같아요 (픽업 확정까지 횟수에는 넣지 않아요) */
const sure=(g,w,n,P)=>{const L=[];for(let i=0;i<n;i++){const z=i===n-1,q=pick(z?P:GA[w].P),id=pickId(poolOf(w,q)),had=g.own[w].includes(id),full=z||w==='pt'||Math.random()*100<SF;
 if(w==='pt'){if(!had){g.own.pt.push(id);if(!g.cp)g.cp=id;}else g.pc.pt[id]=(g.pc.pt[id]||0)+1;L.push({q,id,nw:!had,full:!had,dup:had,du:jogX(g,id)});}
 else if(full&&!had){g.own.ch.push(id);L.push({q,id,nw:1,full});}
 else{const m=full?SOUL[0]:1+pick(SP),nw=soulAdd(g,w,id,m);L.push({q,id,n:m,full,nw,un:nw,du:0});}}return L;};
const atGet=(g,i)=>{if(!atOk(g,i))return{e:'아직 받을 수 없어요'};const r=ATR[i];g.at.cl.push(i);if(r[0]==='*')return{ok:1,w:r[1],n:r[2],L:sure(g,r[1],r[2],r[3])};evG(g,r[0],r[1]);return{ok:1,t:r[0],c:r[1]};};
/* 오늘의 달리기: 30만 점을 넘긴 판이 3번이면 뽑기권 1장 (캐릭터·짝꿍·보물 중 무작위, 확률은 똑같이) */
const DRN=3,DRS=300000,drS=g=>{const d=hDay();if(!g.dr||g.dr.d!==d)g.dr={d,n:0,c:0};return g.dr;};
const drGet=g=>{const w=['ch','pt','tr'][Math.floor(Math.random()*3)];const r=drS(g);if(r.c||r.n<DRN)return{e:'아직 받을 수 없어요'};r.c=1;r.g=w;const k='c'+w;g.tk=g.tk||{};g.tk[k]=(g.tk[k]||0)+1;return{ok:1,k};};
/* 캐릭터 미션: 그 캐릭터로 달려야 해요. 하나에 곡옥 4개 + 엽전 CMC, 모두 곡옥 20개 · 엽전 20만 (한 번씩만) */
const CMQ=4,CMC=[20000,30000,50000,50000,50000],CMK=id=>{const c=KR2.CH[id],pas=c.mg||c.kiu||c.spd||c.base;return[['r',10,'번 달리기'],['j',300,'번 점프하기'],['s',5,'스테이지까지 가기'],pas?['f',4000,'개 떡 먹기']:['k',c.tap?10:c.hd?30:c.eat?40:60,'번 '+(c.tap?'달나라 가기':c.hd?'보호막으로 막기':c.j3?'세 번째 점프':(/기$/.test(c.w)?c.w:c.w+' 쓰기'))],['a',8,'번 승천하기']];};
const cmS=(g,id)=>{g.cm=g.cm||{};return g.cm[id]=g.cm[id]||{r:0,j:0,s:0,k:0,f:0,a:0,c:[]};};
const cmN=(g,id)=>{const m=(g.cm||{})[id];return m?CMK(id).filter(([k,n],i)=>m[k]>=n&&!m.c.includes(i)).length:0;};
const cmGet=(g,id,i)=>{const m=cmS(g,id),[k,n]=CMK(id)[i];if(m[k]<n||m.c.includes(i))return{e:'아직 받을 수 없어요'};m.c.push(i);g.pc.ch[id]=(g.pc.ch[id]||0)+CMQ;g.coin+=CMC[i];return{ok:1,coin:CMC[i]};};
/* 한 친구가 달린 기록 더하기 (solo 혼자 달리기일 때만 스테이지를 세요) */
const cmLeg=(g,S,solo)=>{if(!g.own.ch.includes(S.ch))return;const m=cmS(g,S.ch);if((S.lt||0)>=15)m.r++;m.j+=S.jn||0;m.k+=S.skN||0;m.f+=S.peach||0;m.a+=S.anN||0;if(solo)m.s=Math.max(m.s,S.stage);};
return{OBC,OBO,OBT,obV,obCost,obCan,obUp,SILK,COS,cosS,cosL,cosHas,cosOn,cosWear,cosBuy,ATD,ATR,atS,atRun,atOk,atGet,EVD,BD,BW,BT,LPR,evS,evRun,evBuy,evLaps,evRoll,evLap,DRN,DRS,drS,drGet,CMC,CMQ,CMK,cmS,cmN,cmGet,cmLeg,JN,JT,LN,GN,GC,MN,MC,ST,STM,stCost,cpOf,lv,UP,SH,SHR,shBuy,EV,MK,MX,GA,BX,FX,T,M,IDS,MAT,MG,recipe,fresh,eff,tname,tgr,mods,stUp,CK,cpUp,sweep,TX5,mtOf,mtGive,MT5,soulN,PKN,PKP,pkLeft,HM,HT,hz,hUse,hSent,hSend,hGet,SOUL,SF,SP,SL,starC,star,starUp,trUp,trEv,evOk,TKN,tkN,mkMat,grMat,grGok,GX,txDust,grTr,pull,PICK,rateOf,poolOf,openBox,RL,RLP,rlS,rlGet,rlOpen};})();
if(typeof module!=='undefined')module.exports=KRG;
