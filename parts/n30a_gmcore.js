/* ================= 귀문방어전 (랜덤 타워 디펜스) — 데이터 + 엔진 (화면 없이 돌아감) ================= */
const GM_MAPS=[{"p":[[[1,-1],[1,3],[7,3],[7,6],[1,6],[1,9],[7,9],[7,12]]],"t":{},"s":[[3,2],[5,2],[1,4],[3,4],[5,4],[6,4],[8,4],[3,5],[5,5],[0,7],[2,7],[3,7],[5,7],[7,7],[3,8],[5,8],[3,10],[5,10]]},{"p":[[[7,-1],[7,2],[1,2],[1,5],[7,5],[7,8],[1,8],[1,12]]],"t":{"K":[[4,7]]},"s":[[3,1],[5,1],[0,3],[2,3],[3,3],[5,3],[7,3],[3,4],[5,4],[1,6],[3,6],[5,6],[6,6],[3,7],[4,7],[5,7],[3,9],[5,9]]},{"p":[[[4,-1],[4,1],[1,1],[1,10],[7,10],[7,4],[4,4],[4,12]]],"t":{"K":[[2,6],[6,7]]},"s":[[3,2],[2,3],[3,3],[5,3],[3,5],[2,6],[3,6],[5,6],[6,6],[6,7],[2,8],[3,8],[5,8],[3,9],[5,9],[6,9],[3,11],[5,11]]},{"p":[[[0,-1],[0,1],[8,1],[8,3],[0,3],[0,5],[8,5],[8,7],[0,7],[0,9],[8,9],[8,12]]],"t":{"L":[[4,2],[4,6]]},"s":[[1,2],[2,2],[3,2],[5,2],[6,2],[2,4],[4,4],[6,4],[1,6],[2,6],[3,6],[5,6],[6,6],[2,8],[4,8],[6,8]]},{"p":[[[1,-1],[1,5],[4,5],[4,12]],[[7,-1],[7,5],[4,5],[4,12]]],"t":{"L":[[3,2],[4,2],[5,2]],"K":[[2,8]]},"s":[[0,3],[2,3],[6,3],[8,3],[2,4],[3,4],[5,4],[6,4],[2,6],[3,6],[5,6],[6,6],[3,7],[5,7],[2,8],[5,9]]},{"p":[[[0,-1],[0,2],[6,2],[6,8],[2,8],[2,5],[8,5],[8,12]]],"t":{"L":[[4,10],[5,10]],"K":[[4,6]]},"s":[[2,1],[2,3],[4,3],[5,3],[2,4],[4,4],[5,4],[7,4],[3,6],[4,6],[5,6],[7,6],[4,7],[7,7],[4,9],[6,9]]},{"p":[[[0,-1],[0,11],[8,11],[8,1],[2,1],[2,9],[6,9],[6,3],[4,3],[4,7]]],"t":{"I":[[0,4],[0,5],[0,6],[8,6],[8,7],[8,8]]},"s":[[4,2],[6,2],[1,3],[3,3],[7,3],[3,5],[5,5],[7,5],[1,7],[7,7],[4,8],[1,9],[7,9],[2,10],[4,10],[6,10]]},{"p":[[[4,-1],[4,3],[2,3],[2,8],[6,8],[6,12]]],"t":{"I":[[3,8],[4,8],[5,8]],"K":[[4,5]]},"s":[[5,1],[2,2],[3,2],[5,3],[3,4],[1,5],[3,5],[4,5],[1,7],[3,7],[4,7],[2,9],[4,9],[5,9],[7,9],[5,10]]},{"p":[[[4,-1],[4,2],[1,2],[1,8],[4,8],[4,12]],[[4,-1],[4,2],[7,2],[7,8],[4,8],[4,12]]],"t":{"I":[[1,4],[1,5],[7,4],[7,5]],"K":[[4,5]]},"s":[[3,1],[5,1],[2,3],[3,3],[5,3],[6,3],[0,4],[4,5],[2,6],[6,6],[3,7],[5,7],[2,9],[3,9],[5,9],[5,10]]},{"p":[[[0,-1],[0,6],[3,6],[3,12]],[[8,-1],[8,6],[5,6],[5,12]]],"t":{"T":[[4,2],[4,3],[1,9],[7,9]],"K":[[4,8]]},"s":[[1,4],[7,4],[1,5],[2,5],[6,5],[4,6],[1,7],[2,7],[4,7],[6,7],[2,8],[4,8],[6,8],[4,9],[4,10]]},{"p":[[[8,-1],[8,4],[1,4],[1,1],[5,1],[5,10],[8,10],[8,12]]],"t":{"T":[[3,7],[3,8],[7,7]]},"s":[[3,0],[2,2],[3,2],[4,2],[6,2],[7,2],[3,3],[4,3],[6,3],[7,3],[3,5],[4,5],[6,5],[6,6],[6,8]]},{"p":[[[0,-1],[0,10],[3,10],[3,1],[6,1],[6,10],[8,10],[8,12]]],"t":{"T":[[1,4],[1,5],[4,6],[7,4]],"K":[[4,3],[7,7]]},"s":[[2,1],[1,3],[2,3],[4,3],[5,3],[2,5],[4,5],[5,5],[1,6],[7,7],[1,8],[2,8],[4,8],[5,8],[1,9]]},{"p":[[[4,-1],[4,2],[0,2],[0,6],[8,6],[8,10],[4,10],[4,12]]],"t":{"F":[[3,4],[4,4],[5,4],[5,8],[6,8]]},"s":[[3,0],[2,1],[1,3],[2,3],[1,4],[1,5],[2,5],[4,5],[6,5],[2,7],[4,7],[6,7],[7,8],[6,9],[6,11]]},{"p":[[[0,-1],[0,4],[4,4],[4,12]],[[4,-1],[4,12]],[[8,-1],[8,4],[4,4],[4,12]]],"t":{"F":[[2,8],[6,8]],"K":[[2,6],[6,6]]},"s":[[1,2],[3,2],[5,2],[7,2],[2,3],[3,3],[5,3],[6,3],[2,5],[3,5],[5,5],[6,5],[2,6],[6,6],[3,8]]},{"p":[[[8,-1],[8,11],[0,11],[0,1],[6,1],[6,9],[2,9],[2,3],[4,3],[4,7]]],"t":{"F":[[3,5],[5,5],[1,6],[7,6]],"K":[[3,7]]},"s":[[2,2],[4,2],[1,3],[7,3],[1,5],[3,5],[5,5],[1,7],[3,7],[7,7],[4,8],[1,9],[2,10],[4,10],[6,10]]},{"p":[[[1,-1],[1,10],[4,10],[4,1],[7,1],[7,12]]],"t":{"P":[[2,4],[2,5],[6,6],[6,7]]},"s":[[3,1],[2,3],[3,3],[5,3],[6,3],[3,5],[5,5],[2,6],[5,6],[2,8],[3,8],[5,8],[2,9],[5,9]]},{"p":[[[1,-1],[1,4],[7,4],[7,12]],[[6,-1],[6,7],[2,7],[2,12]]],"t":{"P":[[4,1],[4,2],[4,10]],"K":[[4,5]]},"s":[[2,2],[4,3],[5,3],[7,3],[2,5],[4,5],[5,5],[8,5],[4,6],[5,6],[8,7],[5,8],[6,8],[3,9]]},{"p":[[[4,-1],[4,1],[8,1],[8,4],[0,4],[0,7],[8,7],[8,10],[4,10],[4,12]]],"t":{"P":[[2,2],[6,5],[2,8]],"K":[[4,6]]},"s":[[4,2],[6,2],[7,2],[6,3],[1,5],[2,5],[4,5],[7,5],[2,6],[4,6],[6,6],[6,8],[4,9],[6,9]]},{"p":[[[2,-1],[2,5],[6,5],[6,12]]],"t":{"S":[[4,2],[4,8],[0,7]],"K":[[4,4]]},"s":[[1,1],[3,1],[1,3],[3,3],[3,4],[4,4],[6,4],[1,5],[4,6],[5,6],[5,7],[7,7],[5,9],[7,9]]},{"p":[[[0,-1],[0,5],[8,5],[8,12]],[[8,-1],[8,12]]],"t":{"S":[[3,2],[4,8],[5,8]],"K":[[6,7]]},"s":[[1,3],[7,3],[1,4],[2,4],[4,4],[6,4],[7,4],[0,6],[2,6],[4,6],[6,6],[7,6],[6,7],[7,9]]},{"p":[[[4,-1],[4,3],[1,3],[1,8],[7,8],[7,3],[5,3],[5,12]]],"t":{"S":[[3,5],[3,6],[0,10]],"K":[[4,6],[6,10]]},"s":[[3,2],[5,2],[6,2],[3,4],[4,4],[6,4],[6,5],[4,6],[6,6],[3,7],[6,7],[3,9],[4,9],[6,10]]},{"p":[[[1,-1],[1,4],[3,4],[3,12]],[[7,-1],[7,8],[5,8],[5,12]]],"t":{"R":[[1,1],[1,2],[7,5],[7,6]],"K":[[4,6]]},"s":[[0,2],[2,2],[2,3],[1,5],[2,5],[4,6],[6,6],[8,6],[5,7],[4,8],[4,9],[6,9],[4,10]]},{"p":[[[8,-1],[8,2],[0,2],[0,5],[6,5],[6,8],[0,8],[0,12]]],"t":{"R":[[4,2],[3,5],[3,8]],"K":[[4,10]]},"s":[[1,3],[2,3],[4,3],[6,3],[2,4],[4,4],[6,4],[2,6],[4,6],[2,7],[4,7],[2,9],[4,10]]},{"p":[[[0,-1],[0,7],[4,7],[4,12]],[[4,-1],[4,12]],[[8,-1],[8,7],[4,7],[4,12]]],"t":{"R":[[4,3],[4,4],[4,9],[4,10]],"K":[[2,4],[6,4]]},"s":[[2,4],[6,4],[1,6],[2,6],[3,6],[5,6],[6,6],[2,8],[3,8],[5,8],[6,8],[3,9],[5,9]]},{"p":[[[4,-1],[4,5],[0,5],[0,12]]],"t":{"W":[[4,1],[4,2],[0,8],[0,9]],"K":[[2,7]]},"s":[[3,1],[5,1],[3,3],[5,3],[0,4],[2,4],[3,4],[5,4],[2,6],[4,6],[1,7],[2,7],[1,9]]},{"p":[[[4,-1],[4,3],[0,3],[0,9],[4,9],[4,12]],[[4,-1],[4,3],[8,3],[8,9],[4,9],[4,12]]],"t":{"W":[[0,5],[0,6],[8,5],[8,6]],"K":[[4,6]]},"s":[[3,1],[5,1],[2,2],[6,2],[2,4],[6,4],[1,5],[4,6],[1,7],[2,8],[6,8],[2,10],[6,10]]},{"p":[[[0,-1],[0,1],[8,1],[8,6],[0,6],[0,10],[8,10],[8,12]]],"t":{"W":[[3,1],[4,1],[4,6],[5,6],[4,10]],"K":[[4,3],[4,8]]},"s":[[2,0],[6,0],[2,2],[6,2],[4,3],[7,3],[2,5],[6,5],[2,7],[1,8],[4,8],[2,9],[2,11]]},{"p":[[[0,-1],[0,10],[2,10],[2,12]],[[8,-1],[8,3],[5,3],[5,12]]],"t":{"F":[[3,6],[4,6],[6,6],[7,9]],"K":[[3,2]]},"s":[[3,2],[6,2],[7,2],[6,4],[7,4],[4,5],[6,5],[1,8],[1,9],[3,9],[4,9],[3,11]]},{"p":[[[4,-1],[4,12]],[[0,-1],[0,6],[4,6],[4,12]],[[8,-1],[8,9],[4,9],[4,12]]],"t":{"F":[[2,3],[6,3],[2,9],[6,6]],"K":[[2,7],[6,11]]},"s":[[1,4],[3,4],[2,5],[2,7],[3,7],[5,7],[7,7],[3,8],[5,8],[6,8],[6,10],[6,11]]},{"p":[[[0,-1],[0,11],[8,11],[8,3],[2,3],[2,8],[5,8],[5,5]],[[4,-1],[4,1],[6,1],[6,6],[5,6],[5,5]]],"t":{"F":[[3,5],[4,6],[7,7],[1,9]],"K":[[4,9],[7,1]]},"s":[[7,1],[4,2],[4,4],[7,4],[1,5],[4,5],[7,5],[4,6],[6,7],[2,9],[4,9],[6,9]]}];
const GM_ZONE=[['dosan','도산'],['hwatang','화탕'],['hanbing','한빙'],['geomsu','검수'],['eopgyeong','업경'],['doksa','독사'],['geohae','거해'],['cheolsang','철상'],['pungdo','풍도'],['heugam','흑암']];
// 맵 보정 (길이 길면 ↑, 짧으면 ↓)
const GM_MF=[1,1,1.1,1.32,.75,1.06,1.15,.77,.77,.75,1.03,1.13,.97,.75,1.35,1.1,.75,1.1,.75,.85,1.15,.736,1.25,.58,.88,.52,.62,.43,.48,.51];
const GM_K={st:.025,g0:1.11,gs:.0015,boss:35,el:1,ki0:150,kiM:2,kiW:.06,wb:20,wbw:3,b0:7,bw:1.7,bs:.015,cost0:20,costN:1,costMax:50}; // 밸런스 손잡이
function gmHpMul(s,w){return (GM_K.hpAll||1)*GM_MF[s-1]*(1+GM_K.st*(s-1))*Math.pow(GM_K.g0+GM_K.gs*s,Math.max(0,w-1));}
const GM_NW=s=>s<=3?10:s<=9?12:s<=15?15:s<=21?18:20;
const GM_MAXT=s=>s<=5?2:s<=12?3:4;
const GM_TG=s=>s>=22;
// 괘
const GM_G=['geon','gon','jin','son','gam','ri','gan','tae'];
const GM_GN={geon:'건',gon:'곤',jin:'진',son:'손',gam:'감',ri:'리',gan:'간',tae:'태'};
const GM_GS={geon:'☰',gon:'☷',jin:'☳',son:'☴',gam:'☵',ri:'☲',gan:'☶',tae:'☱'};
const GM_GC={geon:'#f3e2a6',gon:'#c99a55',jin:'#a98cf0',son:'#9fe8d0',gam:'#6fa8f0',ri:'#f27a3c',gan:'#9fb59a',tae:'#f2a6c4'};
const GM_OPP={geon:'gon',gon:'geon',gam:'ri',ri:'gam',jin:'son',son:'jin',gan:'tae',tae:'gan'};
const GM_TGK={geon:'geongon',gon:'geongon',gam:'gamri',ri:'gamri',jin:'jinson',son:'jinson',gan:'gantae',tae:'gantae'};
const GM_TGN={geongon:'건곤 태극',gamri:'감리 태극',jinson:'진손 태극',gantae:'간태 태극'};
const GM_AN={geon:['망아지','천리마','천마','용마'],gon:['송아지','황소','코뿔소','기린'],jin:['구름뱀','이무기','교룡','응룡'],son:['병아리','수탉','금계','봉황'],gam:['아기돼지','멧돼지','해돈','구름고래'],ri:['꺼병이','장끼','공작','삼족오'],gan:['강아지','진돗개','삽살개','산군'],tae:['아기양','산양','영양','해치']};
const GM_ROLE={geon:'단일 저격',gon:'장판',jin:'연쇄',son:'대공·밀쳐내기',gam:'둔화·버프 해제',ri:'범위·은신 탐지',gan:'수호 버프',tae:'방어 깎기·영기'};
// 1차 기준 수치 (dmg 한 방, rate 초당 공격, rng 칸)
const GM_TS={geon:{dmg:30,rate:.8,rng:3.5},gon:{dmg:9,rate:.5,rng:2.5},jin:{dmg:12,rate:1,rng:2.5},son:{dmg:11,rate:1.2,rng:3},gam:{dmg:7,rate:1,rng:2.5},ri:{dmg:14,rate:.7,rng:2.5},gan:{dmg:5,rate:1,rng:2},tae:{dmg:10,rate:1,rng:2.5},
 hon:{dmg:6,rate:1,rng:2},baek:{dmg:15,rate:1.25,rng:4.2},yang:{dmg:0,rate:0,rng:1.5},eum:{dmg:0,rate:0,rng:1.5},tg:{dmg:12,rate:1,rng:3.2},mu:{dmg:14,rate:1,rng:3.5}};
