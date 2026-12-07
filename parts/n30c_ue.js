/* ================= 귀문방어전 무한 모드 — 「사신·십이지 수호전」 화면 ================= */
const UEV={G:null,raf:0,last:0,spd:1,pause:0,sel:-1,drag:null,pan:null,pts:{},V:{s:1,ox:0,oy:0,fit:1},ims:{},fx:[],cv:null,x:null,dpr:1,hov:-1,ov:'',tipT:0,auto:0,done:0,lastHud:''};
const GMEK=wk=>'V'+wk;
function ueSrc(n){return 'i/ue/'+n+(n.startsWith('u_')&&/^u_[vxn]_\d/.test(n)||n.startsWith('ue_board')||n.startsWith('ue_bg')?'.webp':'.png')+'?'+IMG_V;}
function ueI(n){let o=UEV.ims[n];if(!o){o=UEV.ims[n]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1;};o.im.onerror=()=>{o.ok=-1;};o.im.src=ueSrc(n);}return o.ok===1?o.im:null;}
function uePre(){['ue_board','u_base','u_type','u_fx','u_fx2','u_pj','ue_slot','ue_pair'].forEach(ueI);for(const t of UE_TY)for(let g=1;g<=9;g++)ueI('u_'+t+'_'+g);for(let b=1;b<=11;b++)gmI('mob/boss_'+String(b).padStart(2,'0'));Object.keys(GM_MOB).forEach(k=>gmI(gmMobKey({k,sl:[]})));}
function ueCell(x,n,cols,rows,i,cx,cy,w,h,al){const im=ueI(n);if(!im)return 0;const cw=im.width/cols,ch=im.height/rows,c=i%cols,r=Math.floor(i/cols);if(h==null)h=w*ch/cw;if(al!=null&&al!==1){x.save();x.globalAlpha=Math.max(0,Math.min(1,al));}x.drawImage(im,c*cw,r*ch,cw,ch,cx-w/2,cy-h/2,w,h);if(al!=null&&al!==1)x.restore();return 1;}
const ueUnitName=U=>UE_UN[U.ty][U.g];
const ueTI=t=>UE_TY.indexOf(t);
/* ---------- 시작 ---------- */
function ueStart(){if(gmELeft()<=0)return toast('오늘 무한 모드 입장을 다 썼어요');const d=accDaily();d.gme=(d.gme||0)+1;save();uePre();
 const G=ueNew({});G.rlT={v:1+relicV('ue_v')/100,x:1+relicV('ue_x')/100,n:1+relicV('ue_n')/100};UEV.G=G;UEV.spd=1;UEV.pause=0;UEV.sel=-1;UEV.drag=null;UEV.fx=[];UEV.ov='';UEV.done=0;UEV.lastHud='';
 let w=document.getElementById('uew');if(w)w.remove();w=document.createElement('div');w.id='uew';document.body.appendChild(w);document.body.classList.add('ueon');
 w.innerHTML='<div class="uetop"><div class="uernd"><small>라운드</small><b id="ueW">1</b><em id="ueT"></em></div>'+
  '<button class="uenext" data-ue="enemy" id="ueNext" title="적 정보 (Z)"></button><div class="uecnt" id="ueCntW"><i class="uecnt-f" id="ueCntF"></i><b id="ueCnt">0/'+UE_K.cap+'</b></div>'+
  '<div class="uecur"><span title="영기 · 소환과 강화에 써요"><i class="uec0"></i><b id="ueKi">0</b></span><span title="혼백 · 10개 모이면 영기 5"><i class="uec1"></i><b id="ueHb">0</b><small>/10</small></span></div>'+
  '<div class="uetb"><button data-ue="spd" id="ueSpd">×1</button><button data-ue="pause" aria-label="일시정지">Ⅱ</button><button data-ue="rules" aria-label="규칙">?</button><button data-ue="quit">나가기</button></div></div>'+
  '<div class="ueboss" id="ueBoss" hidden><b id="ueBn"></b><i><s id="ueBh"></s></i><em id="ueBt"></em></div>'+
  '<div class="uestage" id="ueStage"><canvas id="ueCv"></canvas><div class="uezoom"><button data-ue="zin" aria-label="확대">＋</button><button data-ue="zout" aria-label="축소">－</button><button data-ue="zfit" aria-label="전체 보기">⤢</button></div><div class="ueban" id="ueBan" hidden></div></div>'+
  '<div class="uebot"><div class="ueinfo" id="ueInfo"></div><div class="uebtns">'+
  '<button class="uebtn" data-ue="sum" data-key="A" style="--i:0"><i></i><b>소환</b><small>영기 '+UE_K.sum+'</small></button>'+
  '<button class="uebtn" data-ue="auto" data-key="S" style="--i:1"><i></i><b>자동 합성</b><small id="ueAutoN">서사까지</small></button>'+
  '<button class="uebtn" data-ue="gam" data-key="D" style="--i:2"><i></i><b>도박</b><small>영기 '+UE_K.gam+'</small></button>'+
  '<button class="uebtn" data-ue="up" data-key="F" style="--i:3"><i></i><b>강화</b><small id="ueUpS">유형별</small></button>'+
  '<button class="uetix" data-ue="tix" id="ueTix" hidden><b>🎫</b><i id="ueTixN">0</i></button></div></div><div class="ueov" id="ueOv" hidden></div>';
 UEV.cv=document.getElementById('ueCv');UEV.x=UEV.cv.getContext('2d');ueResize(1);ueBind();UEV.last=performance.now();cancelAnimationFrame(UEV.raf);UEV.raf=requestAnimationFrame(ueLoop);ueInfo();UEV.pause=1;ueOv('<h3 class="serif">사신·십이지 수호전</h3><div class="uerules"><p>· 영기 <b>'+UE_K.start+'</b>으로 시작해요. 먼저 <b>소환</b>(영기 '+UE_K.sum+')으로 유닛을 놓아 주세요.</p><p>· 같은 유닛 두 마리를 겹치면 한 등급 위! (서사까지)</p><p>· 시작을 누르면 <b>10초 준비 시간</b> 뒤에 귀신이 몰려와요.</p></div><div class="ueob"><button class="btn teal" data-ue="go">시작하기</button><button class="btn ghost" data-ue="rules">규칙 자세히</button></div>');}
