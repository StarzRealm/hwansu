/* ================= 미니게임 '별구름 너머' (점프맵 · v276) =================
   - 웹(PC) 전용 · 쉬움/중간: 메이플식(바로 점프·공중 좌우·발판 아래 통과·저장 없음) · 어려움: 점프킹식(기 모으기·단단한 발판·착지 자동 저장)
   - 맵은 고정 시드로 만들어서 모두 같은 맵 · 체크포인트 없음 · 7 별구름(꼬리→머리) 주 1회 · 세 맵 공유
   - 그림: jp/ 폴더 (없으면 색 도형으로 대신 보여요 → 그림을 올리면 바로 바뀌어요)
   - 운영자 → 미니게임 열기 'jp' */
const JP_W=960,JP_SH=540,JP_DN={e:'쉬움',m:'중간',h:'어려움'},JP_DS=['e','m','h'];
const JP_NORANK=['2026-11-29']; /* 연습 주간: 랭킹 보상 없음 (별구름 보상은 있음) */
const JP_P={
 e:{scr:24,g:1700,vj:620,vx:230,dy:[50,92],gap:[40,230],pw:[110,190],mv:.12,ob:[.14,.2,.26],ps:150,pi:[3.4,2.6],seed:20261206},
 m:{scr:36,g:1700,vj:640,vx:240,dy:[66,108],gap:[60,300],pw:[84,150],mv:.2,ob:[.22,.3,.36],ps:210,pi:[2.8,2.0],seed:20261207},
 h:{scr:48,g:1700,vmin:300,vmax:860,vx:260,ct:.62,dy:[70,165],gap:[70,360],pw:[64,120],mv:.22,ob:[.26,.36,.46],ps:255,pi:[2.4,1.7],seed:20261208}};
/* 돌연변이 (v296): 중간 1개 · 어려움 2개 · 주마다 바뀌고 한 주 동안 모두 같아요 · 1개당 별구름 보상 +10% */
const JP_MU={wind:['돌풍','공중에 있을 때 바람이 좌우로 번갈아 밀어요','🌬️'],float:['둥실','중력이 약해져 모든 움직임이 느릿느릿해요 (점프 궤적은 그대로)','🪶'],ice:['빙판','발판이 미끄러워 착지해도 주르륵 미끄러져요','🧊'],
 crumble:['부서지는 구름','발판을 밟고 잠시 뒤 사라져요 (3초 뒤 다시 생겨요)','☁️'],fog:['밤안개','환수 주변만 보여요','🌫️'],fury:['성난 장애물','장애물이 더 자주, 더 빠르게 공격하고 폭발 범위가 넓어져요','💢'],
 meteor:['별똥별','하늘에서 별똥별이 떨어져요 (떨어질 자리에 먼저 표시돼요)','☄️'],blink:['깜빡 구름','일부 발판이 주기적으로 깜빡이며 잠깐 사라져요','✨'],mirror:['뒤죽박죽','좌우 방향키가 반대로 움직여요','🔄'],heavy:['휘청','맞으면 더 멀리, 더 오래 밀려나요','💫']};
const JP_MU_FROM='2026-12-13'; /* 이 주(일요일 오전 6시)부터 돌연변이 시작 */
const JP_MUN={m:1,h:2},JP_MUB=.1,JP_CR={m:1.4,h:1.8};
function jpMuOf(d,wk){wk=wk||weekKey(now());if(!JP_MUN[d]||jpCfg().mu===0||wk<JP_MU_FROM)return[];let h=2166136261;for(const c of wk+'|'+d){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}
 const K=Object.keys(JP_MU),out=[];for(let g=0;out.length<JP_MUN[d]&&g<99;g++){h=(Math.imul(h^(h>>>13),1103515245)+12345)>>>0;const k=K[h%K.length];if(!out.includes(k))out.push(k);}return out;}
const jpMuChips=L=>L.map(k=>'<span class="jpmu">'+jpImgTag('mu_'+k+'.png','jpmui','<em>'+JP_MU[k][2]+'</em>')+'<b>'+JP_MU[k][0]+'</b><i>'+JP_MU[k][1]+'</i></span>').join('');
/* 별구름: 꼬리→머리 (파군·무곡·염정·문곡·녹존·거문·탐랑 3단계) */
const JP_SC=[{no:694,n:'파군',el:'metal'},{no:689,n:'무곡',el:'wood'},{no:684,n:'염정',el:'earth'},{no:679,n:'문곡',el:'water'},{no:674,n:'녹존',el:'fire'},{no:669,n:'거문',el:'yy'},{no:664,n:'탐랑',el:'yy'}];
const JP_SCF=[.055,.13,.23,.35,.49,.65,.83],JP_SCM=[.4,.6,.8,1,1.2,1.4,1.6];
const JP_SCR={e:{sh:.01,c:[3,5],k:[3,5]},m:{sh:.05,c:[5,10],k:[5,10]},h:{sh:.10,c:[7,10],k:[7,10]}};
/* 주간 랭킹 보상 [코인, 기운, 별조각] · 쉬움은 '기록만 있음'(4번째) 포함 · 어려움 클리어 별조각 +1 */
const JP_RW={e:[[50,10,1],[40,8,1],[30,6,1],[15,5,0]],m:[[75,25,3],[60,20,2],[50,15,2]],h:[[100,50,5],[85,40,4],[70,30,3]]};
const JP_EGG=10,JP_PART_M=100; /* 쉬움 '기록만 있음' 보상은 100m 이상(또는 클리어)부터 */ /* 별조각 10개 = 북두성알 */
const JP_ZN=['선계 들판','선계 숲','선계 노을','선계 밤','구름 바다','높은 하늘','성층권','우주','은하수','북두칠성 별구름'];
const JP_ZC=[['#fff4c8','#cfeeff'],['#d9f2d0','#a9dcc0'],['#ffcf9e','#d99ac9'],['#3a3f7a','#1d2147'],['#f6dcef','#c9d6f7'],['#8fb3e8','#4a6aa8'],['#2a3c78','#0f1838'],['#2b1e55','#0b0b24'],['#3b2a6e','#120c2e'],['#47386e','#1b1640']];
const JP_PF=['a','a','b','c','d','d','e','e','f','g'];
const JP_PFC=[['#ffffff','#d8e8f8'],['#ffffff','#d8e8f8'],['#ffd9b8','#f0a0a0'],['#cfe0ff','#8aa0d8'],['#e8f6ff','#9fd0f0'],['#e8f6ff','#9fd0f0'],['#6a5a8a','#3a2f55'],['#6a5a8a','#3a2f55'],['#e8d8ff','#b8a0e8'],['#fff2b0','#8fe0f0']];
const JP_EC={fire:'#ff6a3d',water:'#3da9ff',wood:'#5ccf5c',metal:'#d8d8e8',earth:'#c89a5a',yin:'#9a7ae0',yang:'#ffd84a',yy:'#ffd84a'};
/* 장애물 환수 [번호, 종류, 속성] · 종류 s=발사 r=돌 장판 b=폭발 */
const JP_OB={
 a:[[110,'s','earth'],[80,'s','wood'],[84,'r','earth'],[61,'s','fire'],[116,'s','water'],[89,'s','metal'],[95,'s','wood'],[85,'r','earth'],[635,'s','yang'],[636,'s','yin'],[639,'s','water'],[640,'s','fire']],
 b:[[148,'s','yang'],[167,'s','yin'],[186,'b','fire'],[193,'s','water'],[200,'s','wood'],[207,'s','metal'],[214,'r','earth'],[186,'b','fire']],
 c:{e:[[604,'s','water'],[606,'s','wood'],[608,'b','fire'],[610,'s','wood'],[612,'s','yin'],[614,'s','yang'],[616,'r','earth'],[618,'s','metal'],[620,'s','water']],
    m:[[603,'s','water'],[605,'s','wood'],[607,'b','fire'],[609,'s','wood'],[611,'s','yin'],[613,'s','yang'],[615,'r','earth'],[617,'s','metal'],[619,'b','water']],
    h:[[645,'s','yin'],[646,'s','yang'],[647,'b','fire'],[648,'s','yin'],[649,'s','yang'],[650,'b','yin'],[651,'s','earth'],[652,'s','water'],[653,'r','earth'],[654,'s','wood'],[655,'b','yang'],[657,'s','metal'],[659,'s','yang'],[661,'b','water']]}};