const GM_DM=[1,2.4,5.8,14,32,75,190];
// 몹
const GM_MOB={
 jol:{n:'지옥졸',hp:100,sp:1,lk:1,ki:2,sz:.9},agwi:{n:'아귀',hp:35,sp:1.2,lk:1,ki:1,sz:.6,grp:8},yacha:{n:'야차',hp:70,sp:2,lk:1,ki:2,sz:.9},
 gwimyeon:{n:'귀면 수문졸',hp:160,sp:.8,lk:1,ki:3,sz:1.1,arm:.4},dueok:{n:'두억시니',hp:600,sp:.5,lk:3,ki:8,sz:1.5},mangryang:{n:'망량',hp:90,sp:1.1,lk:1,ki:3,sz:.9,st:1},
 crow:{n:'삼도천 까마귀',hp:60,sp:1.4,lk:1,ki:2,sz:.9,fl:1},eoduk:{n:'어둑시니',hp:120,sp:.9,lk:2,ki:4,sz:.9,grow:1},wonhon:{n:'원혼 덩어리',hp:200,sp:.8,lk:1,ki:3,sz:1.1,split:1},
 wonhon_s:{n:'원혼 꼬마',hp:40,sp:1.3,lk:1,ki:1,sz:.5},mulgwi:{n:'물귀신',hp:140,sp:.9,lk:1,ki:4,sz:1.1,grab:1},geuseun:{n:'그슨대',hp:180,sp:.9,lk:2,ki:5,sz:1.3,aura:1},mudang:{n:'무당귀',hp:130,sp:.9,lk:1,ki:5,sz:1.1,heal:1},
 saja:{n:'저승사자',hp:1200,sp:.9,lk:5,ki:20,sz:1.4,el:1,seal:1},nachal:{n:'나찰',hp:1800,sp:.8,lk:5,ki:20,sz:1.4,el:1,fear:1},asura:{n:'아수라',hp:2200,sp:.7,lk:5,ki:20,sz:1.4,el:1,rage:1},
 mara:{n:'마라',hp:2600,sp:.8,lk:5,ki:20,sz:1.4,el:1,dispel:1},dokryong:{n:'독룡',hp:3000,sp:.7,lk:5,ki:20,sz:1.5,el:1,fl:1,poison:1}};
