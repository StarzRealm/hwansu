/* ================= 귀문방어전 무한 모드 — 「사신·십이지 수호전」 규칙 엔진 ================= */
// 좌표는 판 그림(2048×2176) 픽셀 기준 · 한 칸 = 144px
const UE_B={W:2048,H:2176,C:144,X0:160,Y0:224};
const UE_ROWS=[6,8,10,12,12,12,12,12,12,10,8,6];
const UE_SLOTS=(()=>{const S=[];UE_ROWS.forEach((w,r)=>{const c0=(12-w)/2;for(let i=0;i<w;i++){const c=c0+i;S.push({r,c,x:UE_B.X0+(c+.5)*UE_B.C,y:UE_B.Y0+(r+.5)*UE_B.C});}});return S;})();
// 몹 길: 팔각 고리 (위 가운데에서 출발해 시계 방향)
const UE_PATH=(()=>{const V=[[1024,152],[1484,152],[1968,636],[1968,1540],[1484,2024],[596,2024],[80,1540],[80,636],[580,152],[1024,152]];let L=0;const seg=[];
 for(let i=0;i<V.length-1;i++){const [ax,ay]=V[i],[bx,by]=V[i+1],l=Math.hypot(bx-ax,by-ay);seg.push({ax,ay,bx,by,l,s:L});L+=l;}return {V,seg,L};})();
function ueSegD(x,y){let b=1e9;for(const s of UE_PATH.seg){const dx=s.bx-s.ax,dy=s.by-s.ay,t=Math.max(0,Math.min(1,((x-s.ax)*dx+(y-s.ay)*dy)/(dx*dx+dy*dy)));b=Math.min(b,Math.hypot(s.ax+t*dx-x,s.ay+t*dy-y));}return b;}
const UE_SD=UE_SLOTS.map(o=>ueSegD(o.x,o.y));
function uePos(d){const P=UE_PATH;d=((d%P.L)+P.L)%P.L;for(const s of P.seg){if(d<=s.s+s.l){const t=(d-s.s)/s.l;return [s.ax+(s.bx-s.ax)*t,s.ay+(s.by-s.ay)*t,s.bx-s.ax,s.by-s.ay];}}return [P.V[0][0],P.V[0][1],1,0];}
/* 등급 · 유형 */
const UE_GN=['','일반','레어','고대','유물','서사','전설','에픽','신화','태초'];
const UE_GC=['','#e8e8e8','#6fd07a','#5aa8f0','#f05a50','#b070f0','#ffa030','#ff8fc8','#ffd84a','#ff6af0'];
const UE_TY=['v','x','n'],UE_TN={v:'진동형',x:'폭발형',n:'일반형'},UE_TD={v:'소형 100% · 중형 50% · 대형 25%',x:'소형 50% · 중형 75% · 대형 100%',n:'모든 크기 100%'};
const UE_UN={v:['','쥐','토끼','원숭이','용','아기 청룡','청룡','청룡 신장','현무','황룡'],x:['','소','양','말','닭','아기 주작','주작','주작 신장','불가살이','삼족오'],n:['','돼지','개','뱀','호랑이','아기 백호','백호','백호 신장','해치','백택']};
const UE_SZM={v:{s:1,m:.5,l:.25},x:{s:.5,m:.75,l:1},n:{s:1,m:1,l:1}};
const UE_K={prep:10,n0:36,nw:.34,start:25,sum:10,gam:20,cap:80,rt:20,bt:60,bt2:75,hp0:10,hg:1.055,hg2:1.075,w2:80,elg:9,bossM:[0,2,2.4,2.8,3.2,3.6,4,4.4,4.8,5.2,5.6,7],
 dmg:[0,9,20,44,96,210,470,1050,4500,14000],rate:[0,1,1.05,1.1,1.15,1.2,1.3,1.4,1.5,1.7],rng:[0,2.6,3.4,3.4,4.4,4.4,5.4,6.6,8,99],
 upA:.12,upC0:6,upC1:2,sell:[0,4,8,16,32,64,128,256,0,0],
 sumP:[0,.70,.22,.064,.0145,.0013,.0002,0,0,0],gamP:[.55,0,0,0,.234,.14,.05,.01,.004,.012]};
