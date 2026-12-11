/* ----- 별이 빛나는 밤 · 빛나는 가구 · 집 안 불 끄기 -----
   - 맑은 날 중 하루 15% (섬 시드·날짜로 정해요) · 밤 7시~새벽 4시
   - 섬 북쪽 끝 「별 보는 언덕」에 가면 카메라가 하늘을 올려다보고, 별똥별이 지나갈 때 Space로 소원 (하룻밤 10번)
   - 소원마다 섬 곳곳에 별 조각이 바로 떨어져요 (못 주우면 나갈 때 가방으로)
   - 별 조각은 오누이 상점 달님 「별빛 물건」에서 가구·벽지·치장으로 바꿔요 */
IS_FUR.push(...IS_STFUR.map(u=>Object.assign({pr:2000},u)));IS_COS.push(...IS_STCOS);Object.assign(IS_COSIMG,IS_STCOSIMG);
IS_WALLS.push('st_milky','st_small');IS_WALLN.push('은하수 벽지','잔별 벽지');IS_FLOORS.push('st_night');IS_FLOORN.push('밤하늘 바닥');
const IS_STMON=['','1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'];
const isStarKey2=i=>i===0?'star':i===1?'star_big':'star_m'+String(i-1).padStart(2,'0');
function isStarItem(k){const i=k==='star'?0:k==='star_big'?1:/^star_m(\d\d)$/.test(k)?+k.slice(6)+1:-1;if(i<0||i>13)return null;return{n:i===0?'별 조각':i===1?'큰 별 조각':IS_STMON[i-1]+' 별 조각',ic:['is_icon_star',i,14],pr:i===0?200:i===1?1000:500,cat:'star'};}
function isStarNight(){if(TEST&&/[?&]isleStar=1/.test(location.search))return true;const d=ISLE.doc;return !!d&&isWeather()==='clear'&&isHash('star'+isDay()+(d.seed||0))%100<15;}
const isStarTime=()=>{const h=isHour();return h>=19||h<4;};
const IS_STHINT={한량:'오늘 밤엔 하늘 보면서 누워 있기 딱 좋겠다~ 섬 북쪽 끝 언덕 같은 데서.',재잘:'있잖아! 오늘 밤에 별똥별 떨어질 것 같대! 북쪽 언덕에서 같이 볼래?',장사:'오늘 밤 하늘이 맑으면… 북쪽 언덕에 값진 게 떨어질지도 몰라.',다정:'오늘 밤은 별이 참 많을 것 같아. 북쪽 언덕에서 소원 빌어 봐.',
 대쪽:'오늘 밤엔 하늘이 맑다. 북쪽 언덕에 오르면 별이 잘 보이지.',풍류:'오늘 밤엔 별이 쏟아질 것 같구나. 북쪽 언덕에서 기다려 보렴.',도도:'오늘 밤 별빛은 내 머리 장식만큼 반짝일 거야. 북쪽 언덕에서 봐.',왈가닥:'오늘 밤 북쪽 언덕까지 달리기 하자! 별똥별 잡으러!'};
/* 언덕: 섬 맨 북쪽의 걸을 수 있는 땅 */
function isStarHill(G){if(G.hill)return G.hill;const ok=(x,z)=>{const t=G.ty[z*G.W+x];return t!==IST.SEA&&t!==IST.RIVER&&isWalk(G,x,z,isGroundY(G,x,z));};
 for(let z=1;z<G.D;z++){const xs=[];for(let x=1;x<G.W-1;x++)if(ok(x,z))xs.push(x);if(xs.length>=3){const x=xs[Math.floor(xs.length/2)],z2=ok(x,z+1)?z+1:z;return G.hill={x,z:z2};}}return G.hill={x:G.W/2,z:G.D/2};}