const GM_MOBIMG={jol:'mob_jol',agwi:'mob_agwi',yacha:'mob_yacha',gwimyeon:'mob_gwimyeon',dueok:'mob_dueok',mangryang:'mob_mangryang',crow:'mob_crow',eoduk:'mob_eoduk',wonhon:'mob_wonhon',wonhon_s:'mob_wonhon_s',mulgwi:'mob_mulgwi',geuseun:'mob_geuseun',mudang:'mob_mudang',saja:'el_saja',nachal:'el_nachal',asura:'el_asura',mara:'el_mara',dokryong:'el_dokryong'};
const GM_BOSS=['진광대왕','초강대왕','송제대왕','오관대왕','염라대왕','변성대왕','태산대왕','평등대왕','도시대왕','오도전륜대왕','귀문왕'];
const GM_BOSSD=['10초마다 길가 타워 하나를 3초 기절시켜요.','8초마다 아귀 무리를 불러내요.','9초마다 주변 타워 공격 속도를 크게 늦춰요.','받는 피해 -60%. 감·태 타워의 약화가 걸리면 풀려요.','체력 절반에서 4초 무적이 되고 앞으로 순간이동해요.','7초마다 주변 타워에 독을 퍼뜨려요.','체력 66%·33%에서 분신을 둘 만들어요.','한 번에 받는 피해가 최대 체력의 2%를 넘지 못해요.','밀쳐내기가 안 통하고, 주기적으로 모든 적을 빠르게 해요.','세 단계로 강해지고, 타워 사거리를 줄이며 다른 시왕의 기술을 써요.'];
const GM_INTRO={1:['jol','agwi'],2:['yacha'],4:['gwimyeon'],5:['saja'],6:['dueok'],7:['crow'],8:['mangryang'],9:['nachal'],10:['wonhon'],11:['eoduk'],13:['mulgwi'],14:['geuseun'],15:['asura'],16:['mudang'],19:['mara'],25:['dokryong']};
const GM_EL=['saja','nachal','asura','mara','dokryong'];
function gmUnl(s){const a=[];for(let i=1;i<=s;i++)(GM_INTRO[i]||[]).forEach(k=>a.push(k));return a;}
/* 웨이브 짜기: [{k,n,gap}] 묶음 목록 */
function gmWaves(s){const nW=GM_NW(s),un=gmUnl(s),norm=un.filter(k=>!GM_MOB[k].el),els=un.filter(k=>GM_MOB[k].el),W=[];
 const fresh=(GM_INTRO[s]||[]).filter(k=>!GM_MOB[k].el);
 for(let w=1;w<=nW;w++){const B=(GM_K.b0+w*GM_K.bw)*(1+(s-1)*GM_K.bs),L=[];
  // 주력 몹: 처음 웨이브들은 새 몹 위주, 그 뒤엔 돌아가며
  const easy=norm.filter(k=>['jol','agwi','yacha','gwimyeon'].includes(k)),mid=norm.filter(k=>!GM_MOB[k].fl&&!GM_MOB[k].st);
  const pool=w<=2?easy:w<=4?mid:norm;let main=w>=2&&fresh[w-2]?fresh[w-2]:pool[(w*7+s*3)%pool.length];
  const cost=k=>Math.max(.5,GM_MOB[k].hp/100*.9);
  if(main==='agwi'){L.push({k:'agwi',n:Math.round(B*.45/cost('agwi')),gap:.3});}
  else L.push({k:main,n:Math.max(1,Math.round(B*.6/cost(main)*(GM_MOB[main].fl?.5:1))),gap:main==='dueok'?1.6:.8});
  const fill=(w<=2?easy:norm).filter(k=>k!==main&&GM_MOB[k].hp<=200);const f=fill.length?fill[(w+s)%fill.length]:'jol';
  L.push({k:f,n:Math.max(1,Math.round(B*.4/cost(f)*(GM_MOB[f].fl?.5:1))),gap:f==='agwi'?.3:.75});
  if(els.length&&(w===Math.ceil(nW/2)||w===nW-1&&s>=12||w===nW&&s%3)){const e=s>=20?els[(w*3+s)%els.length]:els[els.length-1];L.push({k:e,n:s>=24?2:1,gap:2});}
  if(w===nW&&s%3===0)L.push({k:'boss',n:1,gap:2});
  W.push(L);}
 return W;}
/* 지도 길 → 점 목록 */
function gmPolys(mp){return mp.p.map(p=>{const pts=p.map(([x,y])=>[x+.5,y+.5]);let len=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);len+=d;}
 const a=pts[0],b=pts[pts.length-1];return{pts,seg,len,fl:{pts:[a,b],seg:[Math.hypot(b[0]-a[0],b[1]-a[1])],len:Math.hypot(b[0]-a[0],b[1]-a[1])}};});}
function gmAt(P,d){let i=0;while(i<P.seg.length-1&&d>P.seg[i]){d-=P.seg[i];i++;}const a=P.pts[i],b=P.pts[i+1],k=P.seg[i]?Math.min(1,d/P.seg[i]):0;return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,b[0]-a[0],b[1]-a[1]];}
/* 판 만들기 */
function gmNew(s,deck){deck=(deck&&deck.length===5?deck:GM_G.slice(0,5)).slice();const mp=GM_MAPS[s-1],cellT={};for(const k in mp.t)for(const [x,y] of mp.t[k])cellT[x+','+y]=k;
 return{s,mp,P:gmPolys(mp),cellT,t:0,ki:GM_K.ki0,bc:0,life:20,w:0,nW:GM_NW(s),waves:gmWaves(s),q:[],qt:0,wt:4,mobs:[],tw:mp.s.map(()=>null),pj:[],zones:[],fx:[],lines:[],up:{},sumN:0,kills:0,elK:0,bossK:0,ups:0,over:0,mu:0,pi:0,ev:[],deck,mis:gmMis(s),tal:null,uid:0,bossOut:0};}
