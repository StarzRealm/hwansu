/* ----- 섬살이 창: 관청(산신령) · 오누이 상점 · 거북 박물관 · 가방 · 꾸미기 · 선물 ----- */
function isPanel(title,body,on){{const o=document.querySelector('#isleOv .pan');if(o)o.remove();}const ov=document.getElementById('isleOv');if(!ov)return;const m=document.createElement('div');m.className='ui modal pan';
 m.innerHTML='<div class="ph"><b>'+title+'</b><button class="ib" data-p="close">닫기</button></div><div class="pb">'+body+'</div>';ov.appendChild(m);ISLE.panel=1;
 m.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;if(b.dataset.p==='close')return isPanelClose();on&&on(b.dataset.p,b.dataset,b);};return m;}
function isPanelClose(){const m=document.querySelector('#isleOv .pan');if(m)m.remove();ISLE.panel=0;if(ISLE.bgmOver&&ISLE.bgmOver!=='campsite')isleBgmSet(null);const c=document.querySelector('#isleOv canvas.cv');if(c)c.focus();}
const isTabs=(T,cur,key)=>'<div class="tabs">'+T.map(([k,n])=>'<button class="ib'+(k===cur?' on':'')+'" data-p="'+key+'" data-k="'+k+'">'+n+'</button>').join('')+'</div>';
const isNpcLine=(img,nm,tx)=>'<div class="npc"><img src="'+isImg(img)+'" alt=""><div><span class="nm">'+nm+'</span><p>'+tx+'</p></div></div>';
function isBuilding(k){if(k==='house'){const W=IS3.W,n=IS_HOUSE[ISLE.doc.hs|0][3];return W.go('in',n%2?(n+1)/2:(n+1)/2,n);}const BG={office:'office',shop:ISLE.doc.shopSt>=2?'shop':null,museum:'museum',tailor:'tailor'}[k];if(BG)setTimeout(()=>isleBgmSet(BG),0);
 if(k==='office'){isTut('office');return isOffice('house');}if(k==='shop')return ISLE.doc.shopSt>=2?isShop('sell'):isShopGate();if(k==='museum')return isMuseum('give');if(k==='tailor')return isTailor();if(k==='pier')return isPier();if(k==='camp')return isleToast(ISLE.doc.cv?'캠핑장에 손님이 머물고 있어요. 말을 걸어 보세요.':'캠핑장이에요. 가끔 손님이 찾아와요.');}
/* ----- 관청 ----- */
function isRating(){const d=ISLE.doc,W=IS3.W,G=W.out.G,furs=W.out.furs||[];
 const TR=ISP.ents.filter(e=>e.t==='tree');let dev=30+(d.hs>=1?10:0)+30+(d.shop2?15:0)+(d.mus>=2?40:d.mus?10:0)+(d.hs|0)*15+G.bridges.length*10+d.res.length*15;const uniq=new Set();furs.forEach(f=>{dev+=Math.min(5,f.u.w*f.u.d);if(!uniq.has(f.k)){uniq.add(f.k);dev+=1;}});
 const trees=Math.round(TR.filter(e=>e.grown).length+TR.filter(e=>e.sap).length*.5),flowers=G.objs.filter(o=>o.t==='flower').length,Z={};TR.forEach(t=>{Z[Math.floor(t.x/8)+','+Math.floor(t.z/8)]=1;});
 const weeds=G.picks.filter(p=>p.k==='weed').length-(d.wgot||[]).length;let scene=Math.min(150,trees)+Math.min(100,flowers)+Object.keys(Z).length*2+(d.farm||[]).length;scene+=Math.min(60,Math.floor((d.path||[]).length/3));scene-=Math.max(0,weeds);
 const REQ=[[2,120,260,2],[3,260,360,6],[4,560,470,8],[5,900,600,10]];let star=1;for(const [s,a,b,r] of REQ)if(dev>=a&&scene>=b&&d.res.length>=r&&(s<5||(d.ex|0)>=2))star=s;
 if(star>=3&&!d.tidy){d.tidy=1;ISLE.dirty=1;setTimeout(()=>isleToast('★3 달성! 산신령이 「섬 다듬기」 도구를 주었어요. 8번으로 길을 깔아요.'),400);}
 if(star>=5&&!d.gold){d.gold=1;ISLE.dirty=1;setTimeout(()=>isleToast('★5 달성! 산신령이 금 도구를 주었어요.'),400);}
 return{dev,scene,weeds,star,REQ};}
/* 팔기 목록 (관청은 상점이 열리기 전까지 대신 사 줘요) */
function isSellRows(){const d=ISLE.doc,L=Object.keys(d.pk).filter(k=>isItem(k)&&isItem(k).pr>0&&d.pk[k]>0);
 return '<div class="rows">'+(L.length?L.map(k=>{const it=isItem(k);return '<div class="rw">'+isIcon(k,32)+'<span class="nm2">'+esc(it.n)+' ×'+d.pk[k]+'</span><span>'+isPun(it.pr)+'</span><button class="ib" data-p="sell" data-k="'+k+'" data-n="1">1개</button><button class="ib" data-p="sell" data-k="'+k+'" data-n="'+d.pk[k]+'">전부</button></div>';}).join('')+'<div class="rw"><span></span><button class="ib on" data-p="sellall">물고기·재료·과일·작물 모두 팔기</button></div>':'<p class="muted">팔 물건이 없어요.</p>')+'</div>';}