/* ---- 밤하늘 ---- */
const ST={sk:0,t:0,next:3,cur:null,tw:0};
function isStarSky(S){if(S.starPts)return;const X=IS3.T,G=S.G,h=isStarHill(G),N=1400,P=new Float32Array(N*3),C=new Float32Array(N*3),R=70,cx=h.x,cz=h.z;
 for(let i=0;i<N;i++){let az,el;if(i<900){az=(Math.random()*2-1)*1.5;el=.08+Math.pow(Math.random(),.8)*1.3;}else{const u=Math.random()*2-1;az=u*1.4;el=.55+u*.35+(Math.random()-.5)*.18;}
  P[i*3]=cx+Math.sin(az)*Math.cos(el)*R;P[i*3+1]=Math.sin(el)*R;P[i*3+2]=cz-Math.cos(az)*Math.cos(el)*R;const b=i<900?.45+Math.random()*.55:.25+Math.random()*.35,ty=Math.random();C[i*3]=b*(ty<.15?1:ty<.3?.8:1);C[i*3+1]=b*(ty<.15?.92:ty<.3?.88:1);C[i*3+2]=b*(ty<.15?.7:1);}
 const g=new X.BufferGeometry();g.setAttribute('position',new X.BufferAttribute(P,3));g.setAttribute('color',new X.BufferAttribute(C,3));
 const m=new X.Points(g,new X.PointsMaterial({size:2.8,sizeAttenuation:false,vertexColors:true,fog:false,depthWrite:false,transparent:true}));m.frustumCulled=false;m.visible=false;m.userData.base=C.slice();S.scene.add(m);S.starPts=m;
 const lg=new X.BufferGeometry().setFromPoints([new X.Vector3(),new X.Vector3()]);lg.setAttribute('color',new X.BufferAttribute(new Float32Array([1,1,1,.15,.2,.35]),3));
 const ln=new X.Line(lg,new X.LineBasicMaterial({vertexColors:true,fog:false,depthWrite:false}));ln.frustumCulled=false;ln.visible=false;S.scene.add(ln);
 const hd=new X.Points(new X.BufferGeometry().setFromPoints([new X.Vector3()]),new X.PointsMaterial({size:5,sizeAttenuation:false,color:0xfff6d8,fog:false,depthWrite:false}));hd.frustumCulled=false;hd.visible=false;S.scene.add(hd);S.shoot={ln,hd};}
function isStarDir(h,az,el,R){return new IS3.T.Vector3(h.x+Math.sin(az)*Math.cos(el)*R,Math.sin(el)*R,h.z-Math.cos(az)*Math.cos(el)*R);}
function isStarShoot(S,dt){const sh=S.shoot,h=isStarHill(S.G);if(!sh)return;
 if(!ST.cur){ST.next-=dt;if(ST.next<=0&&ST.sk>.6&&isStarNight()){const az=(Math.random()*2-1)*.7,el=.55+Math.random()*.35,dir=Math.random()<.5?-1:1;ST.cur={a:isStarDir(h,az,el,62),b:isStarDir(h,az+dir*(.35+Math.random()*.2),el-.3-Math.random()*.15,62),t:0,dur:.8+Math.random()*.4,w:0};ST.next=5+Math.random()*9;}}
 const c=ST.cur;if(!c){sh.ln.visible=sh.hd.visible=false;return;}c.t+=dt;const k=Math.min(1,c.t/c.dur),tk=Math.max(0,Math.min(1,(c.t-.3)/c.dur));
 const H=c.a.clone().lerp(c.b,k),T=c.a.clone().lerp(c.b,tk),P=sh.ln.geometry.attributes.position;P.setXYZ(0,H.x,H.y,H.z);P.setXYZ(1,T.x,T.y,T.z);P.needsUpdate=true;sh.hd.geometry.attributes.position.setXYZ(0,H.x,H.y,H.z);sh.hd.geometry.attributes.position.needsUpdate=true;
 sh.ln.visible=sh.hd.visible=c.t<c.dur+.3;if(c.t>c.dur+.5)ST.cur=null;}
/* 소원: 별똥별이 보이는 동안 Space */
function isStarKey(k){const W=IS3.W;if(k!==' '||!W||W.S!==W.out||ST.sk<.5||ISLE.panel||ISLE.ward||!isStarNight()||!isStarTime())return false;const d=ISLE.doc,day=isDay();if(!d.sw||d.sw.day!==day)d.sw={day,n:0};
 if(d.sw.n>=10){isleToast('오늘 밤 소원은 다 빌었어요. 섬에 떨어진 별 조각을 주워 보세요.');return true;}
 const c=ST.cur;if(!c||c.t>c.dur+.3){isleToast('별똥별이 지나갈 때 눌러야 해요.');return true;}if(c.w){return true;}c.w=1;d.sw.n++;ISLE.dirty=1;
 const r=Math.random(),k2=r<.05?'star_big':r<.15?'star_m'+String(new Date(now()+9*3600e3).getUTCMonth()+1).padStart(2,'0'):'star';isStarDrop(k2);isSfx(k2==='star_big'?'jingle_rare':'jingle_star',.55);
 isFx('is_fx_sparkle',W.PL.x,W.PL.z);isleToast('소원을 빌었어요! ('+d.sw.n+'/10) 섬 어딘가에 '+isItem(k2).n+'이 떨어졌어요.');return true;}