function gmMis(s){const L=[{id:'kill',n:'적 100마리 처치',goal:100,rw:{ki:80}},{id:'up',n:'괘 강화 5번',goal:5,rw:{bc:1}},{id:'kinds',n:'서로 다른 괘 5종 동시에 두기',goal:5,rw:{bc:2}},
 GM_MAXT(s)>=3?{id:'t3',n:'3차 타워 만들기',goal:1,rw:{bc:2}}:{id:'t2',n:'2차 타워 3개 동시에 두기',goal:3,rw:{bc:2}}];
 if(gmUnl(s).some(k=>GM_MOB[k].el)||s%3===0)L.push({id:'big',n:'정예나 보스 처치',goal:1,rw:{ki:120}});
 if(GM_TG(s))L.push({id:'tg',n:'태극 만들기',goal:1,rw:{bc:3}});
 return L.map(m=>Object.assign(m,{v:0,done:0}));}
function gmMisAdd(G,id,v,set){for(const m of G.mis)if(m.id===id&&!m.done){m.v=set?v:m.v+v;if(m.v>=m.goal){m.v=m.goal;m.done=1;if(m.rw.ki)G.ki+=m.rw.ki;if(m.rw.bc)G.bc+=m.rw.bc;G.ev.push(['mis',m]);}}}
function gmMisBoard(G){const T=G.tw.filter(Boolean),g=new Set(T.filter(t=>t.t<=4&&GM_G.includes(t.g)).map(t=>t.g));gmMisAdd(G,'kinds',g.size,1);gmMisAdd(G,'t2',T.filter(t=>t.t===2).length,1);if(T.some(t=>t.t>=3&&t.t<=4))gmMisAdd(G,'t3',1,1);}
/* 타워 */
function gmTw(g,t){return{g,t,cd:.3,dir:2,at:0,dis:0,poi:0,chill:0,nb:0,born:0};}
function gmTwName(T){if(T.g==='baek')return '백택';if(T.g==='hon')return '혼돈';if(T.g==='mu')return '무극';if(T.g==='yang')return '양의 · 양';if(T.g==='eum')return '양의 · 음';if(T.g==='tg')return GM_TGN[T.k];return GM_AN[T.g][T.t-1];}
function gmTwVal(T){return T.g==='baek'?1500:T.g==='mu'?640:T.g==='tg'?320:T.g==='hon'||T.g==='yang'||T.g==='eum'?20:20*Math.pow(2,T.t-1);}
function gmSumCost(G){return Math.min(GM_K.costMax,GM_K.cost0+GM_K.costN*G.sumN);}
function gmRollT1(G){const D=G&&G.deck||GM_G;return D[Math.floor(Math.random()*D.length)];}
function gmEmpty(G){const a=[];G.tw.forEach((t,i)=>{if(!t)a.push(i);});return a;}
function gmSummon(G){const c=gmSumCost(G),E=gmEmpty(G);if(G.ki<c)return 'ki';if(!E.length)return 'full';G.ki-=c;G.sumN++;const i=E[Math.floor(Math.random()*E.length)],r=Math.random(),mx=GM_MAXT(G.s);
 let T;if(r<.02)T=gmTw('hon',1);else if(r<.035)T=gmTw('yang',1);else if(r<.05)T=gmTw('eum',1);else if(r<.06&&mx>=3)T=gmTw(gmRollT1(G),3);else if(r<.11)T=gmTw(gmRollT1(G),2);else T=gmTw(gmRollT1(G),1);
 G.tw[i]=T;G.ev.push(['sum',i]);gmMisBoard(G);return i;}
function gmCanMerge(G,a,b){const A=G.tw[a],B=G.tw[b];if(!A||!B||a===b)return 0;const mx=GM_MAXT(G.s);
 if(A.g==='tg'&&B.g==='tg')return GM_TG(G.s)&&!G.mu?'mu':0;
 if(A.g==='baek'||B.g==='baek'||A.g==='yang'||A.g==='eum'||B.g==='yang'||B.g==='eum'||A.g==='mu'||B.g==='mu'||A.g==='tg'||B.g==='tg')return 0;
 if(A.g==='hon'&&B.g==='hon')return 'up';
 if(A.g==='hon'||B.g==='hon'){const X=A.g==='hon'?B:A;return X.t<mx?'up':0;}
 if(A.t===4&&B.t===4&&GM_OPP[A.g]===B.g)return GM_TG(G.s)?'tg':0;
 if(A.g===B.g&&A.t===B.t&&A.t<mx)return 'up';return 0;}
function gmMerge(G,a,b){const k=gmCanMerge(G,a,b);if(!k)return 0;const A=G.tw[a],B=G.tw[b];let N;
 if(k==='mu'){N=gmTw('mu',6);G.mu=1;}
 else if(k==='tg'){N=gmTw('tg',5);N.k=GM_TGK[A.g];gmMisAdd(G,'tg',1);}
 else{const t=A.g==='hon'&&B.g==='hon'?1:(A.g==='hon'?B.t:A.t);N=gmTw(gmRollT1(G),t+1);}
 if(G.loop&&(k==='tg'||k==='up'&&N.t===4)&&Math.random()<(k==='tg'?GM_BT.ptg:GM_BT.p4)){N=gmTw('baek',7);G.baek=(G.baek||0)+1;G.ev.push(['baek',b]);}
 G.tw[a]=null;G.tw[b]=N;G.ev.push(['mrg',b,k]);gmMisBoard(G);return N;}
function gmSell(G,i){const T=G.tw[i];if(!T||gmNoSell(T))return;G.ki+=Math.floor(gmTwVal(T)/2);G.tw[i]=null;G.ev.push(['sell',i]);}
function gmChange(G,i){const T=G.tw[i];if(!T||!GM_G.includes(T.g)||G.bc<2)return 0;G.bc-=2;let g;do g=gmRollT1(G);while(g===T.g);T.g=g;G.ev.push(['chg',i]);gmMisBoard(G);return 1;}
function gmGamble(G){const E=gmEmpty(G);if(G.bc<3)return 'bc';if(!E.length)return 'full';G.bc-=3;const r=Math.random(),mx=GM_MAXT(G.s);let t=r<.5?2:r<.75?3:r<.8?4:0;
 if(!t){G.ev.push(['gmb',-1]);return -1;}t=Math.min(t,mx);const i=E[Math.floor(Math.random()*E.length)];G.tw[i]=gmTw(gmRollT1(G),t);G.ev.push(['gmb',i,t]);gmMisBoard(G);return i;}
function gmUpMax(G){return G.loop?50:10;}
function gmUpCost(G,g){const l=G.up[g]||0;return G.loop?Math.round(30+20*l+4*l*l):30+20*l;}
function gmUp(G,g){const l=G.up[g]||0,c=gmUpCost(G,g);if(l>=gmUpMax(G)||G.ki<c)return 0;G.ki-=c;G.up[g]=l+1;G.ups++;gmMisAdd(G,'up',1);return 1;}
const GM_TAL={seal:{n:'봉인부',d:'반경 1.2칸 적을 3초 멈춰요 (보스 1초)',bc:2},fire:{n:'화염부',d:'반경 1.2칸에 큰 폭발',bc:2},frost:{n:'결빙부',d:'반경 1.5칸을 5초 동안 50% 느리게',bc:2}};
function gmTalUse(G,k,x,y){const D=GM_TAL[k];if(!D||G.bc<D.bc)return 0;G.bc-=D.bc;
 if(k==='seal')for(const m of G.mobs)if(Math.hypot(m.x-x,m.y-y)<=1.2)m.stop=Math.max(m.stop||0,m.boss?1:3);
 if(k==='fire')for(const m of G.mobs.slice())if(Math.hypot(m.x-x,m.y-y)<=1.2)gmHit(G,m,450*gmHpG(G),null,{raw:1});
 if(k==='frost')G.zones.push({x,y,r:1.5,t:5,slow:.5,dps:0,k:'frost'});
 G.fx.push({k:'tal_'+k,x,y,t:0,d:.8});return 1;}