/* ---------- 맵 만들기 (고정 시드) ---------- */
const JP_MAPC={},JP_PWS=[80,128,176]; /* 발판은 작은·중간·긴 3가지 고정 크기 (그림을 늘이지 않게) */
function jpMap(d){if(JP_MAPC[d])return JP_MAPC[d];const P=JP_P[d],R=seeded(P.seed),H=P.scr*JP_SH,rr=(a,b)=>a+R()*(b-a);
 const pf=[{x:0,y:0,w:JP_W,h:28,z:0,gnd:1}],obs=[];let cur=pf[0],px=JP_W/2-60,pw=120,py=0,dir=R()<.5?-1:1,k=0;
 const peak=d==='h'?P.vmax*P.vmax/2/P.g:P.vj*P.vj/2/P.g;
 const ok=(gap,dy)=>{if(d!=='h'){if(dy>peak*.84)return false;const t=(P.vj+Math.sqrt(Math.max(0,P.vj*P.vj-2*P.g*dy)))/P.g;return gap<=P.vx*t*.78;}
  if(gap<28)return false;const t=gap/P.vx,v=(dy+P.g*t*t/2)/t;return v>=P.vmin+30&&v<=P.vmax-50&&t>=v/P.g*.92;};
 /* 첫 발판 */
 pf.push(cur={x:JP_W/2-80,y:70,w:160,h:22,z:0,path:1});px=cur.x;pw=cur.w;py=cur.y;const arcs=[];let lastAmp=0;
 /* 어려움(단단한 발판): 앞 점프의 궤적 위를 다음 발판이 막지 않게 */
 const clear=(nx,ny,w)=>d!=='h'||!arcs.some(a=>nx<a.x1&&nx+w>a.x0&&ny-22<a.top);
 while(py<H-JP_SH*.55){const fr=py/H,z=Math.min(9,Math.floor(fr*10)),w0=Math.round(rr(P.pw[0],P.pw[1])*(1-fr*.25));let w=w0,tries=0,nx,ny,gap,dy;
  do{w=JP_PWS.reduce((a,b)=>Math.abs(b-w0)<Math.abs(a-w0)?b:a);dy=Math.round(rr(P.dy[0],P.dy[1])*(0.85+fr*.2));gap=Math.round(rr(P.gap[0],P.gap[1]));
   if(R()<.18)dir=-dir;nx=dir>0?px+pw+gap:px-gap-w;if(nx<16||nx+w>JP_W-16){dir=-dir;nx=dir>0?px+pw+gap:px-gap-w;}
   nx=Math.max(16,Math.min(JP_W-16-w,nx));gap=nx>=px+pw?nx-(px+pw):px>=nx+w?px-(nx+w):0;ny=py+dy;tries++;}
  while(!(ok(gap,dy+lastAmp)&&clear(nx,ny,w))&&tries<60);
  if(!(ok(gap,dy)&&clear(nx,ny,w))){if(d==='h'){dy=Math.round(P.dy[0]);gap=60;nx=px+pw+gap+w<=JP_W-16?px+pw+gap:px-gap-w;nx=Math.max(16,Math.min(JP_W-16-w,nx));}else{dy=Math.round(peak*.5);gap=0;nx=Math.max(16,Math.min(JP_W-16-w,px));}ny=py+dy;}
  if(d==='h'){const t=Math.max(28,gap)/P.vx,v=(dy+P.g*t*t/2)/t;arcs.push({x0:Math.min(px,nx)-10,x1:Math.max(px+pw,nx+w)+10,top:py+v*v/2/P.g+48});if(arcs.length>4)arcs.shift();}
  const p={x:nx,y:ny,w,h:22,z,path:1,i:++k};
  /* 움직이는 발판 (노을 이후) */
  if(z>=2&&z<=8&&R()<P.mv&&gap>30){let t=z<=2?'h':z<=5?(R()<.5?'h':'v'):z<=7?'m':'f';if(d==='h')t=z<=5?'v':'f';const amp=t==='v'?rr(30,d==='h'?40:55):rr(40,90);
   if(d!=='h'||t==='f'||ok(gap,dy+amp))p.mv={t,amp,per:rr(3.2,5),ph:R()*6.28};}
  lastAmp=p.mv&&p.mv.t==='v'?p.mv.amp:0;
  pf.push(p);
  /* 장애물 */
  const sec=fr<.3?0:fr<.6?1:2,pr=P.ob[sec];if(k>3&&R()<pr){const L=sec===0?JP_OB.a:sec===1?JP_OB.b:JP_OB.c[d],o=L[Math.floor(R()*L.length)];
   const ob={no:o[0],t:o[1],el:o[2],y:ny,pid:pf.length-1,ph:R()*3};
   if(ob.t==='s'){ob.side=nx+w/2<JP_W/2?1:-1;ob.x=ob.side>0?JP_W-58:10;ob.y=ny+46;ob.iv=rr(P.pi[0]*(1-fr*.15),P.pi[1]*(1-fr*.15)+P.pi[0]*.4);}
   else if(ob.t==='r'){ob.x=nx;ob.w=w;ob.iv=rr(2.6,3.6);}
   else{ob.x=Math.max(30,Math.min(JP_W-30,nx+w/2+(R()<.5?-1:1)*rr(60,120)));ob.y=ny+rr(30,70);ob.iv=rr(3.2,4.2);}
   obs.push(ob);}
  px=nx;pw=w;py=ny;cur=p;}
 /* 골인: 마지막 발판에서 조금 떨어진 곳 */
 let gy=py+Math.round(d==='h'?P.dy[0]:peak*.6),gx=null;
 for(let tr=0;tr<160&&gx==null;tr++){const cx=Math.round(16+R()*(JP_W-192)),gp=cx>=px+pw?cx-(px+pw):px>=cx+160?px-(cx+160):0;if((d!=='h'||gp>=28)&&ok(gp,gy-py)&&clear(cx,gy,160))gx=cx;if(tr%10===9)gy+=18;}
 if(gx==null)gx=px<JP_W/2?Math.min(JP_W-176,px+pw+60):Math.max(16,px-220);pf.push({x:gx,y:gy,w:160,h:24,z:9,path:1,goalpf:1});
 const goal={x:gx+80,y:gy+90,r:60};const top=gy+260;
 /* 별구름 7개 */
 const PL=pf.filter(p=>p.path&&!p.mv&&!p.goalpf),sc=JP_SCF.map((f,i)=>{const ty=f*top;let best=PL[0];for(const p of PL){if(Math.abs(p.y-ty)<Math.abs(best.y-ty))best=p;}return{i,x:best.x+best.w/2,y:best.y+70,pid:pf.indexOf(best)};});
 return JP_MAPC[d]={d,H:top,pf,obs,sc,goal,peak};}
const jpZone=(M,y)=>Math.max(0,Math.min(9,Math.floor(y/M.H*10)));
/* ---------- 상태 ---------- */
const JPV={d:'e',G:null,raf:0,keys:{},rank:{},ims:{},sheets:{},tab:'play',ac:null,res:null,lastSave:0};
function jpCfg(){return Object.assign({open:0},(cfg&&cfg.jp)||{});}
function jpOpen(){return !!(jpCfg().open||(typeof TEST!=='undefined'&&TEST));}
function jpAcc(){if(!acc.jp||typeof acc.jp!=='object')acc.jp={};const J=acc.jp,wk=weekKey(now());if(J.wk!==wk){J.wk=wk;J.sc={};J.best={};J.sent={};J.sv=null;}J.sc=J.sc||{};J.best=J.best||{};return J;}
function jpI(n){if(JPV.ims[n]!==undefined)return JPV.ims[n];const im=new Image();JPV.ims[n]=null;im.onload=()=>{JPV.ims[n]=im;};im.onerror=()=>{JPV.ims[n]=0;};im.src='jp/'+n+'?'+IMG_V;return null;}
/* 발판 그림(4조각 한 장) 자르기 */
function jpSheet(k){if(JPV.sheets[k]!==undefined)return JPV.sheets[k];const im=jpI('pf_'+k+'.png');if(!im)return null;
 try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,c.width,c.height).data,col=[];
  for(let i=0;i<c.width;i++){let a=0;for(let j=0;j<c.height;j+=2){if(D[(j*c.width+i)*4+3]>24){a=1;break;}}col.push(a);}
  const runs=[];let s=-1;col.forEach((a,i)=>{if(a&&s<0)s=i;if(!a&&s>=0){runs.push([s,i]);s=-1;}});if(s>=0)runs.push([s,col.length]);
  const big=runs.filter(r=>r[1]-r[0]>im.width*.03).slice(0,4);if(big.length<3){JPV.sheets[k]=0;return 0;}
  let y0=c.height,y1=0;for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i+=3)if(D[(j*c.width+i)*4+3]>24){y0=Math.min(y0,j);y1=Math.max(y1,j);}
  JPV.sheets[k]={im,r:big,y0,y1};}catch(e){JPV.sheets[k]=0;}return JPV.sheets[k];}