function ueExit(){cancelAnimationFrame(UEV.raf);UEV.G=null;ueUnbind();const w=document.getElementById('uew');if(w)w.remove();document.body.classList.remove('ueon');if(view==='gm')render();}
/* ---------- 크기 · 확대 ---------- */
function ueResize(fit){const st=document.getElementById('ueStage');if(!st||!UEV.cv)return;const r=st.getBoundingClientRect(),d=Math.min(2.5,window.devicePixelRatio||1);UEV.dpr=d;UEV.cv.width=Math.round(r.width*d);UEV.cv.height=Math.round(r.height*d);UEV.cv.style.width=r.width+'px';UEV.cv.style.height=r.height+'px';
 const f=Math.min(r.width/UE_B.W,r.height/UE_B.H)*.98;const V=UEV.V,old=V.fit;V.fit=f;if(fit||!old){V.s=f;V.ox=(r.width-UE_B.W*f)/2;V.oy=(r.height-UE_B.H*f)/2;}else{V.s=Math.max(f,Math.min(f*3.2,V.s*f/old));ueClamp();}}
function ueClamp(){const st=document.getElementById('ueStage');if(!st)return;const r=st.getBoundingClientRect(),V=UEV.V,bw=UE_B.W*V.s,bh=UE_B.H*V.s;
 V.ox=bw<=r.width?(r.width-bw)/2:Math.min(r.width*.15,Math.max(r.width*.85-bw,V.ox));V.oy=bh<=r.height?(r.height-bh)/2:Math.min(r.height*.15,Math.max(r.height*.85-bh,V.oy));}
function ueZoom(f,cx,cy){const V=UEV.V,st=document.getElementById('ueStage').getBoundingClientRect();if(cx==null){cx=st.width/2;cy=st.height/2;}const ns=Math.max(V.fit,Math.min(V.fit*3.2,V.s*f));const bx=(cx-V.ox)/V.s,by=(cy-V.oy)/V.s;V.s=ns;V.ox=cx-bx*ns;V.oy=cy-by*ns;ueClamp();}
function ueToBoard(ex,ey){const r=UEV.cv.getBoundingClientRect(),V=UEV.V;return [(ex-r.left-V.ox)/V.s,(ey-r.top-V.oy)/V.s];}
function ueSlotAt(bx,by){const C=UE_B.C;let best=-1,bd=C*.62;UE_SLOTS.forEach((s,i)=>{const d=Math.max(Math.abs(s.x-bx),Math.abs(s.y-by));if(d<bd){bd=d;best=i;}});return best;}
/* ---------- 입력 ---------- */
let ueH=null;
function ueBind(){ueUnbind();const cv=UEV.cv;
 const down=e=>{if(!UEV.G)return;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);UEV.pts[e.pointerId]={x:e.clientX,y:e.clientY};const ids=Object.keys(UEV.pts);
  if(ids.length===2){UEV.drag=null;const [a,b]=ids.map(k=>UEV.pts[k]);UEV.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:UEV.V.s};return;}
  const [bx,by]=ueToBoard(e.clientX,e.clientY),i=ueSlotAt(bx,by);
  if(i>=0&&UEV.G.u[i])UEV.drag={i,sx:e.clientX,sy:e.clientY,on:0,bx,by};else UEV.pan={sx:e.clientX,sy:e.clientY,ox:UEV.V.ox,oy:UEV.V.oy,mv:0,i};};
 const move=e=>{if(!UEV.G)return;if(UEV.pts[e.pointerId])UEV.pts[e.pointerId]={x:e.clientX,y:e.clientY};const ids=Object.keys(UEV.pts);
  if(UEV.pinch&&ids.length===2){const [a,b]=ids.map(k=>UEV.pts[k]),d=Math.hypot(a.x-b.x,a.y-b.y),r=cv.getBoundingClientRect();ueZoom(UEV.pinch.s*d/UEV.pinch.d/UEV.V.s,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);return;}
  const [bx,by]=ueToBoard(e.clientX,e.clientY);UEV.hov=ueSlotAt(bx,by);
  if(UEV.drag){const D=UEV.drag;if(!D.on&&Math.hypot(e.clientX-D.sx,e.clientY-D.sy)>7){D.on=1;UEV.sel=D.i;ueInfo();}D.bx=bx;D.by=by;}
  else if(UEV.pan){const P=UEV.pan;if(Math.hypot(e.clientX-P.sx,e.clientY-P.sy)>5)P.mv=1;if(P.mv&&UEV.V.s>UEV.V.fit*1.01){UEV.V.ox=P.ox+e.clientX-P.sx;UEV.V.oy=P.oy+e.clientY-P.sy;ueClamp();}}};
 const up=e=>{delete UEV.pts[e.pointerId];if(UEV.pinch){if(Object.keys(UEV.pts).length<2)UEV.pinch=null;UEV.drag=null;UEV.pan=null;return;}const G=UEV.G;if(!G)return;
  if(UEV.drag){const D=UEV.drag;UEV.drag=null;if(D.on){const [bx,by]=ueToBoard(e.clientX,e.clientY),j=ueSlotAt(bx,by);if(j>=0&&j!==D.i){const r=ueMove(G,D.i,j);if(r==='mrg'){UEV.sel=j;}else if(r==='mv')UEV.sel=j;ueFlush();}}else{UEV.sel=UEV.sel===D.i?-1:D.i;}ueInfo();return;}
  if(UEV.pan){const P=UEV.pan;UEV.pan=null;if(!P.mv){UEV.sel=-1;ueInfo();}}};
 const wheel=e=>{e.preventDefault();const r=cv.getBoundingClientRect();ueZoom(e.deltaY<0?1.15:1/1.15,e.clientX-r.left,e.clientY-r.top);};
 const dbl=e=>{ueResize(1);};
 const rs=()=>ueResize(0);try{UEV.ro=new ResizeObserver(()=>ueResize(0));UEV.ro.observe(document.getElementById('ueStage'));}catch(e){}
 const key=e=>{if(!UEV.G||e.target.tagName==='INPUT')return;if(e.key===' '){e.preventDefault();ueAct('pause');}const kk=(e.key||'').toLowerCase(),KM={a:'sum',s:'auto',d:'gam',f:'up',g:'arr',ㅁ:'sum',ㄴ:'auto',ㅇ:'gam',ㄹ:'up',ㅎ:'arr'};if(KM[kk]&&!e.ctrlKey&&!e.metaKey){e.preventDefault();if(UEV.ov&&KM[kk]!=='up')return;if(KM[kk]==='up'&&UEV.ov){return ueAct('resume');}ueAct(KM[kk]);}if(kk==='tab'||kk==='z'||kk==='ㅋ'){e.preventDefault();ueAct('enemy');}if(e.key==='Escape'){UEV.sel=-1;ueInfo();}};
 cv.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);cv.addEventListener('wheel',wheel,{passive:false});cv.addEventListener('dblclick',dbl);window.addEventListener('resize',rs);window.addEventListener('keydown',key);
 ueH={down,move,up,wheel,dbl,rs,key};}
