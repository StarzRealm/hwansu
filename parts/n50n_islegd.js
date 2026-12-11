/* ----- 공덕 교환소 (관청 산신령) · 특별 염색약(1회용) · 세시 아이템 등록 -----
   - 공덕으로 특별 가구·치장·염색약을 바꿔요
   - 염색약은 1회용: 옷장에서 쓰면 1개가 없어지고, 다른 옷 색으로 바꾸면 사라져요(다시 쓰려면 또 사야 해요)
   - 야광 염색은 밤에도 옷감이 빛나요(옷감만 덧그려서 조명 영향 없이) */
IS_FUR.push(...IS_SSFUR.map(u=>Object.assign({pr:2000},u)));IS_COS.push(...IS_GDCOS);Object.assign(IS_COSIMG,IS_GDCOSIMG);
function isSesiItem(k){const r=IS_SSITEM.find(x=>x[0]===k);return r&&{n:r[1],ic:['is_icon_sesi'+(r[2]+1),r[3],12],pr:100,cat:'sesi'};}
/* 염색약: t 종류(neon 야광 · pastel 파스텔 · mix 혼합), c 색(혼합은 위→아래), gd 공덕 */
const IS_DYE=[['neon_pink','야광 분홍','neon',['#ff4fb0'],300],['neon_lime','야광 연두','neon',['#a8ff3e'],300],['neon_sky','야광 하늘','neon',['#3ee0ff'],300],['neon_yel','야광 노랑','neon',['#ffe83a'],300],['neon_vio','야광 보라','neon',['#b04bff'],300],['neon_org','야광 주황','neon',['#ff8a2a'],300],
 ['ps_pink','파스텔 분홍','pastel',['#f7c6d9'],150],['ps_mint','민트','pastel',['#bfeadb'],150],['ps_lav','라벤더','pastel',['#d7c8f0'],150],['ps_sky','파스텔 하늘','pastel',['#c6defa'],150],['ps_lemon','레몬','pastel',['#f6eeb0'],150],['ps_apricot','살구','pastel',['#f9d2b4'],150],
 ['mx_sunset','노을빛 혼합','mix',['#ffa03c','#8a4fd0'],250],['mx_sea','바다빛 혼합','mix',['#8fe0ff','#1e3f9a'],250],['mx_cherry','벚꽃빛 혼합','mix',['#fff4f8','#f28ab0'],250],['mx_forest','숲빛 혼합','mix',['#c8f070','#2e7a40'],250],['mx_night','밤하늘 혼합','mix',['#4a50b0','#10122e'],250],
 ['mx_rainbow','무지개 색동','band',['#e04848','#f0a030','#f0e040','#60c060','#4890e0','#8a58c8'],400]].map(([k,n,t,c,gd])=>({k,n,t,c,gd}));
const isDye=cc=>cc>=12?IS_DYE[cc-12]:null;
const isHex=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255);
/* isRecolor가 옷감 색을 정할 때 부르는 함수: 픽셀 높이 비율 y(0 위~1 아래) → [r,g,b] */
function isDyeColor(cc,y){const D=isDye(cc);if(!D)return null;if(D.t==='mix'){const a=isHex(D.c[0]),b=isHex(D.c[1]);return a.map((v,i)=>v+(b[i]-v)*y);}if(D.t==='band')return isHex(D.c[Math.min(D.c.length-1,Math.floor(y*D.c.length))]);return isHex(D.c[0]);}
/* ---- 야광: 옷감만 그린 판을 캐릭터 위에 덧그려요 ---- */
const DYE3={m:null,S:null,t:0};
function isDyeTick(dt){const W=IS3.W,PL=W&&W.PL;if(!PL||!PL.m)return;const S=W.S,gm=PL.glowMap;DYE3.t+=dt;
 if(!gm){if(DYE3.m){DYE3.S&&DYE3.S.scene.remove(DYE3.m);DYE3.m=null;}return;}const X=IS3.T;
 if(!DYE3.m||DYE3.S!==S){if(DYE3.m&&DYE3.S)DYE3.S.scene.remove(DYE3.m);DYE3.m=new X.Mesh(PL.m.geometry,new X.MeshBasicMaterial({alphaTest:.5,side:X.DoubleSide,transparent:true,depthWrite:false}));S.scene.add(DYE3.m);DYE3.S=S;}
 const map=gm.get(PL.m.material.map);DYE3.m.visible=!!map&&PL.m.visible!==false;if(!map)return;if(DYE3.m.material.map!==map){DYE3.m.material.map=map;DYE3.m.material.needsUpdate=true;}
 DYE3.m.position.copy(PL.m.position);DYE3.m.quaternion.copy(PL.m.quaternion);DYE3.m.scale.copy(PL.m.scale);DYE3.m.translateZ(.01);
 const nk=typeof isCosNight==='function'?isCosNight(S):0,p=.82+.18*Math.sin(DYE3.t*2.2);DYE3.m.material.opacity=.35+.65*Math.max(nk,.25);DYE3.m.material.color.setScalar(p);}