/* ---------- 소리 (효과음만) ---------- */
function jpSnd(k){if(!SFX||SFX.muted)return;try{const A=JPV.ac||(JPV.ac=new (window.AudioContext||window.webkitAudioContext)()),t=A.currentTime,o=A.createOscillator(),g=A.createGain();o.connect(g);g.connect(A.destination);
 const S={jump:['triangle',520,880,.12,.12],land:['sine',180,90,.08,.1],big:['sawtooth',120,40,.25,.18],hit:['square',300,120,.12,.1],boom:['sawtooth',90,30,.4,.22],charge:['sine',300,600,.06,.05],cloud:['triangle',660,1320,.35,.14],goal:['triangle',523,1046,.6,.16]}[k];if(!S)return;
 o.type=S[0];o.frequency.setValueAtTime(S[1],t);o.frequency.exponentialRampToValueAtTime(S[2],t+S[3]);g.gain.setValueAtTime(S[4],t);g.gain.exponentialRampToValueAtTime(.001,t+S[3]+.05);o.start(t);o.stop(t+S[3]+.08);}catch(e){}}
/* ---------- 게임 ---------- */
function jpRep(){try{const r=repPet();if(r&&r.p)return r.p;}catch(e){}return acc.slots.find(Boolean)||null;}
function jpNew(d,resume){const M=jpMap(d),mu={};(JPV.muT||jpMuOf(d)).forEach(k=>{if(JP_MU[k])mu[k]=1;});let P=JP_P[d];if(mu.float){const r=Math.sqrt(.7);P=Object.assign({},P,{g:P.g*.7,vx:P.vx*r,fz:r},P.vj?{vj:P.vj*r}:{},P.vmin?{vmin:P.vmin*r,vmax:P.vmax*r}:{});}
 const G={d,M,P,mu,crT:new Map(),x:JP_W/2-14,y:98,vx:0,vy:0,w:28,h:30,on:null,face:1,t:0,best:98,charge:0,stun:0,proj:[],fx:[],hist:0,lastLand:98,cl:0,pause:0,msg:null};
 if(resume){G.x=resume.x;G.y=resume.y;G.t=resume.t||0;G.best=resume.h||G.y;}return G;}
function jpPfPos(p,t){if(!p.mv)return{x:p.x,y:p.y};const m=p.mv,s=Math.sin(t*6.283/m.per+m.ph);if(m.t==='h')return{x:Math.max(8,Math.min(JP_W-8-p.w,p.x+s*m.amp)),y:p.y};if(m.t==='v')return{x:p.x,y:p.y+s*m.amp};if(m.t==='m')return{x:Math.max(8,Math.min(JP_W-8-p.w,p.x+s*m.amp)),y:p.y+Math.cos(t*6.283/m.per+m.ph)*m.amp*.4};return{x:p.x,y:p.y};}
const jpPfOn=(p,t)=>!p.mv||p.mv.t!=='f'||((t/p.mv.per+p.mv.ph/6.283)%1)<.66;
/* 부서지는 구름: 밟은 뒤 JP_CR초 지나면 3초 동안 사라져요 */
function jpGone(G,p,T){if(!G||!G.mu||p.gnd||p.goalpf)return 0;let r=0;
 if(G.mu.blink&&!p.mv&&p.i%4===1){const ph=(T/3.2+p.i*.37)%1;r=ph>.7?1:ph>.55?(ph-.55)/.15*.5:0;}
 if(G.mu.crumble){const t0=G.crT.get(p);if(t0!=null){const C=JP_CR[G.d]||1.5;if(T>t0+C+3)G.crT.delete(p);else r=Math.max(r,T>t0+C?1:(T-t0)/C*.5);}}return r;}
function jpStep(G,dt,K){const P=G.P,M=G.M,hard=G.d==='h';G.t+=dt;const T=G.t;if(G.stun>0)G.stun-=dt;
 const mr=G.mu&&G.mu.mirror,L=mr?K.r&&!K.l:K.l&&!K.r,Rt=mr?K.l&&!K.r:K.r&&!K.l,ground=!!G.on;
 /* 서 있는 발판 따라 움직이기 */
 if(G.on&&G.on.mv){const a=jpPfPos(G.on,T-dt),b=jpPfPos(G.on,T);G.x+=b.x-a.x;G.y+=b.y-a.y;if(!jpPfOn(G.on,T)){G.on=null;}}
 if(G.on&&G.mu.crumble&&!G.on.gnd&&!G.on.goalpf&&!G.crT.has(G.on))G.crT.set(G.on,T);if(G.on&&jpGone(G,G.on,T)>=1)G.on=null;
 const ice=G.mu.ice&&ground;
 if(!hard){if(G.stun<=0){const tv=L?-P.vx:Rt?P.vx:0;G.vx+=(tv-G.vx)*Math.min(1,dt*(ice?2.2:ground?16:7));if(L)G.face=-1;if(Rt)G.face=1;}
  if(K.j&&ground&&G.stun<=0){G.vy=P.vj;G.on=null;jpSnd('jump');G.fx.push({k:'jump',x:G.x+G.w/2,y:G.y,t:0});}}
 else{if(ground&&G.stun<=0){if(K.j){G.charge=Math.min(P.ct,G.charge+dt);G.vx=ice?G.vx*Math.max(0,1-dt*2.5):0;if(L)G.face=-1;if(Rt)G.face=1;if(Math.random()<.2)jpSnd('charge');}
   else if(G.charge>0){const f=G.charge/P.ct;G.vy=P.vmin+(P.vmax-P.vmin)*f;G.vx=L?-P.vx:Rt?P.vx:0;if(G.vx)G.face=Math.sign(G.vx);G.charge=0;G.on=null;jpSnd('jump');G.fx.push({k:'jump',x:G.x+G.w/2,y:G.y,t:0});}
   else{const tv=(L?-120:Rt?120:0)*(P.fz||1);G.vx=ice?G.vx+(tv-G.vx)*Math.min(1,dt*2.5):tv;if(L)G.face=-1;if(Rt)G.face=1;}}}
 if(!G.on){G.vy-=P.g*dt;if(G.vy<-1100*(P.fz||1))G.vy=-1100*(P.fz||1);}
 G.wind=G.mu.wind?Math.sin(T*6.283/7)*(hard?55:80):0;if(G.wind&&!G.on)G.x+=G.wind*dt;
 const ox=G.x,oy=G.y;G.x+=G.vx*dt;G.y+=G.vy*dt;
 /* 벽 */
 if(G.x<0){G.x=0;G.vx=hard?-G.vx*.5:0;}if(G.x+G.w>JP_W){G.x=JP_W-G.w;G.vx=hard?-G.vx*.5:0;}
 /* 발판 */
 const wasOn=G.on;G.on=null;let landed=null;
 for(const p of M.pf){if(Math.abs(p.y-G.y)>260)continue;if(!jpPfOn(p,T)||jpGone(G,p,T)>=1)continue;const q=jpPfPos(p,T),top=q.y,bot=q.y-p.h;
  const ovx=G.x+G.w>q.x+2&&G.x<q.x+p.w-2;if(!ovx)continue;
  if(G.vy<=0&&oy>=top-1&&G.y<=top){G.y=top;landed=p;}
  else if(hard&&!p.gnd){/* 단단한 발판: 머리·옆 부딪힘 */
   if(G.vy>0&&oy+G.h<=bot+1&&G.y+G.h>bot){G.y=bot-G.h;G.vy=0;}
   else if(G.y+G.h>bot+2&&G.y<top-2){if(ox+G.w<=q.x+1){G.x=q.x-G.w;G.vx=-G.vx*.5;}else if(ox>=q.x+p.w-1){G.x=q.x+p.w;G.vx=-G.vx*.5;}}}}
 if(landed){const fall=G.lastLand-G.y;if(!wasOn){if(fall>JP_SH*.8){jpSnd('big');G.fx.push({k:'bigland',x:G.x+G.w/2,y:G.y,t:0});}else{jpSnd('land');G.fx.push({k:'land',x:G.x+G.w/2,y:G.y,t:0});}}
  G.on=landed;G.vy=0;if(!hard||!wasOn)G.vx=hard?(G.mu.ice&&!wasOn?G.vx*.5:G.mu.ice?G.vx:0):G.vx;G.lastLand=G.y;if(G.y>G.best)G.best=G.y;
  if(hard&&!landed.mv&&!wasOn)jpSaveRun(G);}
 if(G.y<0){G.y=0;G.vy=0;}
 /* 장애물 */
 const fu=G.mu.fury?1:0;for(const o of M.obs){if(Math.abs(o.y-G.y)>JP_SH*1.2)continue;const iv=o.iv*(fu?.75:1),ph=((T+o.ph)%iv)/iv;
  if(o.t==='s'){const k=Math.floor((T+o.ph)/iv);if(o.k!==k){o.k=k;G.proj.push({x:o.side>0?o.x:o.x+48,y:o.y+16,vx:-o.side*P.ps*(fu?1.3:1)*(1+jpZone(M,o.y)*.03),el:o.el,no:o.no,t:0});}}
  else if(o.t==='r'){o.st=ph>.72?'up':ph>.52?'warn':'';if(o.st==='up'){const q=jpPfPos(M.pf[o.pid],T);if(G.on===M.pf[o.pid]||Math.abs(G.y-q.y)<6&&G.x+G.w>q.x&&G.x<q.x+p_w(M,o)){jpHit(G,G.x+G.w/2<q.x+o.w/2?-1:1,520,'hit');}}}
  else if(o.t==='b'){o.st=ph>.86?'boom':ph>.66?'warn':'';const k=Math.floor((T+o.ph)/iv);if(o.st==='boom'&&o.bk!==k){o.bk=k;jpSnd('boom');G.fx.push({k:'boom',x:o.x,y:o.y,t:0});const cx=G.x+G.w/2,cy=G.y+G.h/2,dx=cx-o.x,dy=cy-o.y;
    const br=fu?125:105;if(dx*dx+dy*dy<br*br){G.on=null;G.stun=.4;G.vx=Math.sign(dx||1)*320;G.vy=dy>=0?1000:-620;G.fx.push({k:'hit',x:cx,y:cy,t:0});}}}}
 for(const pr of G.proj){pr.x+=pr.vx*dt;pr.t+=dt;const cx=G.x+G.w/2,cy=G.y+G.h/2;if(!pr.dead&&Math.abs(pr.x-cx)<G.w/2+9&&Math.abs(pr.y-cy)<G.h/2+9){pr.dead=1;jpHit(G,Math.sign(pr.vx),380,'hit');}if(pr.x<-40||pr.x>JP_W+40)pr.dead=1;}
 if(G.mu.meteor){G.mets=G.mets||[];G.mt=(G.mt==null?2.5:G.mt)-dt;if(G.mt<=0){G.mt=(hard?3:3.6)+Math.random()*1.2;G.mets.push({x:Math.max(24,Math.min(JP_W-24,G.x+G.w/2+(Math.random()-.5)*260)),y:G.y+JP_SH*.7,w:hard?1:.85});}
  const mx=G.x+G.w/2,my=G.y+G.h/2;for(const m of G.mets){if(m.w>0){m.w-=dt;continue;}m.y-=640*dt;if(!m.dead&&Math.abs(m.x-mx)<G.w/2+12&&Math.abs(m.y-my)<G.h/2+14){m.dead=1;jpHit(G,Math.sign(mx-m.x)||1,300,'hit');}if(m.y<G.y-JP_SH)m.dead=1;}G.mets=G.mets.filter(m=>!m.dead);}
 G.proj=G.proj.filter(p=>!p.dead);G.fx=G.fx.filter(f=>(f.t+=dt)<.6);
 /* 별구름 · 골인 */
 const cx=G.x+G.w/2,cy=G.y+G.h/2;
 for(const s of M.sc){if(Math.abs(s.x-cx)<38&&Math.abs(s.y-cy)<40)jpCloud(G,s.i);}
 if(!G.cl&&Math.abs(M.goal.x-cx)<M.goal.r&&Math.abs(M.goal.y-cy)<M.goal.r){G.cl=1;jpSnd('goal');jpFinish(G,1);}}
