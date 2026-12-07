/* ================= 기본 데이터 ================= */
const H=3600000, MIN=60000;
const EL=['fire','water','wood','earth','metal'];
const ELK={fire:'불',water:'물',wood:'나무',earth:'땅',metal:'쇠',yang:'양',yin:'음',neutral:'중립'};
const ELC={yang:'#e07a10',yin:'#6a4ad0',neutral:'#7a7a8a',fire:'#e5484d',water:'#3b8beb',wood:'#3fa34d',earth:'#c9822b',metal:'#d4a20a'};
const ELBG={yang:'#fff1cf',yin:'#ece6ff',neutral:'#eeeef2',fire:'#ffe3d6',water:'#dfeefc',wood:'#e3f5e1',earth:'#f7e7cf',metal:'#f8efcc'};
const ELG={fire:'#8e1f1a,#e5484d 45%,#ff9a52 80%,#ffe08a',water:'#1b4f96,#3b8beb 60%,#a9d6ff',wood:'#1f6b2b,#3fa34d 60%,#9fe08f',earth:'#7a4512,#c9822b 60%,#f0c98a',metal:'#8a6a04,#d4a20a 60%,#ffe58a'};
const NAMES=["알","유체","강아지","백구","풍운개","해태","황구","화염개","구미호","아기새","적원앙","진·적원앙","보라부엉이","청원앙","진·청원앙","흑부엉이","까마귀","월영오","삼족오","화염뱁새","아기주작","화조","적봉","봉황","주작","아기뱀","쪽빛뱀","청사","금사","붉은뱀","홍사","혈사","지룡","지맥룡","황룡","이무기","교룡","수룡","벽파룡","천우룡","청룡","아기거북","바다거북","장수거북","흑갑장수거북","거북","늑대거북","붉은늑대거북","화염거북","폭염거구","뇌명신귀","파도거북","빙하거북","설산거구","쌍두흑사거북","쌍두흑룡거북","현무","아기호랑이","청호","자호","눈빛털대호","적호","대호","백두산호랑이","흰갈기적호","비호","기린","흰갈기호랑이","산군","아기백호","어린백호","환령백호","백호","아기곰","곰돌이","흑곰","반달곰","보라곰돌이","청웅","백곰","음양알","음양유체","일요의정","양기씨앗","열풍유체","양기아기수","질풍야수","광풍맹호","악풍비수","폭풍의흉조","파멸질풍수","궁기","양기범","태양맹호","일양신호","철턱심승","포식야수","탐욕의맹수","폭식거수","무한포식자","도철","월요의정","음영씨앗","심연유체","음기아기수","기류청령","몽환수","와류괴수","심연의사자","혼세마수","혼돈","음영룡아","심음교룡","태음신룡","철완맹수","분노의괴수","파쇄거수","불굴의흉수","광폭대괴수","도올","화요의정","불씨병아리","화계","염화신계","불꽃강아지","열화견","홍련신견","수요의정","물방울뱀","수류사","벽수신사","이슬양","수연양","천수신양","목요의정","가지원숭이","거목원숭이","울목신원","새싹토끼","수목토끼","청목신토","금요의정","철쥐","강철쥐","금속신서","송아지철우","청동소","철갑신우","토요의정","흙망아지","대지준마","후토신마","흙돼지","대지멧돼지","지덕신돈","성탄알","눈꽃유체","눈요정","눈덩이요정","꼬마눈사람","목도리눈사람","눈꽃요정","서리마녀","눈의 여왕","신사모자눈사람","산타모자눈사람","큰눈사람","눈눈사람","눈눈눈사람","산타클로스노우","네모눈사람","얼어붙은눈사람","고드름요정","혹한의요정","겨울밤의요정","잭 프로스트","장난감요정","선물요정","붉은모자선물요정","아기산타","선물상자","커다란선물상자","잭인더박스","재묻은산타","하나별산타","둘별산타","셋별산타","겨울별산타","산타클로스","졸린산타","눈토끼정령","북극여우정령","북극곰정령","예티정령","크람푸스","나뭇가지요정","나무요정","리스요정","트리요정","깎인나무요정","장난감병정","호두까기왕자","종요정","징글벨요정","캐롤요정","성탄대종정령","쿠키반죽요정","진저브레드맨","진저브레드킹","아기순록","반짝코순록","썰매순록","루돌프","흰사슴","얼음꽃사슴","설화사슴"];
const FORMS={}; // no -> {st,parent,cond}
function F(no,st,parent,cond){FORMS[no]={st,parent,cond:cond||null};}
F(0,1,null);F(1,2,0);
F(2,3,1,'zero');F(9,3,1,{el:'fire'});F(25,3,1,{el:'wood'});F(41,3,1,{el:'water'});F(57,3,1,{el:'metal'});F(73,3,1,{el:'earth'});
[[2,3,6],[9,13,10],[25,26,29],[41,42,45],[57,61,58],[73,77,74]].forEach(([p,a,b])=>{F(a,4,p,{grp:'A'});F(b,4,p,{grp:'B'});});
[[3,4,5],[6,7,8],[10,11,12],[13,14,15],[26,27,28],[29,30,31],[42,43,44],[45,46,47],[58,59,60],[61,62,63],[74,75,76],[77,78,79]].forEach(([a,b,c])=>{F(b,5,a);F(c,6,b);});
function chain(parent,list){let p=parent,st=FORMS[parent].st;list.forEach(([no,el])=>{st++;F(no,st,p,{el});p=no;});}
chain(12,[[16,'earth'],[17,'metal'],[18,'fire']]);chain(12,[[19,'fire'],[20,'fire'],[21,'fire'],[22,'fire'],[23,'fire'],[24,'fire']]);
chain(28,[[32,'earth'],[33,'metal'],[34,'fire']]);chain(28,[[35,'water'],[36,'water'],[37,'water'],[38,'wood'],[39,'wood'],[40,'wood']]);
chain(44,[[48,'fire'],[49,'earth'],[50,'wood']]);chain(44,[[51,'water'],[52,'water'],[53,'water'],[54,'metal'],[55,'metal'],[56,'water']]);
chain(60,[[64,'fire'],[65,'wood'],[66,'earth']]);chain(63,[[67,'wood'],[68,'wood'],[69,'metal'],[70,'metal'],[71,'metal'],[72,'metal']]);