function ueUnbind(){try{UEV.ro&&UEV.ro.disconnect();}catch(e){}if(!ueH)return;const cv=UEV.cv;try{cv.removeEventListener('pointerdown',ueH.down);cv.removeEventListener('wheel',ueH.wheel);cv.removeEventListener('dblclick',ueH.dbl);}catch(e){}window.removeEventListener('pointermove',ueH.move);window.removeEventListener('pointerup',ueH.up);window.removeEventListener('pointercancel',ueH.up);window.removeEventListener('resize',ueH.rs);window.removeEventListener('keydown',ueH.key);ueH=null;}
document.addEventListener('click',e=>{const t=e.target.closest('[data-ue]');if(!t||!UEV.G&&t.dataset.ue!=='close')return;e.preventDefault();e.stopPropagation();ueAct(t.dataset.ue,t);});
function ueAct(a,t){const G=UEV.G;if(!G&&a!=='close')return;
 if(a==='sum'){const r=ueSummon(G);if(r==='ki')ueTip('영기가 부족해요');else if(r==='full')ueTip('빈 칸이 없어요. 합성하거나 팔아 주세요');ueFlush();return;}
 if(a==='gam'){const r=ueGamble(G);if(r==='ki')ueTip('영기가 '+UE_K.gam+' 필요해요');else if(r==='full')ueTip('빈 칸이 없어요');else if(r==='fail')ueTip('꽝! 아무것도 나오지 않았어요');ueFlush();return;}
 if(a==='auto'){const n=ueAutoMerge(G,4);ueTip(n?n+'번 합성했어요':'합성할 짝이 없어요');ueFlush();return;}
 if(a==='arr'){ueArrange(G);ueTip('사거리에 맞춰 다시 배치했어요');UEV.sel=-1;ueFlush();return;}
 if(a==='sell'){if(UEV.sel>=0&&ueSell(G,UEV.sel)){UEV.sel=-1;}ueFlush();return;}
 if(a==='spd'){UEV.spd=UEV.spd>=4?1:UEV.spd+1;return ueHud(1);}
 if(a==='pause'){if(UEV.ov)return;UEV.pause=1;return ueOv('<h3 class="serif">일시정지</h3><p class="muted">언제든 이어서 할 수 있어요.</p><div class="ueob"><button class="btn teal" data-ue="resume">계속하기</button><button class="btn ghost" data-ue="quit">그만하기</button></div>');}
 if(a==='resume'){UEV.pause=0;return ueOv('');}
 if(a==='go'){UEV.pause=0;ueOv('');ueBanner('준비 시간 10초','지금 소환하고 배치해 두세요!');return;}
 if(a==='rules'){UEV.pause=1;return ueOv(ueRulesH()+'<div class="ueob"><button class="btn teal" data-ue="resume">닫기</button></div>');}
 if(a==='quit'){if(G.over)return ueExit();UEV.pause=1;return ueOv('<h3 class="serif">그만할까요?</h3><p class="muted">지금까지 도달한 라운드로 기록돼요.</p><div class="ueob"><button class="btn teal" data-ue="resume">계속하기</button><button class="btn ghost" data-ue="quitok">그만하기</button></div>');}
 if(a==='quitok'){G.over=2;G.why='quit';UEV.pause=0;return ueFinish();}
 if(a==='close')return ueExit();
 if(a==='again'){ueExit();return ueStart();}
 if(a==='zin')return ueZoom(1.3);if(a==='zout')return ueZoom(1/1.3);if(a==='zfit')return ueResize(1);
 if(a==='up'){UEV.pause=0;return ueUpPanel();}
 if(a==='upg'){const ty=t.dataset.t;if(!ueUpgrade(G,ty))ueTip('영기가 부족해요');ueUpPanel();ueHud(1);return;}
 if(a==='tix'){if(!G.tix.length)return;return ueTixPanel();}
 if(a==='tixg'){const r=ueUseTix(G,t.dataset.t);if(r==='full'){ueTip('빈 칸이 없어요');return;}ueFlush();if(G.tix.length)return ueTixPanel();UEV.pause=0;return ueOv('');}
 if(a==='tixl'){UEV.pause=0;return ueOv('');}
 if(a==='desel'){UEV.sel=-1;return ueInfo();}
 if(a==='enemy'){if(UEV.ov&&UEV.ovk==='enemy'){UEV.pause=0;UEV.ovk='';return ueOv('');}UEV.pause=1;ueOv(ueEnemyH());UEV.ovk='enemy';return;}}