const p_w=(M,o)=>o.w||M.pf[o.pid].w;
/* 투사체 그림: 환수마다 개성 있게 (그림이 없으면 속성 색 구슬) */
const JP_PJN={110:'ob_dust.gif',80:'ob_leaf.gif',95:'pj_acorn.gif',148:'pj_sunring.gif',167:'pj_crescent.gif',193:'pj_wave.gif',200:'pj_thorn.gif',207:'pj_shuriken.gif'};
const JP_PJE={fire:'pj_fire.gif',water:'pj_water.gif',metal:'pj_metal.gif',wood:'pj_acorn.gif',earth:'ob_dust.gif',yang:'pj_sun.gif',yin:'pj_moon.gif',yy:'pj_sun.gif'};
const JP_SPIN={'pj_shuriken.gif':1,'pj_card.gif':1,'pj_sunring.gif':1,'pj_candy.gif':1};
function jpPj(pr){let n=JP_PJN[pr.no];if(!n){if(pr.no>=644&&pr.no<=661)n='pj_card.gif';else if(pr.no>=600&&pr.no<=620)n=(pr.no%2===0?'pj_candy.gif':'pj_laser.gif');else n=JP_PJE[pr.el]||'pj_sun.gif';}return{n,spin:!!JP_SPIN[n],sz:n==='pj_laser.gif'?34:n==='ob_dust.gif'?30:26};}
function jpHit(G,dir,pow,k){if(G.stun>0)return;const hv=G.mu&&G.mu.heavy;G.on=null;G.stun=hv?.55:.35;G.vx=dir*pow*(hv?1.4:1);G.vy=hv?340:260;jpSnd('hit');G.fx.push({k,x:G.x+G.w/2,y:G.y+G.h/2,t:0});}
/* 별구름 열기 (세 맵 공유 · 주 1회) */
function jpCloud(G,i){const J=jpAcc();if(J.sc[i])return;const S=JP_SC[i],R=JP_SCR[G.d],m=JP_SCM[i]*(1+JP_MUB*Object.keys(G.mu||{}).length),rr=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const coins=Math.max(1,Math.round(rr(R.c[0],R.c[1])*m)),ki=Math.max(1,Math.round(rr(R.k[0],R.k[1])*m)),sh=Math.random()<R.sh*m?1:0;
 acc.coins+=coins;acc.inv[KI[S.el]]=(acc.inv[KI[S.el]]||0)+ki;if(sh)acc.inv.star_shard=(acc.inv.star_shard||0)+1;
 J.sc[i]={d:G.d,at:Date.now(),c:coins,k:ki,s:sh};jpSnd('cloud');G.fx.push({k:'open',x:G.M.sc[i].x,y:G.M.sc[i].y,t:0});
 G.msg={t:3,s:'✦ '+S.n+' 별구름! 환수코인 '+coins+' · '+ITEMS[KI[S.el]].n+' '+ki+(sh?' · 별조각 1':'')};commit();}
/* 어려움 저장 (착지마다 · 클라우드 저장은 15초마다) */
function jpSaveRun(G){if(G.d!=='h')return;const J=jpAcc();J.sv={wk:J.wk,x:Math.round(G.x),y:Math.round(G.y),t:Math.round(G.t*1000)/1000,h:Math.round(G.best)};if(Date.now()-JPV.lastSave>15000){JPV.lastSave=Date.now();commit();}}
/* ---------- 기록 · 순위 ---------- */
const jpM=y=>Math.floor(y/20);
const jpBetter=(a,b)=>!b||(a.cl&&!b.cl)||(a.cl&&b.cl&&a.t<b.t)||(!a.cl&&!b.cl&&a.h>b.h);
function jpHigherHas(d){const J=jpAcc(),i=JP_DS.indexOf(d);return JP_DS.slice(i+1).some(x=>J.best[x]);}
function jpFinish(G,clear){const J=jpAcc(),d=G.d,rec={cl:clear?1:0,t:Math.round(G.t*1000),h:jpM(G.best)};let note='';
 if(G.d==='h'&&clear)J.sv=null;
 if(jpHigherHas(d))note='더 높은 난이도에 기록이 있어서 이 기록은 순위에 오르지 않아요 (연습).';
 else if(rec.h>0&&jpBetter(rec,J.best[d])){J.best[d]=rec;JP_DS.slice(0,JP_DS.indexOf(d)).forEach(x=>{if(J.best[x]){delete J.best[x];jpRankDel(x);}});jpRankPut(d,rec);note='새 기록이에요!';}
 commit();JPV.res={d,rec,clear,note};jpStop();render();}
/* 순위 저장: 서버에 있는 내 기록보다 좋을 때만 올려요 · 성공해야 J.sent에 남겨서, 실패하면 다음에 다시 보내요 */
async function jpRankPut(d,r){if(typeof db==='undefined'||!db||!acc.uid)return false;const J=jpAcc(),wk=J.wk,ref=db.doc('jpweek/'+wk+'_'+d+'/s/'+acc.uid);
 try{const o=await ref.get();const cur=o.exists?o.data():null;if(cur&&!jpBetter(r,cur)){J.sent=J.sent||{};J.sent[d]={cl:cur.cl,t:cur.t,h:cur.h};return true;}
  await ref.set({uid:acc.uid,nick:acc.nick||acc.id,cl:r.cl|0,t:Math.round(r.t)|0,h:Math.round(r.h)|0,at:Date.now()});J.sent=J.sent||{};J.sent[d]={cl:r.cl,t:r.t,h:r.h};commit();jpRankLoad(d,1);return true;}
 catch(e){console.warn('jp rank',e);toast('별구름 너머 순위 저장에 실패했어요. 잠시 뒤 다시 시도할게요.');return false;}}