// ---- 음양알 계열 (80~154): 상위 알 ----
F(80,1,null);F(81,2,80);
F(82,3,81,{tie:['fire','water']});F(101,3,81,{tie:['metal','earth']});
F(120,3,81,{el:'fire'});F(127,3,81,{el:'water'});F(134,3,81,{el:'wood'});F(141,3,81,{el:'metal'});F(148,3,81,{el:'earth'});
F(83,4,82,{tie:['fire','wood']});F(92,4,82,{tie:['fire','earth']});F(102,4,101,{tie:['water','metal']});F(111,4,101,{tie:['water','earth']});
[[120,121,'fire',['wood','water']],[120,124,'fire',['earth','metal']],[127,128,'water',['earth','wood']],[127,131,'water',['fire','metal']],[134,135,'wood',['water','earth']],[134,138,'wood',['fire','metal']],
 [141,142,'metal',['earth','wood']],[141,145,'metal',['wood','fire']],[148,149,'earth',['wood','water']],[148,152,'earth',['fire','metal']]].forEach(([p,k,top,sec])=>F(k,4,p,{top,sec}));
[[83,84,85],[92,93,94],[102,103,104],[111,112,113],[121,122,123],[124,125,126],[128,129,130],[131,132,133],[135,136,137],[138,139,140],[142,143,144],[145,146,147],[149,150,151],[152,153,154]].forEach(([a,b,c])=>{F(b,5,a);F(c,6,b);});
chain(85,[[86,'wood'],[87,'wood'],[88,'wood'],[89,'wood'],[90,'wood'],[91,'wood']]);chain(85,[[95,'fire'],[96,'fire'],[97,'fire'],[98,'fire'],[99,'fire'],[100,'fire']]);
chain(104,[[105,'water'],[106,'water'],[107,'water'],[108,'water'],[109,'water'],[110,'water']]);chain(104,[[114,'metal'],[115,'metal'],[116,'metal'],[117,'metal'],[118,'metal'],[119,'metal']]);
// ---- 성탄알 계열 (155~215): 크리스마스 한정 ----
F(155,1,null);F(156,2,155);
F(157,3,156,{el:'water'});F(176,3,156,{el:'fire'});F(195,3,156,{el:'wood'});F(202,3,156,{el:'metal'});F(209,3,156,{el:'earth'});
[[157,158,['water']],[157,161,['fire','wood','metal','earth']],[176,177,['fire']],[176,180,['water','wood','metal','earth']],[195,196,['fire','wood']],[195,199,['water','metal','earth']],
 [202,203,['fire','wood','metal']],[202,206,['water','earth']],[209,210,['fire','wood']],[209,213,['water','metal','earth']]].forEach(([p,k,any])=>F(k,4,p,{any}));