function isSellAct(p,ds){const d=ISLE.doc;const sell=(k,n)=>{const it=isItem(k);n=Math.min(n,d.pk[k]||0);if(!n||!it)return 0;const v=it.pr*n;isBag(k,-n);d.pun=(d.pun||0)+v;d.sales=(d.sales||0)+v;return n;};
 if(p==='sell'){const n=sell(ds.k,+ds.n);if(n){isTask('sell',n);isleToast(isItem(ds.k).n+' '+n+'개를 팔았어요.');if(typeof SFX!=='undefined')SFX.play('ok');}return true;}
 if(p==='sellall'){let n=0;Object.keys(d.pk).forEach(k=>{const it=isItem(k);if(it&&['fish','mat','fruit','crop','shell'].includes(it.cat)&&k!=='bait')n+=sell(k,d.pk[k]);});if(n){isTask('sell',n);isleToast(n+'개를 팔았어요.');}return true;}return false;}
/* 섬 확장 공사: 1차는 본 게임 중심부 5단계, 2차는 6단계부터 · 1차 1만 냥 + 목재 3종 각 100·돌 100 / 2차 2만 냥 + 목재 3종 각 200·철광석 100·금광석 5 */
const IS_EXP=[[1000000,{wood:100,soft:100,hard:100,stone:100}],[2000000,{wood:200,soft:200,hard:200,iron:100,gold:5}]];
const isHas=need=>Object.entries(need).every(([k,n])=>(ISLE.doc.pk[k]||0)>=n);
const isNeedTxt=need=>Object.entries(need).map(([k,n])=>isItem(k).n+' '+(ISLE.doc.pk[k]||0)+'/'+n).join(' · ');
function isOffice(tab){const d=ISLE.doc,dd=isDD(),c=isCfg(),H=IS_HOUSE[d.hs|0],nx=IS_HOUSE[(d.hs|0)+1];
 const T=[['house','집·빚'],['coin','환전']].concat(d.shopSt>=2?[]:[['sell','팔기']],[['work','부탁·공사'],['task','오늘의 할 일'],['star','섬 평가'],['res','주민'],['ss','세시 행사'],['gd','공덕 교환소']]);let h=isTabs(T,tab,'tab');const SS='is_npc_sansin_face';
 if(tab==='ss')h+=isSsH();
 if(tab==='gd'){h+=isGdH();setTimeout(()=>document.querySelectorAll('#isleOv canvas[data-ck]').forEach(isCosIcon),0);}
 if(tab==='house'){h+=isNpcLine(SS,'산신령',d.loanM>0?'허허, 볏짚 움막값 공덕이 '+d.loanM.toLocaleString()+' 남았네. 오늘의 할 일을 하면 공덕이 쌓인다네.':d.loan>0?'증축 빚이 '+isPun(d.loan)+' 남았네. 천천히 갚게나.':d.build?'공사 중이라네. 내일이면 끝나지.':nx?'지금 집은 '+H[0]+'이라네. '+nx[0]+'(으)로 늘려 보겠나?':'더 늘릴 데가 없는 훌륭한 집이로구먼!');
  h+='<div class="rows">';if(d.loanM>0)h+='<div class="rw"><span>공덕 '+(d.merit||0).toLocaleString()+' 가짐</span><button class="ib" data-p="payM">공덕으로 갚기</button></div>';
  else if(d.loan>0)h+='<div class="rw"><span>엽전 '+isPun(d.pun)+' 가짐</span><button class="ib" data-p="pay">엽전으로 갚기</button></div>';
  else if(!d.build&&nx)h+='<div class="rw"><span>'+nx[0]+' · 빚 '+isPun(nx[1])+' (이자 없음, 다음 날 완성)</span><button class="ib" data-p="up">증축 신청</button></div>';h+='</div>';}
 if(tab==='coin'){const left=Math.max(0,c.cap-(dd.coin||0)),can=Math.min(left,Math.floor((d.pun||0)/c.rate));h+=isNpcLine(SS,'산신령','엽전 '+isPun(c.rate)+'을 환수코인 1개로 바꿔 주지. 하루에 '+c.cap+'개까지라네.');
  h+='<div class="rows"><div class="rw"><span>오늘 바꾼 코인 '+(dd.coin||0)+' / '+c.cap+' · 가진 엽전 '+isPun(d.pun)+'</span></div><div class="rw">'+[1,5,10,can].filter((v,i,a)=>v>0&&v<=can&&a.indexOf(v)===i).map(n=>'<button class="ib" data-p="ex" data-n="'+n+'">'+n+'코인</button>').join('')+(can?'':'<span class="muted">바꿀 수 있는 엽전이 없어요.</span>')+'</div></div>';}
 if(tab==='sell'){h+=isNpcLine(SS,'산신령','오누이 상점이 문을 열기 전까지는 내가 대신 사 주지. 값은 상점과 같다네.')+isSellRows();}
 if(tab==='work'){const fish=Object.keys(d.pk).filter(k=>k.startsWith('f_')).reduce((a,k)=>a+d.pk[k],0);
  h+=isNpcLine(SS,'산신령','섬을 꾸리는 데 필요한 부탁과 큰 공사를 여기서 맡는다네.')+'<div class="rows">';
  h+='<div class="rw"><span><b>오누이 상점</b> · '+(d.shopSt>=2?'문을 열었어요':d.shopSt===1?'내일 문을 열어요':'상점 자리(광장 왼쪽)에 목재 3종·철광석을 30개씩 건네면 열려요')+'</span></div>';
  h+='<div class="rw"><span><b>거북 박물관</b> · '+(d.mus>=2?'문을 열었어요':d.mus===1?'천막에서 물고기 15종을 기증하면 박물관을 지어요 ('+String(d.dex||'').split(',').filter(Boolean).length+'/15)':d.musT?'내일 거북 할아버지가 와요':'물고기 5마리를 주면 거북 할아버지를 불러 주지 (가방 '+fish+'마리)')+'</span>'+(!d.mus&&!d.musT?'<button class="ib" data-p="mus5">5마리 건네기</button>':'')+'</div>';
  h+='<div class="rw"><span><b>선녀 옷가게</b> · '+(d.tl>=2?'문을 열었어요':d.tl===1?'노점에서 서로 다른 날 2번 사면 가게를 내요 ('+(d.tlBuy||[]).length+'/2)':'오누이 상점이 열린 다음 날부터 선녀 노점이 와요')+'</span></div>';
  h+='<div class="rw"><span><b>캠핑장</b> · '+(d.camp?'있어요'+(d.cv?' · 지금 '+esc(isRes(d.cv.id).nm)+' 머무는 중':''):d.res.length<3?'주민이 3명이 되면 지을 수 있어요':'공사비 300냥, 다음 날 완성')+'</span>'+(!d.camp&&d.res.length>=3&&!d.build?'<button class="ib" data-p="camp">공사 신청</button>':'')+'</div>';
  const okB=d.hs>=1;h+='<div class="rw"><span><b>다리 놓기</b> · '+(okB?'강 폭 1~5칸 · 최대 8개 (지금 '+(d.bb||[]).filter(q=>q[0]==="b").length+'개)':'관청이 건물이 되면(첫 증축 뒤) 할 수 있어요')+'</span></div>'+(okB?Object.entries(IS_BRIDGE).map(([k,[n,p]])=>'<div class="rw"><span>'+n+' · '+isPun(p)+'</span><button class="ib" data-p="bb" data-kind="b" data-k="'+k+'">자리 고르기</button></div>').join(''):'');
  h+='<div class="rw"><span><b>비탈 놓기</b> · '+(okB?'절벽 한 칸 높이 · 최대 8개 (지금 '+(d.bb||[]).filter(q=>q[0]==="s").length+'개)':'관청이 건물이 되면 할 수 있어요')+'</span></div>'+(okB?Object.entries(IS_SLOPE).map(([k,[n,p]])=>'<div class="rw"><span>'+n+' · '+isPun(p)+'</span><button class="ib" data-p="bb" data-kind="s" data-k="'+k+'">자리 고르기</button></div>').join(''):'');
  h+=(d.bb||[]).filter(q=>!q.split(',')[8]).map((q,i)=>{const f=q.split(','),T=(f[0]==='b'?IS_BRIDGE:IS_SLOPE)[f[1]];return '<div class="rw"><span>'+T[0]+' ('+f[2]+','+f[3]+')'+(f[7]>=isDay()?' · 공사 중':'')+'</span><button class="ib" data-p="rm" data-i="'+i+'">철거 (100냥)</button></div>';}).join('');
  const needLv=(d.ex|0)===0?5:6,ok6=TEST||centerLv()>=needLv,E=IS_EXP[d.ex|0];h+='<div class="rw"><span><b>섬 확장 공사</b> · 지금 '+[80,88,96][d.ex|0]+'×'+[64,72,80][d.ex|0]+(E?' → '+[88,96][d.ex|0]+'×'+[72,80][d.ex|0]+'<br><small>'+(ok6?isPun(E[0])+' · '+isNeedTxt(E[1]):'본 게임 마을 중심부 '+needLv+'단계부터 할 수 있어요')+'</small>':' · 최대 크기예요')+'</span>'+(E&&ok6&&!d.build?'<button class="ib" data-p="exp">공사 신청</button>':'')+'</div></div>';}
 if(tab==='task'){h+=isNpcLine(SS,'산신령','오늘의 할 일을 다 하면 공덕이 쌓인다네. 공덕은 움막값을 갚는 데 쓰지.');h+='<div class="rows">'+isTasks().map(t=>{const n=Math.min(dd.cnt[t[0]]||0,t[2]),ok=dd.done.includes(t[0]);return '<div class="rw'+(ok?' ok':'')+'"><span>'+(ok?'✔ ':'')+t[1]+' '+n+'/'+t[2]+'</span><span>공덕 '+t[3]+'</span></div>';}).join('')+'<div class="rw"><span>가진 공덕</span><b>'+(d.merit||0).toLocaleString()+'</b></div></div>';}
 if(tab==='star'){const R=isRating();d.star=R.star;h+=isNpcLine(SS,'산신령','이 섬은 지금 별 '+R.star+'개라네. '+(R.weeds>20?'잡초가 많이 보이는구먼. ':'')+'나무와 꽃을 고르게 심고, 시설과 가구를 늘려 보게.');
  h+='<div class="stars">'+'★'.repeat(R.star)+'<span>'+'★'.repeat(5-R.star)+'</span></div><div class="rows"><div class="rw"><span>발전 점수</span><b>'+R.dev+'</b></div><div class="rw"><span>경관 점수</span><b>'+R.scene+'</b></div><div class="rw"><span>남은 잡초</span><b>'+R.weeds+'</b></div>'+
   R.REQ.map(([s,a,b,r])=>'<div class="rw'+(R.star>=s?' ok':'')+'"><span>★'+s+' · 발전 '+a+' · 경관 '+b+' · 주민 '+r+'명'+(s===5?' · 섬 확장 2차':'')+'</span><span>'+(R.star>=s?'달성':'')+'</span></div>').join('')+'</div>';}
 if(tab==='res'){const cap=isleResN(),price=10000*(1+(d.plots||0));h+=isNpcLine(SS,'산신령','지금 섬에는 '+d.res.length+'명이 살고 있네. 중심부 단계에 따라 '+cap+'명까지 살 수 있지.');
  h+='<div class="rows">'+d.res.map(id=>{const r=isRes(id),n=(d.npc||{})[id]||{f:0};return '<div class="rw"><span><img class="fc" src="'+isImg('is_vil_'+id+'_face')+'" alt="">'+esc(r.nm)+' · '+r.sp+' · '+r.p+(typeof IS_NOCT!=='undefined'&&IS_NOCT[r.sp]?' · 🌙야행성':'')+' · 생일 '+isBday(id).m+'/'+isBday(id).d+'</span><span class="hearts">'+isHearts(n.f)+'</span></div>';}).join('')+
   (d.mv?'<div class="rw"><span>새 집터에 내일 주민이 이사 와요.</span></div>':d.res.length<cap?'<div class="rw"><span>집터 사기 · '+isPun(price)+'</span><button class="ib" data-p="plot">사기</button></div>':'<div class="rw"><span class="muted">빈 자리가 없어요. 본 게임 중심부를 올리면 늘어나요.</span></div>')+'</div>';}
 isPanel('관청 · '+(d.hs>=1?'산신령 관청':'산신령 천막'),h,(p,ds)=>{
  if(p==='tab')return isOffice(ds.k);if(isSellAct(p,ds))return isOffice('sell');if(p==='gbuy'){isGdBuy(ds);return isOffice('gd');}if(p==='ssdo'||p==='ssnpc'){isSsDo(p,ds);return isOffice('ss');}
  if(p==='payM'){const n=Math.min(d.merit||0,d.loanM);if(!n)return isleToast('공덕이 없어요. 오늘의 할 일을 해 보세요.');d.merit-=n;d.loanM-=n;ISLE.dirty=1;isleHud();isleToast(d.loanM?'공덕 '+n+'을 갚았어요.':'움막값을 다 갚았어요! 이제 집을 늘릴 수 있어요.');return isOffice('house');}
  if(p==='pay'){const n=Math.min(d.pun||0,d.loan);if(!n)return isleToast('엽전이 없어요.');d.pun-=n;d.loan-=n;ISLE.dirty=1;isleHud();isleToast(isPun(n)+'을 갚았어요.');return isOffice('house');}
  if(p==='up'){if(d.loan>0||d.loanM>0||d.build||!nx)return;d.loan=nx[1];d.build={k:'house',day:isDay()};ISLE.dirty=1;isleSave(true);isleToast(nx[0]+' 공사를 시작했어요. 내일 완성돼요.');return isOffice('house');}
  if(p==='ex'){const n=+ds.n,left=c.cap-(dd.coin||0);if(!(n>0)||n>left||d.pun<n*c.rate)return;d.pun-=n*c.rate;dd.coin=(dd.coin||0)+n;isleHud();isCoin(n,'관청 환전');return isOffice('coin');}
  if(p==='camp'){if(d.camp||d.build||d.res.length<3)return;if((d.pun||0)<30000)return isleToast('엽전이 모자라요. 300냥 필요해요.');d.pun-=30000;isleHud();d.build={k:'camp',day:isDay()};ISLE.dirty=1;isleSave(true);isleToast('캠핑장 공사를 시작했어요. 내일 완성돼요.');return isOffice('work');}
  if(p==='bb')return isBuildStart(ds.kind,ds.k);
  if(p==='rm'){const L=(d.bb||[]).filter(q=>!q.split(',')[8]),q=L[+ds.i];if(!q)return;if((d.pun||0)<10000)return isleToast('엽전이 모자라요.');d.pun-=10000;d.bb=d.bb.map(x=>x===q?x+','+isDay():x);ISLE.dirty=1;isleSave(true);isleHud();isleToast('철거를 맡겼어요. 내일 사라져요.');return isOffice('work');}
  if(p==='mus5'){const F=Object.keys(d.pk).filter(k=>k.startsWith('f_')).sort((a,b)=>isItem(a).pr-isItem(b).pr);let n=F.reduce((a,k)=>a+d.pk[k],0);if(n<5)return isleToast('물고기가 '+n+'마리뿐이에요. 5마리를 모아 와 주세요.');
   let left=5;for(const k of F){const t=Math.min(left,d.pk[k]);isBag(k,-t);left-=t;if(!left)break;}d.musT=isDay();ISLE.dirty=1;isleSave(true);isleToast('물고기 5마리를 건넸어요. 내일 거북 할아버지가 와요!');return isOffice('work');}
  if(p==='exp'){const E=IS_EXP[d.ex|0];if(!E||d.build||!(TEST||centerLv()>=((d.ex|0)===0?5:6)))return;if((d.pun||0)<E[0])return isleToast('엽전이 모자라요.');if(!isHas(E[1]))return isleToast('재료가 모자라요.');d.pun-=E[0];Object.entries(E[1]).forEach(([k,n])=>isBag(k,-n));d.build={k:'ex',day:isDay()};ISLE.dirty=1;isleSave(true);isleToast('섬 확장 공사를 시작했어요. 내일 섬이 넓어져요!');return isOffice('work');}
  if(p==='plot'){const price=10000*(1+(d.plots||0));if(d.mv||d.res.length>=isleResN())return;if((d.pun||0)<price)return isleToast('엽전이 모자라요.');d.pun-=price;d.plots=(d.plots||0)+1;d.mv=isDay();ISLE.dirty=1;isleSave(true);isleHud();isleToast('집터를 샀어요. 내일 새 주민이 이사 와요!');return isOffice('res');}});}