/* 수치 계산 */
function gmSlotXY(G,i){const s=G.mp.s[i];return[s[0]+.5,s[1]+.5];}
function gmNear(i,j,G){const a=G.mp.s[i],b=G.mp.s[j];return Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))<=1;}
function gmTwStat(G,i){const T=G.tw[i],B=GM_TS[T.g],sl=G.mp.s[i];let dm=GM_DM[T.t-1]||1,rng=B.rng+(T.t<=4?(T.t-1)*.25:0),rate=B.rate;
 let lv=T.g==='baek'?(G.deck.reduce((x,g)=>x+(G.up[g]||0),0)/G.deck.length):T.g==='tg'?(()=>{const[a,b]=T.k==='geongon'?['geon','gon']:T.k==='gamri'?['gam','ri']:T.k==='jinson'?['jin','son']:['gan','tae'];return((G.up[a]||0)+(G.up[b]||0))/2;})():(G.up[T.g]||0);
 let dmg=B.dmg*dm*(1+.1*lv)*(G.rlAtk||1);
 if(G.cellT[sl[0]+','+sl[1]]==='K')dmg*=1.25;
 if(G.cellT[sl[0]+','+sl[1]]==='F')rng-=1;
 if(!T.nb){let ganB=0,yA=0,eA=0;G.tw.forEach((o,j)=>{if(!o||j===i||!gmNear(i,j,G))return;if(o.g==='gan'||o.g==='tg'&&o.k==='gantae')ganB=Math.max(ganB,.15+.05*(o.t>4?4:o.t-1)+(o.t>4?.15:0));
   if(o.g==='yang')yA=Math.max(yA,gmPair(G,j)?.4:.2);if(o.g==='eum')eA=Math.max(eA,gmPair(G,j)?.4:.2);});dmg*=1+ganB+yA;rate*=1+eA;}
 if(T.poi>0)dmg*=.75;if(T.chill>0)rate*=.6;
 for(const m of G.mobs)if(m.k==='nachal'&&Math.hypot(m.x-sl[0]-.5,m.y-sl[1]-.5)<=2.5){rate*=.7;break;}
 if(G.dark)rng*=.7;
 return{dmg,rng:Math.max(1,rng),rate};}
function gmPair(G,j){const o=G.tw[j],want=o.g==='yang'?'eum':'yang';return G.tw.some((p,k)=>p&&p.g===want&&k!==j&&gmNear(j,k,G));}
function gmSeen(G,m,i){if(!m.hid)return 1;const T=G.tw[i];if(T.g==='ri'||T.t>=4||T.g==='mu'||T.g==='baek'||T.g==='tg'&&T.k==='gamri')return 1;
 const[x,y]=gmSlotXY(G,i);return G.tw.some((o,j)=>o&&o.g==='ri'&&(()=>{const[a,b]=gmSlotXY(G,j);return Math.hypot(m.x-a,m.y-b)<=GM_TS.ri.rng+(o.t-1)*.25;})())?1:0;}
function gmTarget(G,i,rng,air){const[x,y]=gmSlotXY(G,i);let best=null,bd=-1;for(const m of G.mobs){if(m.dead||m.inv>0)continue;if(m.fl&&!air)continue;if(Math.hypot(m.x-x,m.y-y)>rng)continue;if(!gmSeen(G,m,i))continue;const p=m.d/m.L;if(p>bd){bd=p;best=m;}}return best;}
/* 몹 */
function gmBI(G){return G.endless?G.eb:Math.ceil(G.s/3);}
function gmHpG(G){return G.endless?gmEndHp(G.w):gmHpMul(G.s,G.w);}
function gmSpawn(G,k,pi,at){const P=G.P[pi%G.P.length],boss=k==='boss',D=boss?null:GM_MOB[k],s=G.s,hpm=gmHpG(G);
 const hp=boss?100*GM_K.boss*hpm*(G.loop?GM_EK.bm:1)*(gmBI(G)===11?GM_EX.hpm:1):D.hp*hpm*(D.el?GM_K.el:1);const fl=!boss&&D.fl;const path=fl?P.fl:P;
 const m={id:++G.uid,k,boss:boss?gmBI(G):0,n:boss?GM_BOSS[gmBI(G)-1]:D.n,hp,mx:hp,sp:boss?.55:D.sp,lk:boss?99:D.lk,ki:boss?100:Math.round(D.ki*GM_K.kiM*(1+GM_K.kiW*Math.max(0,G.w-1))),arm:boss?(Math.ceil(s/3)===8?.2:.15):(D.arm||0),fl,path,d:at||0,L:path.len,x:path.pts[0][0],y:path.pts[0][1],sl:[],shred:0,shT:0,stop:0,stun:0,inv:0,hit:0,cd:3,cd2:5,ph:1,el:!boss&&D.el,hid:0,auraT:0,disp:0};
 m.ox=m.x;m.oy=m.y;G.mobs.push(m);if(boss||m.el)G.fx.push({k:'spawn',x:m.x,y:m.y+.3,t:0,d:.9});return m;}
function gmMobSp(G,m){let sp=m.sp;const c=G.cellT[Math.floor(m.x)+','+Math.floor(m.y)];if(!m.fl&&(c==='I'||c==='W'))sp*=c==='W'?1.4:1.3;
 let sl=0;for(const z of G.zones)if(!m.fl&&Math.hypot(m.x-z.x,m.y-z.y)<=z.r)sl=Math.max(sl,z.slow);for(const s of m.sl)sl=Math.max(sl,s[0]);sp*=1-Math.min(.7,sl);
 if(m.k==='asura'&&m.hp<m.mx/2)sp*=2;if(m.haste>0)sp*=1.4;
 if(!m.disp&&G.mobs.some(o=>o!==m&&o.k==='geuseun'&&!o.disp&&Math.hypot(o.x-m.x,o.y-m.y)<=2))sp*=1.2;
 if(m.boss&&m.boss===9)sp*=1;return sp;}
function gmArm(G,m){let a=m.arm;const c=G.cellT[Math.floor(m.x)+','+Math.floor(m.y)];if(c==='R'&&!m.fl)a+=.2;if(!m.disp&&G.mobs.some(o=>o!==m&&o.k==='geuseun'&&!o.disp&&Math.hypot(o.x-m.x,o.y-m.y)<=2))a+=.15;return Math.max(-.5,Math.min(.8,a-m.shred));}
function gmHit(G,m,dmg,T,o){if(m.dead||m.inv>0)return 0;o=o||{};let d=dmg;if(G.loop&&T)d*=gmSzMul(T,m);
 if(!o.raw)d*=1-gmArm(G,m);
 if(m.boss===4&&!(m.sl.length||m.shred>0))d*=.4;
 if(m.boss===8)d=Math.min(d,m.mx*.02);
 if(o.air&&m.fl)d*=2;
 m.hp-=d;m.hit=.12;
 if(m.boss===5&&m.ph===1&&m.hp<m.mx/2){m.ph=2;m.inv=4;G.fx.push({k:'jump',x:m.x,y:m.y,t:0,d:.6});m.d=Math.min(m.L-.5,m.d+3);G.ev.push(['bsk',m,'jump']);}
 if(m.boss===7&&((m.ph===1&&m.hp<m.mx*.66)||(m.ph===2&&m.hp<m.mx*.33))){m.ph++;for(let k=0;k<2;k++){const c=gmSpawn(G,'jol',0,0);Object.assign(c,{k:'clone',n:'분신',hp:m.mx*.3,mx:m.mx*.3,sp:.7,lk:5,ki:10,path:m.path,L:m.L,d:Math.max(0,m.d-.6-k*.6),fl:0,clone:m.boss});}G.fx.push({k:'clone',x:m.x,y:m.y,t:0,d:.8});G.ev.push(['bsk',m,'clone']);}
 if(m.boss===11&&((m.ph===1&&m.hp<m.mx*.66)||(m.ph===2&&m.hp<m.mx*.33))){m.ph++;if(m.ph===3)G.dark=1;G.ev.push(['bsk',m,'exph'+m.ph]);}
 if(m.boss===10&&((m.ph===1&&m.hp<m.mx*.66)||(m.ph===2&&m.hp<m.mx*.33))){m.ph++;G.dark=1;G.ev.push(['bsk',m,'phase']);}
 if(m.hp<=0)gmKill(G,m,T);return d;}