function isStarDrop(k){const G=IS3.W.out.G,OK=[IST.GRASS,IST.SAND,IST.PATH,IST.PLAZA];for(let i=0;i<80;i++){const x=1+Math.floor(Math.random()*(G.W-2)),z=1+Math.floor(Math.random()*(G.D-2));if(!OK.includes(G.ty[z*G.W+x])||!isWalk(G,x,z,isGroundY(G,x,z)))continue;
  if((ISP.drops||[]).some(o=>Math.hypot(o.x-x,o.z-z)<1))continue;isDrop(k,x,z);return;}}
function isStarHint(){const W=IS3.W;if(!W||W.S!==W.out||!isStarNight()||!isStarTime()||ST.sk<.3)return '';const d=ISLE.doc,n=d.sw&&d.sw.day===isDay()?d.sw.n:0;return n>=10?'오늘 밤 소원은 다 빌었어요 · 섬에 떨어진 별 조각을 주워요':'별똥별이 지나갈 때 Space로 소원 빌기 · '+n+'/10';}
/* ---- 빛나는 가구 · 집 안 불 끄기 ---- */
function isGlowPool(S){const X=IS3.T;if(S.glowL)return;S.glowL=[0,1,2,3].map(()=>{const l=new X.PointLight(0xffe3a0,0,3.5,2);S.scene.add(l);return l;});}
function isRoomLight(S){const W=IS3.W;S=S||(W&&W.in);if(!S||!S.lamp)return;const dk=!!ISLE.doc.dark;S.tint.set(dk?0x4a5070:0xfff5e6);S.lamp.intensity=dk?0:18;if(S.amb){S.amb.intensity=dk?.3:1.1;S.amb.color.set(dk?0x6070b0:0xfff0dc);}
 S.bills.forEach(m=>m.material&&m.material.color.copy(S.tint));const b=document.querySelector('#isleOv [data-is=lamp]');if(b)b.textContent=dk?'불 켜기':'불 끄기';}
const IS_WHITE=()=>new IS3.T.Color(1,1,1);
function isGlowTick(S,dt){const W=IS3.W,PL=W.PL,nk=S===W.in?(ISLE.doc.dark?1:0):isCosNight(S),G=(S.furs||[]).filter(e=>e.u&&e.u.gl&&e.m&&e.m.parent);
 G.forEach(e=>e.m.material.color.copy(S.tint).lerp(IS_WHITE(),nk));if(!S.glowL)return;
 const near=G.map(e=>[e,Math.hypot(e.m.position.x-PL.x,e.m.position.z-PL.z)]).filter(x=>x[1]<12).sort((a,b)=>a[1]-b[1]).slice(0,4),t=ST.t,src=[];
 S.glowL.forEach((l,i)=>{const e=near[i]&&near[i][0];if(!e||nk<=0){l.intensity=0;return;}l.position.set(e.m.position.x,e.m.position.y+.7,e.m.position.z+.35);l.intensity=nk*1.6*(1+.05*Math.sin(t*3+i*2));src.push({p:l.position,c:new IS3.T.Color(0xffe8b0),k:nk*.35,r:2.5});});S.glowSrc=src;}