const isHearts=f=>{const n=Math.floor((f||0)/20);return '<span class="hf">'+'♥'.repeat(n)+'</span><span class="he">'+'♥'.repeat(10-n)+'</span>';};
/* ----- 오누이 상점 ----- */
function isShopStock(){const dd=isDD(),r=isRng(isHash('shop'+dd.day+(ISLE.doc.seed||0))),m=isMonth(),L=[];
 IS_CROP.filter(c=>isMonthIn(c.mo,m)).forEach(c=>L.push(['s_'+c.k,c.seed]));
 const TS=['zelkova','pine','bamboo','willow'];for(let i=0;i<2;i++){const a=TS.splice(Math.floor(r()*TS.length),1)[0];L.push(['sap_'+a,IS_TREEN[a][2]]);}
 const FU=IS_FUR.filter(u=>!u.sp),CO=IS_COS.filter(c=>c.src==='옷가게');for(let i=0;i<3;i++){if(r()<.35&&CO.length){const c=CO.splice(Math.floor(r()*CO.length),1)[0];L.push(['o_'+c.k,c.pr]);}else{const u=FU.splice(Math.floor(r()*FU.length),1)[0];L.push(['u_'+u.k,u.pr]);}}
 L.push(['w_'+IS_WALLS[Math.floor(r()*10)],2000],['g_'+IS_FLOORS[Math.floor(r()*10)],2000]);return L;}