[[158,159,160],[161,162,163],[177,178,179],[180,181,182],[196,197,198],[199,200,201],[203,204,205],[206,207,208],[210,211,212],[213,214,215]].forEach(([a,b,c])=>{F(b,5,a);F(c,6,b);});
chain(160,[[164,'water'],[165,'earth'],[166,'wood'],[167,'metal'],[168,'fire'],[169,'fire']]);chain(160,[[170,'fire'],[171,'water'],[172,'water'],[173,'water'],[174,'water'],[175,'water']]);
chain(179,[[183,'fire'],[184,'fire'],[185,'fire'],[186,'fire'],[187,'fire'],[188,'fire']]);chain(179,[[189,'water'],[190,'water'],[191,'water'],[192,'water'],[193,'water'],[194,'water']]);
FORMS[162].cond={el:'water'};FORMS[163].cond={el:'water'};FORMS[178].cond={el:'fire'};FORMS[179].cond={el:'fire'};
/* ===== 스타즈렐름 등급 환수 =====
   s1 우주비행사: 00 알 → 01 휴먼유체 / 02 컴패니언유체 (무작위) → 휴먼(홀수 03~19) / 컴패니언(짝수 04~20) 중 무작위
   s2: 00 알 → 01 유체 → 02~11 중 무작위 · 이중속성은 낮은 확률(각 5% 미만)
   최종 형태: 9단계 능력치, 최대 Lv 99 · 해방 불가 · 전용 공간 · 이미지 h/s1-00.gif */
const GBASE=216,GSER=[['s1',21],['s2',12]],GUEST_ST=9,GUEST_MAX=99,G_DUAL_W=.1,GUEST_CPX=1.3,G_EGG_LV=10,G_BABY_LV=30;
const GUEST_INFO={
 's1-00':['우주비행사알','fire'],'s1-01':['휴먼유체','yin'],'s1-02':['컴패니언유체','yin'],
 's1-03':['아이쓰','yin|water'],'s1-04':['눈보','yin|water'],'s1-05':['퍄퍄','yang|wood'],'s1-06':['레피','yang|wood'],
 's1-07':['꼬리','fire'],'s1-08':['루비','fire'],'s1-09':['세이','wood'],'s1-10':['고목령','wood'],'s1-11':['들레','yin'],'s1-12':['포우','yin'],
 's1-13':['와플','yang'],'s1-14':['동지·옹심·조랭이','yang'],'s1-15':['지구인','earth'],'s1-16':['크리미','earth'],'s1-17':['아롬','metal'],'s1-18':['루파핑','metal'],
 's1-19':['해달','water'],'s1-20':['루미','water'],
 's2-00':['치이카와알','fire'],'s2-01':['치이카와유체','yang'],'s2-02':['아이쓰','yang|water'],'s2-03':['퍄퍄','yang|wood'],'s2-04':['꼬리','fire'],
 's2-05':['세이','metal'],'s2-06':['들레','metal'],'s2-07':['와플','earth'],'s2-08':['지구','yang'],'s2-09':['아롬','yin'],'s2-10':['해달','water'],'s2-11':['군','yin']};