/* ---- 매 프레임 ---- */
function isStarTick(dt){const W=IS3.W;if(!W||!W.S)return;const S=W.S;ST.t+=dt;isGlowTick(S,dt);
 const moon=typeof isSsMoonNight==='function'&&isSsMoonNight(),on=S===W.out&&((isStarNight()&&isStarTime())||moon);let want=0;if(on){isStarSky(S);const h=isStarHill(S.G),PL=W.PL;want=Math.hypot(PL.x-h.x,PL.z-h.z)<3.5&&!ISLE.panel&&!ISLE.ward&&!ISP.talk?1:0;}
 ST.sk+=(want-ST.sk)*Math.min(1,dt*1.6);if(ST.sk<.002)ST.sk=0;W.skyK=ST.sk;
 if(S.starPts){S.starPts.visible=ST.sk>.02;if(S.starPts.visible){ST.tw-=dt;if(ST.tw<=0){ST.tw=.15;const C=S.starPts.geometry.attributes.color,B=S.starPts.userData.base;for(let j=0;j<40;j++){const i=Math.floor(Math.random()*900),f=.4+Math.random()*.6;C.array[i*3]=B[i*3]*f;C.array[i*3+1]=B[i*3+1]*f;C.array[i*3+2]=B[i*3+2]*f;}C.needsUpdate=true;}}isStarShoot(S,dt);}if(S===W.out&&(moon||S.moonM))isSsMoon(S,moon&&ST.sk>.02);}
/* ---- 달님 「별빛 물건」 ---- */
function isStarCost(x){const c={};if(x.mo){c['star_m'+String(x.mo).padStart(2,'0')]=3;c.star=2;}else{c.star=x.sp;if(x.big)c.star_big=x.big;}return c;}
function isStarList(){return[...IS_STFUR.map(u=>({t:'u',k:u.k,n:u.n,x:u,gl:u.gl,ic:isIcon('u_'+u.k,32)})),...IS_STWF.map(w=>({t:w.f.startsWith('is_wall')?'w':'g',k:w.f.replace(/^is_(wall|floor)_/,''),n:w.n,x:w,gl:w.gl,ic:isIcon((w.f.startsWith('is_wall')?'w_':'g_')+w.f.replace(/^is_(wall|floor)_/,''),32)})),
 ...IS_STCOS.map(c=>({t:'o',k:c.k,n:c.n,x:c,gl:!!c.lt,ic:'<canvas width="32" height="32" data-ck="'+c.k+'" style="width:32px;height:32px;image-rendering:pixelated"></canvas>'}))];}
function isStarShopH(){const d=ISLE.doc,pk=d.pk||{},have=k=>pk[k]||0,mon=Object.keys(pk).filter(k=>/^star_m\d\d$/.test(k)&&pk[k]>0);
 let h=isNpcLine('is_npc_moon_face','달님','별이 빛나는 밤에 주운 별 조각을 가져오면, 별빛을 담은 물건으로 바꿔 드려요. ✦ 표시는 밤에 빛나요.');
 h+='<p class="muted">가진 별 조각: 별 조각 '+have('star')+' · 큰 별 조각 '+have('star_big')+(mon.length?' · '+mon.map(k=>isItem(k).n+' '+pk[k]).join(' · '):'')+'</p><div class="rows">';
 isStarList().forEach(o=>{const c=isStarCost(o.x),ok=Object.keys(c).every(k=>have(k)>=c[k]),own=o.t==='o'&&isOwnCos(o.k);
  h+='<div class="rw">'+o.ic+'<span class="nm2">'+esc(o.n)+(o.gl?' ✦':'')+'</span><span>'+Object.keys(c).map(k=>isItem(k).n+' '+c[k]).join(' · ')+'</span>'+(own?'<span class="muted">가지고 있어요</span>':'<button class="ib" data-p="sbuy" data-t="'+o.t+'" data-k="'+o.k+'"'+(ok?'':' disabled')+'>바꾸기</button>')+'</div>';});
 return h+'</div>';}
function isStarBuy(ds){const o=isStarList().find(q=>q.t===ds.t&&q.k===ds.k);if(!o)return;const c=isStarCost(o.x),pk=ISLE.doc.pk||{};if(!Object.keys(c).every(k=>(pk[k]||0)>=c[k]))return isleToast('별 조각이 모자라요.');
 if(o.t==='o'&&isOwnCos(o.k))return;Object.keys(c).forEach(k=>isBag(k,-c[k]));if(o.t==='o')isCosGive(o.k);else{isBag(o.t+'_'+o.k,1);isleToast('「'+o.n+'」을(를) 받았어요! 가방에 넣었어요.');}isleSave(true);}