/* 상점 열기 전: 상점 자리에 목재 3종·철광석 30개씩 */
const IS_SHOPNEED={wood:30,soft:30,hard:30,iron:30};
function isShopGate(){isTut('shop');const d=ISLE.doc;let h=isNpcLine('is_npc_sun_face','해님',d.shopSt===1?'고마워! 내일 아침이면 가게 문을 열 수 있어.':'우리 남매가 여기서 가게를 열고 싶은데, 가게를 지을 재료가 모자라. 목재·부드러운 목재·단단한 목재·철광석을 30개씩 구해 줄 수 있을까?');
 if(d.shopSt!==1)h+='<div class="rows"><div class="rw"><span>'+isNeedTxt(IS_SHOPNEED)+'</span>'+(isHas(IS_SHOPNEED)?'<button class="ib" data-p="give">건네기</button>':'')+'</div><p class="muted">목재는 도끼(2번)로 나무를 베고, 철광석은 곡괭이(3번)로 바위를 쳐서 얻어요. 그동안 물건은 관청에서 팔 수 있어요.</p></div>';
 isPanel('오누이 상점 자리',h,p=>{if(p!=='give'||d.shopSt||!isHas(IS_SHOPNEED))return;Object.entries(IS_SHOPNEED).forEach(([k,n])=>isBag(k,-n));d.shopSt=1;d.shopDay=isDay();ISLE.dirty=1;isleSave(true);isleToast('재료를 건넸어요. 내일 오누이 상점이 문을 열어요!');isShopGate();});}