function ueOv(h){const o=document.getElementById('ueOv');if(!o)return;UEV.ov=h?1:'';if(!h)UEV.ovk='';o.hidden=!h;o.innerHTML=h?'<div class="uepan">'+h+'</div>':'';}
function ueTip(s){const b=document.getElementById('ueBan');if(!b)return;b.hidden=false;b.className='ueban tip';b.innerHTML='<b>'+s+'</b>';clearTimeout(UEV.tipT);UEV.tipT=setTimeout(()=>{b.hidden=true;},1600);}
function ueBanner(t,s,cls){const b=document.getElementById('ueBan');if(!b)return;b.hidden=false;b.className='ueban '+(cls||'');b.innerHTML='<b>'+t+'</b>'+(s?'<small>'+s+'</small>':'');b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(UEV.tipT);UEV.tipT=setTimeout(()=>{b.hidden=true;},cls==='boss'?2000:1700);}
function ueRulesH(){return '<h3 class="serif">사신·십이지 수호전</h3><div class="uerules">'+
 '<p>· 처음에 영기 <b>'+UE_K.start+'</b>으로 시작해요. 영기 <b>'+UE_K.sum+'</b>으로 무작위 유닛을 소환해요.</p>'+
 '<p>· 귀신을 잡으면 혼백을 얻고, 혼백 10개마다 영기 5가 생겨요.</p>'+
 '<p>· <b>같은 유닛</b>(같은 유형·같은 등급) 두 마리를 끌어다 겹치면 한 등급 위 무작위 유닛이 돼요. 합성은 <b>서사까지</b>예요. 전설·에픽·신화·태초는 소환·도박·보스 선택권에서 확률로만 나와요.</p>'+
 '<p>· 유형: <b>진동형</b> 소형 100%·중형 50%·대형 25% · <b>폭발형</b> 소형 50%·중형 75%·대형 100% (주변 범위 피해) · <b>일반형</b> 모두 100%</p>'+
 '<p>· 등급이 높을수록 사거리가 길어요. 일반은 길 바로 옆, 고등급은 안쪽에 두면 좋아요. <b>태초</b>는 어디서나 길 전체를 때려요.</p>'+
 '<p>· 강화는 유형별로 해요. 단계 제한은 없고 갈수록 비싸져요.</p>'+
 '<p>· 보스를 잡으면 영기와 <b>선택권</b>을 받아요. 원하는 유형을 고르거나, 도박(20% 한 등급 위)을 할 수 있어요.</p>'+
 '<p>· 필드의 귀신이 <b>'+UE_K.cap+'마리</b>를 넘거나(보스는 10마리), 보스를 제한시간 안에 못 잡으면 끝나요. 최대 <b>108라운드</b>!</p>'+
 '<p>· 조작: 마우스 휠 · 두 손가락으로 확대, 빈 곳을 끌어서 이동, 더블클릭으로 전체 보기 · 단축키 A 소환 · S 자동 합성 · D 도박 · F 강화 · G 자동 배치 · Z 적 정보 · 스페이스 일시정지</p></div>';}
function ueUpPanel(){const G=UEV.G;UEV.pause=1;ueOv('<h3 class="serif">유형별 강화 <small>한 번에 공격력 +'+Math.round(UE_K.upA*100)+'%</small></h3><div class="ueups">'+UE_TY.map(t=>{const l=G.up[t],c=ueUpCost(G,t);return '<div class="ueupc" data-ty="'+t+'"><span class="ueupt"><b>'+UE_TN[t]+' <em>Lv.'+l+'</em></b><small>'+UE_TD[t]+'</small></span><span class="uelvl">공격력 +'+Math.round(UE_K.upA*100*l)+'%</span><button class="ueupb" data-ue="upg" data-t="'+t+'"'+(G.ki<c?' disabled':'')+'>영기 '+fmt(c)+'</button></div>';}).join('')+'</div><p class="muted">보유 영기 <b>'+fmt(G.ki)+'</b></p><div class="ueob"><button class="btn teal" data-ue="resume">닫기</button></div>');}
function ueTixPanel(){const G=UEV.G,g=G.tix[0];UEV.pause=1;const ci=Math.max(0,Math.min(3,g-4));
 ueOv('<h3 class="serif">🎫 '+UE_GN[g]+' 선택권 <small>('+G.tix.length+'장)</small></h3><p class="muted">원하는 유형의 '+UE_GN[g]+' 유닛을 받아요. 도박은 유형이 무작위지만 20% 확률로 한 등급 위!</p><div class="uetixs">'+
  UE_TY.map(t=>'<button class="uetc" data-ue="tixg" data-t="'+t+'" style="--c:'+ci+'"><img src="'+ueSrc('u_'+t+'_'+g)+'" alt="" style="--n:4"><b>'+UE_UN[t][g]+'</b><small>'+UE_TN[t]+'</small></button>').join('')+
  '<button class="uetc gam" data-ue="tixg" data-t="gamble" style="--c:4"><b>도박</b><small>20% '+UE_GN[Math.min(9,g+1)]+'</small></button></div><div class="ueob"><button class="btn ghost" data-ue="tixl">나중에</button></div>');}
/* ---------- 정보 패널 ---------- */
function ueInfo(){const el=document.getElementById('ueInfo'),G=UEV.G;if(!el||!G)return;if(UEV.sel>=0&&!G.u[UEV.sel])UEV.sel=-1;const i=UEV.sel,U=i>=0?G.u[i]:null;
 if(!U){el.innerHTML='<p class="uehint">유닛을 끌어다 같은 유닛에 겹치면 합성 · 빈 칸에 놓으면 이동 · <button class="uearr" data-ue="arr">자동 배치</button></p>';return;}
 const S=ueStat(G,U),pairs=G.u.filter((x,j)=>x&&j!==i&&x.g===U.g&&x.ty===U.ty).length;
 el.innerHTML='<div class="uesel"><img class="uesimg" src="'+ueSrc('u_'+U.ty+'_'+U.g)+'" alt=""><div class="uesd"><b><i class="uegr" style="--g:'+(U.g-1)+'">'+UE_GN[U.g]+'</i>'+ueUnitName(U)+'</b><small><i class="uety" style="--t:'+ueTI(U.ty)+'"></i>'+UE_TN[U.ty]+' · '+UE_TD[U.ty]+'</small><small>공격력 '+fmt(Math.round(S.dmg))+' · 초당 '+S.rate.toFixed(2)+'회 · 사거리 '+(U.g>=9?'전체':UE_K.rng[U.g]+'칸')+'</small><small>'+(U.g<=4?(pairs?'<b class="uepok">합성 가능한 짝 '+pairs+'마리</b>':'같은 유닛이 없어요'):'합성할 수 없는 등급 (서사부터는 확률로만 올라가요)')+'</small></div>'+
  (U.g>=8?'<span class="uesell no">판매 불가</span>':'<button class="uesell" data-ue="sell">판매 +'+UE_K.sell[U.g]+'</button>')+'<button class="uex" data-ue="desel" aria-label="닫기">✕</button></div>';}