const GID=[];GSER.forEach(([s,n])=>{for(let k=0;k<n;k++)GID.push(s+'-'+String(k).padStart(2,'0'));});
const gno=id=>GBASE+GID.indexOf(id);
GID.forEach((id,k)=>{const no=GBASE+k,[sr,nn]=id.split('-'),n=+nn;NAMES[no]=(GUEST_INFO[id]&&GUEST_INFO[id][0])||('스타즈렐름 '+id);
 if(n===0)F(no,1,null);
 else if(sr==='s1'&&n<=2)F(no,2,gno('s1-00'));
 else if(sr==='s2'&&n===1)F(no,2,gno('s2-00'));
 else F(no,GUEST_ST,sr==='s1'?gno(n%2?'s1-01':'s1-02'):gno('s2-01'),{guest:1});});
const isGuest=no=>no>=GBASE&&no<GBASE+GID.length;
const isGFinal=no=>isGuest(no)&&FORMS[no].st===GUEST_ST;
const gidOf=no=>GID[no-GBASE];
const gSer=no=>gidOf(no).split('-')[0];
function parseDexNo(v){v=String(v||'').trim().toLowerCase();if(/^s\d+-\d+$/.test(v)){const [a,b]=v.split('-');const k=GID.indexOf(a+'-'+String(+b).padStart(2,'0'));return k<0?-1:GBASE+k;}if(!/^\d+$/.test(v))return -1;const n=+v;return n<GBASE?n:-1;}
const dexNo=no=>isGuest(no)?gidOf(no):String(no).padStart(2,'0');
const stN=p=>p&&isGuest(p.no)?(isGFinal(p.no)?'STARZ':(p.st===1?'STARZ 알':'STARZ 유체')):p.st+'단계';
const maxLvP=p=>isGFinal(p.no)?GUEST_MAX:isGuest(p.no)?(p.st===1?G_EGG_LV:G_BABY_LV):maxLv(p.st);
const GTAG_FB="this.outerHTML='<span class=&quot;badge b-g&quot;>GUEST</span>'";
const GRADE_KEY={'환수':'hwansu','영물':'yeongmul','영수':'yeongsu','성수':'seongsu','신수':'sinsu','스타즈렐름':'starz','게스트':'guest'};
const GRADE_OVR={}; // 등급 시트 받으면 여기에 {도감번호:'영물'} 형식으로 채움
function gradeOf(no){if(GRADE_OVR[no])return GRADE_OVR[no];if(isGuest(no))return '스타즈렐름';if([24,40,56,72].includes(no))return '신수';if(SUNGSU.has(no)||SAHYUNG.has(no))return '성수';if(YOUNGSU.has(no))return '영수';return '환수';}
function gradeTag(no,cls){const g=gradeOf(no);return '<img class="gtag'+(cls?' '+cls:'')+'" src="i/tag_'+GRADE_KEY[g]+'.png?'+IMG_V+'" alt="'+g+'" title="'+g+' 등급">';}
const finalIcon='<img class="gicon" src="i/ui_final_badge.png" alt="최종" title="최종 형태">',waitIcon='<img class="gicon" src="i/ui_wait_badge.png" alt="진화 대기" title="진화 조건 미충족">';
const _unusedTag=no=>isGuest(no)?'<img class="guestb" src="i/tag_starz.png?'+IMG_V+'" alt="GUEST" onerror="'+GTAG_FB+'">':'';
function gRoll(kids){const w=kids.map(k=>String(ELOF[k]).includes('|')?G_DUAL_W:1),t=w.reduce((a,b)=>a+b,0);let r=Math.random()*t;for(let i=0;i<kids.length;i++){r-=w[i];if(r<=0)return kids[i];}return kids[kids.length-1];}
const CHILD={};Object.keys(FORMS).forEach(k=>CHILD[k]=[]);Object.keys(FORMS).forEach(k=>{const p=FORMS[k].parent;if(p!=null)CHILD[p].push(+k);});
const SAHYUNG=new Set([91,100,110,119]),PREMIUM=no=>no>=80;
const SUNGSU=new Set([22,23,24,38,39,40,54,55,56,70,71,72]), YOUNGSU=new Set([18,34,50,66]);
const GRP={A:['water','wood'],B:['fire','metal','earth']};
const EVO_LV=[5,10,15,20,25,30,40,50,60,75,99];
const TOT=[280,680,2000,3700,6470,11260,29640,48770,61600,119090,198920];
const K=TOT.map((t,i)=>{let s=0;for(let l=1;l<EVO_LV[i];l++)s+=10*Math.pow(l,1.5);return t/s;});
const need=(lv,st)=>Math.max(1,Math.round(10*Math.pow(lv,1.5)*K[st-1]));
const needP=p=>Math.round(need(p.lv,p.st)*(PREMIUM(p.no)?1.5:1));
const maxLv=st=>st>=12?1:EVO_LV[st-1];
const ENC_W={egg:2,gear:4,secret:6,dosa:8,susluck:10,blesssec:12,bless:14,luck:14,snack:14,lost:16};
const FAIL_ZERO=0.5; // 내 전투력이 권장의 50% 미만인 곳에서 실패하면 경험치 0
const FEED_DAILY=20; // 환수 한 마리당 하루 먹이 횟수
const LUCK=[[5,8],[5,10],[6,13],[7,17],[9,22],[11,28],[14,36],[18,46],[22,60],[28,78],[35,100],[35,100]];
const REFUND={4:10,5:15,6:25,7:40,8:60,9:85,10:110,11:150,12:200};
const LIB_RW={4:[10,1,0,null,0],5:[20,1,0,'sus_s',10],6:[30,2,0,'sus_l',10],7:[50,2,0,'tal_time',4],8:[100,3,0,'sec_t60',4],9:[120,0,1,'sec_t180',4],10:[150,0,1,'sec_t300',4],11:[250,0,2,'sec_t480',4],12:[400,0,3,'sec_instant',4]};
const LIB_GAME={4:'동패 1개',5:'동패 2개',6:'동패 4개',7:'은패 1개',8:'은패 2개',9:'은패 4개',10:'금패 1개',11:'금패 3개',12:'금강패 1개'};
function libMail(st){const r=LIB_RW[st];const m={title:st+'단계 해방 보상',from:'선계 관리소',coins:r[0]};if(r[1])m.eggs=r[1];if(r[2])m.yyEggs=r[2];if(r[3])m.items={[r[3]]:r[4]};return m;}
const HEART_T=[10,25,45,70,100], HEART_CP=[0,2,4,7,10,15], HEART_EXP=[0,2,4,6,8,10];
const SPOTS=[['운무 계곡',10,10,60,5,'45% 55%',0],['청류 연못',80,30,220,10,'30% 70%',160],['송운 숲',300,60,520,15,'95% 50%',40],['홍염 고개',600,120,1200,20,'20% 40%',320],['황토 평원',1050,240,2800,30,'55% 85%',20],['백금 협곡',1600,480,6500,40,'65% 35%',200],['현수 심연',2450,480,11000,40,'80% 30%',180],['오행 제단',3300,720,20000,50,'50% 75%',260],['천계 문턱',5900,720,32000,50,'70% 40%',0],['선계 정상',8400,720,50000,50,'40% 20%',300]].map(a=>({n:a[0],rec:a[1],min:a[2],exp:a[3],cost:a[4],pos:a[5],hue:a[6]}));
const ITEMS={
 ki_fire:{n:'불의 기운',p:1,img:'i/ki_fire.png',cat:'기운',d:'포만감 +25, 불 +3'},
 ki_water:{n:'물의 기운',p:1,img:'i/ki_water.png',cat:'기운',d:'포만감 +25, 물 +3'},
 ki_wood:{n:'나무의 기운',p:1,img:'i/ki_wood.png',cat:'기운',d:'포만감 +25, 나무 +3'},
 ki_earth:{n:'땅의 기운',p:1,img:'i/ki_earth.png',cat:'기운',d:'포만감 +25, 땅 +3'},
 ki_metal:{n:'쇠의 기운',p:1,img:'i/ki_metal.png',cat:'기운',d:'포만감 +25, 쇠 +3'},
 ki_yy:{n:'음양의 기운',p:2,img:'i/ki_yy.png',cat:'기운',d:'포만감 +25, 0보다 큰 오행 하나 -1'},
 dew:{n:'설화의 이슬',p:1,img:'i/dew.png',cat:'생활',d:'목마름 +40 (60 이하일 때)'},
 soap:{n:'비누',p:1,img:'i/soap.png',cat:'생활',d:'청결도 +50 (50 이하일 때)'},
 elixir:{n:'영약환단',p:30,img:'i/elixir.png',cat:'약',d:'50% 확률로 병 치료'},
 sus_s:{n:'수상한 기운 (소)',p:3,img:'i/sus_s.png',cat:'성장',d:'경험치 +100 (확정), 무작위 오행 +1',daily:5},
 sus_m:{n:'수상한 기운 (중)',p:8,img:'i/sus_m.png',cat:'성장',d:'레벨 경험치 50%, 무작위 오행 +3~4, 포만감 -30',daily:3},
 sus_l:{n:'수상한 기운 (대)',p:15,img:'i/sus_l.png',cat:'성장',d:'즉시 레벨 +1, 무작위 오행 +5~6, 10% 질병',daily:1},
 sec_active:{n:'환수행동력 회복 비서',p:10,img:'i/sec_active.gif',cat:'성장',d:'행동력 +50',daily:1},
 reset_ki:{n:'오행초기화기운',p:50,img:'i/reset_ki.gif',cat:'기타',d:'오행 점수를 0으로, 고정 해제'},
 tal_time:{n:'시간단축비서 (30분)',p:5,img:'i/sec_t30.gif',cat:'성장',d:'진행 중인 수련·심부름의 남은 시간 30분 단축'},
 sec_t60:{n:'시간단축비서 (1시간)',p:0,img:'i/sec_t60.gif',cat:'보상',d:'진행 중인 수련·심부름의 남은 시간 1시간 단축 (보상 전용)'},
 sec_t180:{n:'시간단축비서 (3시간)',p:0,img:'i/sec_t180.gif',cat:'보상',d:'진행 중인 수련·심부름의 남은 시간 3시간 단축 (보상 전용)'},
 sec_t300:{n:'시간단축비서 (5시간)',p:0,img:'i/sec_t300.gif',cat:'보상',d:'진행 중인 수련·심부름의 남은 시간 5시간 단축 (보상 전용)'},
 sec_t480:{n:'시간단축비서 (8시간)',p:0,img:'i/sec_t480.gif',cat:'보상',d:'진행 중인 수련·심부름의 남은 시간 8시간 단축 (보상 전용)'},
 sec_slot:{n:'슬롯추가비서',p:0,img:'i/sec_slot.gif',cat:'보상',d:'환수 슬롯을 1칸 늘려요 (최대 '+5+'칸)'},
 ev_ticket:{n:'설화 던전 입장권',p:0,img:'i/ev_ticket.png',cat:'보상',d:'크리스마스 동지 설화 던전에 1번 들어갈 수 있어요'},
 xm_seal:{n:'크리스마스 씰',p:0,img:'i/ev_seal.png',cat:'보상',d:'진행 중인 수련·심부름 남은 시간 50% 감소, 수련 경험치 1.5배'},
 sec_fix:{n:'생활수치고정비서',p:5,img:'i/sec_fix.gif',cat:'생활',d:'8시간 동안 포만감·목마름·청결도가 줄지 않아요 (그 사이 끝나는 수련의 차감도 빠져요)',daily:1},
 sec_aff:{n:'호감도비서',p:10,img:'i/sec_aff.gif',cat:'성장',d:'호감도 +10',daily:1},
 sec_tower:{n:'탑재도전비서',p:20,img:'i/sec_tower.gif',cat:'성장',d:'구천탑 도전 기회 +1 (주 1회 구매)',weekly:1},
 sec_pvp:{n:'대전재도전비서',p:10,img:'i/sec_pvp.gif',cat:'성장',d:'대전 1회 추가 도전 · 오늘 이미 싸운 상대에게도, 공격 횟수를 다 쓴 뒤에도 쓸 수 있어요',daily:2},
 sec_boss:{n:'토벌재도전비서',p:15,img:'i/sec_boss.gif',cat:'성장',d:'오늘 월드보스 공격 횟수 +1',daily:1},
 egg_n:{n:'환수 알',p:0,img:'h/00.gif',cat:'알',d:'빈 슬롯이 생기면 부화시킬 수 있어요'},
 egg_g1:{n:'우주비행사알',p:0,img:'h/s1-00.gif',cat:'알',d:'스타즈렐름 등급 알. 휴먼·컴패니언 유체 중 하나로 깨어나요'},
 egg_g2:{n:'치이카와알',p:0,img:'h/s2-00.gif',cat:'알',d:'스타즈렐름 등급 알. 치이카와유체로 깨어나요'},
 egg_x:{n:'성탄알',p:0,img:'h/155.gif',cat:'알',d:'크리스마스 한정 알. 빈 슬롯이 생기면 부화시킬 수 있어요'},
 egg_yy:{n:'음양알',p:0,img:'h/80.gif',cat:'알',d:'상위 알. 빈 슬롯이 생기면 부화시킬 수 있어요'},
 sec_yb:{n:'야바위재도전비서',p:3,img:'i/sec_yb.gif',cat:'성장',d:'오늘 환수 야바위 기회 +1',daily:3},
 sec_bless:{n:'강화축복비서',p:25,img:'i/sec_bless.gif',cat:'강화',d:'강화 성공 확률 +10%'},
 sec_protect:{n:'파괴방지비서',p:200,img:'i/sec_protect.gif',cat:'강화',d:'합성 파괴를 막아요'},
 sec_instant:{n:'즉시완료비서',p:0,img:'i/sec_instant.gif',cat:'운영자',d:'진행 중인 수련·심부름 즉시 완료',admin:1},
 sec_cure:{n:'질병치료비서',p:0,img:'i/sec_cure.gif',cat:'운영자',d:'확률 없이 즉시 치료',admin:1},
 sec_cancel:{n:'진화취소비서',p:0,img:'i/sec_cancel.gif',cat:'운영자',d:'직전 진화를 되돌려요',admin:1}
};
const GN=['일반','고급','희귀','영웅','전설','신화'], TN={w:'무기',a:'방어구',s:'보조무기',n:'노리개'};
const MAXP=[3,3,5,5,7,9], ECOST=[3,6,12,25,50,100], SFEE=[10,20,50,120,300];
const RATE={1:1,2:1,3:.9,4:.8,5:.7,6:.5,7:.5,8:.3,9:.1};
const SYN=[{s:.5,d:0,x:0},{s:.5,d:0,x:0},{s:.5,d:.1,x:0},{s:.3,d:.1,x:0},{s:.2,d:0,x:.1}];
const GS={w:{cp:[[10,5],[40,10],[120,20],[350,50],[900,100],[2200,200]],en:[[5,1],[10,2],[18,2],[30,3],[48,3],[73,3]],res:[[2,1],[6,1],[10,1],[16,2],[28,2],[51,1]]},
 a:{decay:[[2,1],[6,1],[10,1],[16,1],[22,2],[41,1]]},
 s:{regen:[[3,1],[7,1],[12,1],[18,2],[30,2],[51,1]],exp:[[1,.5],[3,.5],[5,1],[11,1],[17,1],[25.5,.5]],aff:[[5,1],[10,2],[18,2],[30,3],[48,3],[73,3]]},n:{}};