/* ---- 공덕 교환소 ---- */
function isGdList(){return[...IS_SSFUR.filter(u=>u.src==='공덕').map(u=>({t:'u',k:u.k,n:u.n,gd:u.gd,gl:u.gl,ic:isIcon('u_'+u.k,32)})),
 ...IS_GDCOS.map(c=>({t:'o',k:c.k,n:c.n,gd:c.gd,gl:!!c.lt,ic:'<canvas width="32" height="32" data-ck="'+c.k+'" style="width:32px;height:32px;image-rendering:pixelated"></canvas>'})),
 ...IS_DYE.map(y=>({t:'y',k:y.k,n:y.n+' 염색약',gd:y.gd,gl:y.t==='neon',ic:'<i class="ico" style="width:32px;height:32px;border-radius:50%;border:2px solid #6b4a2b;background:'+(y.c.length>1?'linear-gradient('+y.c.join(',')+')':y.c[0])+(y.t==='neon'?';box-shadow:0 0 6px '+y.c[0]:'')+'"></i>'}))];}
function isGdH(){const d=ISLE.doc,dy=d.dye||{};let h=isNpcLine('is_npc_sansin_face','산신령','쌓은 공덕은 이렇게 쓰는 걸세. 귀한 물건이니 잘 고르게나. 염색약은 한 번 쓰면 없어진다네.');
 if(d.loanM>0)h+='<p class="muted">움막값 공덕이 '+d.loanM.toLocaleString()+' 남아 있어요. 다 갚아야 교환소를 쓸 수 있어요.</p>';
 h+='<p class="muted">가진 공덕 '+(d.merit||0).toLocaleString()+' · ✦ 표시는 밤에 빛나요</p><div class="rows">';
 isGdList().forEach(o=>{const own=o.t==='o'&&isOwnCos(o.k),ok=(d.merit||0)>=o.gd&&!(d.loanM>0);
  h+='<div class="rw">'+o.ic+'<span class="nm2">'+esc(o.n)+(o.gl?' ✦':'')+(o.t==='y'&&dy[o.k]?' <small>(가짐 '+dy[o.k]+')</small>':'')+'</span><span>공덕 '+o.gd.toLocaleString()+'</span>'+(own?'<span class="muted">가지고 있어요</span>':'<button class="ib" data-p="gbuy" data-t="'+o.t+'" data-k="'+o.k+'"'+(ok?'':' disabled')+'>바꾸기</button>')+'</div>';});
 return h+'</div><p class="muted">염색약은 옷장 「특별 염색」에서 써요. 다른 색으로 바꾸면 효과가 사라져요.</p>';}
function isGdBuy(ds){const d=ISLE.doc,o=isGdList().find(q=>q.t===ds.t&&q.k===ds.k);if(!o||d.loanM>0)return;if((d.merit||0)<o.gd)return isleToast('공덕이 모자라요.');if(o.t==='o'&&isOwnCos(o.k))return;
 d.merit-=o.gd;if(o.t==='o')isCosGive(o.k);else if(o.t==='y'){d.dye=Object.assign({},d.dye||{});d.dye[o.k]=(d.dye[o.k]||0)+1;isleToast('「'+o.n+'」을(를) 받았어요. 옷장에서 쓸 수 있어요.');}else{isBag('u_'+o.k,1);isleToast('「'+o.n+'」을(를) 받았어요! 가방에 넣었어요.');}
 ISLE.dirty=1;isSfx('sfx_coins');isleSave(true);isleHud();}
/* 옷장: 특별 염색 줄 */
function isDyeWardH(cur){const d=ISLE.doc,dy=d.dye||{},L=IS_DYE.map((y,i)=>[y,i]).filter(([y,i])=>dy[y.k]>0||d.cc===12+i);if(!L.length)return '<small>특별 염색 · 관청 공덕 교환소에서 염색약을 바꿀 수 있어요</small>';
 return '<small>특별 염색 (1회용)'+(isDye(cur.cc)?' · '+isDye(cur.cc).n:'')+'</small><div class="sws">'+L.map(([y,i])=>'<button class="sw'+(cur.cc===12+i?' on':'')+'" data-w="cc" data-i="'+(12+i)+'" title="'+y.n+(d.cc===12+i?' (입는 중)':' · '+(dy[y.k]||0)+'개')+'" style="background:'+(y.c.length>1?'linear-gradient('+y.c.join(',')+')':y.c[0])+(y.t==='neon'?';box-shadow:0 0 6px '+y.c[0]:'')+'"></button>').join('')+'</div>';}
/* 옷장 「이대로 입기」: 새 특별 염색을 고르면 1개 써요 */
function isDyeUse(d,cur){if(cur.cc>=12&&cur.cc!==d.cc){const y=isDye(cur.cc);if(!y||!((d.dye||{})[y.k]>0))return false;d.dye=Object.assign({},d.dye);d.dye[y.k]--;if(!d.dye[y.k])delete d.dye[y.k];isleToast('「'+y.n+'」 염색약을 썼어요.');}return true;}