/* ---------- 루프 ---------- */
function ueLoop(ts){if(!UEV.G)return;const G=UEV.G;let dt=Math.min(.1,(ts-UEV.last)/1000);UEV.last=ts;
 if(!UEV.pause&&!G.over){const n=UEV.spd;for(let k=0;k<n;k++)ueStep(G,dt);for(const f of UEV.fx)f.t+=dt*n;UEV.fx=UEV.fx.filter(f=>f.t<f.d);}
 ueEvents();ueDraw();ueHud();if(G.over&&!UEV.done){UEV.done=1;setTimeout(ueFinish,600);}UEV.raf=requestAnimationFrame(ueLoop);}
function ueFlush(){ueEvents();ueHud(1);ueInfo();}
function ueEvents(){const G=UEV.G;if(!G||!G.ev.length)return;let inf=0;
 for(const e of G.ev){const k=e[0];
  if(k==='sum'&&e[1]>=0){const s=UE_SLOTS[e[1]];UEV.fx.push({k:'sum',x:s.x,y:s.y,t:0,d:.5});SFX.play('magic');inf=1;}
  if(k==='mrg'){const s=UE_SLOTS[e[1]];UEV.fx.push({k:'mrg',x:s.x,y:s.y,t:0,d:.45});SFX.play('coin');inf=1;}
  if(k==='hi'){const s=UE_SLOTS[e[1]],g=e[2];UEV.fx.push({k:g>=9?'tc':'hi',x:s.x,y:s.y,t:0,d:g>=9?1.6:1.1});SFX.play('fanfare');ueBanner('✨ '+UE_GN[g]+' 등장! ✨',ueUnitName(G.u[e[1]]||{ty:'n',g})+' · '+UE_TN[(G.u[e[1]]||{}).ty||'n'],'hi');if(g>=8)gmFeedPush(UE_GN[g]+' 「'+ueUnitName(G.u[e[1]]||{ty:'n',g})+'」');}
  if(k==='round'){if(e[2]){const B=UE_BR[e[1]];ueBanner((e[1]===UE_MAXW?'최종 보스 ':'보스 ')+GM_BOSS[B.b-1]+' 등장!',UE_BSZ[B.b]==='s'?'소형 보스 · 진동형이 강해요':UE_BSZ[B.b]==='l'?'대형 보스 · 폭발형이 강해요':'중형 보스','boss');SFX.play('boss');}else if(e[1]>1&&(e[1]%5===0||UE_BR[e[1]+1]))ueBanner('라운드 '+e[1],UE_BR[e[1]+1]?'다음 라운드에 보스가 와요!':'');}
  if(k==='tix'){SFX.play('coins');ueBanner('🎫 선택권을 얻었어요!','위의 🎫 버튼으로 원하는 유닛을 골라요');}
  if(k==='bossK')SFX.play('fanfare');
  if(k==='gfail')SFX.play('nope');if(k==='sell'){SFX.play('coin');inf=1;}if(k==='bossK'||k==='round')inf=1;if(k==='mv'||k==='arr')inf=1;if(k==='up')SFX.play('equip');}
 G.ev.length=0;if(inf)ueInfo();}
function ueHud(force){const G=UEV.G;if(!G)return;const cnt=ueCount(G),B=G.boss&&!G.boss.dead?G.boss:null;
 const key=[G.pre&&G.pre.w,G.w,Math.ceil(G.bossW?0:G.rt),cnt,G.ki,G.hb,UEV.spd,G.tix.length,B?Math.round(B.hp/B.mx*200)+':'+Math.ceil(B.dl-G.t):''].join('|');if(!force&&key===UEV.lastHud)return;UEV.lastHud=key;
 const $=id=>document.getElementById(id),set=(id,v)=>{const e=$(id);if(e&&e.textContent!==String(v))e.textContent=v;};
 set('ueW',G.w);set('ueT',G.bossW?'보스':(G.gap>0?'':Math.max(0,Math.ceil(G.rt))+'초'));set('ueCnt',cnt+'/'+UE_K.cap);set('ueKi',fmt(G.ki));set('ueHb',G.hb);set('ueSpd','×'+UEV.spd);
 const f=$('ueCntF');if(f)f.style.width=Math.min(100,cnt/UE_K.cap*100)+'%';const cw=$('ueCntW');if(cw)cw.classList.toggle('warn',cnt>=UE_K.cap*.75);
 const nx=$('ueNext');if(nx){const h=ueNextChip();if(nx.dataset.h!==h){nx.dataset.h=h;nx.innerHTML=h;}}
 const tb=$('ueTix');if(tb){tb.hidden=!G.tix.length;set('ueTixN',G.tix.length);}
 const bb=$('ueBoss');if(bb){bb.hidden=!B;if(B){set('ueBn',B.n);const h=$('ueBh');if(h)h.style.width=Math.max(0,B.hp/B.mx*100)+'%';set('ueBt',Math.max(0,Math.ceil(B.dl-G.t))+'초');}}
 document.querySelectorAll('#uew .uebtn').forEach(b=>{const a=b.dataset.ue;b.classList.toggle('dim',a==='sum'&&G.ki<UE_K.sum||a==='gam'&&G.ki<UE_K.gam);});}