// ---- 노리개: 전투 옵션 (주 옵션 고정 + 희귀부터 추가 옵션) ----
const NG_OPT={def:{n:'방어',ic:'🛡️',d:'받는 피해 감소',k:1,cap:.25},eva:{n:'회피',ic:'💨',d:'공격 회피 확률',k:2/3,cap:.15},crit:{n:'치명',ic:'💥',d:'치명타 확률',k:1,cap:.25},drain:{n:'흡수',ic:'🩸',d:'준 피해만큼 체력 회복',k:2/3,cap:.15}};
const NG_KEYS=['def','eva','crit','drain'];
const NG_BASE=[[1,2,.3],[2,3,.4],[3,5,.5],[5,7,.6],[7,9,.7],[8.5,10,.55]]; // 등급별 [최소, 최대, 강화당 증가] (%) · 방어/치명 기준, 회피/흡수는 ×2/3, 추가 옵션은 ×1/2
const NG_SUBS=[0,0,1,2,3,3];
const NG_ART={};['def','eva','crit','drain'].forEach(o=>{for(let g=0;g<6;g++)NG_ART[o+'_'+g]=1;});
function ngVal(o,g,p,r,sub){const b=NG_BASE[g];return Math.round((b[0]+(b[1]-b[0])*(r||0)+b[2]*(p||0))*NG_OPT[o].k*(sub?.5:1)*10)/10;}
function ngFill(gr){gr.subs=gr.subs||[];gr.subs=gr.subs.slice(0,NG_SUBS[gr.g]);while(gr.subs.length<NG_SUBS[gr.g]){const left=NG_KEYS.filter(k=>k!==gr.o&&!gr.subs.some(x=>x.o===k));if(!left.length)break;gr.subs.push({o:left[Math.floor(rnd()*left.length)],r:rnd()});}return gr;}
function ngNew(g){return ngFill({u:'n'+Date.now().toString(36)+Math.floor(rnd()*1e6),t:'n',g,p:0,o:NG_KEYS[Math.floor(rnd()*4)],r:rnd(),subs:[]});}
function ngLines(gr){return [[gr.o,ngVal(gr.o,gr.g,gr.p,gr.r,false),true]].concat((gr.subs||[]).map(x=>[x.o,ngVal(x.o,gr.g,gr.p,x.r,true),false]));}
function ngBat(p){const r={def:0,eva:0,crit:0,drain:0};const u=p&&p.eq&&p.eq.n,gr=u?gearOf(u):null;if(gr)ngLines(gr).forEach(([o,v])=>{r[o]+=v/100;});NG_KEYS.forEach(k=>{r[k]=Math.min(NG_OPT[k].cap,Math.round(r[k]*1000)/1000);});return r;}
function batOf(P){return(P&&P.bat)||{def:0,eva:0,crit:0,drain:0};}
function gearImg(g){return g.t==='n'?(NG_ART[g.o+'_'+g.g]?'eq/n_'+g.o+'_'+g.g+'.gif?'+IMG_V:'eq/n.gif'):'eq/'+g.g+'_'+g.t+'.gif';}
function gearName(g){return GN[g.g]+' '+(g.t==='n'&&NG_OPT[g.o]?NG_OPT[g.o].n+'의 ':'')+TN[g.t];}
const SL={cp:'전투력',en:'행동력 최대',res:'질병 저항',decay:'생활 수치 감소 속도 감소',regen:'행동력 회복 속도',exp:'획득 경험치',aff:'오행 친화'};
const PCT={res:1,decay:1,regen:1,exp:1,aff:1};