function jpRetry(){try{const J=jpAcc();JP_DS.forEach(d=>{const b=J.best[d];if(b&&!jpHigherHas(d)&&jpBetter(b,(J.sent||{})[d]))jpRankPut(d,b);});}catch(e){}}
async function jpRankDel(d){if(typeof db==='undefined'||!db||!acc.uid)return;try{await db.doc('jpweek/'+weekKey(now())+'_'+d+'/s/'+acc.uid).delete();}catch(e){}}
const jpSort=L=>L.filter(r=>r.uid).sort((a,b)=>(b.cl-a.cl)||(a.cl?a.t-b.t:b.h-a.h)||(a.at||0)-(b.at||0));
async function jpRankLoad(d,force,wk){wk=wk||weekKey(now());const k=wk+'_'+d;if(JPV.rank[k]&&!force)return;JPV.rank[k]={loading:1,list:[]};
 try{const q=await db.collection('jpweek/'+k+'/s').get();JPV.rank[k]={list:jpSort(q.docs.map(x=>x.data())).slice(0,30)};}catch(e){JPV.rank[k]={list:[],err:1};}if(view==='jp')render();}
const jpTime=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0');};
/* ---------- 화면 ---------- */
function jpImgTag(n,cls,fb){return '<img class="px '+(cls||'')+'" src="jp/'+n+'?'+IMG_V+'" alt="" onerror="this.outerHTML=\''+(fb||'')+'\'">';}
function vJp(){if(!jpOpen())return krClosed('별구름 너머');const J=jpAcc(),d=JPV.d,wk=weekKey(now()),free=JP_NORANK.includes(wk);
 if(JPV.res){const r=JPV.res;JPV.res=null;setTimeout(()=>jpResultModal(r),30);}
 jpRankLoad(d);if(!JPV.rt||Date.now()-JPV.rt>60000){JPV.rt=Date.now();setTimeout(jpRetry,500);}const RK=JPV.rank[wk+'_'+d]||{list:[]};
 let h='<section class="card jpcard"><div class="jphero"><div class="jplw">'+jpImgTag('ui_logo.webp','jplogo','<div class=jplogo-fb></div>')+'<h2 class="serif jptitle">별구름 너머</h2></div><p>구름을 밟고 하늘 끝 북두칠성까지 · 떨어지면 그대로 아래로!</p></div>';
 if(!rjPc())h+='<div class="jpwarn">별구름 너머는 PC(키보드)에서만 할 수 있어요. 랭킹과 별구름 보상도 PC에서만 받을 수 있어요.</div>';
 if(free)h+='<div class="jpfree">이번 주는 연습 주간이에요 · 랭킹 보상은 없고, 별구름 보상은 받을 수 있어요</div>';
 h+='<div class="jpcards">'+JP_DS.map(k=>{const b=J.best[k],P=JP_P[k];return '<button class="jpdc'+(d===k?' on':'')+'" data-jpd="'+k+'">'+jpImgTag('card_'+({e:'easy',m:'normal',h:'hard'})[k]+'.webp','jpdci','<span class=jpdci-fb></span>')+'<b>'+JP_DN[k]+'</b><small>'+P.scr+'화면 · '+(k==='h'?'기 모아 점프 · 자동 저장':'바로 점프 · 저장 없음')+'</small><i>'+(b?(b.cl?'클리어 '+jpTime(b.t):'최고 '+b.h+'m'):'기록 없음')+'</i></button>';}).join('')+'</div>';
 const MU=jpMuOf(d,wk);h+='<div class="jpmub"><b>이번 주 돌연변이 · '+JP_DN[d]+'</b>'+(MU.length?'<small>일요일 오전 6시에 바뀌어요 · 이번 주 모두 같아요 · 별구름 보상 +'+Math.round(JP_MUB*MU.length*100)+'%</small><div class="jpmul">'+jpMuChips(MU)+'</div>':'<small>'+(!JP_MUN[d]?'쉬움은 돌연변이가 없어요 · 중간 1개 · 어려움 2개':wk<JP_MU_FROM?'다음 주(일요일 오전 6시)부터 매주 무작위 돌연변이가 붙어요 · 중간 1개 · 어려움 2개 · 1개당 별구름 보상 +10%':'이번 주는 돌연변이가 없어요')+'</small>')+'</div>';
 const sv=d==='h'&&J.sv&&J.sv.wk===wk?J.sv:null;
 h+='<div class="jpgo">'+(sv?'<button class="btn teal" data-jpgo="resume">이어하기 · '+jpM(sv.y)+'m · '+jpTime(sv.t*1000)+'</button><button class="btn soft" data-jpgo="new">처음부터</button>':'<button class="btn teal" data-jpgo="new" '+(rjPc()?'':'disabled')+'>'+JP_DN[d]+' 시작</button>')+'</div>';
 h+='<div class="jpkeys">'+(d==='h'?'<b>조작</b> ←→ 걷기 · 스페이스를 꾹 눌러 힘을 모으고 떼면 점프 (뗄 때 누른 방향으로) · 공중에서는 방향을 못 바꿔요 · Esc 멈춤':'<b>조작</b> ←→ 이동 · 스페이스/↑ 점프 · 공중에서도 좌우 조절 · 발판 아래에서 뚫고 올라갈 수 있어요 · Esc 멈춤')+'</div>';
 /* 별구름 */
 h+='<div class="jpsc"><b>이번 주 별구름</b> <small>세 맵 공유 · 연 맵의 보상으로 받아요 · 일요일 오전 6시에 다시 열려요</small><div class="jpscl">'+JP_SC.map((s,i)=>{const o=J.sc[i];return '<span class="'+(o?'on':'')+'"><img class="px" src="'+(o?img(s.no):'jp/sc_idle.gif?'+IMG_V)+'" alt="" onerror="this.style.visibility=\'hidden\'"><small>'+s.n+'</small></span>';}).join('')+'</div></div>';
 /* 별조각 교환 */
 const ss=acc.inv.star_shard||0;h+='<div class="jpex">'+jpImgTag('star_shard.png','jpss','<span class=jpss-fb>✦</span>')+'<span>별조각 <b>'+ss+'</b> / '+JP_EGG+'</span><button class="btn gold sm" data-jpegg="1" '+(ss<JP_EGG?'disabled':'')+'>북두성알로 바꾸기</button></div>';
 /* 순위 */
 h+='<div class="jprk"><div class="jprkh"><b>'+JP_DN[d]+' 주간 순위</b><small>클리어 → 빠른 시간 · 클리어 못 하면 최고 높이 · 더 높은 난이도에 기록하면 아래 난이도 기록은 지워져요</small></div>'+
  (RK.loading?'<p class="muted">불러오는 중…</p>':!RK.list.length?'<p class="muted">아직 기록이 없어요.</p>':'<table class="t"><tr><th>순위</th><th>닉네임</th><th>기록</th></tr>'+RK.list.map((r,i)=>'<tr'+(r.uid===acc.uid?' class="me"':'')+'><td>'+(i+1)+'</td><td>'+esc(r.nick||'?')+'</td><td>'+(r.cl?'클리어 '+jpTime(r.t):r.h+'m')+'</td></tr>').join('')+'</table>')+
  '<details class="jprw"><summary>주간 보상 안내</summary><p>쉬움: 1위 코인 50·기운 10·별조각 1 / 2위 40·8·1 / 3위 30·6·1 / 기록만 있음(100m 이상) 15·5<br>중간(1~3위): 75·25·3 / 60·20·2 / 50·15·2<br>어려움(1~3위): 100·50·5 / 85·40·4 / 70·30·3 · 클리어하면 별조각 +1<br>기운은 무작위 1종 · 별조각 '+JP_EGG+'개 = 북두성알 1개</p></details></div></section>';
 return h;}
