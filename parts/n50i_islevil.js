/* ----- 주민 대사 고르기 · 물어보기 · 하루 일과 · 주민끼리 수다 ----- */
/* 받침에 맞는 조사 */
function isJ(v,j){const c=v.charCodeAt(v.length-1),b=c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28>0;
 return({가:b?'이':'가',는:b?'은':'는',을:b?'을':'를',를:b?'을':'를',랑:b?'이랑':'랑',이랑:b?'이랑':'랑',와:b?'과':'와',과:b?'과':'와',라:b?'이라':'라',이라:b?'이라':'라',구나:b?'이구나':'구나',이구나:b?'이구나':'구나',이:b?'이':''})[j]||j;}
function isFill(s,ctx){for(const k in ctx){const v=ctx[k];if(!v)continue;s=s.replace(new RegExp('\\{'+k+'\\}(이구나|구나|이라|이랑|이(?=[군다니야])|가|는|을|를|랑|와|과|라)?','g'),(m,j)=>v+(j?isJ(v,j):''));}return s;}
function isTalkCtx(v,n){const d=ISLE.doc,eq=d.ceq||{},L=isLook(d),others=(d.res||[]).filter(id=>id!==v.id),c=isCos(eq.h)||isCos(eq.hd)||isCos(eq.b)||isCos(eq.fc),o=IS_OUTFIT.find(x=>x[0]===L.o);
 if(!v.nbN||v.nbD!==isDay()){v.nbD=isDay();v.nbN=others.length?isRes(others[Math.floor(Math.random()*others.length)]).nm:'';}
 return{나:acc.nick||acc.id||'이웃',섬:isleName(),이웃:v.nbN,치장:c&&c.n,옷:L.o!=='base'&&o?o[1]:'',선물:n.lg||''};}
const IS_RECENT=[];
function isTalkLine(v,n,first){const d=ISLE.doc,T=IS_TK[v.r.p]||IS_TK.다정,hz=Math.floor((n.f||0)/20),tier=hz>=7?'t2':hz>=3?'t1':'t0',hr=isHour(),tm=hr>=6&&hr<11?'am':hr>=11&&hr<17?'day':hr>=17&&hr<21?'eve':'night',wx=isWeather(),cnt=isDD().cnt||{},ctx=isTalkCtx(v,n),C=[];
 const add=(a,w)=>{a=(a||[]).filter(Boolean);if(a.length&&w>0)C.push([a,w]);};
 add(T[tier],first?2.5:.4);add(T[tm],1);add((T.wx||{})[wx],2);add([T.se[isSeason()]],.6);
 add(Object.keys(T.act||{}).filter(k=>cnt[k]>0).map(k=>T.act[k][0]),1.6);
 if(ctx.치장)add(T.wear,1.2);if(ctx.옷)add(T.wearO,.6);if(ctx.이웃)add(T.nb,.9);if(n.lg)add(T.gift,.7);
 add([T.star[(d.star||1)>=3?0:1]],.4);add(T.free,1.2);if(typeof isStarNight==='function'&&hr>=17&&hr<21&&isStarNight())add([IS_STHINT[v.r.p]],3);
 const qa=n.qa||{};add(Object.keys(qa).map(i=>{const q=T.q[i];return q&&q[1][qa[i]]&&q[1][qa[i]][2];}),1);
 let s='';for(let k=0;k<8;k++){const tot=C.reduce((a,c)=>a+c[1],0);let r=Math.random()*tot,arr=C[0][0];for(const c of C){r-=c[1];if(r<=0){arr=c[0];break;}}s=arr[Math.floor(Math.random()*arr.length)];if(!IS_RECENT.includes(v.id+s))break;}
 IS_RECENT.push(v.id+s);if(IS_RECENT.length>12)IS_RECENT.shift();
 s=isFill(s,ctx);const cp=IS_CP[v.r.nm];if(cp&&Math.random()<.3)s=s.replace(/[.!?~…]*$/,', '+cp+'!');return s;}