/* 새 확률: 12/6(일) 오전 6시 주간 초기화부터 자동 적용 — 그 전 주 기록은 옛 확률 그대로 */
const UE_P2_FROM='2026-12-06',UE_P2={sumP:[0,.50001,.331,.102,.051,.008,.005,.002,.0008,.00019],gamP:[.55,0,0,0,.292,.14,.01,.005,.002,.001]};
function ueP(k){try{if(weekKey(now())>=UE_P2_FROM)return UE_P2[k];}catch(e){}return UE_K[k];}
const UE_TYM={v:{d:.72,r:1.45},x:{d:1.5,r:.72},n:{d:.86,r:1}};
// 보스 라운드 · 보상 (영기 + 선택권 등급)
const UE_BR={24:{b:1,ki:50,t:[4]},37:{b:2,ki:50,t:[5]},58:{b:3,ki:50,t:[5]},79:{b:4,ki:70,t:[6]},90:{b:5,ki:100,t:[6]},95:{b:6,ki:150,t:[6]},100:{b:7,ki:100,t:[5,5]},103:{b:8,ki:100,t:[6]},105:{b:9,ki:100,t:[5,5]},107:{b:10,ki:150,t:[7]},108:{b:11,ki:0,t:[]}};
const UE_BSZ=[0,'m','l','s','l','m','s','l','m','l','s','l'];
const UE_MAXW=108;
function ueRnd(G){return G.rnd?G.rnd():Math.random();}
function ueNew(o){o=o||{};const G={mode:'ue',t:0,w:0,rt:0,q:[],mobs:[],u:new Array(UE_SLOTS.length).fill(null),ki:UE_K.start,hb:0,up:{v:0,x:0,n:0},tix:[],kills:0,over:0,ev:[],fx:[],pj:[],id:0,uid:0,boss:null,gap:0,sumN:0,best:0,rnd:o.rnd||null,stat:{sum:0,gam:0,mrg:0}};ueNextRound(G);return G;}
function ueMobHp(w){return UE_K.hp0*Math.pow(UE_K.hg,w-1)*Math.pow(UE_K.hg2,Math.max(0,w-UE_K.w2));}
function ueSzOf(k){const D=GM_MOB[k];return (typeof GM_SZ!=='undefined'&&GM_SZ[k])||(D.sz>=1.3?'l':D.sz<=.7?'s':'m');}
// 라운드 구성 미리 짜기 (다음 라운드 정보를 보여 주려고) · 라운드마다 주력 귀신 2종
function ueGenRound(G,w){const B=UE_BR[w];if(B)return {w,boss:B.b,sz:UE_BSZ[B.b]||'m',L:[]};
 const sv=Math.min(30,1+Math.floor((w-1)/3.6)),un=gmUnl(sv),norm=un.filter(k=>!GM_MOB[k].el),els=un.filter(k=>GM_MOB[k].el);
 const a=norm[Math.floor(ueRnd(G)*norm.length)];let b=norm[Math.floor(ueRnd(G)*norm.length)];
 const n=UE_K.n0+Math.floor(w*UE_K.nw),L=[];for(let i=0;i<n;i++){const r=ueRnd(G);L.push({k:r<.6?a:r<.9?b:norm[Math.floor(ueRnd(G)*norm.length)]});}
 if(w>=8&&w%4===0&&els.length){const ne=1+Math.floor(w/40);for(let i=0;i<ne;i++)L.push({k:els[Math.floor(ueRnd(G)*els.length)],el:1});}
 return {w,L,main:[a,b]};}
function ueRoundInfo(R){if(!R)return null;if(R.boss)return {w:R.w,boss:R.boss,n:GM_BOSS[R.boss-1],sz:R.sz,cnt:{s:0,m:0,l:0},hp:{[R.sz]:1}};
 const cnt={s:0,m:0,l:0},hp={s:0,m:0,l:0},kinds={};for(const o of R.L){const z=ueSzOf(o.k),D=GM_MOB[o.k];cnt[z]++;hp[z]+=D.hp*(o.el?UE_K.elg:1);kinds[o.k]=(kinds[o.k]||0)+1;}
 const T=hp.s+hp.m+hp.l||1;return {w:R.w,cnt,hp:{s:hp.s/T,m:hp.m/T,l:hp.l/T},kinds,el:R.L.filter(o=>o.el).length};}