function jpResultModal(r){const L=document.getElementById('layer');if(!L)return;L.innerHTML='<div class="overlay" data-close="1"><div class="modal jpres" role="dialog" aria-label="결과">'+jpImgTag('ui_result.webp','jpresbg','')+(r.clear?jpImgTag('goal_fx.gif','jpgfx',''):'')+'<b class="serif" style="font-size:24px;color:#ffd36e">'+(r.clear?'북두칠성 도착!':'여기까지 올라왔어요')+'</b><p>'+JP_DN[r.d]+' · 최고 높이 <b>'+r.rec.h+'m</b>'+(r.clear?' · 시간 <b>'+jpTime(r.rec.t)+'</b>':'')+'</p>'+(r.note?'<p class="muted">'+esc(r.note)+'</p>':'')+'<button class="btn teal" data-close="1">확인</button></div></div>';}
/* ---------- 플레이 (전체 화면) ---------- */
function jpStart(mode,ok){if(!rjPc())return toast('PC에서만 할 수 있어요.');if(JPV.G||document.getElementById('jpov')||JPV.starting)return; /* 두 번 눌러 게임이 겹쳐 뜨던 문제 */const d=JPV.d,J=jpAcc();const sv=mode==='resume'&&d==='h'&&J.sv&&J.sv.wk===J.wk?J.sv:null;
 if(d==='h'&&mode==='new'&&J.sv&&!ok){confirmBox('처음부터 하기','저장된 위치를 지우고 처음부터 할까요?',()=>{jpAcc().sv=null;jpStart('new',1);});return;}
 try{document.activeElement&&document.activeElement.blur();}catch(e){}document.getElementById('layer').innerHTML='';
 JPV.G=jpNew(d,sv);const ov=document.createElement('div');ov.id='jpov';ov.innerHTML='<canvas id="jpcv"></canvas><div id="jpsp"></div><div class="jphud"><span id="jph1"></span><span id="jph2"></span><span id="jph3"></span><button class="btn soft sm" id="jpq">나가기 (Esc)</button></div><div id="jpgauge"><i></i><b></b></div><div id="jpmsg"></div>';document.body.appendChild(ov);
 ov.querySelector('#jpq').onclick=()=>jpQuit();JPV.keys={};JPV.kd=e=>jpKey(e,1);JPV.ku=e=>jpKey(e,0);addEventListener('keydown',JPV.kd);addEventListener('keyup',JPV.ku);JPV.vis=()=>{JPV.keys={};if(document.hidden&&JPV.G)JPV.G.pause=1;};JPV.blur=()=>{JPV.keys={};};document.addEventListener('visibilitychange',JPV.vis);addEventListener('blur',JPV.blur);
 JPV.lt=performance.now();JPV.raf=requestAnimationFrame(jpLoop);}