function isShop(tab){const d=ISLE.doc,dd=isDD();let h=isTabs([['sell','팔기'],['buy','사기'],['star','별빛 물건']],tab,'tab');
 if(tab==='star')h+=isStarShopH();
 if(tab==='sell')h+=isNpcLine('is_npc_sun_face','해님','뭐든 가져와! 값은 내가 잘 쳐줄게. 엽전 '+isPun(d.pun)+' 가지고 있구나.')+isSellRows();
 if(tab==='buy'){h+=isNpcLine('is_npc_moon_face','달님','오늘 들어온 물건이에요. 묘목·가구·치장은 날마다 바뀌고, 씨앗은 지금 계절에 심을 수 있는 것만 있어요.');h+='<div class="rows">'+isShopStock().map(([k,pr])=>{if(k.startsWith('o_')){const c=isCos(k.slice(2));return '<div class="rw"><canvas width="32" height="32" data-ck="'+c.k+'" style="width:32px;height:32px;image-rendering:pixelated"></canvas><span class="nm2">'+esc(c.n)+' <small>(치장)</small></span><span>'+isPun(pr)+'</span>'+(isOwnCos(c.k)?'<span class="muted">가지고 있어요</span>':'<button class="ib" data-p="cbuy" data-k="'+c.k+'">사기</button>')+'</div>';}const it=isItem(k);return '<div class="rw">'+isIcon(k,32)+'<span class="nm2">'+esc(it.n)+(d.pk[k]?' <small>(가방 '+d.pk[k]+')</small>':'')+'</span><span>'+isPun(pr)+'</span><button class="ib" data-p="buy" data-k="'+k+'" data-pr="'+pr+'">사기</button>'+(k.startsWith('s_')?'<button class="ib" data-p="buy" data-k="'+k+'" data-pr="'+pr+'" data-n="10">10개</button>':'')+'</div>';}).join('')+'</div>';
  if(!d.shop2&&!d.build){const days=d.since?isDaysBetween(d.since,dd.day):0;h+='<div class="rows"><div class="rw"><span>상점 넓히기: 문 연 지 '+days+'/30일 · 거래 '+isPun(d.sales||0)+'/2,000냥 · 선녀 노점 '+(d.tl?'옴':'아직')+'</span>'+(days>=30&&(d.sales||0)>=200000&&d.tl?'<button class="ib" data-p="grow">넓히기</button>':'')+'</div></div>';}}
 isPanel('오누이 상점'+(d.shop2?' (넓힌 가게)':''),h,(p,ds)=>{if(p==='tab')return isShop(ds.k);if(isSellAct(p,ds))return isShop('sell');
  if(p==='sbuy'){isStarBuy(ds);return isShop('star');}
  if(p==='cbuy'){const c=isCos(ds.k);if(!c||isOwnCos(c.k))return;if((d.pun||0)<c.pr)return isleToast('엽전이 모자라요.');d.pun-=c.pr;d.sales=(d.sales||0)+c.pr;isCosGive(c.k);isleSave(true);isleHud();return isShop('buy');}
  if(p==='buy'){const n=+(ds.n||1),pr=+ds.pr*n;if((d.pun||0)<pr)return isleToast('엽전이 모자라요.');d.pun-=pr;d.sales=(d.sales||0)+pr;isBag(ds.k,n);isleToast(isItem(ds.k).n+(n>1?' '+n+'개':'')+'을(를) 샀어요.');if(ds.k.startsWith('s_')&&!ISP.seed)ISP.seed=ds.k.slice(2);return isShop('buy');}
  if(p==='grow'){d.build={k:'shop',day:isDay()};ISLE.dirty=1;isleToast('상점을 넓히는 공사를 시작했어요. 내일 완성돼요.');return isShop('buy');}});document.querySelectorAll('#isleOv canvas[data-ck]').forEach(isCosIcon);}