// 유형별 효율 (이번 라운드 체력 비중 기준)
function ueTypeEff(I){const o={};for(const t of UE_TY){let e=0;for(const z of ['s','m','l'])e+=(I.hp[z]||0)*UE_SZM[t][z];o[t]=e;}return o;}
function ueNextRound(G){G.w++;const w=G.w,B=UE_BR[w];G.q=[];const R=G.pre&&G.pre.w===w?G.pre:ueGenRound(G,w);G.cur=R;
 if(B){G.q.push({k:'boss',b:B.b,at:G.t+.8});G.rt=1e9;G.bossW=1;}
 else{G.bossW=0;G.rt=UE_K.rt;const nn=R.L.filter(o=>!o.el),ee=R.L.filter(o=>o.el),gap=14/Math.max(1,nn.length),pre=w===1?UE_K.prep:1;if(w===1)G.rt+=UE_K.prep;
  nn.forEach((o,i)=>G.q.push({k:o.k,at:G.t+pre+i*gap}));ee.forEach((o,i)=>G.q.push({k:o.k,el:1,at:G.t+pre+3+i*2}));}
 G.pre=w<UE_MAXW?ueGenRound(G,w+1):null;G.ev.push(['round',w,!!B]);}

function ueSpawn(G,s){const id=++G.id,w=G.w;let m;
 if(s.k==='boss'){const hp=ueMobHp(w)*(UE_K.n0+w*UE_K.nw)*UE_K.bossM[s.b]*.75;m={id,k:'boss',boss:s.b,n:GM_BOSS[s.b-1],hp,mx:hp,sp:.55,sz:UE_BSZ[s.b]||'m',d:0,pd:0,sl:[],dl:G.t+(w>=95?UE_K.bt2:UE_K.bt)};G.boss=m;G.ev.push(['boss',m]);}
 else{const D=GM_MOB[s.k],hp=ueMobHp(w)*(D.hp/100)*(s.el?UE_K.elg:1);m={id,k:s.k,n:D.n,hp,mx:hp,sp:D.sp,fl:D.fl?1:0,el:s.el?1:0,sz:ueSzOf(s.k),d:-ueRnd(G)*30,pd:0,sl:[]};}
 const p=uePos(m.d);m.px=p[0];m.py=p[1];m.dx=p[2];m.dy=p[3];m.x=m.px/UE_B.C;m.y=m.py/UE_B.C;G.mobs.push(m);return m;}
/* 유닛 */
function ueU(g,ty){return {g,ty,cd:0,at:0,born:0};}
function ueRollG(G,P){let r=ueRnd(G),a=0;for(let g=0;g<P.length;g++){a+=P[g];if(r<a)return g;}return 1;}
function ueRollT(G){return UE_TY[Math.floor(ueRnd(G)*3)];}
function ueEmpty(G){const E=[];G.u.forEach((x,i)=>{if(!x)E.push(i);});return E;}
function ueBestSlot(G,g,E,U){E=E||ueEmpty(G);U=U||G.u;if(!E.length)return -1;const C=UE_B.C,R=Math.min(UE_K.rng[g]*C,UE_SD.reduce((a,b)=>Math.max(a,b))+C);let ok=E.filter(i=>UE_SD[i]<=R-C*.6&&UE_SD[i]>=R-C*2.2);if(!ok.length)ok=E.filter(i=>UE_SD[i]<=R-C*.6);if(!ok.length)ok=E.slice().sort((a,b)=>UE_SD[a]-UE_SD[b]).slice(0,1);
 let bi=ok[0],bv=-1;for(const i of ok){let nd=1e9;const a=UE_SLOTS[i];U.forEach((u,j)=>{if(u&&u.g>=g-1){const b=UE_SLOTS[j];nd=Math.min(nd,Math.hypot(a.x-b.x,a.y-b.y));}});if(nd>bv){bv=nd;bi=i;}}return bi;}