function jpKey(e,dn){if(!JPV.G)return;const k=e.key;if(dn&&(k==='Enter'||k==='Tab')){e.preventDefault();return;}const map={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',' ':'j',ArrowUp:'j',w:'j',W:'j',z:'j',Z:'j'};if(k==='Escape'&&dn){jpQuit();return;}const m=map[k];if(!m)return;e.preventDefault();JPV.keys[m]=dn;if(JPV.G)JPV.G.pause=0;}
function jpStop(){cancelAnimationFrame(JPV.raf);JPV.raf=0;removeEventListener('keydown',JPV.kd);removeEventListener('keyup',JPV.ku);removeEventListener('blur',JPV.blur);document.removeEventListener('visibilitychange',JPV.vis);document.querySelectorAll('#jpov').forEach(o=>o.remove());JPV.G=null;JPV.keys={};}
function jpQuit(){const G=JPV.G;if(!G)return;if(G.d==='h'){jpSaveRun(G);commit();}jpFinish(G,0);}
function jpLoop(ts){const G=JPV.G;if(!G)return;let dt=Math.min(.05,(ts-JPV.lt)/1000);JPV.lt=ts;if(!G.pause){let n=Math.ceil(dt/(1/120));const h=dt/n;while(n--&&JPV.G&&!G.cl)jpStep(G,h,JPV.keys);}
 if(!JPV.G)return;jpDraw(G);JPV.raf=requestAnimationFrame(jpLoop);}
function jpDraw(G){const cv=document.getElementById('jpcv');if(!cv)return;const W=innerWidth,Hh=innerHeight,dpr=Math.min(2,devicePixelRatio||1);if(cv.width!==W*dpr||cv.height!==Hh*dpr){cv.width=W*dpr;cv.height=Hh*dpr;cv.style.width=W+'px';cv.style.height=Hh+'px';}
 const x=cv.getContext('2d'),M=G.M,s=Math.min(W/JP_W,Hh/(JP_SH*.92)),ox=(W-JP_W*s)/2,vh=Hh/s;x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=false;
 let cam=G.y-vh*.42;cam=Math.max(0,Math.min(M.H-vh,cam));G.cam=cam;const sy=y=>Hh-(y-cam)*s,sx=X=>ox+X*s;
 /* 배경 (구간마다 · 교차 페이드) */
 const zf=(cam+vh/2)/M.H*10,z0=Math.max(0,Math.min(9,Math.floor(zf-.5))),z1=Math.min(9,z0+1),a=Math.max(0,Math.min(1,zf-.5-z0));
 const drawBg=(z,al)=>{x.globalAlpha=al;const im=jpI('bg'+String(z+1).padStart(2,'0')+'.webp');if(im){const r=Math.max(W/im.width,Hh/im.height),iw=im.width*r,ih=im.height*r,par=((cam/M.H)*10-z)*40;x.drawImage(im,(W-iw)/2,(Hh-ih)/2+par,iw,ih);}
  else{const g=x.createLinearGradient(0,0,0,Hh);g.addColorStop(0,JP_ZC[z][1]);g.addColorStop(1,JP_ZC[z][0]);x.fillStyle=g;x.fillRect(0,0,W,Hh);if(z>=3){x.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<60;i++){const px=(i*137.5%W),py=((i*89.3+cam*.15)%Hh);x.fillRect(px,py,1.5,1.5);}}}x.globalAlpha=1;};
 drawBg(z0,1);if(a>0&&z1!==z0)drawBg(z1,a);
 x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,ox,Hh);x.fillRect(ox+JP_W*s,0,ox,Hh);
 /* 발판 */
 const T=G.t;for(const p of M.pf){if(p.y<cam-60||p.y>cam+vh+60)continue;const q=jpPfPos(p,T),gn=jpGone(G,p,T),on=jpPfOn(p,T)&&gn<1,sh=gn>.25&&gn<1?Math.sin(T*60)*2.5*s:0;x.globalAlpha=on?(gn>0?1-gn*.5:1):.22;jpDrawPf(x,p,sx(q.x)+sh,sy(q.y),p.w*s,Math.max(p.h,18)*s);x.globalAlpha=1;}
 /* 장애물 */
 for(const o of M.obs){if(o.y<cam-80||o.y>cam+vh+80)continue;
  if(o.t==='r'){const q=jpPfPos(M.pf[o.pid],T);if(o.st){const T=jpTrim(o.st==='up'?'ob_rock.gif':'ob_rock_warn.gif');if(T){const n=Math.max(1,Math.round(o.w/(o.st==='up'?34:56))),bw=o.w/n,bh=bw*T.sh/T.sw;for(let i=0;i<n;i++)x.drawImage(T.im,T.sx,T.sy,T.sw,T.sh,sx(q.x+i*bw),sy(q.y)-bh*s+(o.st==='up'?2:bh*s*.5),bw*s,bh*s);}else{x.fillStyle=o.st==='up'?'#8a5a2a':'rgba(255,80,40,.45)';const n=Math.max(3,Math.floor(o.w/18));for(let i=0;i<n;i++){const bx=sx(q.x+i*o.w/n),bw=o.w/n*s;x.beginPath();x.moveTo(bx,sy(q.y));x.lineTo(bx+bw/2,sy(q.y)-(o.st==='up'?26:8)*s);x.lineTo(bx+bw,sy(q.y));x.fill();}}}}
  if(o.t==='b'){const bx=sx(o.x),by=sy(o.y);if(o.st!=='boom'){const im=jpI('ob_bomb.gif');const pulse=o.st==='warn'?1+.15*Math.sin(T*30):1;if(im)x.drawImage(im,bx-18*s*pulse,by-18*s*pulse,36*s*pulse,36*s*pulse);else{x.fillStyle=o.st==='warn'?'#ff5030':'#ff9a3d';x.beginPath();x.arc(bx,by,14*s*pulse,0,7);x.fill();x.strokeStyle='#5a2a10';x.lineWidth=2;x.stroke();}}
   if(o.st==='warn'){const w=jpI('ob_warn.gif');if(w)x.drawImage(w,bx-10*s,by-46*s,20*s,20*s);else{x.fillStyle='#ffd84a';x.font='bold '+Math.round(20*s)+'px sans-serif';x.textAlign='center';x.fillText('!',bx,by-26*s);}}}}
 for(const pr of G.proj){const pk=jpPj(pr),im=jpI(pk.n),px=sx(pr.x),py=sy(pr.y),sz=(pk.sz||26)*s;if(im){x.save();x.translate(px,py);if(pk.spin)x.rotate(pr.t*9);if(pr.vx>0&&!pk.spin)x.scale(-1,1);x.drawImage(im,-sz/2,-sz/2,sz,sz);x.restore();}else{const g=x.createRadialGradient(px,py,1,px,py,11*s);g.addColorStop(0,'#fff');g.addColorStop(.5,JP_EC[pr.el]||'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,11*s,0,7);x.fill();}}
 for(const m of (G.mets||[])){const X=sx(m.x);if(m.w>0){x.fillStyle='rgba(255,90,60,'+(.35+.3*Math.sin(T*25))+')';x.fillRect(X-14*s,0,28*s,Hh);x.fillStyle='#ffd84a';x.font='bold '+Math.round(22*s)+'px sans-serif';x.textAlign='center';x.fillText('!',X,28*s);}
  else{const Y=sy(m.y),g=x.createLinearGradient(X,Y-70*s,X,Y);g.addColorStop(0,'rgba(255,240,180,0)');g.addColorStop(1,'rgba(255,220,120,.9)');x.fillStyle=g;x.fillRect(X-6*s,Y-70*s,12*s,70*s);x.fillStyle='#fff6c8';x.beginPath();x.arc(X,Y,11*s,0,7);x.fill();x.strokeStyle='#ff9a3d';x.lineWidth=2;x.stroke();}}
 /* 별구름 · 골인 */
 const J=jpAcc();for(const c of M.sc){if(c.y<cam-60||c.y>cam+vh+60)continue;if(!J.sc[c.i]){const im=jpI('sc_idle.gif'),bob=Math.sin(T*2+c.i)*4;if(im)x.drawImage(im,sx(c.x)-30*s,sy(c.y)-30*s+bob,60*s,60*s);else{x.fillStyle='rgba(255,246,200,.9)';x.beginPath();x.arc(sx(c.x),sy(c.y)+bob,20*s,0,7);x.fill();x.fillStyle='#fff';x.fillText('✦',sx(c.x),sy(c.y)+bob+5);}}}
 const gl=jpI('goal.gif');if(gl)x.drawImage(gl,sx(M.goal.x)-80*s,sy(M.goal.y)-80*s,160*s,160*s);else{const gx=sx(M.goal.x),gy=sy(M.goal.y),g=x.createRadialGradient(gx,gy,4,gx,gy,70*s);g.addColorStop(0,'#fff8c0');g.addColorStop(.6,'rgba(143,224,240,.6)');g.addColorStop(1,'rgba(143,224,240,0)');x.fillStyle=g;x.beginPath();x.arc(gx,gy,70*s,0,7);x.fill();}
 /* 이펙트 */
 for(const f of G.fx){const im=jpI({jump:'fx_jump.gif',land:'fx_land.gif',bigland:'fx_bigland.gif',hit:'fx_hit.gif',boom:'ob_boom.gif',open:'sc_open.gif'}[f.k]);const sz=(f.k==='boom'?120:f.k==='open'?90:f.k==='bigland'?80:44)*s,fx=sx(f.x),fy=sy(f.y);
  if(im)x.drawImage(im,fx-sz/2,fy-sz/2,sz,sz);else{x.globalAlpha=1-f.t/.6;x.strokeStyle=f.k==='boom'?'#ff8a3d':f.k==='open'?'#ffe680':'#fff';x.lineWidth=3;x.beginPath();x.arc(fx,fy,sz/2*(.4+f.t),0,7);x.stroke();x.globalAlpha=1;}}
 /* 돌연변이 화면 효과 */
 if(G.mu.wind&&Math.abs(G.wind)>8){x.strokeStyle='rgba(255,255,255,'+Math.min(.5,Math.abs(G.wind)/160)+')';x.lineWidth=1.5;const dir=Math.sign(G.wind);for(let i=0;i<26;i++){const yy=(i*97.3)%Hh,xx=((i*211.7+T*dir*420)%(W+120)+W+120)%(W+120)-60;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-dir*40,yy);x.stroke();}}
 G.fogR=0;if(G.mu.fog){const px=sx(G.x+G.w/2),py=sy(G.y+G.h/2),R=Math.min(W,Hh)*.36;G.fogR=R*1.1;const g=x.createRadialGradient(px,py,R*.55,px,py,R*1.25);g.addColorStop(0,'rgba(14,10,30,0)');g.addColorStop(.6,'rgba(14,10,30,.75)');g.addColorStop(1,'rgba(10,6,22,.96)');x.fillStyle=g;x.fillRect(0,0,W,Hh);}
 /* GIF 스프라이트 (환수·장애물 환수·열린 별구름) */
 jpSprites(G,sx,sy,s,cam,vh);
 /* HUD */
 const set=(id,t)=>{const e=document.getElementById(id);if(e&&e.textContent!==t)e.textContent=t;};set('jph1',JP_DN[G.d]+Object.keys(G.mu||{}).map(k=>' '+JP_MU[k][2]).join('')+' · '+JP_ZN[jpZone(M,G.y)]+(G.mu&&G.mu.wind?' · 바람 '+(Math.abs(G.wind)<8?'잔잔':(G.wind<0?'←':'→').repeat(Math.abs(G.wind)>(G.d==='h'?40:58)?2:1)):''));set('jph2','높이 '+jpM(G.y)+'m · 최고 '+jpM(G.best)+'m');set('jph3','⏱ '+jpTime(G.t*1000)+(G.pause?' (멈춤)':''));
 const gg=document.getElementById('jpgauge');if(gg){gg.querySelector('i').style.height=Math.min(100,G.y/M.H*100)+'%';gg.querySelector('b').style.bottom=Math.min(100,G.best/M.H*100)+'%';if(!gg.dataset.m){gg.dataset.m=1;gg.insertAdjacentHTML('beforeend',M.sc.map(c=>'<s style="bottom:'+(c.y/M.H*100)+'%"></s>').join(''));}}
 const mg=document.getElementById('jpmsg');if(mg){if(G.msg&&(G.msg.t-=1/60)>0){if(mg.textContent!==G.msg.s)mg.textContent=G.msg.s;mg.style.opacity=1;}else mg.style.opacity=0;}
 if(G.d==='h'&&G.charge>0){const px=sx(G.x+G.w/2),py=sy(G.y);const im=jpI('fx_charge.gif');if(im)x.drawImage(im,px-30*s,py-20*s,60*s,30*s);x.fillStyle='rgba(0,0,0,.5)';x.fillRect(px-26*s,py+8*s,52*s,7*s);x.fillStyle='#ffd84a';x.fillRect(px-26*s,py+8*s,52*s*G.charge/G.P.ct,7*s);const fr=jpI('ui_charge.png');if(fr)x.drawImage(fr,px-32*s,py+4*s,64*s,15*s);}
 /* 앞쪽 장식 */
 const z=jpZone(M,cam+vh/2),fg=jpI(['fg_cloud.png','fg_branch.png','fg_branch.png','fg_lantern.png','fg_cloud.png','fg_cloud.png','fg_stardust.png','fg_stardust.png','fg_stardust.png','fg_stardust.png'][z]);if(fg){x.globalAlpha=.55;const fw=W*.42,fh=fw*fg.height/fg.width,fy=((cam*1.6)%(Hh+fh*2))-fh;x.drawImage(fg,z%2?W-fw*.8:-fw*.2,Hh-fy-fh,fw,fh);x.globalAlpha=1;}}
function jpDrawPf(x,p,X,Y,w,h){const k=JP_PF[p.z]||'a',S=p.mv?null:jpSheet(k),c=JP_PFC[p.z];
 if(p.mv){const n={h:'mv_cloud.png',v:'mv_lift.png',m:'mv_meteor.gif',f:'mv_fade.gif'}[p.mv.t],T=jpTrim(n);if(T){const ih=w*T.sh/T.sw;x.drawImage(T.im,T.sx,T.sy,T.sw,T.sh,X,Y-Math.min(ih*.1,6),w,ih);return;}}
 {const sz=w>=p.w*0+0&&p.w>=150?'l':p.w>=104?'m':'s',T=jpTrim('pf_'+k+'_'+sz+'.png');if(T){const ih=w*T.sh/T.sw;x.drawImage(T.im,T.sx,T.sy,T.sw,T.sh,X,Y-Math.min(ih*.1,6),w,ih);return;}}
 if(S){/* 3조각(왼쪽 끝·가운데·오른쪽 끝)을 비율 그대로 겹쳐 이어 붙여요 (늘이지 않고, 틈 없이) */
  const r=S.r,ph=S.y1-S.y0+1,th=h*1.7,ov=.16,pw=i=>th*(r[i][1]-r[i][0])/ph,piece=(i,dx,dw)=>x.drawImage(S.im,r[i][0],S.y0,r[i][1]-r[i][0],ph,dx,Y-th*.14,dw,th);
  let L=pw(0),R=pw(2),M=pw(1);const need=w;if(L+R>need*1.05){const f=need/(L+R)*1.06;L*=f;R*=f;}
  const midSpan=need-(L+R)*(1-ov),n=midSpan>M*.35?Math.max(1,Math.round(midSpan/(M*(1-ov)))):0,mw=n?(midSpan/(n*(1-ov)+ov)):0;
  for(let i=0;i<n;i++)piece(1,X+L*(1-ov)+i*mw*(1-ov)-mw*ov/2,mw);
  piece(0,X,L);piece(2,X+w-R,R);return;}
 const g=x.createLinearGradient(0,Y,0,Y+h);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.fillStyle=g;const r2=Math.min(h/2,10);x.beginPath();x.moveTo(X+r2,Y);x.lineTo(X+w-r2,Y);x.quadraticCurveTo(X+w,Y,X+w,Y+r2);x.lineTo(X+w,Y+h-r2);x.quadraticCurveTo(X+w,Y+h,X+w-r2,Y+h);x.lineTo(X+r2,Y+h);x.quadraticCurveTo(X,Y+h,X,Y+h-r2);x.lineTo(X,Y+r2);x.quadraticCurveTo(X,Y,X+r2,Y);x.fill();
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1.5;x.stroke();if(p.mv){x.fillStyle='rgba(255,255,255,.6)';x.fillRect(X+w/2-6,Y+h/2-1,12,2);}}
/* 투명 여백 잘라내기 (그림 크기를 발판에 정확히 맞추려고) */
const JP_TRIM={};
function jpTrim(n){if(JP_TRIM[n]!==undefined)return JP_TRIM[n];const im=jpI(n);if(!im)return null;
 try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d');x.drawImage(im,0,0);const D=x.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=0,y1=0;
  for(let j=0;j<c.height;j+=2)for(let i=0;i<c.width;i+=2)if(D[(j*c.width+i)*4+3]>30){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;}
  JP_TRIM[n]=x1>x0?{im,sx:x0,sy:y0,sw:x1-x0+2,sh:y1-y0+2}:{im,sx:0,sy:0,sw:im.width,sh:im.height};}catch(e){JP_TRIM[n]={im,sx:0,sy:0,sw:im.width,sh:im.height};}return JP_TRIM[n];}
/* GIF는 캔버스에서 움직이지 않아서 DOM 이미지로 겹쳐 그려요 */
function jpSprites(G,sx,sy,s,cam,vh){const box=document.getElementById('jpsp');if(!box)return;const want=[];const M=G.M,J=jpAcc();
 const rp=jpRep();want.push({k:'me',src:rp?img(rp.no):'h/00.gif',x:sx(G.x+G.w/2),y:sy(G.y),sz:52*s,flip:G.face<0});
 const mx=sx(G.x+G.w/2),my=sy(G.y+G.h/2),fogOut=(X,Y)=>G.fogR&&(X-mx)*(X-mx)+(Y-my)*(Y-my)>G.fogR*G.fogR;
 for(const o of M.obs){if(o.y<cam-60||o.y>cam+vh+60)continue;if(fogOut(sx(o.t==='s'?o.x+24:o.x),sy(o.y)))continue;if(o.t==='s')want.push({k:'o'+o.pid,src:img(o.no),x:sx(o.x+24),y:sy(o.y-10),sz:38*s,flip:o.side>0});else if(o.t==='r'){const q=jpPfPos(M.pf[o.pid],G.t);want.push({k:'o'+o.pid,src:img(o.no),x:sx(q.x-14),y:sy(q.y),sz:32*s,flip:false});}else want.push({k:'o'+o.pid,src:img(o.no),x:sx(o.x+(o.x<JP_W/2?-44:44)),y:sy(o.y-14),sz:36*s,flip:o.x<JP_W/2});}
 for(const c of M.sc){if(J.sc[c.i]&&c.y>cam-60&&c.y<cam+vh+60)want.push({k:'s'+c.i,src:img(JP_SC[c.i].no),x:sx(c.x),y:sy(c.y-28),sz:56*s,flip:false});}
 const have={};[...box.children].forEach(e=>{have[e.dataset.k]=e;});
 want.forEach(w=>{let e=have[w.k];if(!e){e=document.createElement('img');e.className='px';e.dataset.k=w.k;e.alt='';box.appendChild(e);}if(e.dataset.src!==w.src){e.dataset.src=w.src;e.src=w.src;}e.style.cssText='width:'+w.sz+'px;height:'+w.sz+'px;transform:translate('+(w.x-w.sz/2)+'px,'+(w.y-w.sz)+'px)'+(w.flip?' scaleX(-1)':'');delete have[w.k];});
 Object.values(have).forEach(e=>e.remove());}
/* ---------- 클릭 ---------- */
function jpClick(ds){if(ds.jpd){JPV.d=ds.jpd;render();return true;}if(ds.jpgo){jpStart(ds.jpgo);return true;}
 if(ds.jpegg){const n=acc.inv.star_shard||0;if(n<JP_EGG)return toast('별조각이 '+JP_EGG+'개 필요해요.'),true;confirmBox('북두성알 교환','별조각 '+JP_EGG+'개로 북두성알 1개를 받을까요? (가방 → 알)',()=>{if((acc.inv.star_shard||0)<JP_EGG)return;acc.inv.star_shard-=JP_EGG;acc.inv.egg_g5=(acc.inv.egg_g5||0)+1;SFX.play('fanfare');toast('북두성알을 받았어요! 가방 → 알에서 확인해 보세요.');commit();render();});return true;}
 return false;}
/* ---------- 주간 보상 정산 (운영자 접속 시) · spay/jp_<주>_<난이도> ---------- */
async function jpSettle(){if(!acc||!isAdmin()||jpSettle.run)return;jpSettle.run=1;
 try{const wk=wkPrev(weekKey(now()));if(JP_NORANK.includes(wk))return;const KS=['fire','water','wood','metal','earth','yy'];
  for(const d of JP_DS){const ref=db.doc('spay/jp_'+wk+'_'+d),o=await ref.get();if(o.exists&&o.data().state==='done')continue;
   const q=await db.collection('jpweek/'+wk+'_'+d+'/s').get(),L=jpSort(q.docs.map(x=>x.data())).filter(r=>r.cl||r.h>0),paid=(o.exists&&o.data().paid)||[],T=JP_RW[d];
   for(let i=0;i<L.length;i++){const r=L[i],rw=T[Math.min(i,T.length-1)];if(i>=T.length&&d!=='e')continue;if(d==='e'&&i>=3&&!r.cl&&r.h<JP_PART_M)continue;if(paid.includes(r.uid))continue;
    const it={},e=KS[Math.floor(Math.random()*KS.length)];if(rw[1])it[KI[e]]=rw[1];const sh=rw[2]+(d==='h'&&r.cl?1:0);if(sh)it.star_shard=sh;
    try{await db.doc('accounts/'+r.uid).pushMail(stampMail({from:'별구름 너머 주간 보상',title:'별구름 너머 '+JP_DN[d]+' 주간 '+(i<3?(i+1)+'위':'참여')+' 보상',msg:spLabel('s',wk)+' '+JP_DN[d]+' '+(i+1)+'위 ('+(r.cl?'클리어 '+jpTime(r.t):r.h+'m')+') 보상이에요.',coins:rw[0],evc:0,eggs:0,yyEggs:0,items:it,gear:[],pets:[]}));paid.push(r.uid);}catch(x){}}
   await ref.set({kind:'jp',key:wk,d,state:'done',at:Date.now(),by:acc.id,paid,top:L.slice(0,3).map(r=>({uid:r.uid,nick:r.nick,cl:r.cl,t:r.t,h:r.h}))});if(paid.length)log('별구름 너머 '+JP_DN[d]+' '+wk+' 주간 보상 '+paid.length+'명');}}
 catch(e){console.warn('jpSettle',e);}finally{jpSettle.run=0;}}
if(/[?&](test|mock)/.test(location.search))window.__JP={JPV,jpMuOf,jpGone,jpMap,jpNew,jpStep,jpStart,jpStop,jpQuit,jpFinish,jpCloud,jpAcc,jpRep,jpSort,jpBetter,JP_P,JP_SC};
(()=>{if(typeof document==='undefined')return;const im=new Image();im.onload=()=>document.documentElement.classList.add('jp-gauge');im.src='jp/ui_gauge.png';})();
if(/[?&](test|mock)/.test(location.search))window.__EV=s=>eval(s);