/* ----- 선녀 옷가게: 하루 3벌 · 값은 옷마다 20·40·80냥 ----- */
const IS_OUTPR={nobi:2000,farmer:2000,fisher:2000,jumo:2000,hunter:2000,doryeong:4000,seonbi:4000,assi:4000,pojol:4000,bobusang:4000,hwawon:4000,uiwon:4000,winter:4000,musa:8000,gungnyeo:8000,namsadang:8000,mudang:8000,eosa:8000,seolbim:8000};
function isTailorStock(){const r=isRng(isHash('tailor'+isDay()+(ISLE.doc.seed||0))),L=IS_OUTFIT.filter(([k])=>k!=='base').slice(),out=[];for(let i=0;i<3;i++)out.push(L.splice(Math.floor(r()*L.length),1)[0]);return out;}
function isTailor(){const d=ISLE.doc,stall=d.tl<2;let h=isNpcLine('is_npc_seonnyeo_face','선녀',stall?'하늘 옷감으로 지은 옷을 조금 가져왔어요. 마음에 드는 게 있으면 데려가 주세요.':'어서 오세요. 오늘은 이 세 벌을 지어 두었어요.');
 h+='<div class="rows">'+isTailorStock().map(([k,n])=>'<div class="rw"><canvas width="48" height="64" data-ot="'+k+'" style="width:36px;height:48px;image-rendering:pixelated"></canvas><span class="nm2">'+n+'</span><span>'+isPun(IS_OUTPR[k])+'</span>'+(isOwnOutfit(k)?'<span class="muted">가지고 있어요</span>':'<button class="ib" data-p="buy" data-k="'+k+'">사기</button>')+'</div>').join('')+'</div><p class="muted">옷은 날마다 3벌씩 바뀌어요. 산 옷은 옷장에서 머리색·옷 색을 골라 입어요.</p>';
 const m=isPanel(stall?'선녀 노점':'선녀 옷가게',h,(p,ds)=>{if(p!=='buy')return;const pr=IS_OUTPR[ds.k];if(isOwnOutfit(ds.k))return;if((d.pun||0)<pr)return isleToast('엽전이 모자라요.');d.pun-=pr;d.own=(d.own||['base']).concat([ds.k]);
  const day=isDay();d.tlBuy=d.tlBuy||[];if(!d.tlBuy.includes(day))d.tlBuy.push(day);if(d.tl===1&&d.tlBuy.length>=2&&!d.build){d.build={k:'tailor',day};isleToast('선녀가 섬에 가게를 내기로 했어요! 내일 문을 열어요.');}else isleToast('옷을 샀어요. 옷장에서 갈아입을 수 있어요.');ISLE.dirty=1;isleSave(true);isleHud();isTailor();});
 const L=isLook(d);if(m)m.querySelectorAll('canvas[data-ot]').forEach(async cv=>{try{const im=await isImgEl('is_pl_'+L.g+'_'+cv.dataset.ot+'_walk');const g=cv.getContext('2d');g.drawImage(isRecolor(im,L.hc,L.cc,0,0,96,128),0,0,48,64);}catch(e){}});}