function uePlace(G,U,pref){const E=ueEmpty(G);if(!E.length)return -1;let i=pref!=null&&!G.u[pref]?pref:ueBestSlot(G,U.g,E);U.born=G.t;G.u[i]=U;return i;}
// 자동 배치: 사거리 긴 유닛부터 안쪽 칸으로 (사거리 안에 길이 들어오는 가장 안쪽 칸)
function ueArrange(G){const L=G.u.map((u,i)=>u?{u,i}:null).filter(Boolean).sort((a,b)=>b.u.g-a.u.g);const N=new Array(G.u.length).fill(null);const free=new Set(G.u.map((_,i)=>i));
 for(const o of L){const i=ueBestSlot(G,o.u.g,[...free],N);N[i]=o.u;free.delete(i);}
 G.u=N;G.ev.push(['arr']);}
function ueSummon(G){if(G.ki<UE_K.sum)return 'ki';if(!ueEmpty(G).length)return 'full';G.ki-=UE_K.sum;G.sumN++;G.stat.sum++;const g=ueRollG(G,ueP('sumP'))||1,U=ueU(g,ueRollT(G)),i=uePlace(G,U);G.ev.push(['sum',i,g]);if(g>=6)G.ev.push(['hi',i,g]);return i;}
function ueGamble(G){if(G.ki<UE_K.gam)return 'ki';if(!ueEmpty(G).length)return 'full';G.ki-=UE_K.gam;G.stat.gam++;const g=ueRollG(G,ueP('gamP'));if(!g){G.ev.push(['gfail']);return 'fail';}const U=ueU(g,ueRollT(G)),i=uePlace(G,U);G.ev.push(['sum',i,g]);if(g>=6)G.ev.push(['hi',i,g]);return i;}
function ueCanMerge(G,a,b){const A=G.u[a],B=G.u[b];return !!(A&&B&&a!==b&&A.g===B.g&&A.ty===B.ty&&A.g<=4);}
function ueMerge(G,a,b){if(!ueCanMerge(G,a,b))return 0;const g=G.u[a].g+1,N=ueU(g,ueRollT(G));N.born=G.t;G.u[a]=null;G.u[b]=N;G.stat.mrg++;G.ev.push(['mrg',b,g]);if(g>=6)G.ev.push(['hi',b,g]);return N;}
function ueAutoMerge(G,maxG){maxG=Math.min(4,maxG||4);let n=0,again=1;while(again){again=0;for(let g=1;g<=maxG;g++)for(const ty of UE_TY){const L=[];G.u.forEach((x,i)=>{if(x&&x.g===g&&x.ty===ty)L.push(i);});while(L.length>=2){const a=L.pop(),b=L.pop();ueMerge(G,a,b);n++;again=1;}}}return n;}
function ueMove(G,a,b){if(a===b||!G.u[a])return 0;if(ueCanMerge(G,a,b))return ueMerge(G,a,b)?'mrg':0;const t=G.u[b];G.u[b]=G.u[a];G.u[a]=t;G.ev.push(['mv',a,b]);return 'mv';}
function ueSell(G,i){const U=G.u[i];if(!U||U.g>=8)return 0;G.ki+=UE_K.sell[U.g];G.u[i]=null;G.ev.push(['sell',i]);return 1;}
function ueUpCost(G,ty){return UE_K.upC0+UE_K.upC1*G.up[ty];}
function ueUpgrade(G,ty){const c=ueUpCost(G,ty);if(G.ki<c)return 0;G.ki-=c;G.up[ty]++;G.ev.push(['up',ty]);return 1;}
function ueUseTix(G,ty){const g=G.tix[0];if(g==null)return 0;if(!ueEmpty(G).length)return 'full';G.tix.shift();let gg=g,t=ty;if(ty==='gamble'){t=ueRollT(G);if(ueRnd(G)<.2)gg=Math.min(9,g+1);}const i=uePlace(G,ueU(gg,t));G.ev.push(['sum',i,gg]);if(gg>=6)G.ev.push(['hi',i,gg]);return i;}
function ueStat(G,U){const T=UE_TYM[U.ty];return {dmg:UE_K.dmg[U.g]*T.d*(1+UE_K.upA*G.up[U.ty])*((G.rlT&&G.rlT[U.ty])||1),rate:UE_K.rate[U.g]*T.r,rng:UE_K.rng[U.g]*UE_B.C};}
function ueCount(G){let n=0;for(const m of G.mobs)if(!m.dead)n+=m.boss?10:1;return n;}
/* 한 걸음 */
function ueStep(G,dt){if(G.over)return;G.t+=dt;
 for(let i=G.q.length-1;i>=0;i--)if(G.q[i].at<=G.t){ueSpawn(G,G.q[i]);G.q.splice(i,1);}
 for(const m of G.mobs){if(m.dead)continue;const sp=m.sp*UE_B.C*.95;m.d+=sp*dt;m.pd+=sp*dt;const p=uePos(m.d);m.px=p[0];m.py=p[1];m.dx=p[2];m.dy=p[3];m.x=m.px/UE_B.C;m.y=m.py/UE_B.C;if(m.hit>0)m.hit-=dt;}
 // 공격
 for(let i=0;i<G.u.length;i++){const U=G.u[i];if(!U)continue;U.cd-=dt;if(U.at>0)U.at-=dt;if(U.cd>0)continue;const S=ueStat(G,U),sl=UE_SLOTS[i];let best=null,bp=-1;
  for(const m of G.mobs){if(m.dead)continue;if(S.rng<9000&&Math.hypot(m.px-sl.x,m.py-sl.y)>S.rng)continue;const pr=m.boss?1e9:m.pd;if(pr>bp){bp=pr;best=m;}}
  if(!best){U.cd=.1;continue;}U.cd=1/S.rate;U.at=.25;
  const dm=S.dmg*UE_SZM[U.ty][best.sz||'m'];ueHit(G,best,dm);
  if(U.ty==='x'){for(const o of G.mobs)if(o!==best&&!o.dead&&Math.hypot(o.px-best.px,o.py-best.py)<UE_B.C*.75)ueHit(G,o,S.dmg*UE_SZM.x[o.sz||'m']*.35);}
  if(G.pj.length<240)G.pj.push({i,ty:U.ty,g:U.g,x:sl.x,y:sl.y-40,m:best,t:0,d:.22});}
 // 정리
 if(G.mobs.length>200||G.mobs.some(m=>m.dead))G.mobs=G.mobs.filter(m=>!m.dead);
 for(const p of G.pj)p.t+=dt;G.pj=G.pj.filter(p=>p.t<p.d);
 for(const f of G.fx)f.t+=dt;G.fx=G.fx.filter(f=>f.t<f.d);
 // 패배
 if(ueCount(G)>UE_K.cap){G.over=2;G.why='cap';G.ev.push(['over',2]);return;}
 if(G.boss&&!G.boss.dead&&G.t>G.boss.dl){G.over=2;G.why='boss';G.ev.push(['over',2]);return;}
 // 라운드 진행
 if(G.bossW){if(G.boss&&G.boss.dead){if(G.w>=UE_MAXW){G.over=1;G.ev.push(['over',1]);return;}G.boss=null;G.gap=3;G.bossW=0;}
  if(!G.boss&&!G.q.length&&!G.bossW){}}
 if(!G.bossW&&!G.boss){if(G.gap>0){G.gap-=dt;if(G.gap<=0)ueNextRound(G);}else{G.rt-=dt;if(G.rt<=0)ueNextRound(G);}}}
function ueHit(G,m,d){if(m.dead)return;m.hp-=d;m.hit=.08;if(m.hp<=0){m.dead=1;G.kills++;const b=m.boss?30:m.el?5:1;G.hb+=b;while(G.hb>=10){G.hb-=10;G.ki+=5;}
 if(m.boss){const B=UE_BR[G.w];if(B){G.ki+=B.ki;for(const g of B.t)G.tix.push(g);if(B.t.length)G.ev.push(['tix',B.t]);}G.ev.push(['bossK',m.boss]);}
 if(G.fx.length<200)G.fx.push({k:'die',x:m.px,y:m.py,t:0,d:.35});}}