function gmKill(G,m,T){if(m.dead)return;m.dead=1;G.kills++;gmMisAdd(G,'kill',1);let ki=m.ki;if(T&&(T.g==='tae'||T.g==='tg'&&T.k==='gantae'))ki+=Math.min(4,T.t>4?4:T.t);G.ki+=ki;
 if(m.el){G.bc+=2;G.elK++;gmMisAdd(G,'big',1);}if(m.boss&&G.loop){const w=G.w,t=w<30?3:4,n=w>=70?2:1;for(let i=0;i<n;i++)G.tix.push(Math.min(t,GM_MAXT(G.s)));G.ki+=Math.round(60+w*4);G.ev.push(['tix']);}if(m.boss){G.bc+=4;G.bossK++;gmMisAdd(G,'big',1);if(m.boss===10)G.dark=0;}
 if(m.k==='wonhon')for(let k=0;k<3;k++){const c=gmSpawn(G,'wonhon_s',0,0);c.path=m.path;c.L=m.L;c.d=Math.max(0,m.d-.25*k);c.fl=0;const p=gmAt(c.path,c.d);c.x=p[0];c.y=p[1];}
 G.fx.push({k:'die',x:m.x,y:m.y,t:0,d:.5,m:m.k,boss:m.boss});if(m.k==='wonhon')G.fx.push({k:'split',x:m.x,y:m.y,t:0,d:.6});G.ev.push(['die',m]);}
/* 매 프레임 */
function gmStep(G,dt){if(G.over)return;G.t+=dt;
 // 웨이브
 if(G.w<G.nW){G.wt-=dt;if(G.wt<=0)gmNextWave(G);}
 if(G.q.length){G.qt-=dt;while(G.q.length&&G.qt<=0){const e=G.q.shift();gmSpawn(G,e.k,G.pi++,0);G.qt+=e.gap;}}
 // 몹
 for(const m of G.mobs){if(m.dead)continue;if(m.hit>0)m.hit-=dt;if(m.inv>0)m.inv-=dt;if(m.haste>0)m.haste-=dt;if(m.disp>0)m.disp-=dt;
  m.sl=m.sl.filter(s=>(s[1]-=dt)>0);if(m.shT>0){m.shT-=dt;if(m.shT<=0)m.shred=0;}
  if(GM_MOB[m.k]&&GM_MOB[m.k].st){m.stc=(m.stc||0)+dt;m.hid=(m.stc%5)>3?1:0;}
  if(m.k==='eoduk'){m.gt=(m.gt||0)+dt;if(m.gt>=3&&m.mx<GM_MOB.eoduk.hp*gmHpG(G)*2){m.gt=0;m.mx*=1.1;m.hp*=1.1;m.grow=(m.grow||1)*1.1;G.fx.push({k:'grow',x:m.x,y:m.y,t:0,d:.6});}}
  if(m.k==='mudang'){m.cd-=dt;if(m.cd<=0){m.cd=2;for(const o of G.mobs)if(!o.dead&&Math.hypot(o.x-m.x,o.y-m.y)<=2)o.hp=Math.min(o.mx,o.hp+o.mx*.05);G.fx.push({k:'heal',x:m.x,y:m.y,t:0,d:.6});}}
  if(m.k==='mulgwi'){m.cd-=dt;if(m.cd<=0){m.cd=6;const i=gmNearTw(G,m.x,m.y,1.5);if(i>=0){gmDis(G,i,2,'grab');G.fx.push({k:'grab',i,t:0,d:2});}}}
  if(m.k==='saja'){m.cd-=dt;if(m.cd<=0){m.cd=8;const i=gmNearTw(G,m.x,m.y,2.5);if(i>=0){gmDis(G,i,3,'seal');G.fx.push({k:'seal',i,t:0,d:3});}}}
  if(m.k==='mara'){m.cd-=dt;if(m.cd<=0){m.cd=5;G.tw.forEach((T,i)=>{if(T){const[x,y]=gmSlotXY(G,i);if(Math.hypot(x-m.x,y-m.y)<=3)T.nb=4;}});G.fx.push({k:'dispel',x:m.x,y:m.y,t:0,d:.6});}}
  if(m.k==='dokryong'){m.cd-=dt;if(m.cd<=0){m.cd=.5;G.fx.push({k:'ptrail',x:m.x,y:m.y,t:0,d:1.4});G.tw.forEach((T,i)=>{if(T){const[x,y]=gmSlotXY(G,i);if(Math.hypot(x-m.x,y-m.y)<=1.5)T.poi=5;}});}}
  if(m.boss)gmBossSk(G,m,dt);
  if(m.stop>0){m.stop-=dt;continue;}if(m.stun>0){m.stun-=dt;continue;}
  m.d+=gmMobSp(G,m)*dt;if(G.loop&&m.d>=m.L)m.d-=m.L;const p=gmAt(m.path,m.d);m.ox=m.x;m.oy=m.y;m.x=p[0];m.y=p[1];m.dx=p[2];m.dy=p[3];
  if(m.d>=m.L){m.dead=1;m.leak=1;if(m.boss){if(G.endless)G.life-=10;else{G.life=0;G.bossOut=1;}}else G.life-=m.lk;G.ev.push(['leak',m]);}}
 G.mobs=G.mobs.filter(m=>!m.dead);
 // 장판
 for(const z of G.zones){z.t-=dt;if(z.dps)for(const m of G.mobs)if(!m.fl&&Math.hypot(m.x-z.x,m.y-z.y)<=z.r)gmHit(G,m,z.dps*dt,z.T);}
 G.zones=G.zones.filter(z=>z.t>0);
 // 타워
 G.tw.forEach((T,i)=>{if(!T)return;for(const k of ['dis','poi','chill','nb','at'])if(T[k]>0)T[k]-=dt;T.born+=dt;if(T.dis>0)return;if(T.g==='yang'||T.g==='eum')return;
  T.cd-=dt;if(T.cd>0)return;const S=gmTwStat(G,i);gmFire(G,i,T,S);});
 // 탄환
 for(const p of G.pj){p.t+=dt;const m=p.m;if(m&&!m.dead){p.tx=m.x;p.ty=m.y;}const dx=p.tx-p.x,dy=p.ty-p.y,dd=Math.hypot(dx,dy),st=p.sp*dt;
  if(dd<=st||p.t>2){p.done=1;gmLand(G,p);}else{p.x+=dx/dd*st;p.y+=dy/dd*st;p.a=Math.atan2(dy,dx);}}
 G.pj=G.pj.filter(p=>!p.done);
 for(const f of G.fx)f.t+=dt;G.fx=G.fx.filter(f=>f.t<f.d);for(const l of G.lines)l.t+=dt;G.lines=G.lines.filter(l=>l.t<l.d);
 // 끝
 if(G.loop){const bs=G.mobs.find(m=>m.boss);if(bs){if(!bs.dl)bs.dl=G.t+(G.w>=100?GM_EK.bt2:GM_EK.bt);if(G.t>bs.dl){G.over=2;G.bossOut=1;G.ev.push(['end',2]);return;}}if(G.mobs.filter(m=>!m.boss).length+(bs?10:0)>G.cap){G.over=2;G.capOut=1;G.ev.push(['end',2]);return;}}
 if(G.life<=0){G.life=Math.max(0,G.life);G.over=2;G.ev.push(['end',2]);return;}
 if(G.w>=G.nW&&!G.q.length&&!G.mobs.length){G.over=1;G.ev.push(['end',1]);}}