/* ---------- 그리기 ---------- */
function ueDraw(){const G=UEV.G,cv=UEV.cv,x=UEV.x;if(!cv||!x)return;const d=UEV.dpr,V=UEV.V,C=UE_B.C;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
 x.setTransform(d*V.s,0,0,d*V.s,d*V.ox,d*V.oy);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 const bd=ueI('ue_board');if(bd)x.drawImage(bd,0,0,UE_B.W,UE_B.H);else{x.fillStyle='#2a2f2a';x.fillRect(0,0,UE_B.W,UE_B.H);}
 const sel=UEV.sel>=0?G.u[UEV.sel]:null,drag=UEV.drag&&UEV.drag.on?UEV.drag:null,src=drag?G.u[drag.i]:sel;
 // 칸
 const cnt={};G.u.forEach(u=>{if(u&&u.g<=4){const k=u.ty+u.g;cnt[k]=(cnt[k]||0)+1;}});
 UE_SLOTS.forEach((s,i)=>{const U=G.u[i];let c=0,al=U?.18:.32;if(src&&U&&U!==src&&U.g===src.g&&U.ty===src.ty&&src.g<=4){c=2;al=1;}else if(drag&&i===UEV.hov){c=1;al=.9;}else if(src&&U&&U!==src){al=.1;}
  if(!ueCell(x,'ue_slot',4,1,c,s.x,s.y,C*.94,C*.94,al)){x.globalAlpha=al;x.strokeStyle=c===2?'#6f6':'#fff';x.strokeRect(s.x-C*.45,s.y-C*.45,C*.9,C*.9);x.globalAlpha=1;}});
 // 사거리
 if(src){const i0=drag?(UEV.hov>=0?UEV.hov:drag.i):UEV.sel,s=UE_SLOTS[i0],R=src.g>=9?0:UE_K.rng[src.g]*C;
  if(R){x.save();x.fillStyle='rgba(120,220,255,.10)';x.strokeStyle='rgba(150,230,255,.75)';x.lineWidth=4;x.setLineDash([16,10]);x.beginPath();x.arc(s.x,s.y,R,0,7);x.fill();x.stroke();x.restore();}
  x.save();x.strokeStyle='rgba(255,230,120,.55)';x.lineWidth=46;x.lineCap='round';x.beginPath();let on=0;for(let dd=0;dd<=UE_PATH.L;dd+=24){const p=uePos(dd),inR=!R||Math.hypot(p[0]-s.x,p[1]-s.y)<=R;if(inR){if(!on){x.moveTo(p[0],p[1]);on=1;}else x.lineTo(p[0],p[1]);}else on=0;}x.stroke();x.restore();}
 // 유닛
 const T=G.t;G.u.forEach((U,i)=>{if(!U||(drag&&drag.i===i))return;const s=UE_SLOTS[i];ueDrawUnit(x,U,s.x,s.y,i,T,UEV.sel===i);
  if(U.g<=4&&(cnt[U.ty+U.g]||0)>=2)ueCell(x,'ue_pair',3,1,(cnt[U.ty+U.g]>=3?1:0),s.x+C*.36,s.y-C*.52,C*.36,C*.36,1);});
 // 몹
 const ms=G.mobs.filter(m=>!m.dead).sort((a,b)=>a.py-b.py);for(const m of ms){try{gmDrawMob(x,G,m,C);}catch(e){}if(m.boss){const w=C*1.6,y=m.py-C*1.9;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(m.px-w/2,y,w,10);x.fillStyle='#e03050';x.fillRect(m.px-w/2,y,w*Math.max(0,m.hp/m.mx),10);}}
 // 탄환 · 피격
 for(const p of G.pj){const m=p.m,k=p.t/p.d,tx=m.px,ty=m.py-C*.35,px=p.x+(tx-p.x)*k,py=p.y+(ty-p.y)*k,band=p.g>=8?2:p.g>=5?1:0,row=ueTI(p.ty)*3+band,fr=Math.floor(p.t*30)%4;
  x.save();x.translate(px,py);x.rotate(Math.atan2(ty-p.y,tx-p.x));const im=ueI('u_pj');const sz=C*(.55+band*.25);if(im){const cw=im.width/4,ch=im.height/9;x.drawImage(im,fr*cw,row*ch,cw,ch,-sz/2,-sz/2,sz,sz);}else{x.fillStyle=['#7fe8ff','#ff9040','#fff2c0'][ueTI(p.ty)];x.beginPath();x.arc(0,0,12,0,7);x.fill();}x.restore();
  if(k>.7)ueCell(x,'u_fx',4,6,ueTI(p.ty)*2*4+4+Math.min(3,Math.floor((k-.7)/.3*4)),tx,ty,C*(.7+band*.2),null,1);}
 // 효과
 for(const f of UEV.fx){const k=f.t/f.d,row={sum:0,mrg:1,hi:2,tc:3}[f.k],fr=Math.min(3,Math.floor(k*4));ueCell(x,'u_fx2',4,4,row*4+fr,f.x,f.y-C*.3,C*(f.k==='tc'?3.2:f.k==='hi'?2.2:1.4),null,k>.8?(1-k)*5:1);}
 // 끌고 가는 유닛
 if(drag){const U=G.u[drag.i];if(U)ueDrawUnit(x,U,drag.bx,drag.by+C*.25,drag.i,T,1,.85);}}
function ueDrawUnit(x,U,cx,cy,i,T,selOn,al){const C=UE_B.C;if(al)x.globalAlpha=al;
 ueCell(x,'u_base',9,1,U.g-1,cx,cy+C*.3,C*.9,C*.45,1);
 const fr=U.at>0?(U.at>.12?2:3):Math.floor(T*2.2+i*.37)%2,born=Math.min(1,(T-U.born)*4),sz=C*(1.05+(U.g>=6?.12:0)+(U.g>=8?.1:0))*(.6+.4*born);
 const im=ueI('u_'+U.ty+'_'+U.g);if(im){const cw=im.width/4;x.drawImage(im,fr*cw,0,cw,im.height,cx-sz/2,cy+C*.32-sz,sz,sz);}else{x.fillStyle=UE_GC[U.g];x.beginPath();x.arc(cx,cy-C*.1,C*.3,0,7);x.fill();x.fillStyle='#000';x.font='bold 40px sans-serif';x.textAlign='center';x.fillText(UE_UN[U.ty][U.g][0],cx,cy);}
 if(selOn){x.strokeStyle='#ffe58a';x.lineWidth=6;x.strokeRect(cx-C*.46,cy-C*.46,C*.92,C*.92);}
 if(al)x.globalAlpha=1;}