/* ----- 하늘 길 (선계로 가는 구름 부두) ----- */
function isPier(){isPanel('하늘 길',isNpcLine('is_npc_sansin_face','산신령','이 부두 끝에서 구름 길이 선계로 이어진다네. 운영자가 길을 열어 주는 날에는 여기서 다른 이웃의 섬에 놀러 갈 수 있게 될 걸세. 그날을 기다리게나.')+'<p class="muted">부두 둘레 바다에서는 부두에만 사는 물고기(우럭·문어·볼락·쥐치·오징어·붕장어)도 낚여요.</p>');}
/* ----- 거북 박물관 ----- */
const IS_MUSRW=[20,30,40,50];
function isMuseum(tab){const d=ISLE.doc,dex=String(d.dex||'').split(',').filter(Boolean),cdex=String(d.cdex||'').split(',');
 /* 15종이 모이면 이틀 공사 (다른 공사 중이면 끝난 뒤에) */if(d.mus===1&&dex.length>=15&&!d.build){d.build={k:'museum',day:dayKey(now()+864e5)};ISLE.dirty=1;setTimeout(()=>isleToast('물고기 15종이 모였어요! 이틀 뒤 박물관이 문을 열어요.'),300);}let h=isTabs([['give','기증하기'],['book','물고기 도감']],tab,'tab');
 if(tab==='give'){const L=Object.keys(d.pk).filter(k=>k.startsWith('f_')&&!dex.includes(k.slice(2)));h+=isNpcLine('is_npc_turtle_face','거북 할아버지',d.mus>=2?'어서 오게. 기증해 준 물고기들이 잘 지내고 있다네. 지금까지 '+dex.length+'종이야.':(d.build&&d.build.k==='museum'?'박물관을 짓는 중이라네. 조금만 기다리게.':'물고기를 15종 기증해 주면 박물관을 지을 수 있다네. 지금 '+dex.length+'종이로구먼.'));
  h+='<div class="rows">'+(L.length?L.map(k=>'<div class="rw">'+isIcon(k,32)+'<span class="nm2">'+esc(isItem(k).n)+'</span><button class="ib" data-p="give" data-k="'+k+'">기증</button></div>').join(''):'<p class="muted">아직 기증하지 않은 물고기가 가방에 없어요.</p>')+'</div>';
  /* 도감 보상: 20·30·40·50종 → 우리 섬 특산 과일을 뺀 4가지 과일나무 묘목을 하나씩 골라 2그루 */const got=d.musRw||[],gotF=d.musFr||[],FR=['persimmon','pear','apple','cherry','plum'].filter(k=>k!==(IS3.G&&IS3.G.fruit)&&!gotF.includes(k));
  h+='<div class="rows"><div class="rw"><b>도감 보상</b><span class="muted">20·30·40·50종마다 다른 섬 과일나무 묘목 2그루 · 4종을 하나씩 골라요</span></div>'+IS_MUSRW.map(m=>'<div class="rw'+(got.includes(m)?' ok':'')+'"><span>기증 '+m+'종</span>'+(got.includes(m)?'<span>받음</span>':dex.length>=m?FR.map(k=>'<button class="ib" data-p="rw" data-m="'+m+'" data-k="'+k+'">'+IS_TREEN[k][0]+'</button>').join(''):'<span class="muted">'+dex.length+'/'+m+'</span>')+'</div>').join('')+'</div>';}
 if(tab==='book')h+='<div class="dex">'+IS_FISH.map(f=>'<div class="dx'+(dex.includes(f.k)?' on':cdex.includes(f.k)?' half':'')+'" title="'+esc(f.n)+'"><img src="'+isImg('is_fish_'+f.k)+'" alt=""><small>'+(dex.includes(f.k)||cdex.includes(f.k)?esc(f.n):'?')+'</small></div>').join('')+'</div><p class="muted">기증 '+dex.length+' / 60종 · 흐린 그림은 낚았지만 아직 기증하지 않은 물고기예요.</p>';
 isPanel(d.mus>=2?'거북 할아버지 박물관':'거북 할아버지 천막',h,(p,ds)=>{if(p==='tab')return isMuseum(ds.k);
  if(p==='rw'){const m=+ds.m;d.musRw=d.musRw||[];d.musFr=d.musFr||[];if(d.musFr.includes(ds.k)||ds.k===IS3.G.fruit||d.musRw.includes(m)||String(d.dex||'').split(',').filter(Boolean).length<m)return;d.musRw.push(m);d.musFr.push(ds.k);isBag('sap_'+ds.k,2);ISLE.dirty=1;isleSave(true);isleToast(IS_TREEN[ds.k][0]+' 묘목 2그루를 받았어요! 가방에서 심어요.');return isMuseum('give');}
  if(p==='give'){if(!(d.pk[ds.k]>0))return;isBag(ds.k,-1);d.dex=(d.dex?d.dex+',':'')+ds.k.slice(2);isTask('donate');isleToast(isItem(ds.k).n+'을(를) 기증했어요. 고맙네!');
   ISLE.dirty=1;return isMuseum('give');}});}
