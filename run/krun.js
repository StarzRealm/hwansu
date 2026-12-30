/* 근두운 질주 개편 · 달리기 엔진 (화면과 따로 돌아가요: 봇 검사·본 게임에서 같이 씀) */
const KR2=(()=>{
const H=540,GY=432,G=2300,JV=820,JV2=760;
/* 캐릭터 [g 등급 0C 1B 2A 3S, w 무기, cd 무기 간격(초), sk 설명] · 짝꿍은 캐릭터마다 하나 */
const CH={
 du:{n:'시루떡두더지',g:2,sb:16,w:'땅속 이동',cd:14,dig:2.5,dp:3.2,sk:'2.5초 동안 땅속으로 들어가 장애물과 구멍을 모두 지나가고, 가까이 있는 떡과 아이템을 끌어당겨요. 달린 거리만큼 점수를 더 얻어요. 얻는 점수도 16% 늘어요'},
 su:{n:'식혜수달',g:2,sb:24,w:'식혜 파도',cd:13,run:2.2,fs:6,sk:'식혜 파도를 타고 2.2초 동안 질주해요. 평소에도 6% 빨라요. 얻는 점수도 24% 늘어요'},
 kj:{n:'김치전다람쥐',g:3,sb:78,w:'김치전 활공',cd:22,gl:5,sk:'망토를 펼쳐 5초 동안 활공해요. 장애물을 그냥 지나가고 김치 구슬 길이 생겨요. 이어 먹을수록 점수가 커지고, 큰 구슬을 먹으면 활공이 최대 3초까지 길어져요. 얻는 점수도 78% 늘어요'},
 mb:{n:'물복숭아군',g:3,sb:12,mg:L=>45+5*(L-1),sk:'말랑한 매력으로 가까운 떡을 늘 끌어와요. 얻는 점수도 12% 늘어요'},
 db:{n:'딱복숭아양',g:3,sb:51,hd:L=>L<5?26-2*L:22-L,sk:'보호막 1겹을 두르고 달려요. 부딪히면 보호막이 깨지는 대신 장애물이 부서지고, 시간이 지나면 다시 차요. 얻는 점수도 51% 늘어요'},
 to:{n:'송편토끼',g:2,sb:65,w:'떡메치기',tap:L=>Math.round(14*(1-.035*(L-1))),sk:'달나라로 승천해요. 달나라에서는 떡이 점수가 더 큰 송편으로 바뀌어요. 얻는 점수도 65% 늘어요'},
 hw:{n:'화전거북이',g:2,sb:35,w:'화전 등껍질',cd:14,bm:1500,sk:'등껍질을 던져 앞의 장애물을 모두 부수고 부메랑처럼 받아요. 얻는 점수도 35% 늘어요'},
 kg:{n:'곶감두꺼비',g:2,sb:22,j3:L=>500+100*(L-1),sk:'점프를 세 번 할 수 있어요. 세 번째 점프를 할 때마다 점수도 얻어요. 얻는 점수도 22% 늘어요'},
 dr:{n:'꿀떡다람쥐',g:2,sb:37,w:'꿀떡 뱉기',eat:L=>Math.round(90*(1-.05*(L-1))),spit:3000,sk:'볼에 모은 꿀떡을 뱉어 앞의 장애물을 부수고 5,000점을 얻어요. 얻는 점수도 37% 늘어요'},
 gu:{n:'구름애벌레',g:1,sb:22,kiu:L=>20+2*(L-1),sk:'언젠가 용이 될 꿈을 꾸며 여의주 기운을 더 많이 채워요. 얻는 점수도 22% 늘어요'},
 po:{n:'포도송이여우',g:1,sb:8,w:'포도 던지기',cd:13,thr:3000,sk:'포도를 던져 앞의 장애물을 부수고 5,000점을 얻어요. 얻는 점수도 8% 늘어요'},
 yg:{n:'유과야옹이',g:1,sb:15,w:'짧은 질주',cd:12,run:1.5,sk:'1.5초 동안 힘껏 달려 부딪히는 장애물을 모두 부숴요. 얻는 점수도 15% 늘어요'},
 ym:{n:'약과쥐돌이',g:1,sb:28,w:'쥐돌이약과',cd:10,jel:1,sk:'떡 1개를 점수가 15배인 쥐돌이약과로 바꿔요. 얻는 점수도 28% 늘어요'},
 ps:{n:'복숭아씨군',g:0,spd:L=>4+.5*(L-1),sk:'달리는 속도가 살짝 빨라요'},
 cl:{n:'구름동자',g:0,base:1,sk:'특기는 없지만 처음부터 함께하는 친구예요'},
 sg:{n:'손오공',g:3,sb:70,w:'여의봉',cd:11,sk:'앞의 장애물을 부숴요. 얻는 점수도 70% 늘어요'},
 pj:{n:'저팔계',g:2,sb:55,w:'쇠스랑',cd:15,sk:'앞의 장애물을 부수고 엽전 5개를 캐내요. 얻는 점수도 55% 늘어요'},
 so:{n:'사오정',g:2,w:'월아산',cd:15,sk:'앞의 장애물을 부수고 체력을 6 회복해요'},
 sj:{n:'삼장법사',g:2,sb:45,w:'석장',cd:16,sk:'앞의 장애물을 부수고 2.5초 동안 떡을 끌어와요. 얻는 점수도 45% 늘어요'}};
const PT={
 du:{n:'팥콩고물',own:'du',cd:20,mk:'dash',sk:'고물을 털어 앞길에 질주 아이템을 만들어요',bo:'땅속에서 얻는 점수 1.5배'},
 su:{n:'밥알이',own:'su',cd:15,bomb:1,sk:'펑 터져서 앞의 장애물을 모두 부수고 밥알 떡을 남겨요',bo:'식혜 파도를 1초 더 타요'},
 kj:{n:'청양고추',own:'kj',cd:14,pep:3,sk:'고추 떡 3개를 앞으로 쏴서 장애물을 부숴요. 하나 부술 때마다 1,500점을 더 얻어요',bo:'고추 떡과 김치 구슬 점수 +20%, 활공할 때 더 빨라요'},
 mb:{n:'아기햇님',own:'mb',cd:22,lt:5,sk:'5초 동안 햇살을 비춰 줘요. 그동안 체력이 닳지 않고 떡을 더 멀리서 끌어와요',bo:'햇살을 받으며 먹는 떡 점수 15% 증가'},
 db:{n:'아기달님',own:'db',cd:20,lt:6,sk:'6초 동안 달빛을 비춰 줘요. 그동안 부딪히면 체력이 닳는 대신 장애물이 부서져요',bo:'달빛을 받으며 부순 장애물 점수 +2,000'},
 to:{n:'떡절구',own:'to',tap:L=>Math.round(10*(1-.04*(L-1))),sk:'커다란 송편을 만들어요. 먹으면 8,000점과 체력 6을 얻어요',bo:'승천에서 내려오면 2.5초 동안 질주'},
 hw:{n:'조청방울',own:'hw',drn:L=>8+.8*(L-1),sk:'끈적하게 붙어서 체력이 천천히 닳게 해 줘요',bo:'부순 장애물에서 가끔 체력 물약이나 떡이 나와요'},
 kg:{n:'감나무가지',own:'kg',cd:18,mk:'gam',sk:'잘 익은 감을 떨어뜨려요. 먹으면 체력 5를 채우고 1.5초 동안 질주해요',bo:'쓰러지면 한 번 체력 20으로 부활하고(구멍 제외), 부활하면 3초 동안 질주'},
 dr:{n:'꿀떡삼인방',own:'dr',eat:L=>Math.round(80*(1-.05*(L-1))),pts:8000,sk:'꿀떡 셋이 저글링을 해서 8,000점을 얻어요',bo:'다람쥐와 삼인방이 먹어야 하는 떡 20% 감소'},
 gu:{n:'여의주사과',own:'gu',cd:14,jel:5,jk:'orb',sk:'떡 5개를 여의주 기운을 채워 주는 구슬로 바꿔요',bo:'승천 시간 +1.5초'},
 po:{n:'신 포도',own:'po',cd:15,jel:3,jk:'sour',sk:'떡 3개를 하나에 체력을 2씩 채워 주는 새콤한포도알로 바꿔요',bo:'포도로 장애물을 부수면 떡 4개와 새콤한포도알 1개가 나와요'},
 yg:{n:'조청병',own:'yg',hp:L=>10+2*(L-1),sk:'시작할 때 조청을 먹여 줘요',bo:'짧은 질주로 장애물을 부수면 체력 3 회복'},
 ym:{n:'쌍둥이약과',own:'ym',cd:14,jel:10,sk:'떡 10개를 점수가 2배인 작은 약과로 바꿔요',bo:'쥐돌이약과 점수 1.5배'},
 ps:{n:'선계 물뿌리개',own:'ps',cd:32,water:1,sk:'앞길에 물을 뿌려 거대화 아이템을 피워요',bo:'거대화 아이템을 먹으면 체력 3 회복'},
 cl:{n:'먹구름',own:'cl',cd:12,rain:4,sk:'비를 내려 여의주 기운을 4% 채워요',bo:'비가 채우는 여의주 기운이 6%로 늘어요'},
 sg:{n:'꼬마 분신',own:'sg',cd:13,sk:'앞의 장애물을 부수고 큰 복숭아 4개를 남겨요',bo:'여의봉을 3초 더 자주 휘둘러요'},
 pj:{n:'꼬마 멧돼지',own:'pj',cd:14,sk:'앞의 장애물을 들이받고 엽전 6개를 남겨요',bo:'얻는 엽전 +8%'},
 so:{n:'꼬마 물거북',own:'so',cd:16,sk:'앞의 장애물을 부수고 작은 물약을 남겨요',bo:'체력이 4% 천천히 닳아요'},
 sj:{n:'꼬마 백룡',own:'sj',cd:15,sk:'앞의 장애물을 부수고 여의주 기운을 남겨요',bo:'여의주 기운 +6%'}};
/* 보물함: 16초 뒤부터 구간이 나올 때마다 이 확률로 등장 (한 판 최대 3개) */
const CHP=.035;
/* 떡으로 만든 글자와 모양: # 떡 · c 엽전 · O 큰 떡 (w로 시작하면 글자) */
const SHP={"w0":"####.#..###..#..####.#..#/#....##...#.##.....#.#..#/####.#..###..#..####.#..#/.#####..#...##..#....##.#/...###..#....#..#....#..#/.##.....####.#..####.#.../.#####.......#.......#..#","w1":".#####...##..#....###...#/..#.#...#..#.#...#...#..#/.#.#.#..#..#.#...#...#..#/#######.#..#.##...###...#/...#....#..#.#....#.#...#/.##.##...##..#..#######../..###........#..........#","w2":".#...#..#...#.#.####.#..#/######..#...#.#....#.#..#/#..#.#..#...#.#.####.#..#/.##..#..#...###.#....##.#/.#####..#...#.#.#....#..#/.#...#..###.#.#.####.#.../.#####......#.#......#..#","w3":"..#..#...#####..#/######.......#..#/.#.#.#.......#..#/#...##.....#.#..#/..#..#.....#....#/######..#######../.....#..........#","w4":"..#..#..#....#..####.#..#/..#..#..#....#..#....#..#/.#.#.#..#....##.#....#..#/#...##..####.#..#....##.#/.....#.......#..#....#..#/.#.......#......####.#.../.#####...#####.......#..#","w5":"####.#.....#....##.#....##/#.#.##.....#....#..#....#./#.#..#.....####.##.####.##/####.#..........#.......#./............#####...#####./.#####......#...#...#...#./.....#......#####...#####.","heart":".##..##./########/###cc###/###cc###/.######./..####../...##...","dia":"...#.../..###../.##c##./##cOc##/.##c##./..###../...#...","cloud":"....###...../..#######.../.#########../############/############/.##.####.##.","star":"....#..../....#..../...###.../#########/.###c###./..#####../..##.##../.##...##.","block":"#c#c#c#c#/#########/c#c#c#c#c/#########/#c#c#c#c#","cross":".#.....#.....#./###...###...###/.#..#..#..#..#./...###...###.../....#.....#....","flower":"..##.##../.#..#..#./.##.#.##./..#cOc#../.##.#.##./.#..#..#./..##.##..","moon":"..###.../.###..../###...../###...c./###...../.####.#./..####..","arrow":".....#..../.....##.../#########./##########/#########./.....##.../.....#....","fish":"..####...#/.######.##/##c#######/##########/.######.##/..####...#","wave":"..........#............#../........#c##.........####./.......######.......#c###c/#.....###...#c.....###...#/##...###.....##...###...../.c###c#.......######....../..####.........##c#......./...#............#.........","rows":"##################/................../................../c..cO.c..cO.c..cO./................../................../##################"};
const SW=Object.keys(SHP).filter(k=>k[0]==='w'),SF=Object.keys(SHP).filter(k=>k[0]!=='w'&&k!=='wave');SW.splice(SW.indexOf('wave'),SW.includes('wave')?1:0);
/* 스테이지 길이(초): 처음엔 짧고 뒤로 갈수록 길어요 */
/* 이야기: 장소마다 [이름, 바닥·장애물 그림 번호, 스테이지 이름들]. 선계 잔치장에서 아랫마을로 내려가요 */
const EPS=[{k:'e1',n:'선계 잔치 대소동',pl:[['선계 잔치장',5,['엎어진 떡시루','잔칫상 골목','궁궐 뒷문']],['은하수',4,['별빛 다리','오작교','별똥별 언덕']],['천둥 구름',3,['먹구름 입구','번개 북소리']],['깊은 산',2,['노을 봉우리','폭포 절벽','대나무 숲']],['아랫마을',1,['황금 들판','아랫마을 장터']]]}];
const STG=EPS[0].pl.flatMap(([n,z,L])=>L.map(s=>({p:n,z:z-1,n:s}))),stg=n=>STG[Math.min(n,STG.length)-1],over=S=>S.stage>STG.length;
/* 체력 회복은 모두 여기로: 이야기를 완주한 뒤(마지막 스테이지 반복)에는 회복되지 않아요. 부활은 그대로 */
const heal=(S,n)=>{if(!over(S))S.hp=Math.min(S.mhp,S.hp+n);};
const SLEN=[22,24,26,28,30,32,34,34,36,40,44,50,60],stEnd=n=>{let s=0;for(let i=0;i<n;i++)s+=SLEN[Math.min(i,SLEN.length-1)];return s;};
const CHS=[{n:'동 보물함',p:45},{n:'은 보물함',p:30},{n:'금 보물함',p:18},{n:'무지개 보물함',p:7}];
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
/* 구간: [난이도, 길이(초), 장애물·행동]  L=점프 · H=2단 점프 · T=슬라이드(지속) · A=공중 복숭아 줄 */
const PAT=[
[0,1.7,[['L',.8]]],[0,2,[['T',.8,.5]]],[0,2.9,[['L',.7],['L',1.9]]],[0,2.3,[['H',1]]],[0,2.8,[['L',.7],['T',1.8,.4]]],[0,2.2,[['A',.4,1.4]]],
[1,3.2,[['T',.6,.5],['L',1.8],['L',2.6]]],[1,3.4,[['H',.9],['T',2.2,.5]]],[1,3.1,[['L',.6],['L',1.4],['L',2.2]]],[1,3.3,[['T',.5,1.2],['H',2.5]]],[1,3.6,[['L',.6],['H',1.9],['L',3]]],[1,2.6,[['LL',.9]]],
[2,3.6,[['H',.8],['H',2.2]]],[2,3.5,[['L',.6],['T',1.35,.4],['L',2.4]]],[2,3.8,[['T',.4,.5],['H',1.6],['T',2.8,.5]]],[2,3.4,[['LL',.7],['T',1.8,.5]]],[2,3.6,[['T',.4,.9],['L',1.95],['T',2.7,.45]]],
[3,4,[['H',.7],['L',1.8],['T',2.55,.4],['L',3.5]]],[3,3.8,[['LL',.6],['LL',1.75],['T',2.8,.4]]],[3,4.2,[['T',.3,.4],['L',1.25],['T',2,.4],['H',3.3]]],
[4,4.3,[['L',.5],['L',1.25],['T',1.95,.6],['L',3.05],['L',3.8]]],[4,4.7,[['T',.3,1],['LL',1.9],['T',2.75,.7],['H',4.05]]],[4,4.4,[['H',.6],['T',1.65,.35],['L',2.5],['T',3.15,.35],['L',4]]],[4,4.1,[['T',.2,.5],['T',.95,.5],['L',2],['LL',2.9],['T',3.65,.3]]]];
/* 스테이지별 난이도: 0 아주 쉬움 ~ 4 아주 촘촘 */
const TIER=[0,1,1,2,2,3,3,4],GAP=[.5,.4,.32,.26,.2,.15,.1,.05];
/* 모범 동작으로 길을 그려서 복숭아를 놓아요 → 복숭아를 따라가면 항상 피할 수 있어요 */
function route(P){const a=[];for(const [k,t,d] of P[2]){if(k==='L')a.push([t-.36,'J']);else if(k==='LL')a.push([t-.4,'J'],[t-.02,'D']);else if(k==='H')a.push([t-.55,'J'],[t-.25,'D']);else if(k==='T')a.push([t-.12,'S'],[t+d+.12,'U']);else if(k==='A')a.push([t,'J'],[t+.35,'D']);}
 a.sort((x,y)=>x[0]-y[0]);const out=[];let y=0,v=0,s=0,i=0;for(let t=0;t<P[1];t+=.01){while(i<a.length&&a[i][0]<=t){const k=a[i++][1];if(k==='J')v=JV;else if(k==='D')v=JV2;else s=k==='S';}
  v-=G*.01;y+=v*.01;if(y<=0){y=0;v=0;}out.push([t,y,s]);}return{a,out};}
PAT.forEach(p=>p.r=route(p));
const speed=S=>Math.min(640,Math.min(600,390+16*(S.stage-1))*(1+((S.M.spd||0)+(CH[S.ch].spd?CH[S.ch].spd(S.M.ch):0)+(CH[S.ch].fs||0))/100));
const m1=(S,a,b)=>1+((S.M.item||0)+(S.M[a]||0))/100;
/* 승천 시간 = 받은 표 값 + 이만큼 */
const ASCP=7;
/* 구름보옥 특수능력 [5강, 9강] · 하늘(승천)에서도 질주·거대화가 땅과 똑같이 통해요 */
const BO={kj:[1,2],mb:[3,5],db:[35,55],sg:[1,2],du:[8,16],su:[.6,1.2],to:[5,8],hw:[3,4.5],kg:[1,2],dr:[8,12],pj:[12,20],so:[6,10],sj:[22,34],gu:[5,6.5],po:[1,2],yg:[8,16],ym:[20,14],ps:[10,25],cl:[3,5]};
const SGK=22;
const SV={ssal:1.2,pat:2,jel:3};   // 보옥 떡 점수(떡의 몇 배)
const SGT={mb:5,hw:5,po:4};   // 슬라이딩 게이지: 엎드려 달린 시간(초)
const bo=(S,k)=>S.B&&S.ch===k?S.B:0;
/* 별사탕처럼 터지는 떡: 가운데 고리 8개 + 바깥 8방향 n개 · 둘레 장애물은 부서져요 */
function burst(S,k,n,w){const x=px(S)+430,y=GY-150;for(let i=0;i<8+n;i++){const a=i*Math.PI/4+(i<8?Math.PI/8:0),r=i<8?40:i<16?78:114;S.K.push({id:S.id++,k,pop:.26,x:x+Math.cos(a)*r,y:y+Math.sin(a)*r});}for(const o of S.O)if(!o.hit&&o.x<x+w&&o.x+o.w>x-w){smash(S,o);o.gone=1;}S.FX.push({k:'bapb',sm:1,x,y,t:0,l:.6});S.ev.push('smash');}
function make(o={}){const r=rng(o.seed||20261227);const M={hp:0,asc:0,pea:0,pe:385,rev:[],ch:1,pt:1,...(o.M||{})},S={M,t:0,ct:0,stage:1,zone:STG[0].z,PI:[],res:0,safe:0,fall:0,score:0,peach:0,coin:0,dist:0,hp:100,mhp:100,ki:0,need:480,asc:0,ascN:0,ascT:0,py:260,pv:0,y:0,v:0,jumps:0,slide:0,buf:0,inv:0,hurt:0,ko:0,dead:0,sh:0,giant:0,mag:0,dash:0,feast:0,staff:0,staffC:8,pk0:0,pe2:0,ch2:0,skM:8,skP:8,petC:9,sh:0,pot:1,cm:1,cq:0,dr:1,chest:[],chT:16,O:[],K:[],ev:[],FX:[],next:1.4,id:1,vw:960,pt:o.pt===undefined?(o.ch||'sg'):o.pt,ch:o.ch||'sg',r,tut:[],since:{ki:0,hp:0,it:0},hits:0,lastP:-1};
 S.hp=S.mhp=100+M.hp;S.pot=1+(M.heal||0)/100;S.cm=1+(M.coin||0)/100;S.sh=M.save||0;S.res=M.res||0;S.rev=M.rev.slice();{const T=PT[S.pt];if(T&&T.hp){S.joc=T.hp(M.pt);S.hp=S.mhp=S.mhp+S.joc;S.petFx=1.5;S.FX.push({k:'txt',s:'체력 +'+S.joc,x:0,y:GY-190,t:-.5,l:1.3,c:'#ffd08a',me:1});for(let i=0;i<4;i++)S.FX.push({k:'joc',i,x:0,y:0,t:-.35-i*.13,l:.5,me:1});}}
 S.pair=PT[S.pt]&&PT[S.pt].own===S.ch;if(PT[S.pt]&&PT[S.pt].drn)S.M.drain=(S.M.drain||0)+PT[S.pt].drn(M.pt);if(S.pair&&S.pt==='kg')S.rev.push(20);if(CH[S.ch].hd)S.hd=S.hdN=1;S.B=(M.bo||0)>=5&&BO[S.ch]?BO[S.ch][M.bo>=9?1:0]:0;S.sg=0;S.coT=S.ch==='ym'?S.B*.6:0;if(bo(S,'kg'))S.res+=S.B;if(bo(S,'ps'))S.rev.push(S.B);if(bo(S,'cl'))S.dash=S.B*m1(S,'dt');if(S.pair){if(S.ch==='pj')S.cm+=.08;if(S.ch==='so')S.M.drain=(S.M.drain||0)+4;if(S.ch==='sj')S.M.ki=(S.M.ki||0)+6;if(S.ch==='gu')S.M.asc+=1.5;}if(CH[S.ch].kiu)S.M.ki=(S.M.ki||0)+CH[S.ch].kiu(M.ch);return S;}
/* 휴대폰(옆으로 긴 화면)에서는 점프 버튼에 짝꿍이 가리지 않게 조금 더 앞에서 달려요 */
const px=S=>Math.min(330,S.vw*.25+Math.max(0,S.vw-1000)*.35);
const add=(S,n,x,y)=>{S.score+=n*(1+(CH[S.ch].sb||0)/100);};
function ob(S,k,x,w,h,top){S.O.push({id:S.id++,k,x,w,h,top,hit:0,z:S.zone+1});}
/* 얼음 호떡이: ICE 스테이지부터 모양의 셋 중 하나가 얼음 (점수는 백호보다 높아요) */
const ICE=7;
/* 글자는 노랑·분홍 호떡이가 번갈아, 모양은 한 색이나 줄무늬 */
function shape(S,n,x,y0,sp,f){const R=SHP[n].split('/'),h=R.length,t=S.r(),z=S.stage>=ICE?S.r():1,C=z<.18?()=>'ho4':z<.34?(i,r)=>(i+r)%2?'ho4':'ho2':n[0]==='w'&&n!=='wave'?(i,r)=>r%2?'ho1':'ho2':t<.34?()=>'ho1':t<.67?()=>'ho2':(i,r)=>(i+r)%2?'ho1':'ho2';for(let r=0;r<h;r++)for(let i=0;i<R[r].length;i++){const q=R[r][i];if(q==='.')continue;S.K.push({id:S.id++,k:q==='c'?'coin':q==='O'?(S.asc&&S.moon?'bsg':'ho3'):S.asc&&S.moon?'song':C(i,r),f:1,x:x+i*sp,y:y0-(h-1-r)*sp});}return R[0].length*sp;}
function special(S,end){const v=speed(S),x=S.vw+70;let w;if(end){const n=SW[Math.floor(S.r()*SW.length)];w=shape(S,n,x,GY-34,25,1);S.K.push({id:S.id++,k:'hp',x:x+w+70,y:GY-96,main:1});w+=150;}else{const m=2+(S.r()<.5?1:0);w=0;for(let i=0;i<m;i++)w+=shape(S,SF[Math.floor(S.r()*SF.length)],x+w,GY-(S.r()<.5?34:80),26,1)+80;}S.next=w/v+.35;}
function spawn(S){if(S.ct>9&&!S.endW&&S.ct>stEnd(S.stage)-5.5){S.endW=1;return special(S,1);}if(S.tut.length>=4&&(S.obT||0)>=(S.obN||7)){S.obT=0;S.obN=6.2+S.r()*2.2;return special(S,0);}const v=speed(S),T=TIER[Math.min(TIER.length,S.stage)-1],first=S.dist<20;
 let L=PAT.map((p,i)=>i).filter(i=>PAT[i][0]<=T&&PAT[i][0]>=T-1&&i!==S.lastP);let i=L[Math.floor(S.r()*L.length)];
 const n=S.tut.length;if(n<4){i=[0,1,3,5][n];S.tut.push(i);}S.lastP=i;const P=PAT[i],X=t=>S.vw+60+t*v;
 for(const [k,t,d] of P[2]){const x=X(t),q=S.r(),PC=S.stage<2||first||n<4||S.ct<12?0:Math.min(.42,.14+.05*(S.stage-2));if((k==='L'&&S.r()<PC)||(k==='H'&&S.stage>=4&&S.r()<PC*.75)){const w=v*(k==='L'?.32:.56);S.PI.push({id:S.id++,x:x-w/2,w});}else if((k==='L'||k==='A')&&S.stage>=3&&!first&&S.r()<.4&&k==='L'){const at=(x-px(S))/v,m=1.45;ob(S,'orb',px(S)+at*v*m-24,48,50);S.O[S.O.length-1].m=m;}else if(k==='L')ob(S,q<.5?'goblin':'whirl',x-26,52,58);else if(k==='LL'){ob(S,'goblin',x-70,52,58);ob(S,'goblin',x+18,52,58);}else if(k==='H')ob(S,'pillar',x-24,48,168);
  else if(k==='T')ob(S,q<.6||d>.7?'beam':'kite',x,Math.max(60,d*v),0,72);}
 const cl=S.ct>3&&S.r()<.45,ca=P[1]*(.15+.3*S.r()),cb=ca+P[1]*.4;let k=0;for(const [t,y,s] of P.r.out){if(t<k*.074)continue;k++;const big=S.r()<.035;const cn=cl&&t>ca&&t<cb,kg=S.ct>10&&S.r()<.001;S.K.push({id:S.id++,g:cn&&S.r()<.1,k:kg?'king':cn?'coin':big?'big':S.feast>0?'gold':'peach',x:X(t),y:GY-(s?30:52)-y});}
 if(S.ct>=S.chT&&(S.chN||0)<3&&S.r()<CHP){S.chN=(S.chN||0)+1;let w=S.r()*100,t=0;while(t<3&&w>=CHS[t].p)w-=CHS[t++].p;S.K.push({id:S.id++,k:'chest',tier:t,x:S.vw+60,y:GY-150,y0:GY-150,ph:S.r()*6,fly:1});}
 // 여의주 기운·물약·아이템은 길 위에
 S.since.ki++;S.since.hp++;S.since.it++;const at=f=>P.r.out[Math.floor(P.r.out.length*f)],put=(k,f,up)=>{const [t,y,s]=at(f);S.K.push({id:S.id++,k,x:X(t),y:GY-(s?30:56)-y-(up||0)});};
 if(S.since.ki>=2){S.since.ki=0;put('ki',.5,0);}if(S.since.it>=6){S.since.it=0;put(['giant','magnet','dash','magic','feast'][Math.floor(S.r()*5)],.97);}
 if(S.r()<.5)put('coin',.2+.6*S.r(),0);if(S.r()<.4){const m=P.r.out.reduce((a,b)=>b[1]>a[1]?b:a);if(m[1]>60)S.K.push({id:S.id++,k:S.r()<.7?'ho3':'coin',g:1,x:X(m[0]),y:GY-96-m[1]});}S.obT=(S.obT||0)+P[1];S.next=P[1]+GAP[Math.min(GAP.length,S.stage)-1];
 /* 작은 물약: 스테이지마다 한 번 줄지어 나오고, 가끔 날개 달고 날아와요 */
 if(S.stP!==S.stage&&S.ct>stEnd(S.stage-1)+SLEN[Math.min(S.stage,SLEN.length)-1]*.35){S.stP=S.stage;const t=P[2].find(q=>q[0]==='T');for(let i=0;i<6;i++){if(t)S.K.push({id:S.id++,k:'hp',row:1,x:X(t[1])+i*50-20,y:GY-26});else{const [a,y,s]=P.r.out[Math.floor(P.r.out.length*(.2+i*.12))];S.K.push({id:S.id++,k:'hp',row:1,x:X(a),y:GY-(s?26:92)-y});}}}
 else if(S.flP!==S.stage&&S.ct>14&&S.r()<.12){S.flP=S.stage;S.K.push({id:S.id++,k:'hp',small:1,fly:1,x:S.vw+60,y:GY-170,y0:GY-170,ph:S.r()*6});}}
/* 앞에 있는 떡을 가까운 것부터 n개 다른 간식으로 바꿔요 */
function conv(S,n,k){const p=px(S),L=S.K.filter(q=>q.k==='peach'&&!q.got&&q.x>p+110&&q.x<S.vw+120).sort((a,b)=>a.x-b.x).slice(0,n);if(L.length<Math.min(n,4))return 0;for(const q of L){q.k=k;S.FX.push({k:'puff',x:q.x,y:q.y,t:0,l:.4,q});}return 1;}
/* 짝꿍이 떡 있는 곳까지 날아가서(a초) 하나씩 톡톡 바꾸고(st초마다) 돌아와요(b초) */
function petConv(S,n,k){const v=speed(S)*(S.dash>0?1.7:1),a=.3,L=S.K.filter(q=>q.k==='peach'&&!q.got&&!q.pull&&q.x>px(S)+170+v*a&&q.x<S.vw+90).sort((a,b)=>a.x-b.x).slice(0,n);if(L.length<Math.min(n,4))return 0;S.cv={t:0,a,st:n>5?.055:n>3?.07:.09,b:.42,k,i:0,L,P:L.map(q=>({x:q.x,y:q.y}))};return 1;}
function cvOne(S,g){const q=g.L[g.i],P=g.P[g.i++];if(!q||q.got||q.k!=='peach')return;q.k=g.k;q.pt=1;q.pop=.26;S.FX.push({k:'puff',sm:1,x:P.x,y:P.y,t:0,l:.35,q});S.ev.push('conv');}
function cvStep(S,dt,v){const g=S.cv;g.t+=dt;g.P.forEach((P,i)=>{const q=g.L[i];P.x-=v*dt;if(!q.got&&!q.pull&&i>=g.i){P.x=q.x;P.y=q.y;}});while(g.i<g.L.length&&g.t>=g.a+g.i*g.st)cvOne(S,g);if(g.t>g.a+g.L.length*g.st+g.b)S.cv=null;}
/* 떡을 먹은 개수로 쓰는 특기: 다람쥐는 볼에 모아 뱉고, 삼인방은 저글링 */
const eatN=(S,w)=>Math.round((w==='pt'?PT[S.pt].eat(S.M.pt):CH[S.ch].eat(S.M.ch))*(S.pair&&S.ch==='dr'?.8:1));
function eatStep(S,p){const d=S.peach-S.pk0;S.pk0=S.peach;const T=PT[S.pt];
 if(T&&T.eat){S.pe2+=d;if(S.pe2>=eatN(S,'pt')&&!S.asc&&S.ko<=0){S.pe2=0;S.petFx=1.1;add(S,T.pts*(1+(S.M.pp||0)/100));S.ev.push('pet');fx(S,'txt',p-60,GY-150,{s:'저글링 +'+T.pts.toLocaleString(),l:1.1,c:'#ffd0dc'});}}
 if(CH[S.ch].eat){const n=eatN(S,'ch');S.ch2=Math.min(n,S.ch2+d);if(S.ch2>=n&&!S.asc&&!S.thr&&S.y<=0&&!S.slide&&S.hurt<=0&&S.ko<=0){const o=S.O.find(o=>!o.hit&&!o.boom&&o!==(S.petGo&&S.petGo.o)&&o.x>p+280&&o.x<p+640);if(o){S.ch2=0;S.skN=(S.skN||0)+1;S.staff=.5;S.thr={t:0,o};S.ev.push('pet');}}}}
const fx=(S,k,x,y,o)=>{if(!(over(S)&&o&&/^(감! )?체력 \+/.test(o.s||'')))S.FX.push({k,x,y,t:0,l:.45,...o});};
function input(S,k){if(S.dead)return;if(k==='jump')S.buf=.12;else if(k==='slide')S.slide=1;else if(k==='up')S.slide=0;}
/* 이단 점프 = 떡 한 번 치기: 토끼는 달나라로, 절구는 커다란 송편 */
const tapN=(S,w)=>w==='pt'?PT[S.pt].tap(S.M.pt):CH[S.ch].tap(S.M.ch);
function tapUp(S){const a=CH[S.ch].tap,b=PT[S.pt]&&PT[S.pt].tap;if(!a&&!b)return;S.tapT=.42;if(a)S.tp=Math.min(tapN(S,'ch'),(S.tp||0)+1);if(b){S.tq=(S.tq||0)+1;if(S.tq>=tapN(S,'pt')){S.tq=0;S.petFx=1;S.K.push({id:S.id++,k:'bsong',pop:.26,x:px(S)+430,y:GY-70});S.ev.push('pet');}}}
function jump(S){const r=jump0(S);if(r)S.jn=(S.jn||0)+1;return r;}
function jump0(S){if(S.jumps===0&&S.y<=0){S.v=JV;S.jumps=1;S.ev.push('jump');return 1;}if(S.jumps<2){S.v=S.jumps?JV2:JV;S.jumps=2;S.ev.push('jump2');tapUp(S);return 1;}if(S.jumps===2&&CH[S.ch].j3){S.v=Math.max(260,Math.min(640,Math.sqrt(2*G*Math.max(0,290-S.y))));S.jumps=3;const P=CH[S.ch].j3(S.M.ch);S.skN=(S.skN||0)+1;add(S,P);S.ev.push('jump2');fx(S,'txt',px(S),GY-150-S.y,{s:'+'+P,l:.7,c:'#ffb35c'});fx(S,'ring',px(S),GY-20-S.y,{l:.35});return 1;}return 0;}
function hurt(S,o){if(S.inv>0||S.giant>0||S.dash>0)return;if(S.pt==='db'&&S.lit>0){o.gn=o.gone=1;smash(S,o);return;}if(S.hd>0){S.skN=(S.skN||0)+1;S.hd--;S.hdC=S.hdM=CH[S.ch].hd(S.M.ch);S.hdT=.5;S.inv=.7;o.gn=o.gone=1;smash(S,o);fx(S,'ring',px(S),GY-60-S.y);S.FX.push({k:'txt',s:'단단!',x:px(S)+10,y:GY-165-S.y,t:0,l:.8,c:'#ffd23c',big:1});return;}if(S.sh>0){S.sh--;S.inv=1;S.ev.push('shield');fx(S,'ring',px(S),GY-60-S.y);return;}
 S.hp-=18*(1-(S.guard||0))*(1-(S.M.dmg||0)/100);S.guard=0;S.ki=Math.max(0,S.ki-S.need*.1);S.inv=1.5;S.hurt=.5;S.hits++;S.ev.push('hurt');fx(S,'hit',px(S),GY-70-S.y);}
function smash(S,o){if(S.pair&&S.pt==='db'&&S.lit>0)add(S,2000);if(S.pair&&S.pt==='hw'){const u=S.r(),X=o.x+o.w/2;if(u<.22)S.K.push({id:S.id++,k:'hp',row:1,x:X+60,y:GY-60,pop:.26});else if(u<.7)for(let i=0;i<4;i++)S.K.push({id:S.id++,k:'peach',x:X+i*42,y:GY-54,pop:.26});}o.hit=1;const P=2000+(S.M.smash||0);add(S,P);
 /* 만렙 보물: 부수면 떡이 나와요 · 부수면 짧게 질주 (질주·거대화·활공·땅속에서는 안 켜지고, 9초에 한 번) */
 if(S.M.smj)for(let i=0;i<S.M.smj;i++)S.K.push({id:S.id++,k:'peach',x:o.x+o.w/2+40+i*42,y:GY-54,pop:.26});
 if(S.M.sd&&!(S.sdC>0)&&S.dash<=0&&S.giant<=0&&!(S.gl>0)&&!(S.dig>0)&&!S.asc){S.dash=Math.min(1.6,S.M.sd);S.sdC=9;S.ev.push('item');}
 S.ev.push('smash');S.FX.push({k:'boom',x:o.x+o.w/2,y:o.top?GY-120:GY-50,t:0,l:.55,s:o.id});fx(S,'txt',o.x+o.w/2,GY-110,{s:'+'+P,l:.8});}
function pet(S){const p=px(S),T=PT[S.pt];if(!T||T.hp||T.eat||T.tap||T.drn){S.petC=99;return;}if(T.jel){if(S.asc||S.ko>0||S.hurt>0||!petConv(S,T.jel,T.jk||'yaks')){S.petC=.5;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.ev.push('pet');return;}if(T.pep){if(S.asc||S.ko>0||S.gl>0||!S.O.some(o=>!o.hit&&o.x>p+230&&o.x<p+640)){S.petC=.4;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.petFx=1;S.shot=[0,1,2].map(i=>({t:-.25-i*.16,x:p-30,o:0}));S.ev.push('pet');return;}if(T.lt){if(S.asc||S.ko>0){S.petC=1;return;}S.petC=T.cd*(1-.05*(S.M.pt-1))+T.lt;S.lit=S.litM=T.lt;if(S.ch==='mb'&&S.y<=0&&!S.slide&&S.hurt<=0)S.staff=.5;S.ev.push('pet');return;}if(T.mk){if(S.asc||S.ko>0||S.dig>0||S.dash>0||S.hurt>0){S.petC=1;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.mkT=.8;S.ev.push('pet');return;}if(T.bomb){if(S.asc||S.ko>0||!S.O.some(o=>!o.hit&&o.x>p+230&&o.x<p+620)){S.petC=.4;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.bomb={t:0};S.ev.push('pet');return;}if(T.water){if(S.asc||S.ko>0){S.petC=1;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.water=1.2;S.ev.push('pet');return;}if(T.rain){if(S.asc||S.ko>0){S.petC=1;return;}S.petC=T.cd*(1-.05*(S.M.pt-1));S.rain=1.3;S.rainK=S.need*(S.pair?6:T.rain)/100/1.3;S.ev.push('pet');S.FX.push({k:'txt',s:'기운 +'+(S.pair?6:T.rain)+'%',x:p,y:GY-262,t:0,l:1.1,c:'#bfeaff'});return;}const o=S.O.find(o=>!o.hit&&o.x>p+150&&o.x<p+520);if(!o){S.petC=.5;return;}
 S.petC=T.cd*(1-.05*(S.M.pt-1));S.petFx=.7;S.petGo={t:0,o};S.ev.push('pet');}
/* 분신이 달려가 부딪히는 순간 */
function petHit(S,o){if(o.hit)return;const s0=S.score;smash(S,o);S.score+=(S.score-s0)*(S.M.pp||0)/100;const n=Math.floor((S.M.pt-1)/2),X=o.x+o.w/2,add1=(k,i,d,e)=>S.K.push({id:S.id++,k,x:X+i*d,y:GY-56,...e});if(S.pt==='sg')for(let i=0;i<4+n;i++)add1('big',i,52);else if(S.pt==='pj')for(let i=0;i<6+n;i++)add1('coin',i,42);else if(S.pt==='so')add1('hp',1,60,{small:1});else add1('ki',1,60);}
function weapon(S,o){const X=o.x+o.w/2;if(S.ch==='pj')for(let i=0;i<5;i++)S.K.push({id:S.id++,k:'coin',x:X+i*42,y:GY-56-Math.sin(i/4*Math.PI)*40});else if(S.ch==='so'){heal(S,6);fx(S,'txt',px(S),GY-150,{s:'체력 +6',l:.9,c:'#b9ffb0'});}else if(S.ch==='sj')S.mag=Math.max(S.mag,2.5);else if(bo(S,'sg')){S.ki+=SGK*S.B*(1+(S.M.ki||0)/100);S.ev.push('ki');fx(S,'txt',px(S),GY-190,{s:'여의주 기운',l:.9,c:'#c9f0ff'});}}
const lab=(S,s,c)=>{S.FX.push({k:'txt',s,x:px(S)+20,y:GY-215-S.y,t:0,l:1.1,c,big:1});S.FX.push({k:'stars',x:px(S)+30,y:GY-60-S.y,t:0,l:.7});};
function gain(S,q){if(S.pair&&S.pt==='mb'&&S.lit>0&&!q.lu&&/^(peach|gold|ho\d|big|king)$/.test(q.k)){const s=S.score;q.lu=1;gain(S,q);S.score+=(S.score-s)*.15;return;}if(q.pt&&S.M.pp){const s=S.score;q.pt=0;gain(S,q);S.score+=(S.score-s)*S.M.pp/100;return;}const x=px(S),y=S.asc?S.py:GY-60-S.y;const up=1,a=S.asc?1.2*(1+(S.M.ascp||0)/100):1,M=S.M,B=M.pea+(S.giant>0?M.gpt||0:0)+(S.dash>0||S.gl>0?M.dpt||0:0),kk=1+(M.ki||0)/100;
 if(q.k==='peach'){S.peach++;add(S,(M.pe+(M.pb||0)+B)*a);if(!S.asc)S.ki+=q.f?kk*.5:kk;S.ev.push('get');}else if(q.k==='yaks'){S.peach++;add(S,(M.pe*2+B)*a);if(!S.asc)S.ki+=kk;S.ev.push('get');}else if(q.k==='yak'){const P=Math.round(M.pe*(S.pair&&S.pt==='ym'?22.5:15)+B);S.peach++;add(S,P*a);if(!S.asc)S.ki+=6*kk;S.ev.push('big');fx(S,'txt',x,y-50,{s:'쥐돌이약과 +'+P,l:1});}else if(q.k==='ho1'||q.k==='ho2'){S.peach++;add(S,(M.pe*(q.k==='ho1'?1.2:1.5)+(M[q.k+'p']||0)+B)*a);if(!S.asc)S.ki+=kk*.5;S.ev.push('get');}else if(q.k==='ho4'){S.peach++;add(S,(M.pe*2.2+Math.min(M.ho1p||0,M.ho2p||0)+B)*a);if(!S.asc)S.ki+=kk*.5;S.ev.push('get');}else if(q.k==='ho3'){const P=Math.round(M.pe*8+B+(M.gold||0));S.peach++;add(S,P*a);if(!S.asc)S.ki+=4*kk;S.ev.push('big');fx(S,'txt',x,y-50,{s:'대왕 호떡이 +'+P.toLocaleString(),l:.9});S.FX.push({k:'stars',x,y,t:0,l:.5});}else if(q.k==='orb'){S.peach++;add(S,(M.pe+B)*a);if(!S.asc)S.ki+=6*kk;S.ev.push('ki');S.FX.push({k:'kib',x,y:y-10,t:0,l:.55});}else if(q.k==='sour'){S.peach++;add(S,(M.pe+B)*a);if(!S.asc)S.ki+=kk;heal(S,2);S.ev.push('heal');fx(S,'txt',x,y-50,{s:'체력 +2',l:.8,c:'#f0b8ff'});}else if(q.k==='kim'||q.k==='kimb'){const n=S.kc=(S.kc||0)+1,g=S.pair?1.2:1,m=1+Math.min(1.5,n*.035);S.peach++;if(q.k==='kim'){add(S,(M.pe*1.1*m+B)*g);S.ki+=kk*.5;S.ev.push('get');}else{const P=Math.round((M.pe*7*m+B)*g);add(S,P);S.ki+=4*kk;{const e=Math.min(.5,3-(S.glP||0));if(e>0){S.glP=(S.glP||0)+e;S.gl=Math.min(S.glM+1,S.gl+e);}}S.glj=.5;S.ev.push('smash');S.FX.push({k:'spice',x,y,t:0,l:.55});fx(S,'txt',x,y-60,{s:'+'+P.toLocaleString(),l:.9,c:'#ff9a6a'});}}else if(q.k==='song'||q.k==='bsg'){const P=q.k==='song'?M.pe*2.4+B:M.pe*14+B+(M.gold||0);S.peach++;add(S,P*a);S.ev.push(q.k==='song'?'get':'big');}else if(q.k==='bsong'){add(S,8000*(1+(M.pp||0)/100));heal(S,6);S.ev.push('big');fx(S,'txt',x,y-60,{s:'커다란 송편 +8,000',l:1.1,c:'#ffd0dc'});S.FX.push({k:'stars',x,y,t:0,l:.7,big:1});}else if(q.k==='gam'){heal(S,5);S.dash=Math.max(S.dash,1.5*m1(S,'dt'));S.ev.push('item');fx(S,'txt',x,y-60,{s:'감! 체력 +5',l:1,c:'#ffb35c'});for(let i=0;i<4;i++)S.FX.push({k:'heart',i,x,y:y-20,t:-i*.03,l:.8});}else if(q.k==='bap'||q.k==='ssal'||q.k==='pat'||q.k==='jel'){S.peach++;add(S,(M.pe*(q.k==='bap'?3:SV[q.k])+B)*a);if(!S.asc)S.ki+=q.k==='ssal'?kk*.2:kk;S.ev.push('get');}else if(q.k==='gold'){S.peach++;add(S,(M.pe*2.5+B)*a);if(!S.asc)S.ki+=1.5*kk;S.ev.push('get');}else if(q.k==='king'){const P=Math.round(M.pe*30+B+(M.gold||0));S.peach++;add(S,P*a);if(!S.asc)S.ki+=20*kk;S.ev.push('chest');fx(S,'txt',x,y-60,{s:'왕복숭아! +'+P,l:1.3});}else if(q.k==='chest'){S.chest.push(q.tier);S.FX.push({k:'stars',x,y,t:0,l:.9,big:1});add(S,17000);S.ev.push('chest');fx(S,'txt',x,y-60,{s:CHS[q.tier].n,l:1.2});}else if(q.k==='magic'){lab(S,'엽전 마법!','#ffe066');let n=0;for(const o of S.O)if(!o.hit&&o.x<S.vw+40){o.hit=1;o.gone=1;n++;for(let i=0;i<3;i++)S.K.push({id:S.id++,k:'coin',g:S.r()*100<(S.M.magic||0),x:o.x+o.w/2+(i-1)*40,y:o.top?GY-34:GY-50-(i===1?26:0)});fx(S,'spark',o.x+o.w/2,GY-60,{l:.6});}S.ev.push('magic');}else if(q.k==='feast'){lab(S,'떡 잔치!','#ffc2de');S.feast=4*m1(S,'fe');for(const g of S.K)if(g.k==='peach')g.k='gold';S.ev.push('item');}else if(q.k==='big'){add(S,(M.pe*6+B+(M.gold||0))*a);if(!S.asc)S.ki+=6*kk;S.ev.push('big');fx(S,'txt',x,y-50,{s:'+'+Math.round(M.pe*6+B+(M.gold||0)),l:.8});}
 else if(q.k==='ki'){S.ki+=22*kk;if(CH[S.ch].kiu&&!S.asc&&S.y<=0&&!S.slide&&S.hurt<=0&&S.dash<=0)S.staff=.5;S.ev.push('ki');fx(S,'txt',x,y-60,{s:'여의주 기운',l:.9,c:'#c9f0ff'});}else if(q.k==='hp'){heal(S,(q.row?2.5:q.small?8:22)*S.pot);S.ev.push('heal');S.healT=.6;S.FX.push({k:'txt',s:'체력 회복 ▲',x:x+(q.row?S.r()*70-35:0),y:y-60-(q.row?S.r()*40:0),t:0,l:.9,c:'#ff5a5a',w:1,big:q.main});for(let i=0;i<(q.main?9:q.row?1:4);i++)S.FX.push({k:'heart',i,x,y:y-20,t:-i*.03,l:.8});if(q.main)S.FX.push({k:'stars',x,y,t:0,l:.8,big:1});}
 else if(q.k==='coin'){S.coin+=Math.round((q.g?100:q.s?3:10)*S.cm);add(S,(q.g?780+(M.cgp||0):260+(M.cpt||0)));S.ev.push('coin');}else if(q.k==='giant'){lab(S,'거대화!','#9fd0ff');S.giant=5*m1(S,'gt');if(S.pair&&S.pt==='ps'){heal(S,3);if(!over(S))S.FX.push({k:'txt',s:'체력 +3',x,y:GY-270,t:0,l:.9,c:'#ffb3a0'});}S.ev.push('item');}else if(q.k==='magnet'){lab(S,'자석!','#ff9a8a');S.mag=6*m1(S,'mt');S.ev.push('item');}else if(q.k==='dash'){lab(S,'질주!','#ffb35c');S.dash=2.6*m1(S,'dt');S.ev.push('item');}
 fx(S,'spark',x+14,y,{l:.3});}
/* 부활 연출 (그동안 달리기는 멈춰요): 쓰러짐 RVA초 → 누운 채 반짝이 RVB초 (체력이 차올라요) → 쓰러지는 그림을 거꾸로 RVC초 → 다시 달리기 · 구멍에 빠졌을 때는 부활하지 않아요 */
const RVA=.6,RVB=.95,RVC=.6;
function revive(S){const g=S.gl>0;S.rv={t:0,h:S.rev.shift(),y0:Math.max(0,S.y)};S.hp=0;if(g){const p=px(S);S.K=S.K.filter(q=>!q.gk||q.x<p+260);}S.gl=0;S.glj=0;S.dig=0;S.yd=0;S.hurt=0;S.staff=0;S.slide=0;S.buf=0;S.drop=0;S.v=0;S.jumps=0;S.ev.push('ko');}
function rvStep(S,dt,p){const R=S.rv,t0=R.t;R.t+=dt;const t=R.t;S.buf=0;S.ovr=S.PI.some(o=>p>o.x+12&&p<o.x+o.w-12)&&t>=RVA?1:0;
 if(t<RVA)S.y=Math.max(0,R.y0-1600*t*t);else if(t<RVA+RVB){S.y=0;S.hp=Math.max(.01,R.h*Math.min(1,(t-RVA)/(RVB*.9)));}else{S.y=0;S.hp=R.h;}
 if(t0<RVA&&t>=RVA)S.ev.push('rev');if(t0<RVA+RVB&&t>=RVA+RVB){fx(S,'ring',p,GY-60,{l:.7});fx(S,'txt',p,GY-170,{s:'부활!',l:1.3,c:'#ffe066',big:1});}
 if(t>=RVA+RVB+RVC){S.rv=null;S.hp=R.h;S.y=0;S.v=0;S.jumps=0;S.inv=2.5;S.safe=Math.max(S.safe,1.9);if(S.pair&&S.pt==='kg')S.dash=3;}}
/* 구멍: 빠지면 끝. 구출(짝꿍·보물)이 있을 때만 건져 올려 줘요. 부활은 써지지 않아요 */
function pitFall(S){const p=px(S),up=(s,c)=>{S.y=1;S.v=JV*1.12;S.jumps=1;S.safe=1.9;S.inv=Math.max(S.inv,1.9);fx(S,'ring',p,GY-60,{l:.7});fx(S,'txt',p,GY-190,{s,l:1.3,c,big:1});};
 if(S.res>0){S.res--;S.ev.push('rev');return up('구출!','#9ff0ff');}
 S.fall=1;S.ko=1.25;S.v=-60;S.slide=0;S.yd=0;S.dash=0;S.cv=null;S.ev.push('ko');}
function ascend(S,mn){S.anN=(S.anN||0)+1;if(mn)S.skN=(S.skN||0)+1;S.moon=mn?1:0;S.bm=null;if(S.cv){while(S.cv.i<S.cv.L.length)cvOne(S,S.cv);S.cv=null;}S.ascN++;if(mn)S.tp=0;else{S.kN=(S.kN||0)+1;S.ki=0;S.need=480*(1+.12*S.kN);}S.yd=0;S.thr=null;S.bomb=null;S.shot=null;S.gl=0;S.mkT=0;S.dug=0;S.asc=1;S.ascT=8+(mn?1:ASCP)+S.M.asc;S.ascMax=S.ascT;S.py=300;S.pv=-260;S.kt=0;S.SK=S.K;S.SO=S.O;S.SP=S.PI;S.K=[];S.O=[];S.PI=[];if(mn&&bo(S,'to')){S.dash=Math.max(S.dash,S.B*m1(S,'dt'));S.giant=Math.max(S.giant,S.B*m1(S,'gt'));}if(bo(S,'pj'))S.giant=Math.max(S.giant,S.B*m1(S,'gt'));if(bo(S,'so'))S.dash=Math.max(S.dash,S.B*m1(S,'dt'));S.ev.push('asc');}
/* 승천이 끝나면 하늘에서 떨어져 내려와요. 바로 앞의 장애물은 치워서 숨 돌릴 틈을 줘요 */
function descend(S){S.asc=0;const p=px(S);S.K=S.SK.filter(q=>q.x>p+60);S.O=S.SO.filter(o=>o.x>p+430);S.PI=S.SP.filter(o=>o.x>p+430);S.SK=S.SO=S.SP=null;S.safe=1.4;S.inv=1.8;S.y=330;S.v=0;S.jumps=2;S.drop=.75;if(S.pair&&S.pt==='to')S.dash=Math.max(S.dash,2.5);if(bo(S,'gu'))S.dash=Math.max(S.dash,S.B*m1(S,'dt'));S.ev.push('land');}
function boStep(S,dt,p,v){const T=SGT[S.ch];
 if(T){if(S.slide&&S.y<=0&&S.dash<=0&&S.hurt<=0)S.sg=Math.min(T,S.sg+dt);
  if(S.sg>=T){if(S.ch==='hw'){S.sg=0;S.dash=Math.max(S.dash,S.B*m1(S,'dt'));S.ev.push('item');}
   else if(S.O.some(o=>!o.hit&&!o.boom&&o.x>p+230&&o.x<p+680)){S.sg=0;S.bsh=[...Array(S.B)].map((_,i)=>({t:-.12-i*.2,x:p+20}));S.ev.push('pet');}}}
 if(S.bsh){for(const g of S.bsh){g.t+=dt;if(g.t>0){g.x+=950*dt;for(const o of S.O)if(!o.hit&&!o.boom&&o.x<g.x+20&&o.x+o.w>g.x-20&&o.x>p){smash(S,o);if(o.top)o.gone=1;if(S.ch==='po')add(S,CH.po.thr);g.o=1;break;}if(S.ch==='mb'&&g.x-(g.l||p+60)>64){g.l=g.x;S.K.push({id:S.id++,k:'jel',pop:.26,x:g.x,y:GY-64});}}}S.bsh=S.bsh.filter(g=>!g.o&&g.x<S.vw+40);if(!S.bsh.length)S.bsh=null;}
 if(S.ch==='ym'&&(S.coT-=dt)<=0){S.coT=S.B;const x=S.vw+60,L=['.ccc.','cc.cc','c.c.c','cc.cc','.ccc.'];L.forEach((r,j)=>{for(let i=0;i<5;i++)if(r[i]==='c')S.K.push({id:S.id++,k:'coin',s:1,x:x+i*34,y:GY-34-(4-j)*32});});for(const o of S.O)if(!o.hit&&o.x<x+250&&o.x+o.w>x-80){o.hit=1;o.gone=1;add(S,2000+(S.M.smash||0));S.FX.push({k:'boom',x:o.x+o.w/2,y:o.top?GY-120:GY-50,t:0,l:.55,s:o.id});}}}
function step(S,dt,hold){if(S.dead)return;S.t+=dt;S.lt=(S.lt||0)+dt;for(const f of S.FX)f.t+=dt;S.FX=S.FX.filter(f=>f.t<f.l);const p=px(S);
 if(S.ko>0){S.ko-=dt;if(S.fall){S.v-=2400*dt;S.y+=S.v*dt;}else if(S.y>0){S.v=Math.min(S.v,0)-2600*dt;S.y=Math.max(0,S.y+S.v*dt);}if(S.ko<=0){S.dead=1;S.ev.push('end');}return;}
 if(S.rv)return rvStep(S,dt,p);
 if(S.hdN&&!S.hd&&(S.hdC-=dt)<=0){S.hd=1;S.ev.push('shield');}if(S.safe>0)S.safe-=dt;if(S.giant>0||S.dash>0)S.safe=Math.max(S.safe,.45);if(S.yd>0){S.yd-=dt;if(S.yd<=0){S.yd=0;S.inv=Math.max(S.inv,.7);if(bo(S,'yg')&&!S.asc)burst(S,'ssal',S.B,60+(S.B>8?50:0));}}for(const k of['sdC','glj','lit','hdT','tapT','bmc','dug','inv','hurt','giant','mag','dash','feast','staff','petFx','drop','healT'])if(S[k]>0){S[k]=Math.max(0,S[k]-dt);if(k==='dash'&&!S[k]&&!S.asc){S.inv=Math.max(S.inv,.5);S.safe=Math.max(S.safe,.5);S.ydA=.5;}}
 if(S.asc){// 승천: 캐릭터와 짝꿍이 근두운을 타요
  S.ascT-=dt;const ds=S.dash>0?1.7*(1+(S.M.ds||0)/100):1,gz=S.giant>0?1.6:1,v0=speed(S)*1.25,v=v0*ds,pl=Math.max(900,v*1.25);S.dist+=v*dt;S.pv+=(hold?-1700:1400)*dt;S.pv=Math.max(-430,Math.min(470,S.pv));S.py+=S.pv*dt;if(S.py<60){S.py=60;S.pv=0;}if(S.py>470){S.py=470;S.pv=0;}
  S.kt-=dt*ds;if(S.kt<=0&&S.ascT>.7){const q=S.r(),nm=q<.5?'wave':q<.62?'rows':q<.72?SW[Math.floor(S.r()*SW.length)]:SF[Math.floor(S.r()*SF.length)],h=SHP[nm].split('/').length,sp=32,w=shape(S,nm,S.vw+40,Math.max(70+h*sp,Math.min(470,200+S.r()*270)),sp,1);S.kt=(w+70)/v0;}
  const R=(50+((S.M.mag||0)+(CH[S.ch].mg?CH[S.ch].mg(S.M.ch):0)+bo(S,'sj')+(S.hd>0?bo(S,'db'):0))*.5)*gz;for(const q of S.K){q.x-=v*dt;const dx=p-q.x,dy=S.py-q.y,d=Math.hypot(dx,dy);if(d<R||q.pull){q.pull=1;q.x+=dx/(d||1)*pl*dt;q.y+=dy/(d||1)*pl*dt;}if(d<40*gz){q.got=1;gain(S,q);}}S.K=S.K.filter(q=>!q.got&&q.x>-60&&!(q.k==='hp'&&over(S)));
  add(S,v*dt*3.2);if(S.ascT<=0)descend(S);return;}
 S.ct+=dt;let st=S.stage;while(S.ct>=stEnd(st))st++;if(st!==S.stage){S.endW=0;S.stage=st;S.zone=stg(st).z;S.ev.push('stage');}if(over(S))S.K=S.K.filter(q=>q.k!=='hp');
 const v=speed(S)*(S.dash>0?1.7*(1+(S.M.ds||0)/100):S.dig>0?1.45:S.gl>0?(S.pair?1.35:1.15)*(1+(S.M.ds||0)/100):1);S.dist+=v*dt;if(S.dig>0){const P=v*dt*CH[S.ch].dp*(S.pair?1.5:1);S.digP+=P;add(S,P);S.dig-=dt;S.buf=0;S.safe=S.inv=Math.max(S.inv,.9);if(S.dig<=0){S.dig=0;S.dug=.45;if(bo(S,'du'))burst(S,'pat',S.B,150+(S.B>8?50:0));S.ev.push('smash');fx(S,'txt',p+20,GY-170,{s:'땅속 +'+Math.round(S.digP).toLocaleString(),l:1.1,c:'#ffd08a'});}}add(S,v*dt*3.2);S.next-=dt*(v/speed(S));if(S.next<=0)spawn(S);
 S.hp-=(1.75+.22*(S.stage-1))*(1-(S.M.drain||0)/100)*(S.pt==='mb'&&S.lit>0?0:1)*dt;
 if(S.buf>0){S.buf-=dt;if(jump(S))S.buf=0;}
 if(!(S.gl>0)&&(S.y>0||S.v>0)){S.v-=(G+(S.slide&&S.v<200?2600:0))*dt;S.y+=S.v*dt;if(S.y<=0){S.y=0;S.v=0;S.jumps=0;S.ev.push('ground');}}
 const sl=S.slide&&S.y<=0,sc=S.giant>0?1.9:1,x0=p-17*sc,x1=p+20*sc,yb=GY-S.y,yt=yb-(sl?40:88)*sc;
 for(const o of S.PI)o.x-=v*dt;S.PI=S.PI.filter(o=>o.x+o.w>-60);S.ovr=0;if(S.y<=0){const o=S.PI.find(o=>p>o.x+12&&p<o.x+o.w-12);if(o){if(S.safe>0)S.ovr=1;else{pitFall(S);if(S.fall)return;}}}
 if(S.B)boStep(S,dt,p,v);
 if(S.ydA>0)S.ydA-=dt;if(!(S.gl>0))S.staffC-=dt;if(CH[S.ch].jel&&S.staffC<=0&&!S.asc&&S.y<=0&&!S.slide&&S.ko<=0){if(conv(S,1,'yak')){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.staff=.5;S.ev.push('pet');}else S.staffC=.4;}if(CH[S.ch].gl&&S.staffC<=0&&S.y<=0&&!S.slide&&S.dash<=0&&S.giant<=0&&S.hurt<=0){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.glP=0;S.gl=S.glM=CH[S.ch].gl+bo(S,'kj');S.glT=0;S.pv=420;S.kc=0;S.glN=0;S.glX=0;S.glE=p+300;S.glj=0;S.ev.push('asc');}if(CH[S.ch].bm&&S.staffC<=0&&!S.bm&&S.y<=0&&!S.slide&&S.hurt<=0){if(S.O.some(o=>!o.hit&&o.x>p+200&&o.x<p+640)){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.bm={t:-.28,x:p+30};S.ev.push('pet');}else S.staffC=.2;}if(CH[S.ch].dig&&S.staffC<=0&&S.y<=0&&!S.slide&&S.dash<=0&&S.giant<=0&&S.hurt<=0){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.dig=S.digM=CH[S.ch].dig;S.digP=0;S.buf=0;S.ev.push('smash');}if(CH[S.ch].run&&S.staffC<=0&&S.y<=0&&!S.slide&&S.dash<=0){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.dash=S.yd=S.ydm=(CH[S.ch].run+(S.pair&&S.ch==='su'?1:0)+bo(S,'su'))*m1(S,'dt');S.ev.push('item');}if(CH[S.ch].thr&&S.staffC<=0&&S.y<=0&&!S.slide&&S.hurt<=0){const o=S.O.find(o=>!o.hit&&!o.boom&&o!==(S.petGo&&S.petGo.o)&&o.x>p+370&&o.x<p+680);if(o){S.staffC=CH[S.ch].cd*(1-.05*(S.M.ch-1));S.staff=.5;S.thr={t:0,o};S.ev.push('pet');}else S.staffC=.15;}
 if(S.thr){const g=S.thr;g.t+=dt;if(g.t>=.5){S.thr=null;if(!g.o.hit){smash(S,g.o);S.FX.pop();const X=g.o.x+g.o.w/2;const DR=S.ch==='dr',TP=CH[S.ch].thr||CH[S.ch].spit;add(S,TP);fx(S,'txt',X,GY-140,{s:(DR?'꿀떡 +':'포도 +')+(2000+(S.M.smash||0)+TP).toLocaleString(),l:1,c:'#f0b8ff'});for(let i=0;i<7;i++)S.FX.push({k:'juice',i,dr:DR,x:X,y:g.o.top?GY-110:GY-50,t:0,l:.5});if(DR&&S.B)for(let i=0;i<S.B;i++)S.K.push({id:S.id++,k:'peach',pop:.26,x:X+30+i*40,y:GY-56-Math.sin(i/(S.B-1)*Math.PI)*60});if(S.pair&&S.pt==='po')for(let i=0;i<5;i++)S.K.push({id:S.id++,k:i===2?'sour':'peach',x:X+i*46,y:GY-56});}}}
 if(S.cv)cvStep(S,dt,v);if(S.staffC>S.skP+.5){S.skM=S.staffC;S.skN=(S.skN||0)+1;}S.skP=S.staffC;eatStep(S,p);S.petC-=dt;if(S.petC<=0&&!S.petGo&&!S.cv)pet(S);if(S.water>0){S.water-=dt;if(S.water<=0&&!S.asc)S.K.push({id:S.id++,k:'giant',x:px(S)+300,y:GY-62});}if(S.bm){const g=S.bm;g.t+=dt;if(g.t>0){const q=Math.min(1,g.t/1.5);g.x=p+30+Math.sin(q*Math.PI)*(Math.min(760,S.vw-p-60));for(const o of S.O)if(!o.hit&&o.x<g.x+26&&o.x+o.w>g.x-30&&o.x>p-10){smash(S,o);add(S,CH[S.ch].bm);}if(q>=1){S.bm=null;S.bmc=.26;}}}
 if(S.shot){for(const g of S.shot){g.t+=dt;if(g.t>0){g.x+=900*dt;for(const o of S.O)if(!o.hit&&!o.boom&&o.x<g.x+20&&o.x+o.w>g.x-20&&o.x>p){smash(S,o);if(o.top)o.gone=1;add(S,1500*(S.pair?1.2:1));g.o=1;break;}}}S.shot=S.shot.filter(g=>!g.o&&g.x<S.vw+40);if(!S.shot.length)S.shot=null;}
 if(S.gl>0){S.gl-=dt;S.glT+=dt;S.buf=0;S.inv=Math.max(S.inv,.3);S.pv+=(hold?1500:-1150)*dt;S.pv=Math.max(-330,Math.min(350,S.pv));if(S.glT<.32)S.pv=Math.max(S.pv,420);S.y+=S.pv*dt;if(S.y<34){S.y=34;S.pv=0;}if(S.y>268){S.y=268;S.pv=0;}S.v=0;S.jumps=1;S.slide=0;
  while(S.glE<p+(S.vw-p+50)&&S.glE-p<v*(S.gl+.1)){const n=S.glN++,X=S.glX+n*46;S.K.push({id:S.id++,k:n%12===11?'kimb':'kim',gk:1,x:S.glE,y:GY-60-(150+88*Math.sin(X*.0052+.4))});S.glE+=n%12===10||n%12===11?62:46;}S.glE-=v*dt;
  for(const q of S.K)if(q.gk&&!q.got&&!q.gm&&q.x<p-60){q.gm=1;S.kc=0;}
  if(S.gl<=0){S.gl=0;S.v=0;S.jumps=1;S.inv=Math.max(S.inv,1);S.safe=Math.max(S.safe,1.3);S.K=S.K.filter(q=>!q.gk||q.x<p+260);}}
 if(S.mkT>0){S.mkT-=dt;if(S.mkT<=0&&!S.asc)S.K.push({id:S.id++,k:PT[S.pt].mk,x:px(S)+300,y:GY-62});}
 if(S.bomb){const g=S.bomb;g.t+=dt;if(g.t>=.55&&!g.d){g.d=1;const s0=S.score;for(const o of S.O)if(!o.hit&&o.x>p-20&&o.x<p+660){smash(S,o);if(o.top)o.gone=1;for(let i=0;i<5;i++)S.K.push({id:S.id++,k:'bap',pop:.26,x:o.x+o.w/2+(i-2)*40,y:GY-50-(i%2)*26});}S.score+=(S.score-s0)*(S.M.pp||0)/100;S.FX.push({k:'bapb',x:p+200,y:GY-150,t:0,l:.6});}if(g.t>1.5)S.bomb=null;}
 if(S.rain>0){S.rain-=dt;if(!S.asc)S.ki=Math.min(S.need,S.ki+S.rainK*dt);}if(S.petGo){const g=S.petGo;g.t+=dt;if(g.t>=.34&&!g.d){g.d=1;petHit(S,g.o);}if(g.t>.95)S.petGo=null;}
 for(const o of S.O){o.x-=v*(o.m||1)*dt;if(o.hit||S.dig>0||S.gl>0){if(!o.done&&o.x+o.w<p-30){o.done=1;if(!o.hit)add(S,580);}continue;}
  if(CH[S.ch].cd&&!CH[S.ch].jel&&!CH[S.ch].run&&!CH[S.ch].dig&&!CH[S.ch].bm&&!CH[S.ch].gl&&!CH[S.ch].thr&&S.staffC<=0&&o.x>p+30&&o.x<p+190&&!S.slide&&S.y<=0){S.staffC=(CH[S.ch].cd-(S.pair&&S.ch==='sg'?3:0))*(1-.05*(S.M.ch-1));S.staff=.5;o.boom=.16;o.wp=1;}
  if(o.boom>0){o.boom-=dt;if(o.boom<=0){smash(S,o);if(o.wp)weapon(S,o);continue;}}
  const pad=6,ob_=o.top?GY-o.top:GY,ot=o.top?0:GY-o.h;if(x1>o.x+pad&&x0<o.x+o.w-pad&&yb>ot+8&&yt<ob_-4){if(S.giant>0||S.dash>0){smash(S,o);if(S.yd>0&&S.pair&&S.pt==='yg'){heal(S,3);S.petFx=.7;S.ev.push('heal');fx(S,'txt',p,GY-150,{s:'체력 +3',l:.9,c:'#ffd08a'});for(let i=0;i<3;i++)S.FX.push({k:'joc',i,x:0,y:0,t:-i*.1,l:.5,me:1});}}else if(S.inv<=0){hurt(S,o);o.hit=o.top&&!o.gn?0:1;}}
  if(!o.done&&o.x+o.w<p-30){o.done=1;add(S,580);}}
 S.O=S.O.filter(o=>o.x+o.w>-80&&!(o.hit&&(!o.top||o.gone)));
 const R0=34+bo(S,'sj')+(S.hd>0?bo(S,'db'):0)+(S.M.mag||0)+(CH[S.ch].mg?CH[S.ch].mg(S.M.ch):0)+(S.pt==='mb'&&S.lit>0?70:0),R=Math.max(S.mag>0?210:S.dig>0?180:S.ydA>0?120:0,R0)*(sc>1?1.6:1);for(const q of S.K){q.x-=v*dt;if(q.pop>0)q.pop-=dt;if(q.fly){q.ph+=dt;q.x+=v*.48*dt;q.y=q.y0-Math.sin(q.ph*3.1)*66;}const ty=yb-(sl?26:48)*sc,dx=p-q.x,dy=ty-q.y,d=Math.hypot(dx,dy);if(q.k!=='chest'&&!q.fly&&((d<R)||q.pull)){q.pull=1;const s=Math.max(700,v*1.8);q.x+=dx/(d||1)*s*dt;q.y+=dy/(d||1)*s*dt;}
  if(d<(q.fly?46:q.k==='ho3'||q.main?52:34)||(Math.abs(dx)<30*sc&&q.y>yt-16&&q.y<yb+6)){q.got=1;gain(S,q);}else if(q.x<p-70&&!q.miss)q.miss=1;}
 S.K=S.K.filter(q=>!q.got&&q.x>-60&&!(q.k==='hp'&&over(S)));
 if(S.hp<=0&&S.rev.length)return revive(S);
 if(S.hp<=0){S.hp=0;S.ko=1.5;S.ev.push('ko');return;}
 if(CH[S.ch].tap&&S.tp>=tapN(S,'ch')&&S.y<=0&&S.hurt<=0&&S.ct>1){ascend(S,1);return;}if(S.ki>=S.need&&S.y<=0&&S.hurt<=0&&!(S.dig>0))ascend(S);}
const stI=S=>{const a=stEnd(S.stage-1),b=stEnd(S.stage);return Math.min(1,(S.ct-a)/(b-a-2.2));};
return{ICE,BO,SGT,SV,RVA,RVB,RVC,eatN,tapN,EPS,STG,stg,over,stI,H,GY,G,JV,JV2,CH,PT,CHS,PAT,make,step,input,speed,px};})();
if(typeof module!=='undefined')module.exports=KR2;