function gmNearTw(G,x,y,r){let b=-1,bd=r;G.tw.forEach((T,i)=>{if(!T)return;const[a,c]=gmSlotXY(G,i),d=Math.hypot(a-x,c-y);if(d<=bd){bd=d;b=i;}});return b;}
function gmGanCover(G,i){return G.tw.some((o,j)=>o&&j!==i&&(o.g==='gan'||o.g==='tg'&&o.k==='gantae')&&gmNear(i,j,G));}
function gmDis(G,i,s,k){const T=G.tw[i];if(!T)return;if(T.g==='baek')return;if(gmGanCover(G,i))s/=2;T.dis=Math.max(T.dis,s);T.disK=k||'seal';}
function gmNextWave(G){if(G.w>=G.nW)return;if(G.endless)gmEndPrep(G,G.w+1);if(G.w>0){G.ki+=GM_K.wb+GM_K.wbw*G.w;if(G.w%5===0)G.bc+=1;}
 const L=G.waves[G.w];G.w++;let dur=0;for(const g of L){const n=g.k==='boss'?1:g.n;for(let j=0;j<n;j++)G.q.push({k:g.k,gap:g.gap});dur+=n*g.gap;}
 G.wt=G.loop?(L.some(x=>x.k==='boss')?(G.w>=100?GM_EK.bt2:GM_EK.bt):GM_EK.rt):Math.max(22,dur+14);G.ev.push(['wave',G.w]);}
function gmBossSk(G,m,dt){const b=m.boss,R=[0,10,8,9,0,0,7,0,0,8,6,GM_EX.cd][b];if(!R)return;m.cd-=dt;if(m.cd>0)return;m.cd=b===11&&m.ph>=2?R*.75:R;
 if(b===11){gmExSk(G,m,m.ph>=3?2:1);return;}
 let sk=b;if(b===10){if(m.ph<2)return;sk=[1,2,3,6,9][Math.floor(Math.random()*5)];}
 const near=r=>G.tw.map((T,i)=>T?i:-1).filter(i=>i>=0&&Math.hypot(gmSlotXY(G,i)[0]-m.x,gmSlotXY(G,i)[1]-m.y)<=r);
 if(sk===1){const c=near(2.5);if(c.length){const i=c[Math.floor(Math.random()*c.length)];gmDis(G,i,3,'stun');G.fx.push({k:'blade',i,t:0,d:1});}}
 if(sk===2){for(let k=0;k<4;k++){const a=gmSpawn(G,'agwi',0,0);a.path=m.path;a.L=m.L;a.d=Math.max(0,m.d-.3*k);a.fl=0;const p=gmAt(a.path,a.d);a.x=p[0];a.y=p[1];}G.fx.push({k:'pot',x:m.x,y:m.y,t:0,d:.8});}
 if(sk===3){near(2.5).forEach(i=>{G.tw[i].chill=4;});G.fx.push({k:'frost',x:m.x,y:m.y,t:0,d:.8});}
 if(sk===6){near(2).forEach(i=>{G.tw[i].poi=5;});G.fx.push({k:'venom',x:m.x,y:m.y,t:0,d:.8});}
 if(sk===9){for(const o of G.mobs)o.haste=3;G.fx.push({k:'wind',x:m.x,y:m.y,t:0,d:.8});}
 G.ev.push(['bsk',m,sk]);}
/* 공격 */
function gmFire(G,i,T,S){const g=T.g,k=T.k,air=g==='son'||g==='tg'&&k==='jinson';
 const canAir=!(g==='gon');const m=gmTarget(G,i,S.rng,canAir);if(!m){T.cd=.1;return;}
 T.cd=1/S.rate;T.at=.25;const[x,y]=gmSlotXY(G,i);T.dir=gmDir(m.x-x,m.y-y);
 if(g==='baek'){let nb=0;const fxOk=G.fx.length<180;if(fxOk)G.fx.push({k:'bcast',x,y:y-.35,t:0,d:.55});for(const o of G.mobs)if(!o.dead&&Math.hypot(o.x-x,o.y-y)<=S.rng){if(fxOk&&nb<6){G.fx.push({k:'bbeam',x,y:y-.45,x2:o.x,y2:o.y-.25,t:0,d:.32});G.fx.push({k:'bhit',x:o.x,y:o.y-.25,t:0,d:.5,big:o.boss||o.el?1:0});nb++;}gmHit(G,o,S.dmg*(o.boss?1.8:o.el?1.4:1),T);if(!o.boss&&Math.random()<.05)o.stun=.6;}return;}
 if(g==='mu'){for(const o of G.mobs)if(!o.dead&&Math.hypot(o.x-x,o.y-y)<=S.rng&&gmSeen(G,o,i)){G.lines.push({x,y:y-.4,x2:o.x,y2:o.y,t:0,d:.25,c:'#fff3c0',w:4});gmHit(G,o,S.dmg,T);}return;}
 if(g==='jin'||g==='tg'&&k==='jinson'){const n=(g==='tg'?6:2+T.t);let cur=m,dmg=S.dmg,px=x,py=y-.4;const hitL=new Set();for(let c=0;c<n&&cur;c++){hitL.add(cur.id);G.lines.push({x:px,y:py,x2:cur.x,y2:cur.y,t:0,d:.18,c:'#c9b6ff',w:3,bolt:1});gmHit(G,cur,dmg,T,{air:g==='tg'});if(Math.random()<.08&&!cur.boss)cur.stun=.5;
   if(g==='tg'&&!cur.boss&&!cur.el&&Math.random()<.15)cur.d=Math.max(0,cur.d-.5);px=cur.x;py=cur.y;dmg*=.8;let nb=null,bd=1.6;for(const o of G.mobs){if(o.dead||hitL.has(o.id))continue;const d=Math.hypot(o.x-px,o.y-py);if(d<bd){bd=d;nb=o;}}cur=nb;}G.fx.push({k:'hit',g:'jin',t2:T.t,x:m.x,y:m.y,t:0,d:.3});return;}
 G.pj.push({g:g==='tg'?({geongon:'geon',gamri:'ri',gantae:'tae'})[k]:g,tier:Math.min(4,T.t),x,y:y-.45,tx:m.x,ty:m.y,m,sp:g==='geon'||g==='tg'&&k==='geongon'?14:9,t:0,dmg:S.dmg,T,i,air});}
function gmLand(G,p){const T=p.T,g=T.g,k=T.k,m=p.m;G.fx.push({k:'hit',g:p.g,t2:p.tier,x:p.tx,y:p.ty,t:0,d:.3});
 if(g==='gon'){G.zones.push({x:p.tx,y:p.ty,r:.9,t:3,slow:.25,dps:p.dmg,T,k:'gon',tier:T.t});return;}
 if(g==='ri'||g==='tg'&&k==='gamri'){for(const o of G.mobs.slice())if(Math.hypot(o.x-p.tx,o.y-p.ty)<=(g==='tg'?1.3:.9)){gmHit(G,o,p.dmg,T);if(g==='tg'){o.sl.push([.35,2]);o.disp=3;}}return;}
 if(!m||m.dead)return;
 if(g==='geon'||g==='tg'&&k==='geongon'){const cr=Math.random()<.2;gmHit(G,m,p.dmg*(cr?2.5:1),T);if(cr)G.fx.push({k:'crit',x:m.x,y:m.y,t:0,d:.5});if(g==='tg')G.zones.push({x:m.x,y:m.y,r:1,t:3,slow:.3,dps:p.dmg*.15,T,k:'gon',tier:4});return;}
 if(g==='son'){gmHit(G,m,p.dmg,T,{air:1});if(!m.boss&&!m.el&&Math.random()<.15)m.d=Math.max(0,m.d-.5);return;}
 if(g==='gam'){gmHit(G,m,p.dmg,T);m.sl.push([.3+.05*(T.t-1),2]);m.disp=3;return;}
 if(g==='tae'||g==='tg'&&k==='gantae'){m.shred=Math.min(g==='tg'?.5:.36,m.shred+.12);m.shT=4;gmHit(G,m,p.dmg,T);return;}
 gmHit(G,m,p.dmg,T);}
function gmDir(dx,dy){const a=Math.atan2(dy,dx);return((Math.round(a/(Math.PI/4))%8)+8)%8;} // 0=오른쪽,2=아래,4=왼쪽,6=위