/* 물어보기: 하트 2칸부터 · 주민마다 하루 1번 · 25% */
function isTalkQ(v,n){const T=IS_TK[v.r.p]||IS_TK.다정,day=isDay(),qa=n.qa||{};if(Math.floor((n.f||0)/20)<2||n.qd===day||Math.random()>=.25)return false;
 const L=T.q.map((q,i)=>i).filter(i=>qa[i]==null);if(!L.length)return false;const i=L[Math.floor(Math.random()*L.length)],q=T.q[i];n.qd=day;ISLE.dirty=1;v.emoN=7;
 isleTalkSay(v.r,isFill(q[0],isTalkCtx(v,n)),n,q[1].map((a,j)=>'<button class="ib" data-tq="'+i+'_'+j+'">'+esc(a[0])+'</button>').join(' '));return true;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#isleOv [data-tq]');if(!b||!ISP.talk)return;const v=ISP.talk,d=ISLE.doc,n=(d.npc=d.npc||{})[v.id];if(!n)return;
 const [i,j]=b.dataset.tq.split('_').map(Number),T=IS_TK[v.r.p]||IS_TK.다정,a=T.q[i]&&T.q[i][1][j];if(!a)return;n.qa=Object.assign({},n.qa||{},{[i]:j});n.f=Math.min(200,(n.f||0)+1);ISLE.dirty=1;v.emoN=9;v.emoT2=2.4;isleTalkSay(v.r,isFill(a[1],isTalkCtx(v,n)),n);});
/* ----- 하루 일과: 시간마다 가는 곳 ----- */
function isSpotNear(G,x,z){for(let r=0;r<6;r++)for(let k=0;k<12;k++){const a=k/12*Math.PI*2,px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(isWalk(G,px,pz,isGroundY(G,px,pz)))return[px,pz];}return null;}
function isSpots(){const W=IS3.W,G=W&&W.out&&W.out.G;if(!G)return{};if(ISP.spotG===G)return ISP.spots;const S={},T=IST,d=ISLE.doc,bl=k=>G.blds.find(b=>b.k===k);
 S.plaza=isSpotNear(G,G.plaza.cx,G.plaza.cz);for(const k of ['shop','office','museum','tailor']){const b=bl(k);if(b)S[k]=isSpotNear(G,b.x,b.z+2);}
 const br=G.bridges&&G.bridges[0];if(br)S.river=isSpotNear(G,br.xb+1.5,br.z+.5);
 const sand=[];for(let z=0;z<G.D;z+=2)for(let x=0;x<G.W;x+=2)if(G.ty[z*G.W+x]===T.SAND)sand.push([x,z]);if(sand.length){const s=sand[isHash('beach'+d.seed)%sand.length];S.beach=isSpotNear(G,s[0],s[1]);}
 if(G.pier)S.pier=isSpotNear(G,G.pier.x,G.pier.z0-1.5);ISP.spotG=G;ISP.spots=S;return S;}
/* 야행성 주민 (부엉이·고슴도치·삵): 새벽 5시~낮 1시에 자고, 밤에 돌아다녀요 */
const IS_NOCT={부엉이:1,고슴도치:1,삵:1},isNoct=v=>!!(v&&v.r&&IS_NOCT[v.r.sp]);
const IS_ROUT_N=[[13,18,'home'],[18,22,'plaza'],[22,24,'beach'],[0,5,'river']];
function isVilSleep(v){const h=isHour();return isNoct(v)?(h>=5&&h<13):(h>=23||h<6);}
function isVilBase(v){const now=performance.now(),hr=isHour(),R=isNoct(v)?IS_ROUT_N:(IS_ROUT[v.r.p]||[]),sl=R.find(r=>hr>=r[0]&&hr<r[1]),slot=sl?sl.join():'home';
 /* 막혀서 못 가면 그 자리 둘레를 돌아다녀요 (다음 일과까지) */if(v.bLock===slot&&v.base)return v.base;v.bLock=null;
 if(v.base&&now-(v.bT||0)<15000&&v.bSlot===slot)return v.base;v.bT=now;v.bSlot=slot;const d=ISLE.doc,k=sl?sl[2]:'home',S=isSpots();
 let p=null;const open={shop:(d.shopSt|0)>=2,museum:(d.mus|0)>=1,tailor:(d.tl|0)>=1};
 if(k==='nb'){const o=ISP.vil.filter(x=>x!==v&&!x.camp);if(o.length)p=o[isHash(v.id+isDay())%o.length].home;}
 else if(k!=='home'&&open[k]!==false)p=S[k];if(!p&&k!=='home'&&S.plaza&&k!=='nb')p=S.plaza;
 if(!p||v.camp)p=v.home;else{const h=isHash(v.id);p=[p[0]+((h%7)-3)*.5,p[1]+(((h>>3)%5)-2)*.5];}
 v.base=p;return p;}