/* ----- 가방 (I) ----- */
function isBagPanel(){const d=ISLE.doc,W=IS3.W,K=Object.keys(d.pk).filter(k=>isItem(k)&&d.pk[k]>0);
 const h='<div class="bag">'+(K.length?K.map(k=>'<button class="bi" data-p="it" data-k="'+k+'" title="'+esc(isItem(k).n)+'">'+isIcon(k,40)+'<i>'+d.pk[k]+'</i></button>').join(''):'<p class="muted">가방이 비어 있어요.</p>')+'</div><div class="bagd muted">아이템을 누르면 쓸 수 있는 것을 알려 줘요. 엽전 '+isPun(d.pun)+' · 공덕 '+(d.merit||0).toLocaleString()+'</div>';
 isPanel('가방',h,(p,ds)=>{if(p!=='it'&&p!=='use')return;const k=ds.k,it=isItem(k),box=document.querySelector('#isleOv .bagd');
  if(p==='it'){let a='';if(it.cat==='fur')a='<button class="ib" data-p="use" data-k="'+k+'">놓기</button>';if(it.cat==='wall'||it.cat==='floor')a='<button class="ib" data-p="use" data-k="'+k+'">'+(W.S===W.in?'붙이기':'집 안에서 쓸 수 있어요')+'</button>';if(it.cat==='seed')a='<button class="ib" data-p="use" data-k="'+k+'">손에 들기</button>';if(it.cat==='sap')a='<button class="ib" data-p="use" data-k="'+k+'">심기</button>';
   box.innerHTML='<b>'+esc(it.n)+'</b> ×'+d.pk[k]+' · 팔 때 '+isPun(it.pr)+' '+a+(k==='bait'?' · 물가에서 B를 누르면 던져요':'');return;}
  if(it.cat==='fur'){isPanelClose();return isGhostStart(k.slice(2));}
  if(it.cat==='sap'){isPanelClose();ISP.pmode={k:k.slice(4)};return isleToast('심을 곳 앞에 서서 Space를 누르세요. 앞 칸에 표시가 나와요.');}
  if(it.cat==='seed'){ISP.seed=k.slice(2);ISP.tool=6;isleHud();isPanelClose();return;}
  if((it.cat==='wall'||it.cat==='floor')&&W.S===W.in){const f=it.cat==='wall'?'wall':'floor',old=d[f]||(f==='wall'?'hanji':'jangpan');isBag(k,-1);isBag((f==='wall'?'w_':'g_')+old,1);d[f]=k.slice(2);ISLE.dirty=1;isPanelClose();
   const PL=W.PL,px=PL.x,pz=PL.z;W.rebuildIn().then(()=>W.go('in',px,pz));}});}
/* ----- 꾸미기 (F) ----- */
function isDecorPanel(){const d=ISLE.doc,W=IS3.W,inside=W.S===W.in,K=Object.keys(d.pk).filter(k=>k.startsWith('u_')&&d.pk[k]>0&&isItem(k));
 const h='<p class="muted">'+(inside?'집 안':'섬')+'에 놓을 가구를 골라요. 앞 칸에 미리 보이고, Space 놓기 · R 돌리기 · X 집어넣기예요.'+(inside?' 벽걸이는 뒷벽 바로 앞 칸에서 걸어요.':'')+'</p><div class="bag">'+(K.length?K.map(k=>'<button class="bi" data-p="pick" data-k="'+k+'" title="'+esc(isItem(k).n)+'">'+isIcon(k,40)+'<i>'+d.pk[k]+'</i></button>').join(''):'<p class="muted">가구가 없어요. 오누이 상점에서 사거나 나무를 흔들어 보세요.</p>')+'</div>';
 isPanel('꾸미기',h,(p,ds)=>{if(p==='pick'){isPanelClose();isGhostStart(ds.k.slice(2));}});}
/* ----- 선물 (대화 중 G) ----- */
function isGiftPanel(v){const d=ISLE.doc,K=Object.keys(d.pk).filter(k=>{const it=isItem(k);return it&&d.pk[k]>0&&['fruit','crop','fish','shell','mat','fur'].includes(it.cat);});
 isPanel(esc(v.r.nm)+'에게 선물하기','<div class="bag">'+(K.length?K.map(k=>'<button class="bi" data-p="give" data-k="'+k+'" title="'+esc(isItem(k).n)+'">'+isIcon(k,40)+'<i>'+d.pk[k]+'</i></button>').join(''):'<p class="muted">줄 만한 물건이 없어요.</p>')+'</div>',(p,ds)=>{if(p!=='give')return;
  const n=(d.npc=d.npc||{})[v.id]||(d.npc[v.id]={f:0,lt:'',gd:''}),dd=isDD(),it=isItem(ds.k);isPanelClose();
  if(n.gd===dd.day){isleTalkSay(v.r,'오늘은 벌써 선물을 받았는걸. 마음만 받을게!');return;}
  if(ds.k==='weed'){isBag('weed',-1);n.f=Math.max(0,n.f-2);n.gd=dd.day;ISLE.dirty=1;v.emoN=4;v.emoT2=2.4;return isleTalkSay(v.r,'잡초…? 이건 좀 서운한걸.',n);}
  const like=(IS_LIKE[v.r.p]||[]).includes(it.cat),bd=isBdayToday(v.id),add=bd?10:like?5:it.pr>=1000?3:it.pr>=300?2:1;isBag(ds.k,-1);n.f=Math.min(200,n.f+add);n.gd=dd.day;n.lg=it.n;ISLE.dirty=1;v.emoN=like?9:1;v.emoT2=2.4;
  isleTalkSay(v.r,bd?'생일 선물이야?! '+it.n+'… 정말 고마워. 평생 기억할게!':like?'우와, '+it.n+'! 내가 정말 좋아하는 거야. 고마워, '+(IS_CP[v.r.nm]||'')+'!':it.n+'(이)구나. 고마워, 잘 쓸게.',n);});}