/* ===== 무한 모드 (원형 순환 · 최대 108라운드) ===== */
// 몹이 둘레 길을 계속 돌아요. 살아 있는 몹이 한도를 넘거나, 보스를 제한 시간 안에 못 잡으면 끝.
const GM_EMAPS=[1,4,7,11,13,16,2,12,15,18,21,23,27,3]; // 주간 배경 구역용
const GM_EK={bt2:80,bm:.45,hp:1.066,cap:80,max:108,gap:.45,rt:20,bt:60,cnt0:14};
const GM_LOOP=(()=>{const p=[[[1,1],[7,1],[7,10],[1,10],[1,1]]],s=[];
 for(let x=2;x<=6;x++){s.push([x,2]);s.push([x,9]);}for(let y=3;y<=8;y++){s.push([2,y]);s.push([6,y]);}
 for(let y=2;y<=9;y+=2){s.push([0,y]);s.push([8,y]);}s.push([4,0]);s.push([4,11]);
 return{p,t:{K:[[4,5],[4,6]]},s:s.concat([[4,5],[4,6]]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])};})();
function gmEndHp(w){return (GM_K.hpAll||1)*Math.pow(GM_EK.hp,Math.max(0,w-1));}
function gmEndTier(w){return w<10?1:w<25?6:w<45?13:22;}
function gmNewEndless(mi,deck){const G=gmNew(1,deck),mp=GM_LOOP,cellT={};for(const k in mp.t)for(const [x,y] of mp.t[k])cellT[x+','+y]=k;
 const P=gmPolys(mp);P.forEach(q=>{q.fl=q;});
 Object.assign(G,{tix:[],endless:1,loop:1,mp,P,cellT,tw:mp.s.map(()=>null),nW:GM_EK.max,mi,zi:Math.ceil(mi/3)-1,s:1,eb:1,cap:GM_EK.cap,waves:[],bossT:0,mis:gmMis(30).filter(m=>m.id!=='t2'),ki:GM_K.ki0+50});return G;}
function gmEndPrep(G,w){G.s=gmEndTier(w);const sv=Math.min(30,1+Math.floor((w-1)/3)),un=gmUnl(sv),norm=un.filter(k=>!GM_MOB[k].el),els=un.filter(k=>GM_MOB[k].el);
 const boss=w%10===0||w===GM_EK.max,n=GM_EK.cnt0+Math.floor(w/12)*2,L=[];
 if(boss){G.eb=w===GM_EK.max?11:((w/10-1)%10)+1;L.push({k:'boss',n:1,gap:1});L.push({k:norm[w%norm.length],n:Math.round(n/2),gap:GM_EK.gap});}
 else{const a=norm[(w*7)%norm.length],b=norm[(w*3+1)%norm.length];L.push({k:a,n:Math.ceil(n*.6),gap:GM_EK.gap});L.push({k:b,n:Math.floor(n*.4),gap:GM_EK.gap});if(els.length&&w%5===0)L.push({k:els[(w/5)%els.length],n:1+Math.floor(w/40),gap:1.5});}
 G.waves[w-1]=L;}
// 희귀 타워 · 백택(白澤): 무한 모드에서 4차·태극을 만들 때 아주 낮은 확률로 강림 (한 판에 1마리)
const GM_BT={p4:.004,ptg:.03};

// 크기 상성: 진동형(소형 특화) · 폭발형(대형 특화) · 일반형
const GM_SZ={agwi:'s',yacha:'s',wonhon_s:'s',mangryang:'s',crow:'s',jol:'m',gwimyeon:'m',eoduk:'m',wonhon:'m',mulgwi:'m',mudang:'m',clone:'m',dueok:'l',geuseun:'l',saja:'l',nachal:'l',asura:'l',mara:'l',dokryong:'l'};
const GM_BSZ=[0,'m','l','s','l','l','s','l','l','l','s','s']; // 30·60·100(+108)라운드 시왕은 소형 = 통곡의 벽
const GM_TSZ={ri:'v',jin:'v',gon:'v',geon:'x',tae:'x'}; // v 진동형 · x 폭발형 · 나머지 일반형
const GM_SZMUL={v:{s:1.25,m:.6,l:.3},x:{s:.5,m:.8,l:1.2}};
function gmSzOf(m){return m.boss?GM_BSZ[m.boss]:GM_SZ[m.k]||'m';}
function gmSzMul(T,m){const ty=T.g==='tg'||T.g==='mu'||T.g==='baek'||T.g==='hon'?null:GM_TSZ[T.g];return ty?GM_SZMUL[ty][gmSzOf(m)]:1;}
function gmNoSell(T){return T.g==='baek'||T.g==='mu'||T.g==='tg';}
// 선택권 쓰기: g=괘(직접 고르기) 또는 'gamble'(20% 한 단계 위 · 4차에서 성공하면 5% 백택)
function gmUseTix(G,g){const E=gmEmpty(G);if(!G.tix.length)return 0;if(!E.length)return 'full';const t=G.tix.shift(),i=E[Math.floor(Math.random()*E.length)];let N;
 if(g==='gamble'){const up=Math.random()<.2,mx=GM_MAXT(G.s);if(up&&t>=mx){if(Math.random()<.05){N=gmTw('baek',7);G.baek=(G.baek||0)+1;G.ev.push(['baek',i]);}else N=gmTw(gmRollT1(G),t);}else N=gmTw(gmRollT1(G),up?Math.min(mx,t+1):t);}
 else N=gmTw(g,t);G.tw[i]=N;G.ev.push(['sum',i]);gmMisBoard(G);return N;}

/* 무한 모드 108라운드 · 귀문왕 (8가지 술법) */
const GM_EX={cd:6,heal:.035,dome:2,hpm:1};
const GM_EXSK=['bgate','bring','bpillar','bchain','bstamp','bhole','bwave','bdome'];
const GM_EXN={bgate:'귀문 개방',bring:'부적 결계',bpillar:'혼령 기둥',bchain:'명부 사슬',bstamp:'염라 인장',bhole:'흑암 구멍',bwave:'혈해',bdome:'무간 장벽'};
function gmExSk(G,m,n){const used=new Set();for(let c=0;c<n;c++){let k;do{k=GM_EXSK[Math.floor(Math.random()*8)];}while(used.has(k));used.add(k);gmExDo(G,m,k);}}
function gmExDo(G,m,k){const tws=G.tw.map((T,i)=>T?i:-1).filter(i=>i>=0);
 const near=r=>tws.filter(i=>Math.hypot(gmSlotXY(G,i)[0]-m.x,gmSlotXY(G,i)[1]-m.y)<=r);
 G.fx.push({k:'btx',x:m.x,y:m.y-1.4,s:GM_EXN[k],t:0,d:1.2});
 if(k==='bgate'){for(let j=0;j<4;j++){const a=gmSpawn(G,'agwi',0,0);a.path=m.path;a.L=m.L;a.d=Math.max(0,m.d-.4*(j+1));a.fl=0;const p=gmAt(a.path,a.d);a.x=p[0];a.y=p[1];}G.fx.push({k:'bgate',x:m.x,y:m.y,t:0,d:1});}
 if(k==='bring'){near(2.6).forEach(i=>gmDis(G,i,3,'seal'));G.fx.push({k:'bring',x:m.x,y:m.y,t:0,d:1});}
 if(k==='bpillar'){m.hp=Math.min(m.mx,m.hp+m.mx*GM_EX.heal);G.fx.push({k:'bpillar',x:m.x,y:m.y,t:0,d:1});}
 if(k==='bchain'){const c=tws.filter(j=>G.tw[j].g!=='baek').sort(()=>Math.random()-.5).slice(0,2);c.forEach(i=>{gmDis(G,i,2.5,'stun');G.fx.push({k:'bchain',i,t:0,d:1.2});});}
 if(k==='bstamp'){const i=tws.filter(j=>G.tw[j].g!=='baek').sort((a,b)=>gmTwVal(G.tw[b])-gmTwVal(G.tw[a]))[0];if(i!=null){gmDis(G,i,5,'seal');G.fx.push({k:'bstamp',i,t:0,d:1.4});}}
 if(k==='bhole'){for(const o of G.mobs)o.haste=3;G.fx.push({k:'bhole',x:m.x,y:m.y,t:0,d:1});}
 if(k==='bwave'){m.sl=[];m.shred=0;m.stun=0;m.stop=0;m.haste=3;G.fx.push({k:'bwave',x:m.x,y:m.y,t:0,d:1});}
 if(k==='bdome'){m.inv=GM_EX.dome;G.fx.push({k:'bdome',x:m.x,y:m.y,mid:m.id,t:0,d:GM_EX.dome});}
 G.ev.push(['bsk',m,k]);}