/* 비 오는 날 집에 있는 성격은 숨어요 */
const isVilAway=v=>!v.camp&&!isNoct(v)&&IS_RAINHOME[v.r.p]&&['rain','snow'].includes(isWeather())&&isHash(v.id+isDay())%2===0;
/* 멀리 있을 때(안 보일 때)만 순간 이동 */
function isVilWarp(v,B,PL){const far=(a,b,c,dd)=>Math.hypot(a-c,b-dd);if(far(v.x,v.z,B[0],B[1])>7&&far(PL.x,PL.z,v.x,v.z)>14&&far(PL.x,PL.z,B[0],B[1])>14){const G=IS3.W.out.G;if(isWalk(G,B[0],B[1],isGroundY(G,B[0],B[1]))){v.x=B[0];v.z=B[1];v.y=isGroundY(G,v.x,v.z);v.tx=null;}}}
/* ----- 주민끼리 수다 (말풍선) ----- */
function isVchatTick(dt){const W=IS3.W,PL=W.PL;ISP.vcT=(ISP.vcT||0)-dt;const C=ISP.vc;
 if(C){C.t-=dt;const a=C.a,b=C.b;a.wait=b.wait=Math.max(a.wait,1);W.face(a,b.x-a.x,b.z-a.z);W.face(b,a.x-b.x,a.z-b.z);
  if(C.t<=0){C.i++;C.t=2.8;if(C.i>=C.L.length||ISP.talk===a||ISP.talk===b||a.sleep||b.sleep){isVbub(a,'');isVbub(b,'');ISP.vc=null;ISP.vcT=10+Math.random()*10;return;}const [who,s]=C.L[C.i];isVbub(who===0?a:b,s);isVbub(who===0?b:a,'');}
  isVbubPos(a);isVbubPos(b);return;}
 if(ISP.vcT>0)return;ISP.vcT=4;const V=ISP.vil.filter(v=>v.m&&!v.sleep&&ISP.talk!==v&&!(v.emoT2>0));
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){const a=V[i],b=V[j];if(Math.hypot(a.x-b.x,a.z-b.z)<2.4&&Math.hypot(PL.x-a.x,PL.z-a.z)<16&&Math.random()<.5){
  const TA=IS_TK[a.r.p]||IS_TK.다정,TB=IS_TK[b.r.p]||IS_TK.다정,pk=L=>L[Math.floor(Math.random()*L.length)];a.tx=b.tx=null;
  ISP.vc={a,b,i:-1,t:0,L:[[0,pk(TA.chat)],[1,pk(TB.re)],[1,pk(TB.chat)],[0,pk(TA.re)]].slice(0,Math.random()<.5?2:4)};return;}}}
function isVbub(v,s){const ov=document.getElementById('isleOv');if(!ov)return;if(!v.vb){v.vb=document.createElement('div');v.vb.className='ui vb';ov.appendChild(v.vb);}v.vb.textContent=s;v.vb.hidden=!s;}
function isVbubPos(v){const W=IS3.W;if(!v.vb||v.vb.hidden||!W.cam)return;const X=IS3.T,p=new X.Vector3(v.x,v.y+2.5,v.z).project(W.cam),cv=document.querySelector('#isleOv canvas.cv');if(!cv)return;
 const w=cv.clientWidth,h=cv.clientHeight;v.vb.style.left=((p.x+1)/2*w)+'px';v.vb.style.top=((1-p.y)/2*h)+'px';v.vb.style.display=p.z>1?'none':'';}
function isVbubClear(){(ISP.vil||[]).forEach(v=>{if(v.vb){v.vb.remove();v.vb=null;}});ISP.vc=null;}