/* ---------- 끝 ---------- */
/* 다음 주(2026-12-06)부터: 같은 라운드라도 클리어 시간이 더 짧거나(클리어) 처치 수가 더 많으면(미클리어) 기록 갱신 */
const UE_TIE_FROM='2026-12-06';
function ueTieBetter(wk,w,clr,t,k){const r={srv:false,my:false};try{if(weekKey(now())<UE_TIE_FROM)return r;}catch(e){return r;}const c=clr?1:0,bt=(o)=>!!o&&o.w===w&&(o.c?1:0)===c&&(c?(o.t>0&&t<o.t):k>(o.k||0));
 const o=GMR[wk],m=o&&!o.err&&o.list.find(x=>x.uid===acc.uid),K=gmAcc(),e=K.eb&&K.eb.wk===wk?K.eb:null;r.srv=bt(m);r.my=bt(e)&&(e.t!=null||e.k!=null);return r;}
function ueFinish(){const G=UEV.G;if(!G)return;const clr=G.over===1,wk=GMEK(weekKey(now())),w=clr?UE_MAXW:G.w,sec=Math.max(1,Math.round(G.t)),prev=gmMyBest(wk),best=w+(clr?.5:0)>gmMyScore(wk);SFX.play(clr||best?'fanfare':'ok');UEV.pause=1;
 if(clr){const K=gmAcc();if(!K.e108){K.e108=1;save();titleCheck();}}
 const tie=ueTieBetter(wk,w,clr,sec,G.kills),wr=w+(clr?.5:0)>gmSrvScore(wk)||tie.srv;if(best||wr||tie.my){const K=gmAcc();if(best||tie.my)K.eb={wk,w,c:clr?1:0,t:sec,k:G.kills};save();if(wr&&db&&MODE==='player'&&w<=sec/12+3)db.doc('gmweek/'+wk+'/s/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,title:acc.title||null,w,c:clr?1:0,k:G.kills,t:sec,at:Date.now(),show:showSnap()}).then(()=>{delete GMR[wk];}).catch(()=>{});}
 const top=G.u.filter(u=>u&&u.g>=6).sort((a,b)=>b.g-a.g).slice(0,6);
 ueOv('<h3 class="serif">'+(clr?'백팔번뇌를 모두 끊었어요!':G.why==='quit'?'무한 모드를 마쳤어요':G.why==='cap'?'귀신이 넘쳐 났어요':'보스를 시간 안에 못 잡았어요')+'</h3>'+(clr?'<p class="gmgot">108라운드 클리어 · 칭호 <b>「백팔번뇌를 끊은 자」</b></p>':'')+
  '<div class="gmendw">'+gmWB(w,clr,1)+'<small>도달 라운드</small><b>'+w+'</b><em>'+(best||tie.srv||tie.my?'이번 주 최고 기록!':'이번 주 최고 '+prev+'라운드')+'</em></div><div class="gmfacts"><span>처치<b>'+fmt(G.kills)+'</b></span><span>시간<b>'+dgClock(sec)+'</b></span><span>소환<b>'+G.stat.sum+'</b></span></div>'+
  (top.length?'<div class="uetop6">'+top.map(u=>'<span title="'+UE_GN[u.g]+' '+ueUnitName(u)+'"><img src="'+ueSrc('u_'+u.ty+'_'+u.g)+'" alt=""><i class="uegr" style="--g:'+(u.g-1)+'">'+UE_GN[u.g]+'</i></span>').join('')+'</div>':'')+
  '<p class="muted">오늘 남은 무한 모드 입장 <b>'+gmELeft()+'</b></p><div class="ueob">'+(gmELeft()>0?'<button class="btn teal" data-ue="again">다시 하기</button>':'')+'<button class="btn ghost" data-ue="close">나가기</button></div>');}
/* ---------- 무한 모드 탭 ---------- */
function vGmEnd(){const C=gmCfg(),wk=GMEK(weekKey(now())),o=GMR[wk];if(!o&&db)gmRankLoad(wk).then(()=>{if(view==='gm'&&GMV.tab==='end')render();});
 const L=(o&&o.list)||[],mb=gmMyBest(wk),left=gmELeft();
 const pod=L.length&&typeof podium==='function'?podium(L.slice(0,3).map(r=>({no:r.show?r.show.no:null,nick:r.nick,val:(r.c?'클리어':r.w+'라운드'),sub:r.c?dgClock(r.t||0):(r.w>=108?'보스 실패 · ':'')+'처치 '+fmt(r.k||0),me:r.uid===acc.uid})),'pb-tower pb-gm'):'';
 return '<div class="gminfo"><div class="gmehd"><img class="gmeemb" src="i/gm/ui/ui_endless.png" alt="" onerror="this.remove()"><h3 class="serif">사신·십이지 수호전 <span class="gmbt">무한 모드 · 주간 랭킹</span></h3></div>'+
  '<p class="gmnew">팔각 마당을 둘러싼 길을 귀신들이 끝없이 돌아요. 십이지 동물과 사신수를 소환하고 합성해서 108라운드까지 버텨 보세요! 필드의 귀신이 '+UE_K.cap+'마리를 넘거나 보스를 제한시간 안에 못 잡으면 끝나요.</p>'+
  '<div class="gmfacts"><span>내 최고<b>'+(mb?gmWB(mb,mb>=UE_MAXW)+mb:'-')+'</b></span><span>최대<b>108라운드</b></span><span>칸<b>120</b></span></div>'+
  '<details class="uedet"><summary>규칙과 유닛 보기</summary>'+ueRulesH()+'<div class="uegrades">'+[1,2,3,4,5,6,7,8,9].map(g=>'<div class="uegrow"><i class="uegr" style="--g:'+(g-1)+'">'+UE_GN[g]+'</i>'+UE_TY.map(t=>'<span><img src="'+ueSrc('u_'+t+'_'+g)+'" alt="" loading="lazy"><small>'+UE_UN[t][g]+'</small></span>').join('')+'</div>').join('')+'</div></details>'+
  '<p class="gmday">오늘 남은 입장 <b>'+left+'</b> / '+((C.edaily==null?2:+C.edaily)+(accDaily().gmeBonus||0))+' <small>순위는 매주 일요일 오전 6시에 초기화돼요</small></p>'+((!left&&(acc.inv.sec_gm||0)>0)?'<button class="btn soft gmfill" data-gmfill="e"><img class="px" src="'+ITEMS.sec_gm.img+'?'+IMG_V+'" alt="">귀문충전비서 사용 · 무한 모드 입장 +1 (보유 '+acc.inv.sec_gm+')</button>':'')+
  '<button class="btn gmgo" data-gm="estart"'+(left>0?'':' disabled')+'>'+(left>0?'수호전 시작':'오늘 입장을 다 썼어요')+'</button></div>'+
  '<div class="gmrank"><h3 class="krh3 serif">이번 주 순위 <small>단상에는 각 유저의 대표 환수가 올라가요 · 대표 환수는 마을에서 정해요</small></h3>'+pod+
  (!o?'<p class="muted">불러오는 중…</p>':L.length?'<ol class="gmrl">'+L.map((r,i)=>'<li class="'+(r.uid===acc.uid?'me':'')+'"><b>'+(i+1)+'</b>'+(r.show?'<img class="px" src="'+img(r.show.no)+'" alt="">':'<span></span>')+'<span class="nm">'+esc(r.nick||'?')+'</span><em>'+gmWB(r.w,r.c)+(r.c?'클리어':r.w+'라운드')+'</em><small>'+(!r.c&&r.w>=108?'보스 실패 · ':'')+'처치 '+fmt(r.k||0)+'</small></li>').join('')+'</ol>':'<p class="muted">아직 이번 주 기록이 없어요. 첫 기록을 세워 보세요!</p>')+'</div>';}
if(/[?&](test|mock)/.test(location.search))window.__UE={UEV,ueStart,ueExit,ueStep,ueSummon,ueMerge,ueAutoMerge,ueArrange,ueU,UE_SLOTS,UE_K,ueBestSlot,ueFinish,ueAct};

/* ---------- 적 정보 ---------- */
const UE_SZN={s:'소형',m:'중형',l:'대형'};
function ueMyPow(G){const o={v:0,x:0,n:0};G.u.forEach(u=>{if(u){const S=ueStat(G,u);o[u.ty]+=S.dmg*S.rate;}});return o;}
function ueBest(I){const E=ueTypeEff(I);return UE_TY.slice().sort((a,b)=>E[b]-E[a])[0];}
function ueNextChip(){const G=UEV.G;if(!G)return '';const R=G.pre,I=ueRoundInfo(R);if(!I)return '<b>최종</b>';
 if(I.boss)return '<small>다음</small><b class="b">보스 · '+UE_SZN[I.sz]+'</b><i class="uety" style="--t:'+ueTI(ueBest(I))+'"></i>';
 const top=['s','m','l'].sort((a,b)=>I.hp[b]-I.hp[a])[0];return '<small>다음</small><b>'+UE_SZN[top]+' 위주</b><i class="uety" style="--t:'+ueTI(ueBest(I))+'"></i>';}
function ueRoundCard(I,title){if(!I)return '';const E=ueTypeEff(I),best=ueBest(I),G=UEV.G,P=ueMyPow(G),tot=P.v+P.x+P.n||1;
 const bar=['s','m','l'].map(z=>'<span class="uez z'+z+'" style="flex:'+Math.max(.02,I.hp[z]||0)+'">'+(I.hp[z]>.08?UE_SZN[z]+' '+Math.round(I.hp[z]*100)+'%':'')+'</span>').join('');
 const kinds=I.boss?'<span class="uek boss">👹 '+esc(I.n)+' · '+UE_SZN[I.sz]+'</span>':Object.entries(I.kinds).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,n])=>'<span class="uek z'+ueSzOf(k)+'">'+esc(GM_MOB[k].n)+' <small>'+UE_SZN[ueSzOf(k)]+' ×'+n+'</small></span>').join('')+(I.el?'<span class="uek el">정예 ×'+I.el+'</span>':'');
 const tys=UE_TY.map(t=>'<div class="uetyr'+(t===best?' best':'')+'"><i class="uety" style="--t:'+ueTI(t)+'"></i><b>'+UE_TN[t]+'</b><em>효율 '+Math.round(E[t]*100)+'%</em><small>내 전력 '+Math.round(P[t]/tot*100)+'%</small>'+(t===best?'<i class="uebest">유리</i>':'')+'</div>').join('');
 const mine=UE_TY.map(t=>[t,P[t]*E[t]]),eff=mine.reduce((a,x)=>a+x[1],0)/tot;
 const tip=I.boss?(I.sz==='s'?'소형 보스예요. 진동형·일반형이 잘 통하고 폭발형은 절반만 들어가요.':I.sz==='l'?'대형 보스예요. 폭발형·일반형이 잘 통하고 진동형은 25%만 들어가요.':'중형 보스예요. 일반형이 가장 안정적이에요.'):(()=>{const dz=['s','m','l'].sort((p,q)=>I.hp[q]-I.hp[p])[0],pc=Math.round(I.hp[dz]*100);return dz==='s'?'소형이 '+pc+'%예요. 진동형이 가장 잘 통해요.':dz==='l'?'대형이 '+pc+'%예요. 폭발형이 가장 잘 통해요.':pc>=70?'중형이 '+pc+'%예요. 일반형이 가장 잘 통하고, 진동형은 절반만 들어가요.':'크기가 섞여 있어요. 일반형이 안정적이에요.';})();
 return '<div class="uernc"><h4>'+title+' · '+I.w+'라운드'+(I.boss?' <em class="b">보스</em>':'')+'</h4><div class="uezb">'+bar+'</div><div class="ueks">'+kinds+'</div><div class="uetys">'+tys+'</div><p class="uetip">💡 '+tip+' <small>지금 내 유닛은 이 라운드에 평균 <b>'+Math.round(eff*100)+'%</b> 효율이에요.</small></p></div>';}
function ueEnemyH(){const G=UEV.G;return '<h3 class="serif">적 정보 <small>Z 키로 열고 닫아요</small></h3>'+ueRoundCard(ueRoundInfo(G.cur),'이번')+ueRoundCard(ueRoundInfo(G.pre),'다음')+
 '<p class="muted" style="font-size:12px">효율 = 그 라운드 귀신 체력 비중으로 계산한 유형별 데미지 비율 · 내 전력 = 공격력×공격 속도 합계</p><div class="ueob"><button class="btn teal" data-ue="resume">닫기</button></div>';}
