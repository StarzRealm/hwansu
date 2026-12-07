/* ================= 귀문방어전 — 화면 · 조작 · 운영자 ================= */
const GMV={G:null,raf:0,ov:'',done:0,pause:0,ims:{},sel:-1,drag:null,tal:null,px:0,py:0,spd:1,last:0,stage:1};
function gmDef(){return{open:1,max:30,daily:3,edaily:2,rw:[],k:{}};}
function gmCfg(){const c=Object.assign(gmDef(),(cfg&&cfg.gm)||{});c.max=Math.max(1,Math.min(30,Math.floor(+c.max||30)));c.daily=Math.max(0,Math.floor(c.daily==null?3:+c.daily));return c;}
function gmELeft(){const d=accDaily(),c=gmCfg().edaily;return Math.max(0,(c==null?2:+c)+(d.gmeBonus||0)-(d.gme||0));}
function weekNo(wk){return Math.round(Date.parse(wk+'T00:00:00Z')/(7*864e5));}
function gmEMap(){const n=GM_EMAPS.length;return GM_EMAPS[((weekNo(weekKey(now()))%n)+n)%n];}
function gmLeft(){const d=accDaily();return Math.max(0,gmCfg().daily+(d.gmBonus||0)-(d.gm||0));}
function gmUseEntry(){if(gmLeft()<=0){toast('오늘 입장 횟수를 다 썼어요'+((acc.inv.sec_gm||0)>0?'. 귀문충전비서를 쓰면 1번 더 할 수 있어요':''));return 0;}const d=accDaily();d.gm=(d.gm||0)+1;save();return 1;}
function gmRefill(w){const sl=gmLeft()<=0,el=gmELeft()<=0;if(!w){if(sl&&el){const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal" style="max-width:340px;text-align:center"><b class="serif" style="font-size:20px">귀문충전비서</b><p class="muted">어느 쪽 입장을 늘릴까요?</p><div style="display:flex;gap:8px"><button class="btn teal" style="flex:1" data-gmfill="s">단계 도전 +1</button><button class="btn teal" style="flex:1" data-gmfill="e">무한 모드 +1</button></div></div></div>';return;}w=sl?'s':el?'e':'';}
 if(!w)return toast('아직 오늘 입장 횟수가 남아 있어요.');if(w==='s'&&!sl||w==='e'&&!el)return toast('아직 오늘 '+(w==='e'?'무한 모드':'단계 도전')+' 입장이 남아 있어요.');if(!take('sec_gm'))return;closeLayer();const d=accDaily();if(w==='e')d.gmeBonus=(d.gmeBonus||0)+1;else d.gmBonus=(d.gmBonus||0)+1;save();SFX.play('magic');toast((w==='e'?'무한 모드':'귀문방어전')+' 입장이 1번 늘었어요!');render();}
function gmOpen(){return !!(gmCfg().open||(typeof TEST!=='undefined'&&TEST));}
function gmAcc(){acc.gm=acc.gm||{};const k=acc.gm;k.c=k.c||0;if(!Array.isArray(k.deck))k.deck=[];k.deck=k.deck.filter((g,i,a)=>GM_G.includes(g)&&a.indexOf(g)===i).slice(0,5);for(const g of GM_G)if(k.deck.length<5&&!k.deck.includes(g))k.deck.push(g);return k;}
// 보상: {c:환수코인, k:아이템, n:수량, egg, kr:무작위 기운 개수}
const GM_KI=['ki_fire','ki_water','ki_wood','ki_earth','ki_metal','ki_yy'],GM_SECN=['sec_errand','sec_dg','sec_kr','sec_active','tal_time'],GM_SECB=['sec_t60','sec_xp50','sec_t60','sec_xp50','sec_t180','sec_xp100','sec_t180','sec_xp100','sec_t300','sec_t480'],GM_EGGS=[10,20,25,30];
// 반복 보상: 구역마다 코인과 무작위 기운을 번갈아 (코인 5~50 · 기운 5~30)
const GM_REP0=[{c:5},{kr:5},{c:15},{kr:10},{c:25},{kr:15},{c:35},{kr:20},{c:50},{kr:30}];
function gmRN(r){const o=rwNorm(r);o.kr=Math.max(0,Math.floor(+(r&&r.kr)||0));return o;}
function gmCoin(s){return Math.round(5+45*(s-1)/29);}
// 첫 클리어 기본: 코인 5~50 + (홀수 단계 무작위 기운 5~30 · 짝수 단계 비서 · 보스 단계 큰 비서 · 10·20·25·30단계 구름알)
function gmRwDef(s){const c=gmCoin(s);if(GM_EGGS.includes(s))return{k:'egg_g3',n:1,c};if(s%3===0)return{k:GM_SECB[s/3-1],n:1,c};if(s%2)return{c,kr:Math.round(5+25*(s-1)/29)};return{k:GM_SECN[(s/2-1)%5],n:1,c};}
function gmRw(s){const r=gmCfg().rw[s-1];return gmRN(r&&(r.c||r.k||r.egg||r.kr)?r:gmRwDef(s));}
function gmRepRw(s){const z=Math.ceil(s/3)-1,L=gmCfg().rep;let v=L&&L[z]!=null?L[z]:GM_REP0[z];if(typeof v==='number')v={c:v};return gmRN(v);}
function gmRwTxt(r){const a=rwParts(r);if(r.kr)a.push('무작위 기운 ×'+r.kr);return a.join(' · ')||'없음';}
function gmGive(r){rwGive(r);const got={};for(let i=0;i<(r.kr||0);i++){const k=GM_KI[Math.floor(Math.random()*GM_KI.length)];acc.inv[k]=(acc.inv[k]||0)+1;got[k]=(got[k]||0)+1;}return got;}
function gmKiHtml(got){const e=Object.entries(got||{});return e.length?'<div class="gmkis">'+e.map(([k,v])=>'<span><img class="px" src="'+ITEMS[k].img+'" alt="'+ITEMS[k].n+'">×'+v+'</span>').join('')+'</div>':'';}
function gmCanPlay(s){const K=gmAcc(),T=typeof TEST!=='undefined'&&TEST;return s>=1&&s<=gmCfg().max&&(T||s<=K.c+1);}
function gmKnobs(){const k=gmCfg().k||{};const B={hp:1,ki0:150,kiM:2,boss:35};const o={};for(const n in B)o[n]=isFinite(+k[n])&&+k[n]>0?+k[n]:B[n];return o;}
/* 이미지 */
const GM_TI={K:0,L:1,I:2,T:3,F:4,P:5,S:6,R:7,W:8};
function gmSrc(k){return 'i/gm/'+k+(k.startsWith('map/bg_')?'.jpg':'.png')+'?'+IMG_V;}
function gmI(k){let o=GMV.ims[k];if(!o){o=GMV.ims[k]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1;if(MODE==='player'&&view==='gm'&&!GMV.G)gmLater();};o.im.onerror=()=>{o.ok=-1;};o.im.src=gmSrc(k);}return o.ok===1?o.im:null;}
let gmLT=0;function gmLater(){clearTimeout(gmLT);gmLT=setTimeout(()=>{if(view==='gm'&&!GMV.G)render();},150);}
function gmIco(k,cols,rows,i,alt){const im=gmI(k);if(!im)return '<span class="gmico txt" data-ik="'+k+'|'+cols+'|'+rows+'|'+i+'">'+(alt||'')+'</span>';const c=i%cols,r=Math.floor(i/cols),ar=+((im.height/rows)/(im.width/cols)).toFixed(4);
 // 칸이 정사각형이 아니어도 가운데 정사각형 부분만 보이게
 if(k==='ui/ui_trigram'){const w=(1/ar).toFixed(4);return '<span class="gmico tall" style="width:calc(var(--s) * '+w+');background-image:url('+gmSrc(k)+');background-size:calc(var(--s) * '+(cols/ar).toFixed(4)+') calc(var(--s) * '+rows+');background-position:calc(var(--s) * '+(-c/ar).toFixed(4)+') calc(var(--s) * '+(-r)+')"></span>';}
 return '<span class="gmico" style="background-image:url('+gmSrc(k)+');background-size:calc(var(--s) * '+cols+') calc(var(--s) * '+(rows*ar).toFixed(4)+');background-position:calc(var(--s) * '+(-c)+') calc(var(--s) * '+(-(r*ar)-(ar-1)/2).toFixed(4)+')"></span>';}
const gmBtnI=(i,a)=>gmIco('ui/ui_btn',4,2,i,a),gmCurI=(i,a)=>gmIco('ui/ui_cur',3,2,i,a);
function gmGuaI(g){if(g==='baek')g='mu';const i=g==='hon'?8:g==='mu'?9:GM_G.indexOf(g);return gmIco('ui/ui_trigram',5,2,i,GM_GS[g]||(g==='hon'?'混':'無'));}
function gmTwKey(Tw){const T=Tw;if(T.g==='baek')return 'tw/baektaek';if(T.g==='hon')return 'tw/honton';if(T.g==='mu')return 'tw/mugeuk';if(T.g==='yang'||T.g==='eum')return 'tw/'+T.g;if(T.g==='tg')return 'tw/tg_'+(T.k||'geongon');return 'tw/'+T.g+'_'+T.t;}
function gmMobKey(m){if(m.boss)return 'mob/boss_'+String(m.boss).padStart(2,'0');if(m.clone)return 'mob/boss_'+String(m.clone).padStart(2,'0');return 'mob/'+GM_MOBIMG[m.k];}
function gmPre(s){const z=GM_ZONE[Math.ceil(s/3)-1][0];['map/bg_'+z,'map/path_'+z,'map/tiles','map/pad','map/pad_k','map/gates','tw/baektaek','fx/fx_hit','fx/fx_summon','fx/fx_mob','fx/fx_boss1','fx/fx_status','ui/ui_btn','ui/ui_cur','ui/ui_trigram'].forEach(gmI);
 GM_G.forEach(g=>{gmI('pj/pj_'+g);for(let t=1;t<=4;t++)gmI('tw/'+g+'_'+t);});['honton','mugeuk','yang','eum','tg_geongon','tg_gamri','tg_jinson','tg_gantae'].forEach(k=>gmI('tw/'+k));gmI('pj/pj_special');
 gmUnl(s).forEach(k=>gmI('mob/'+GM_MOBIMG[k]));if(gmUnl(s).includes('wonhon'))gmI('mob/mob_wonhon_s');if(s%3===0||s>=21)gmI('mob/boss_'+String(Math.ceil(s/3)).padStart(2,'0'));}

/* ---------- 고르기 화면 ---------- */
function vGm(){if(!gmOpen())return krClosed('귀문방어전');const tb='<div class="tmode gmtabs"><button class="'+(GMV.tab!=='end'?'on':'')+'" data-gm="tab" data-t="st">단계 도전</button><button class="'+(GMV.tab==='end'?'on':'')+'" data-gm="tab" data-t="end"><img class="gmeic" src="i/gm/ui/ui_endless.png" alt="" onerror="this.remove()">무한 모드</button></div>';if(GMV.tab==='end')return gmWrapEnd(tb);const K=gmAcc(),C=gmCfg(),T=typeof TEST!=='undefined'&&TEST;['ui/ui_trigram','ui/ui_btn','ui/ui_cur','ui/ui_node','ui/ui_logo','map/bg_'+GM_ZONE[0][0]].forEach(gmI);
 let sel=GMV.stage;if(!gmCanPlay(sel))sel=Math.min(C.max,K.c+1);GMV.stage=sel;
 const NI=gmI('ui/ui_node'),LG=gmI('ui/ui_logo');const zones=GM_ZONE.map(([z,n],zi)=>{const st=[1,2,3].map(j=>zi*3+j);const lock=st[0]>C.max;
  return '<div class="gmzone'+(lock?' lock':'')+'" style="--zf:url('+gmSrc('ui/ui_zone')+')"><div class="gmzbg" style="background-image:url('+gmSrc('map/bg_'+z)+')"></div><div class="gmzh"><b class="serif">'+n+'</b><small>'+(zi+1)+'구역 · '+GM_BOSS[zi]+'</small></div><div class="gmnodes">'+
  st.map(s=>{const ok=gmCanPlay(s),cl=s<=K.c,boss=s%3===0;if(NI){const st=!ok?2:s===sel?4:cl?3:boss?1:0;return '<button class="gmnode img'+(s===sel?' on':'')+'" data-gm="pick" data-s="'+s+'"'+(s>C.max?' disabled':'')+' style="background-image:url('+gmSrc('ui/ui_node')+');background-position:'+st*25+'% 0"><b>'+s+'</b></button>';}
  return '<button class="gmnode'+(boss?' boss':'')+(cl?' clr':'')+(ok?'':' off')+(s===sel?' on':'')+'" data-gm="pick" data-s="'+s+'"'+(s>C.max?' disabled':'')+'>'+(boss?'<i>★</i>':'')+'<b>'+s+'</b>'+(cl?'<em>✓</em>':!ok?'<em>🔒</em>':'')+'</button>';}).join('')+'</div></div>';}).join('');
 const mp=GM_MAPS[sel-1],boss=sel%3===0,un=(GM_INTRO[sel]||[]).map(k=>GM_MOB[k].n),rw=gmRw(sel),cl=sel<=K.c;
 const info='<div class="gminfo"><h3 class="serif">'+sel+'단계 · '+GM_ZONE[Math.ceil(sel/3)-1][1]+(boss?' <span class="gmbt">보스</span>':'')+'</h3>'+
  '<div class="gmfacts"><span>웨이브<b>'+GM_NW(sel)+'</b></span><span>귀문<b>'+mp.p.length+'</b></span><span>설치칸<b>'+mp.s.length+'</b></span><span>최고 차수<b>'+GM_MAXT(sel)+'차'+(GM_TG(sel)?' · 태극':'')+'</b></span></div>'+
  (un.length?'<p class="gmnew">새로 나오는 적 · <b>'+un.join(', ')+'</b></p>':'')+(boss?'<p class="gmnew boss">보스 <b>'+GM_BOSS[sel/3-1]+'</b> — '+GM_BOSSD[sel/3-1]+'</p>':'')+
  '<p class="gmrw">'+(cl?'<span class="done">첫 클리어 보상을 받았어요</span>':'첫 클리어 보상 · <b>'+gmRwTxt(rw)+'</b>')+'<br><small>다시 깨면 · <b>'+gmRwTxt(gmRepRw(sel))+'</b></small>'+'</p>'+
  '<p class="gmday">오늘 남은 입장 <b>'+gmLeft()+'</b> / '+(gmCfg().daily+(accDaily().gmBonus||0))+' <small>매일 오전 6시에 다시 채워져요</small></p>'+((!gmLeft()&&(acc.inv.sec_gm||0)>0)?'<button class="btn soft gmfill" data-gmfill="1"><img class="px" src="'+ITEMS.sec_gm.img+'?'+IMG_V+'" alt="">귀문충전비서 사용 · 입장 +1 (보유 '+acc.inv.sec_gm+')</button>':'')+'<button class="btn gmgo" data-gm="start"'+(gmCanPlay(sel)&&gmLeft()>0?'':' disabled')+'>'+(!gmCanPlay(sel)?'앞 단계를 먼저 깨 주세요':gmLeft()>0?'도전하기':'오늘 입장을 다 썼어요')+'</button></div>';
 const deck='<div class="gmdeck"><h3 class="krh3 serif">괘 편성 <small>5개를 골라요 · 소환과 합성에서 이 괘만 나와요 · 안 고른 괘를 누르면 가장 먼저 고른 괘와 바뀌어요</small></h3><div class="gmdk">'+GM_G.map(g=>'<button class="gmdg'+(K.deck.includes(g)?' on':'')+'" data-gm="deck" data-g="'+g+'" style="--c:'+GM_GC[g]+'">'+gmGuaI(g)+'<b>'+GM_GN[g]+'</b><small>'+GM_ROLE[g]+'</small></button>').join('')+'</div></div>';
 return '<section class="card gmcard"><div class="gmhero">'+(LG?'<div class="gmlogo"><img class="px" src="'+gmSrc('ui/ui_logo')+'" alt=""><h2 class="serif">귀문방어전</h2></div>':'<h2 class="serif">귀문방어전</h2>')+'<p>귀문이 열려 저승의 무리가 선계로 올라와요.<br>여덟 괘의 구름 환수로 진을 쳐서 막아 주세요.</p><div class="gmprog">깬 단계 <b>'+K.c+'</b> / '+C.max+'</div></div>'+
  tb+info+deck+'<div class="gmzones">'+zones+'</div>'+
  '<details class="krrules"><summary>규칙</summary><p>· <b>소환</b>하면 편성한 괘 중 무작위 1차 타워가 빈 자리에 놓여요. 가끔 2·3차, <b>혼돈</b>(아무 타워와 합성 가능), <b>양의</b>(음·양, 이웃 타워 강화)가 나와요.<br>· 같은 괘·같은 차수 타워를 끌어다 겹치면 <b>한 차수 위</b> 타워가 돼요. 괘는 무작위로 다시 정해져요.<br>· 22단계부터는 마주 보는 괘의 4차끼리(건+곤, 감+리, 진+손, 간+태) 합치면 <b>태극</b>, 태극 둘을 합치면 <b>무극</b>(한 판에 하나)이 돼요.<br>· <b>복채</b>는 정예·보스 처치와 미션으로 얻어요. 도박(상위 타워 뽑기), 변괘(괘 바꾸기), 부적(길 위에 쓰는 소모품)에 써요.<br>· 적이 선계문에 닿으면 목숨이 줄어요. 목숨 20이 다 닳거나 <b>보스를 놓치면</b> 실패예요.<br>· 하루에 <b>'+gmCfg().daily+'번</b> 입장할 수 있어요. (도전하기·다시 하기·다음 단계 모두 1번씩) 귀문충전비서로 더 할 수 있어요.<br>· 단계마다 <b>처음 깼을 때</b> 첫 클리어 보상을 주고, 다시 깨면 구역(3단계)마다 정해진 환수코인이나 무작위 기운을 줘요.</p></details></section>';}

/* ---------- 게임 시작 ---------- */
function gmStart(s,end){if(end){if(gmELeft()<=0)return toast('오늘 무한 모드 입장을 다 썼어요');const d=accDaily();d.gme=(d.gme||0)+1;save();s=gmEMap();}else{if(!gmCanPlay(s))return;if(!gmUseEntry())return;}const K=gmAcc(),N=gmKnobs();Object.assign(GM_K,{ki0:N.ki0,kiM:N.kiM,boss:N.boss});GM_K.hpAll=N.hp;if(end){gmPre(30);['mob/boss_11','fx/fx_boss2','fx/fx_rage','fx/fx_baektaek_descend','fx/fx_baektaek_aura','fx/fx_baektaek_attack','fx/fx_baektaek_beam','fx/fx_baektaek_hit','ui/ui_wavebadge'].forEach(gmI);}gmPre(s);
 const G=end?gmNewEndless(s,K.deck):gmNew(s,K.deck);if(!end)G.rlAtk=1+relicV('gmatk')/100;GMV.G=G;GMV.ov='';GMV.done=0;GMV.pause=0;GMV.sel=-1;GMV.drag=null;GMV.tal=null;GMV.spd=1;
 const L=document.getElementById('layer');
 L.innerHTML='<div class="dgw gmw" id="gmw"><div class="gmtop"><div class="gmst"><b>'+(end?'무한 모드':s+'단계')+'</b><small>'+GM_ZONE[Math.ceil(s/3)-1][1]+'</small></div><div class="gmwv"><small>'+(end?'라운드':'웨이브')+'</small><b id="gmW">'+(end?'0':'0/'+G.nW)+'</b><em id="gmWt"></em></div>'+
  '<div class="gmres"><span title="목숨">'+gmCurI(2,'♥')+'<b id="gmL">20</b></span><span title="영기">'+gmCurI(0,'영')+'<b id="gmK">0</b></span><span title="복채">'+gmCurI(1,'복')+'<b id="gmB">0</b></span></div>'+
  '<button class="gmsb gmtix" data-gmb="tix" id="gmTix" hidden>🎫<i id="gmTixN">0</i></button><button class="gmsb" data-gmb="spd" id="gmSpd">×1</button><button class="gmsb" data-gmb="pause" aria-label="일시정지">Ⅱ</button></div>'+
  '<div class="gmboss" id="gmBoss" hidden><b id="gmBn"></b><i><s id="gmBh"></s></i></div>'+
  '<div class="gmmid"><canvas id="gmc"></canvas><div class="gmban" id="gmBan" hidden></div></div>'+
  '<div class="gmsel" id="gmSel"></div>'+
  '<div class="gmbar"><button data-gmb="sum" class="big">'+gmBtnI(0,'召')+'<b>소환</b><small id="gmSc">20</small></button><button data-gmb="up">'+gmBtnI(1,'↑')+'<b>강화</b></button><button data-gmb="gmb">'+gmBtnI(2,'卦')+'<b>도박</b><small>복채 3</small></button>'+
  '<button data-gmb="tal">'+gmCurI(3,'符')+'<b>부적</b></button><button data-gmb="mis">'+gmBtnI(5,'✓')+'<b>미션</b><small id="gmMs"></small></button><button data-gmb="next">'+gmBtnI(7,'»')+'<b>다음</b><small>웨이브</small></button></div><div id="gmov"></div></div>';
 const w=document.getElementById('gmw'),c=document.getElementById('gmc');w.addEventListener('click',gmClick);
 c.addEventListener('pointerdown',gmPD);c.addEventListener('pointermove',gmPM);addEventListener('pointerup',gmPU);document.addEventListener('visibilitychange',gmVis);
 document.documentElement.classList.add('dgon');SFX.play('whoosh');GMV.last=performance.now();GMV.raf=requestAnimationFrame(gmLoop);gmHud(G);gmBanner((end?'무한 모드':s+'단계')+' · '+GM_ZONE[Math.ceil(s/3)-1][1],'곧 첫 웨이브가 와요. 먼저 소환해 두세요!');}
function gmUnbind(){document.documentElement.classList.remove('dgon');removeEventListener('pointerup',gmPU);document.removeEventListener('visibilitychange',gmVis);cancelAnimationFrame(GMV.raf);}
function gmVis(){if(document.hidden)gmPauseMenu();}
function gmLoop(now){const G=GMV.G;if(!G||!document.getElementById('gmc'))return gmUnbind();GMV.raf=requestAnimationFrame(gmLoop);
 let dt=Math.min(.1,(now-GMV.last)/1000);GMV.last=now;
 if(!GMV.pause&&!GMV.done){const n=GMV.spd;for(let i=0;i<n*2;i++)gmStep(G,dt/2);gmEvents(G);}
 gmDraw(G);gmHud(G);}
function gmEvents(G){for(const e of G.ev.splice(0)){const k=e[0];
 if(k==='wave'){SFX.play('whoosh');const L=G.waves[e[1]-1];const b=L.some(x=>x.k==='boss'),el=L.find(x=>GM_MOB[x.k]&&GM_MOB[x.k].el);{const bi=gmBI(G);gmBanner(b?'보스 '+GM_BOSS[bi-1]+' 등장!':e[1]+' 웨이브',b?GM_BOSSD[bi-1]:el?'정예 '+GM_MOB[el.k].n+'이(가) 섞여 있어요':G.endless?(e[1]%10===9?'다음 웨이브에 보스가 와요!':''):(G.nW-e[1])?'남은 웨이브 '+(G.nW-e[1]):'마지막 웨이브!',b);}}
 if(k==='sum'){SFX.play('bubble');const[a,b]=gmSlotXY(G,e[1]);G.fx.push({k:'sumfx',r:0,x:a,y:b,t:0,d:.45});}if(k==='mrg'){SFX.play(e[2]==='tg'||e[2]==='mu'?'fanfare':'magic');const[a,b]=gmSlotXY(G,e[1]);G.fx.push({k:'sumfx',r:e[2]==='tg'?2:e[2]==='mu'?3:1,x:a,y:b,t:0,d:e[2]==='up'?.5:.9});}if(k==='leak')SFX.play('thud');
 if(k==='tix'){SFX.play('coins');gmBanner('🎫 선택권을 얻었어요!','보스 처치 보상 · 위의 🎫 버튼으로 원하는 괘를 골라요');}
 if(k==='baek'){SFX.play('fanfare');gmFeedPush();gmBanner('✨ 신화 · 백택 강림! ✨','모든 귀신을 아는 영수가 진에 내려왔어요');const[a,b]=gmSlotXY(G,e[1]);G.fx.push({k:'bdesc',x:a,y:b,t:0,d:1.9});}
 if(k==='mis'){SFX.play('coins');gmBanner('미션 완료!',e[1].n+' · '+(e[1].rw.ki?'영기 +'+e[1].rw.ki:'복채 +'+e[1].rw.bc));}
 if(k==='die'&&(e[1].boss||e[1].el))SFX.play('boom');
 if(k==='bsk'&&e[2]==='exph2')gmBanner('귀문왕이 분노해요!','술법을 더 자주 써요',1);
 if(k==='bsk'&&e[2]==='exph3')gmBanner('귀문이 활짝 열려요!','흑암 속에서 술법을 두 개씩 써요',1);
 if(k==='bsk'&&e[2]==='phase')gmBanner('오도전륜대왕이 강해져요!','흑암이 내려앉아 타워 사거리가 줄어들어요');
 if(k==='end')setTimeout(()=>gmFinish(),e[1]===1?600:200);}}
function gmBanner(t,s,boss){const b=document.getElementById('gmBan');if(!b)return;if(boss&&s){GMV.tip='👹 '+t.replace(/!$/,'')+' · '+s;GMV.tipT=Date.now()+9000;s='';}b.hidden=false;b.className='gmban'+(boss?' boss':'');b.innerHTML='<b>'+t+'</b>'+(s?'<small>'+s+'</small>':'');b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(GMV.banT);GMV.banT=setTimeout(()=>{b.hidden=true;},boss?1900:1700);}
function gmIcoFix(){if(!document.querySelector('.gmico.txt[data-ik]'))return;document.querySelectorAll('.gmico.txt[data-ik]').forEach(e=>{const[k,c,r,i]=e.dataset.ik.split('|');if(gmI(k))e.outerHTML=gmIco(k,+c,+r,+i,'');});}
function gmHud(G){if((G.icT=(G.icT||0)+1)%30===0)gmIcoFix();const $=id=>document.getElementById(id),set=(id,v)=>{const e=$(id);if(e&&e.textContent!==String(v))e.textContent=v;};if(!$('gmW'))return;
 set('gmW',G.endless?G.w:G.w+'/'+G.nW);set('gmWt',G.w<G.nW?'다음 '+Math.max(0,Math.ceil(G.wt))+'초':'');if(G.loop){const n=G.mobs.filter(m=>!m.boss).length+(G.mobs.some(m=>m.boss)?10:0),el=$('gmL');if(el)el.parentNode.classList.toggle('gmwarn',n>=G.cap*.75);}set('gmL',G.loop?G.mobs.filter(m=>!m.boss).length+(G.mobs.some(m=>m.boss)?10:0)+'/'+G.cap:G.life);set('gmK',fmt(Math.floor(G.ki)));set('gmB',G.bc);set('gmSc','영기 '+gmSumCost(G));set('gmMs',G.mis.filter(m=>m.done).length+'/'+G.mis.length);set('gmSpd','×'+GMV.spd);{const tb=$('gmTix');if(tb){const n=(G.tix||[]).length;if(tb.hidden!==!n)tb.hidden=!n;set('gmTixN',n);}}
 const bs=G.mobs.find(m=>m.boss),bx=$('gmBoss');if(bx){if(!!bs===bx.hidden)bx.hidden=!bs;if(bs){set('gmBn',bs.n+(bs.inv>0?' (무적)':'')+(G.loop&&bs.dl?' · '+Math.max(0,Math.ceil(bs.dl-G.t))+'초':''));$('gmBh').style.width=Math.max(0,bs.hp/bs.mx*100)+'%';}}
 const sl=$('gmSel');if(sl){const i=GMV.sel,T=i>=0?G.tw[i]:null,key=T?i+':'+T.g+T.t+(T.k||'')+':'+(G.up[T.g]||0)+':'+G.bc+':'+(T.dis>0):(GMV.tipT>Date.now()?'tip:'+GMV.tip:'');if(sl.dataset.k!==key){sl.dataset.k=key;sl.innerHTML=T?gmSelHtml(G,i):key?'<small class="gmhint gmtip">'+GMV.tip+'</small>':'<small class="gmhint">타워를 눌러 정보를 보고, 같은 타워끼리 끌어다 겹치면 합성돼요.</small>';}}}
function gmSelHtml(G,i){const T=G.tw[i],S=gmTwStat(G,i),g=T.g,nm=gmTwName(T),role=g==='baek'?'신화 · 사거리 안 모든 적 공격, 보스·정예에게 더 큰 피해':g==='hon'?'와일드카드 · 아무 타워와 합성':g==='mu'?'최종 · 사거리 안 모든 적 공격':g==='yang'?'이웃 타워 공격력 +20% (음과 붙으면 2배)':g==='eum'?'이웃 타워 공격 속도 +20% (양과 붙으면 2배)':g==='tg'?'태극 · 두 괘의 힘을 함께 써요':GM_ROLE[g];
 const tier=T.t<=4?T.t+'차':T.t===5?'태극':T.t===7?'신화':'무극',sup=g==='yang'||g==='eum';
 return '<div class="gmsi">'+gmGuaI(g==='tg'?({geongon:'geon',gamri:'ri',jinson:'jin',gantae:'gan'})[T.k]:g==='yang'||g==='eum'?'hon':g)+'<div><b>'+nm+' <em>'+tier+'</em></b><small>'+role+'</small>'+(sup?'':'<small>공격 '+fmt(Math.round(S.dmg))+' · 초당 '+S.rate.toFixed(2)+' · 사거리 '+S.rng.toFixed(1)+'</small>')+(T.dis>0?'<small class="warn">봉인·붙잡힘 '+T.dis.toFixed(1)+'초</small>':'')+'</div></div>'+
  '<div class="gmsb2">'+(gmNoSell(T)?'<small class="gmhint">판매 불가</small>':'')+(GM_G.includes(g)?'<button data-gmb="chg"'+(G.bc<2?' disabled':'')+'>'+gmBtnI(3,'⇄')+'<span>변괘<small>복채 2</small></span></button>':'')+(gmNoSell(T)?'':'<button data-gmb="sell">'+gmBtnI(4,'₩')+'<span>판매<small>영기 +'+Math.floor(gmTwVal(T)/2)+'</small></span></button>')+'</div>';}

/* ---------- 조작 ---------- */
function gmCell(e){const G=GMV.G,c=document.getElementById('gmc');if(!G||!G.Lo)return null;const r=c.getBoundingClientRect(),L=G.Lo,x=(e.clientX-r.left-L.ox)/L.T,y=(e.clientY-r.top-L.oy)/L.T;return{x,y,cx:Math.floor(x),cy:Math.floor(y)};}
function gmSlotAt(G,cx,cy){return G.mp.s.findIndex(s=>s[0]===cx&&s[1]===cy);}
function gmSlotNear(G,x,y){let b=-1,bd=.75;G.mp.s.forEach((s,i)=>{const d=Math.hypot(s[0]+.5-x,s[1]+.5-y);if(d<bd){bd=d;b=i;}});return b;}
function gmPD(e){if(GMV.pause||GMV.done)return;const G=GMV.G,p=gmCell(e);if(!p)return;e.preventDefault();GMV.px=p.x;GMV.py=p.y;
 if(GMV.tal){if(gmTalUse(G,GMV.tal,p.x,p.y)){SFX.play('boom');}else toast('복채가 모자라요');GMV.tal=null;return;}
 const i=gmSlotNear(G,p.x,p.y);if(i>=0&&G.tw[i])GMV.drag={i,x:p.x,y:p.y,mv:0};else{GMV.sel=-1;}}
function gmPM(e){const p=gmCell(e);if(!p)return;GMV.px=p.x;GMV.py=p.y;const D=GMV.drag;if(D&&Math.hypot(p.x-D.x,p.y-D.y)>.3)D.mv=1;}
function gmPU(e){const D=GMV.drag,G=GMV.G;GMV.drag=null;if(!D||!G||GMV.pause)return;const p=gmCell(e);if(!p)return;const j=gmSlotNear(G,p.x,p.y);
 if(D.mv){if(j>=0&&j!==D.i){if(gmCanMerge(G,D.i,j)){gmMerge(G,D.i,j);GMV.sel=j;}else if(!G.tw[j]){G.tw[j]=G.tw[D.i];G.tw[D.i]=null;GMV.sel=j;SFX.play('tap');}else{const t=G.tw[j];G.tw[j]=G.tw[D.i];G.tw[D.i]=t;GMV.sel=j;SFX.play('tap');}}return;}
 // 탭: 선택한 타워와 합칠 수 있으면 합성, 아니면 선택 바꾸기
 if(GMV.sel>=0&&GMV.sel!==D.i&&gmCanMerge(G,GMV.sel,D.i)){gmMerge(G,GMV.sel,D.i);GMV.sel=D.i;return;}
 GMV.sel=GMV.sel===D.i?-1:D.i;SFX.play('tap');}
function gmClick(e){const t=e.target.closest('[data-gmb]');if(!t)return;e.stopPropagation();const a=t.dataset.gmb,G=GMV.G;if(!G)return;
 if(a==='pause')return gmPauseMenu();if(a==='resume')return gmResume();
 if(a==='spd'){GMV.spd=GMV.spd>=4?1:GMV.spd+1;return SFX.play('tap');}
 if(GMV.done&&!['again','close','nextst'].includes(a))return;
 if(a==='sum'){const r=gmSummon(G);if(r==='ki')toast('영기가 모자라요');else if(r==='full')toast('빈 자리가 없어요. 합성하거나 팔아 주세요');return;}
 if(a==='gmb'){const r=gmGamble(G);if(r==='bc')toast('복채가 3개 필요해요');else if(r==='full')toast('빈 자리가 없어요');else{SFX.play(r===-1?'sad':'fanfare');gmBanner(r===-1?'꽝!':'도박 성공!',r===-1?'다음엔 좋은 괘가 나올 거예요':gmTwName(G.tw[r])+' '+G.tw[r].t+'차');}return;}
 if(a==='chg'){if(gmChange(G,GMV.sel))SFX.play('magic');else toast('복채가 2개 필요해요');return;}
 if(a==='sell'){if(GMV.sel>=0){gmSell(G,GMV.sel);GMV.sel=-1;SFX.play('coins');}return;}
 if(a==='next'){if(G.w>=G.nW)return toast('마지막 웨이브예요');const bonus=G.w>0?Math.max(0,Math.floor(G.wt/2)):0;G.ki+=bonus;gmNextWave(G);if(bonus)gmBanner('서둘러 불렀어요','영기 +'+bonus);return;}
 if(a==='tix'){GMV.ov='tix';GMV.pause=1;return gmTixPanel();}
 if(a==='tixg'){const r=gmUseTix(G,t.dataset.g);if(r==='full')toast('빈 자리가 없어요. 합성하거나 팔아 주세요');else if(r){SFX.play(r.g==='baek'?'fanfare':'magic');}return (G.tix.length&&r!=='full')?gmTixPanel():gmResume();}
 if(a==='up'){GMV.ov='up';GMV.pause=1;return gmUpPanel();}
 if(a==='upg'){if(gmUp(G,t.dataset.g))SFX.play('up');else toast('영기가 모자라요');return gmUpPanel();}
 if(a==='tal'){GMV.ov='tal';GMV.pause=1;return gmOv(gmPan('<h3 class="serif">부적</h3><p class="muted">고른 뒤 길 위를 누르면 그 자리에 써요.</p><div class="gmtals">'+Object.entries(GM_TAL).map(([k,d],i)=>'<button data-gmb="talk" data-k="'+k+'"'+(G.bc<d.bc?' disabled':'')+'>'+gmCurI(3+i,'符')+'<b>'+d.n+'</b><small>'+d.d+'</small><em>복채 '+d.bc+'</em></button>').join('')+'</div>'+gmPB('resume','닫기',1)));}
 if(a==='talk'){GMV.tal=t.dataset.k;gmResume();return gmBanner(GM_TAL[GMV.tal].n,'쓸 자리를 눌러 주세요');}
 if(a==='mis'){GMV.ov='mis';GMV.pause=1;return gmOv(gmPan('<h3 class="serif">미션</h3><ul class="gmmis">'+G.mis.map(m=>'<li class="'+(m.done?'done':'')+'"><b>'+m.n+'</b><small>'+(m.rw.ki?'영기 +'+m.rw.ki:'복채 +'+m.rw.bc)+'</small><em>'+(m.done?'완료':m.v+'/'+m.goal)+'</em></li>').join('')+'</ul>'+gmPB('resume','닫기',1)));}
 if(a==='quit'){GMV.ov='quit';return gmOv(gmPan('<h3 class="serif">그만할까요?</h3><p>지금 그만두면 실패로 끝나요.</p><div class="gmpbs">'+gmPB('resume','계속하기')+gmPB('quitok','그만하기',1)+'</div>'));}
 if(a==='quitok'){G.over=2;G.quit=1;GMV.pause=0;return gmFinish();}
 if(a==='again'){const s=G.s,e=G.endless;if((e?gmELeft():gmLeft())<=0){toast('오늘 입장 횟수를 다 썼어요');return;}gmUnbind();GMV.G=null;return gmStart(s,e);}
 if(a==='nextst'){const s=G.s+1;if(gmLeft()<=0){toast('오늘 입장 횟수를 다 썼어요');return;}gmUnbind();GMV.G=null;GMV.stage=s;return gmCanPlay(s)?gmStart(s):(closeLayer(),render());}
 if(a==='close'){gmUnbind();GMV.G=null;closeLayer();render();}}
function gmOv(h){const o=document.getElementById('gmov');if(o)o.innerHTML=h?'<div class="gmovb">'+h+'</div>':'';}
function gmPan(h,c){return '<div class="gmpan'+(c?' '+c:'')+'">'+h+'</div>';}
function gmPB(a,t,soft){return '<button class="btn '+(soft?'soft':'')+' gmpb" data-gmb="'+a+'">'+t+'</button>';}
function gmUpPanel(){const G=GMV.G;gmOv(gmPan('<h3 class="serif">괘 강화</h3><p class="muted">한 번에 공격력 +10% · 최대 '+gmUpMax(G)+'단계 · 이번 판에서만 유지돼요.</p><div class="gmups">'+G.deck.map(g=>{const l=G.up[g]||0,c=gmUpCost(G,g);return '<div class="gmupr" style="--c:'+GM_GC[g]+'">'+gmGuaI(g)+'<b>'+GM_GN[g]+'<small>'+GM_ROLE[g]+(G.loop?' · '+gmTyN(g):'')+'</small></b><em>'+l+'/'+gmUpMax(G)+'</em><button class="btn sm" data-gmb="upg" data-g="'+g+'"'+(l>=gmUpMax(G)||G.ki<c?' disabled':'')+'>'+(l>=gmUpMax(G)?'최대':'영기 '+fmt(c))+'</button></div>';}).join('')+'</div><p class="muted">영기 <b>'+fmt(Math.floor(G.ki))+'</b></p>'+gmPB('resume','닫기',1)));}
function gmPauseMenu(){const G=GMV.G;if(!G||GMV.done||GMV.ov)return;GMV.pause=1;GMV.ov='pause';GMV.drag=null;
 gmOv(gmPan('<h3 class="serif">잠시 멈춤</h3><div class="gmfacts"><span>웨이브<b>'+G.w+'/'+G.nW+'</b></span><span>목숨<b>'+G.life+'</b></span><span>처치<b>'+G.kills+'</b></span></div><div class="gmpbs">'+gmPB('resume','계속하기')+gmPB('quit','그만하기',1)+'</div>'));}
function gmResume(){if(GMV.done)return;GMV.ov='';GMV.pause=0;gmOv('');GMV.last=performance.now();}
function gmFinish(){const G=GMV.G;if(!G||GMV.done)return;GMV.done=1;GMV.pause=1;GMV.ov='end';if(G.endless)return gmFinishEnd(G);const K=gmAcc(),win=G.over===1,first=win&&G.s>K.c;let rw=null;
 let rep=null,got=null;if(first){rw=gmRw(G.s);got=gmGive(rw);K.c=G.s;save();if(G.s>=30)titleCheck();}else if(win){rep=gmRepRw(G.s);got=gmGive(rep);save();}SFX.play(win?'fanfare':G.quit?'ok':'sad');
 const nx=win&&G.s<30&&gmCanPlay(G.s+1);
 gmOv(gmPan('<h3 class="serif">'+(win?G.s+'단계 방어 성공!':G.quit?'그만뒀어요':G.bossOut?'보스를 놓쳤어요':'귀문이 뚫렸어요')+'</h3><div class="gmfacts"><span>웨이브<b>'+G.w+'/'+G.nW+'</b></span><span>남은 목숨<b>'+G.life+'</b></span><span>처치<b>'+G.kills+'</b></span><span>시간<b>'+dgClock(Math.round(G.t))+'</b></span></div>'+
  (rw?'<div class="gmgot">첫 클리어 보상 · <b>'+gmRwTxt(rw)+'</b>'+gmKiHtml(got)+'</div>':rep?'<div class="gmgot">반복 클리어 보상 · <b>'+gmRwTxt(rep)+'</b>'+gmKiHtml(got)+'</div>':'')+
  '<p class="muted">오늘 남은 입장 <b>'+gmLeft()+'</b></p><div class="gmpbs">'+(nx?gmPB('nextst','다음 단계'):'')+gmPB('again','다시 하기',nx)+gmPB('close','나가기',1)+'</div>',win?'win':'lose'));}

/* ---------- 그리기 ---------- */
function gmLayout(G,W,H){const T=Math.floor(Math.min(W/9.3,H/13.1));G.Lo={T,ox:Math.round((W-9*T)/2),oy:Math.round((H-12*T)/2+T*.3),W,H};}
function gmSheet(x,im,cols,rows,c,r,dx,dy,dh,flip,al){const cw=im.width/cols,ch=im.height/rows,dw=dh*cw/ch;x.save();if(al!=null)x.globalAlpha=al;x.translate(dx,dy);if(flip)x.scale(-1,1);x.drawImage(im,c*cw,r*ch,cw,ch,-dw/2,-dh,dw,dh);x.restore();}
function gmDraw(G){const cv=document.getElementById('gmc');if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 if(!G.Lo||G.Lo.W!==W||G.Lo.H!==H)gmLayout(G,W,H);const x=cv.getContext('2d'),L=G.Lo,T=L.T,z=GM_ZONE[G.endless?G.zi:Math.ceil(G.s/3)-1][0];x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
 x.fillStyle='#120d1c';x.fillRect(0,0,W,H);
 const bg=gmI('map/bg_'+z);if(bg){if(!G.bgc||G.bgk!==W+'x'+H+z)gmBgCache(G,bg,W,H,z,dpr);x.drawImage(G.bgc,0,0,W,H);}
 x.translate(L.ox,L.oy);const P=(gx,gy)=>[gx*T,gy*T];
 if(!bg){x.fillStyle='#2a2a33';x.fillRect(0,0,9*T,12*T);}
 // 길
 const pt=gmI('map/path_'+z);if(pt&&(!G.pat||G.patT!==T)){const k=T*2/pt.width,c=document.createElement('canvas');c.width=Math.ceil(pt.width*k);c.height=Math.ceil(pt.height*k);c.getContext('2d').drawImage(pt,0,0,c.width,c.height);G.pat=x.createPattern(c,'repeat');G.patT=T;}
 x.save();x.beginPath();const seen={};for(const p of G.mp.p){for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i];const x0=Math.min(a,c),x1=Math.max(a,c),y0=Math.max(0,Math.min(b,d)),y1=Math.min(11,Math.max(b,d));const k=x0+','+y0+','+x1+','+y1;if(seen[k])continue;seen[k]=1;x.rect(x0*T+T*.06,y0*T+T*.06,(x1-x0+1)*T-T*.12,(y1-y0+1)*T-T*.12);}}
 x.lineJoin='round';x.strokeStyle='rgba(255,226,170,.38)';x.lineWidth=T*.26;x.stroke();x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=T*.12;x.stroke();x.fillStyle=G.pat||'#6b5236';x.fill();x.fillStyle='rgba(255,240,210,.06)';x.fill();x.restore();
 // 지형
 const ti=gmI('map/tiles');for(const k in G.mp.t){if(k==='K')continue;for(const[cx,cy]of G.mp.t[k]){if(ti){const cw=ti.width/3;x.drawImage(ti,(GM_TI[k]%3)*cw,Math.floor(GM_TI[k]/3)*cw,cw,cw,cx*T,cy*T,T,T);}else{x.fillStyle={L:'#c4452a',T:'#3c5a3c',P:'#6a8a3a',S:'#8a8a96',F:'rgba(180,180,200,.45)',I:'rgba(150,220,250,.45)',R:'rgba(120,120,130,.55)',W:'rgba(170,240,220,.45)'}[k]||'#555';x.fillRect(cx*T+3,cy*T+3,T-6,T-6);}}}
 // 문
 const gt=gmI('map/gates');if(G.loop){const a=G.mp.p[0][0];gmGate(x,gt,0,(a[0]+.5)*T,(a[1]+.4)*T,T);}else for(const p of G.mp.p){const a=p[0],b=p[p.length-1];gmGate(x,gt,0,(a[0]+.5)*T,.55*T,T);gmGate(x,gt,1,(b[0]+.5)*T,(b[1]>=12?12.35:b[1]+.95)*T,T);}
 // 받침 · 결계석
 const pad=gmI('map/pad'),K=new Set((G.mp.t.K||[]).map(c=>c+''));const mrg=GMV.drag?GMV.drag.i:GMV.sel;
 G.mp.s.forEach((s,i)=>{const cx=(s[0]+.5)*T,cy=(s[1]+.5)*T;if(K.has(s+'')&&!gmI('map/pad_k')){if(ti){}else{x.fillStyle='rgba(255,205,60,.5)';x.fillRect(s[0]*T+4,s[1]*T+4,T-8,T-8);}}
  const hl=mrg>=0&&mrg!==i&&gmCanMerge(G,mrg,i),st=G.tw[i]&&G.tw[i].dis>0?2:hl?1:0,pk=K.has(s+'')&&st===0?gmI('map/pad_k'):null;
  if(pk){const pw=T*1.3,ph=pw*pk.height/pk.width;x.drawImage(pk,cx-pw/2,cy+T*.2-ph*.35,pw,ph);}else if(pad){const cw=pad.width/3;const pw=T*1.3,ph=pw*pad.height/cw;x.drawImage(pad,st*cw,0,cw,pad.height,cx-pw/2,cy+T*.2-ph*.35,pw,ph);}else{x.fillStyle=st===1?'rgba(255,220,120,.55)':'rgba(240,240,255,.22)';x.beginPath();x.ellipse(cx,cy+T*.12,T*.42,T*.26,0,0,7);x.fill();}
  if(K.has(s+'')&&!pk){x.save();x.strokeStyle='rgba(120,255,200,.75)';x.shadowColor='#7fffd0';x.shadowBlur=8;x.lineWidth=2.5;x.beginPath();x.ellipse(cx,cy+T*.14,T*.44,T*.22,0,0,7);x.stroke();x.restore();}
  if(hl){x.strokeStyle='rgba(255,224,120,'+(.5+.4*Math.sin(G.t*8))+')';x.lineWidth=3;x.beginPath();x.ellipse(cx,cy+T*.12,T*.46,T*.3,0,0,7);x.stroke();}});
 // 장판
 for(const zn of G.zones){const pj=gmI('pj/pj_gon');x.save();x.globalAlpha=Math.min(1,zn.t)*.75;if(zn.k==='gon'&&pj){const cw=pj.width/4,f=1+Math.floor(G.t*6)%3,r=zn.r*T*1.15;x.drawImage(pj,f*cw,(Math.min(4,zn.tier||1)-1)*cw,cw,cw,zn.x*T-r,zn.y*T-r*.7,r*2,r*1.4);}else{x.fillStyle=zn.k==='frost'?'rgba(140,210,255,.35)':'rgba(170,120,60,.35)';x.beginPath();x.ellipse(zn.x*T,zn.y*T,zn.r*T,zn.r*T*.7,0,0,7);x.fill();}x.restore();}
 // 선택 타워 사거리
 if(GMV.sel>=0&&G.tw[GMV.sel]){const S=gmTwStat(G,GMV.sel),[sx,sy]=gmSlotXY(G,GMV.sel);x.strokeStyle='rgba(255,240,200,.5)';x.fillStyle='rgba(255,240,200,.08)';x.lineWidth=2;x.beginPath();x.arc(sx*T,sy*T,S.rng*T,0,7);x.fill();x.stroke();}
 // 몹 + 타워 (y 순)
 const D=[];G.tw.forEach((t,i)=>{if(t&&!(GMV.drag&&GMV.drag.mv&&GMV.drag.i===i))D.push([G.mp.s[i][1]+.8,0,i]);});for(const m of G.mobs)D.push([m.fl?m.y+5:m.y+.3,1,m]);D.sort((a,b)=>a[0]-b[0]);
 for(const m of G.mobs){const cx=m.x*T,cy=(m.y+.15)*T,p=.85+.08*Math.sin(G.t*4+m.id);
  if(m.k==='nachal')gmCellImg(x,'fx/fx_mob',4,3,1,cx,cy,T*2.2*p,.55);if(m.k==='geuseun'&&!m.disp)gmCellImg(x,'fx/fx_mob',4,3,7,cx,cy,T*2*p,.5);
  if(m.boss===4&&!(m.sl.length||m.shred>0))gmCellImg(x,'fx/fx_boss1',4,3,3,cx,cy-T*.3,T*1.8,.55);if(m.boss===10&&m.ph>=2){x.save();gmCellImg(x,'fx/fx_boss1',4,3,11,cx,cy-T*.9,T*2.2*p,.7);x.restore();}}
 for(const d of D){if(d[1])gmDrawMob(x,G,d[2],T);else gmDrawTw(x,G,d[2],T);}
 // 탄환
 for(const p of G.pj){const hs=p.g==='hon',im=gmI(hs?'pj/pj_special':'pj/pj_'+p.g);if(im){const cw=im.width/4,ch=hs?im.height/2:cw;x.save();x.translate(p.x*T,p.y*T);x.rotate(p.a||0);x.drawImage(im,0,hs?0:(p.tier-1)*cw,cw,ch,-T*.45,-T*.45,T*.9,T*.9);x.restore();}else{x.fillStyle=GM_GC[p.g]||'#fff';x.beginPath();x.arc(p.x*T,p.y*T,T*(.08+.02*p.tier),0,7);x.fill();}}
 for(const l of G.lines){x.save();x.globalAlpha=1-l.t/l.d;x.strokeStyle=l.c;x.lineWidth=l.w;x.shadowColor=l.c;x.shadowBlur=8;x.beginPath();x.moveTo(l.x*T,l.y*T);if(l.bolt){const n=5;for(let k=1;k<n;k++){const f=k/n;x.lineTo((l.x+(l.x2-l.x)*f)*T+(Math.random()-.5)*T*.25,(l.y+(l.y2-l.y)*f)*T+(Math.random()-.5)*T*.25);}}x.lineTo(l.x2*T,l.y2*T);x.stroke();x.restore();}
 // 이펙트
 const FXM={heal:6,dispel:3,ptrail:4,grow:10,split:9,spawn:11},FXB={pot:1,frost:2,venom:6,wind:10,jump:5,clone:8};
 const FXB2={bgate:0,bring:1,bpillar:2,bchain:3,bstamp:4,bhole:5,bwave:6,bdome:7};
 for(const f of G.fx){const k=f.t/f.d,al=1-k*k;
  if(f.k==='bdesc'){if(!gmCellImg(x,'fx/fx_baektaek_descend',4,3,Math.min(11,Math.floor(k*12)),f.x*T,(f.y-.9)*T,T*3.2,1)){x.strokeStyle='rgba(200,255,240,'+(1-k)+')';x.lineWidth=4;x.beginPath();x.arc(f.x*T,f.y*T,T*(.4+1.4*k),0,7);x.stroke();}continue;}
  if(f.k==='bcast'){gmCellImg(x,'fx/fx_baektaek_attack',4,2,Math.min(7,Math.floor(k*8)),f.x*T,f.y*T,T*2.3,1);continue;}
  if(f.k==='bhit'){gmCellImg(x,'fx/fx_baektaek_hit',4,2,Math.min(7,Math.floor(k*8)),f.x*T,f.y*T,T*(f.big?1.5:.95),1);continue;}
  if(f.k==='bbeam'){const im=gmI('fx/fx_baektaek_beam'),dx=(f.x2-f.x)*T,dy=(f.y2-f.y)*T,L=Math.hypot(dx,dy);x.save();x.globalAlpha=Math.min(1,(1-k)*1.6);x.translate(f.x*T,f.y*T);x.rotate(Math.atan2(dy,dx));
   if(im){const ch=im.height/4,fr=Math.floor(f.t*24)%4;x.drawImage(im,0,fr*ch,im.width,ch,0,-T*.2,L,T*.4);}else{x.strokeStyle='#e8fff4';x.lineWidth=3;x.shadowColor='#7fe8d0';x.shadowBlur=8;x.beginPath();x.moveTo(0,0);x.lineTo(L,0);x.stroke();}x.restore();continue;}
  if(f.k==='btx'){x.font='bold '+Math.round(T*.34)+'px sans-serif';x.textAlign='center';x.lineWidth=3;x.strokeStyle='rgba(20,0,30,'+(1-k)+')';x.fillStyle='rgba(230,170,255,'+(1-k)+')';x.strokeText(f.s,f.x*T,(f.y-k*.4)*T);x.fillText(f.s,f.x*T,(f.y-k*.4)*T);continue;}
  if(FXB2[f.k]!=null){if(f.mid){const mm=G.mobs.find(o=>o.id===f.mid);if(mm){f.x=mm.x;f.y=mm.y;}}let px=f.x,py=f.y;if(f.i!=null){[px,py]=gmSlotXY(G,f.i);py-=.2;}else py-=.4;const a2=f.k==='bdome'?.8:f.t<.15?f.t/.15:Math.min(1,(f.d-f.t)*2.5);
   if(!gmCellImg(x,'fx/fx_boss2',4,2,FXB2[f.k],px*T,py*T,T*(f.i!=null?1.5:f.k==='bdome'?2.1:2.4)*(f.k==='bdome'?1:1+.15*k),a2)){x.strokeStyle='rgba(190,110,255,'+a2+')';x.lineWidth=3;x.beginPath();x.arc(px*T,py*T,T*.6,0,7);x.stroke();}continue;}
  if(f.k==='hit'){const hs=f.g==='hon',im=gmI(hs?'pj/pj_special':'pj/pj_'+f.g);if(im){const cw=im.width/4,ch=hs?im.height/2:cw,c=1+Math.min(2,Math.floor(k*3)),s=T*(.8+.15*f.t2);x.drawImage(im,c*cw,hs?0:(Math.min(4,f.t2)-1)*cw,cw,ch,f.x*T-s/2,f.y*T-s/2,s,s);}else{x.fillStyle='rgba(255,240,200,'+(1-k)+')';x.beginPath();x.arc(f.x*T,f.y*T,T*.25*(1+k),0,7);x.fill();}}
  else if(f.k==='die'){if(!gmCellImg(x,'fx/fx_hit',4,2,4+Math.min(3,Math.floor(k*4)),f.x*T,(f.y-.2-k*.4)*T,T*(f.boss?1.6:.9),1)){x.fillStyle='rgba(150,200,255,'+(.6*(1-k))+')';x.beginPath();x.arc(f.x*T,(f.y-k*.6)*T,T*.18*(1+k),0,7);x.fill();}}
  else if(f.k==='sumfx'){const[sx,sy]=[f.x,f.y];if(!gmCellImg(x,'fx/fx_summon',4,4,f.r*4+Math.min(3,Math.floor(k*4)),sx*T,(sy-.2)*T,T*(f.r>=2?2.2:1.3),1)){x.strokeStyle='rgba(255,240,200,'+(1-k)+')';x.lineWidth=3;x.beginPath();x.arc(sx*T,sy*T,T*(.3+.5*k),0,7);x.stroke();}}
  else if(f.k==='crit'){x.font='bold '+Math.round(T*.38)+'px sans-serif';x.textAlign='center';x.fillStyle='rgba(255,220,90,'+(1-k)+')';x.fillText('치명!',f.x*T,(f.y-.6-k*.5)*T);}
  else if(f.i!=null){const[sx,sy]=gmSlotXY(G,f.i);const ok=f.k==='blade'?gmCellImg(x,'fx/fx_boss1',4,3,0,sx*T,(sy-.2)*T,T*1.4,al):gmCellImg(x,'fx/fx_mob',4,3,f.k==='grab'?5:0,sx*T,(sy-.15)*T,T*1.3,f.t<.25?f.t*4:Math.min(1,(f.d-f.t)*3));
   if(!ok){x.strokeStyle=f.k==='seal'?'rgba(40,30,60,.9)':f.k==='grab'?'rgba(120,200,220,.8)':'rgba(200,200,220,.9)';x.lineWidth=3;x.beginPath();x.arc(sx*T,sy*T-T*.2,T*.45,0,7);x.stroke();}}
  else if(FXM[f.k]!=null||FXB[f.k]!=null){const ok=FXM[f.k]!=null?gmCellImg(x,'fx/fx_mob',4,3,FXM[f.k],f.x*T,(f.y-.1)*T,T*(1+.5*k)*(f.k==='spawn'?1.6:1.2),al):gmCellImg(x,'fx/fx_boss1',4,3,FXB[f.k],f.x*T,(f.y-.2)*T,T*(1.4+.6*k),al);
   if(!ok){x.strokeStyle='rgba(255,255,255,'+(1-k)+')';x.lineWidth=3;x.beginPath();x.arc(f.x*T,f.y*T,T*(.3+1.1*k),0,7);x.stroke();}}
  else if(f.k.startsWith('tal_')){const c={tal_seal:'200,200,230',tal_fire:'255,140,60',tal_frost:'150,220,255'}[f.k];x.strokeStyle='rgba('+c+','+(1-k)+')';x.lineWidth=5;x.beginPath();x.arc(f.x*T,f.y*T,T*(.3+1.1*k),0,7);x.stroke();gmCellImg(x,'ui/ui_cur',3,2,{tal_seal:3,tal_fire:4,tal_frost:5}[f.k],f.x*T,(f.y-.3-k*.5)*T,T*.9,1-k);}}
 // 끌기 · 부적 겨냥
 if(GMV.drag&&GMV.drag.mv){const T0=G.tw[GMV.drag.i];if(T0){x.globalAlpha=.85;gmTwSprite(x,G,T0,GMV.px*T,(GMV.py+.4)*T,T);x.globalAlpha=1;}}
 if(GMV.tal){x.strokeStyle='rgba(255,230,150,.8)';x.setLineDash([6,6]);x.lineWidth=2;x.beginPath();x.arc(GMV.px*T,GMV.py*T,(GMV.tal==='frost'?1.5:1.2)*T,0,7);x.stroke();x.setLineDash([]);}}
function gmCellImg(x,k,cols,rows,i,cx,cy,sz,al){const im=gmI(k);if(!im)return 0;const cw=im.width/cols,ch=im.height/rows,c=i%cols,r=Math.floor(i/cols),h=sz*ch/cw;x.save();if(al!=null)x.globalAlpha=Math.max(0,Math.min(1,al));x.drawImage(im,c*cw,r*ch,cw,ch,cx-sz/2,cy-h/2,sz,h);x.restore();return 1;}
const GM_ST={seal:0,stun:1,grab:2};
// 배경: 세로로 화면 높이에 맞춰 원래 비율로 그리고(넓은 화면에서 확대 X), 남는 양옆은 흐리고 어둡게 채움
function gmBgCache(G,bg,W,H,z,dpr){const c=document.createElement('canvas');c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);const x=c.getContext('2d');x.scale(dpr,dpr);x.imageSmoothingQuality='high';
 const T=G.Lo.T,r=Math.max(H/bg.height,9.6*T/bg.width),w=bg.width*r,h=bg.height*r,ox=(W-w)/2,oy=Math.min(0,(H-h)/2);
 if(w<W-2){const rc=Math.max(W/bg.width,H/bg.height);try{x.filter='blur(10px) brightness(.45) saturate(.8)';}catch(e){}x.drawImage(bg,(W-bg.width*rc)/2,(H-bg.height*rc)/2,bg.width*rc,bg.height*rc);x.filter='none';x.fillStyle='rgba(8,4,16,.35)';x.fillRect(0,0,W,H);
  const g1=x.createLinearGradient(ox-30,0,ox+40,0);g1.addColorStop(0,'rgba(8,4,16,.0)');g1.addColorStop(1,'rgba(8,4,16,0)');}
 x.drawImage(bg,ox,oy,w,h);
 if(w<W-2){for(const [a,b] of [[ox,ox+60],[ox+w,ox+w-60]]){const g=x.createLinearGradient(a,0,b,0);g.addColorStop(0,'rgba(8,4,16,.75)');g.addColorStop(1,'rgba(8,4,16,0)');x.fillStyle=g;x.fillRect(Math.min(a,b),0,60,H);}}
 x.fillStyle='rgba(10,6,20,.15)';x.fillRect(0,0,W,H);G.bgc=c;G.bgk=W+'x'+H+z;}
function gmGate(x,im,c,cx,by,T){if(im){const cw=im.width/2,h=T*1.7,w=h*cw/im.height;x.drawImage(im,c*cw,0,cw,im.height,cx-w/2,by-h,w,h);}else{x.fillStyle=c?'#e9c75a':'#9a2236';x.beginPath();x.arc(cx,by-T*.35,T*.38,0,7);x.fill();}}
function gmTwSprite(x,G,Tw,cx,by,T){const im=gmI(gmTwKey(Tw));const d=Tw.dir==null?2:Tw.dir;const map=[[2,0],[1,0],[0,0],[1,1],[2,1],[3,1],[4,0],[3,0]][d];
 if((Tw.g==='tg'&&!gmI('tw/tg_'+Tw.k))||Tw.g==='mu'&&!im){x.save();x.translate(cx,by-T*.55);x.rotate(G.t*1.2);x.strokeStyle=Tw.g==='mu'?'rgba(255,245,200,.85)':'rgba(255,255,255,.7)';x.lineWidth=3;x.beginPath();x.arc(0,0,T*.62,0,7);x.stroke();if(Tw.g==='tg'){x.fillStyle='rgba(220,60,60,.45)';x.beginPath();x.arc(0,0,T*.62,0,Math.PI);x.fill();x.fillStyle='rgba(60,90,220,.45)';x.beginPath();x.arc(0,0,T*.62,Math.PI,7);x.fill();}x.restore();}
 if(im){const h=im.height/2*1.5*T/143;gmSheet(x,im,5,2,map[0],Tw.at>0?1:0,cx,by,h,map[1]);}
 else{const r=T*(.26+.05*Math.min(4,Tw.t));x.fillStyle=GM_GC[Tw.g]||(Tw.g==='hon'?'#e0c050':Tw.g==='yang'?'#ffe08a':Tw.g==='eum'?'#8a90d0':'#fff');x.strokeStyle='#1a1424';x.lineWidth=2;x.beginPath();x.arc(cx,by-r,r,0,7);x.fill();x.stroke();
  x.fillStyle='#1a1424';x.font='bold '+Math.round(r*1.1)+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(GM_GS[Tw.g]||({baek:'白',hon:'混',mu:'無',yang:'陽',eum:'陰',tg:'☯'})[Tw.g],cx,by-r);x.textBaseline='alphabetic';
  if(Tw.t<=4){x.fillStyle='#fff3c0';for(let k=0;k<Tw.t;k++){x.beginPath();x.arc(cx-(Tw.t-1)*T*.07+k*T*.14,by-r*2-T*.08,T*.05,0,7);x.fill();}}}}
function gmDrawTw(x,G,i,T){const Tw=G.tw[i],s=G.mp.s[i],cx=(s[0]+.5)*T,by=(s[1]+.78)*T;const k=Math.min(1,Tw.born*4);if(Tw.g==='baek')gmCellImg(x,'fx/fx_baektaek_aura',4,1,Math.floor(G.t*6)%4,cx,by-T*.08,T*1.35,.95);x.save();if(k<1){x.globalAlpha=k;}gmTwSprite(x,G,Tw,cx,by-(1-k)*T*.3,T);x.restore();
 if(GMV.sel===i){x.strokeStyle='#ffe9a0';x.lineWidth=2;x.beginPath();x.ellipse(cx,by-T*.1,T*.44,T*.18,0,0,7);x.stroke();}
 const si=Tw.dis>0?GM_ST[Tw.disK||'seal']:Tw.chill>0?5:Tw.poi>0?6:Tw.nb>0?3:-1;if(si>=0&&!gmCellImg(x,'fx/fx_status',3,3,si,cx+T*.34,by-T*1.15,T*.42,1)){x.font=Math.round(T*.32)+'px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText(['⛓','✦','✋','✕','~','❄','☠'][si],cx+T*.3,by-T*1.1);}}
function gmDrawMob(x,G,m,T){const im=gmI(gmMobKey(m)),big=m.boss||m.clone,rows=big?3:2,cx=m.x*T,by=(m.y+.3)*T-(m.fl?T*.35:0);
 if(m.boss&&(m.boss===11&&m.ph>=2||G.loop&&m.dl&&m.dl-G.t<15))gmCellImg(x,'fx/fx_rage',4,1,Math.floor(G.t*8)%4,cx,by-T*.45,T*(m.boss===11&&m.ph>=3?2.4:2),.9);
 const sz=(m.grow||1),al=m.hid?.3:m.clone?.6:m.inv>0?.55+.3*Math.sin(G.t*20):1;
 if(m.fl){x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(cx,(m.y+.3)*T,T*.25,T*.1,0,0,7);x.fill();}
 if(im){const h=im.height/rows/256*(big?3.4:2.1)*T*sz,side=Math.abs(m.dx||1)>=Math.abs(m.dy||0);let c,r,fl=0;
  if(m.hit>0){c=2;r=1;}else if(m.stop>0||m.stun>0){c=0;r=1;}else if(side||m.fl){c=Math.floor(G.t*7+m.id)%4;r=0;fl=(m.dx||1)<0;}else{c=m.dy>0?0:1;r=1;}
  gmSheet(x,im,4,rows,c,r,cx,by+(r===1&&!m.hit?Math.sin(G.t*9+m.id)*T*.03:0),h,fl,al);}
 else{const D=GM_MOB[m.k],r=T*.26*(big?1.6:(D?D.sz:1))*sz;x.globalAlpha=al;x.fillStyle=m.boss?'#7a1020':m.el?'#5a2a7a':m.fl?'#22303a':'#3a2630';x.strokeStyle=m.hit>0?'#fff':'#0c0810';x.lineWidth=2;x.beginPath();x.arc(cx,by-r,r,0,7);x.fill();x.stroke();
  x.fillStyle='#f0e6ff';x.font='bold '+Math.round(r*.9)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText((m.n||'?')[0],cx,by-r);x.textBaseline='alphabetic';x.globalAlpha=1;}
 if(!m.boss&&(m.hp<m.mx||m.el)){const D2=GM_MOB[m.k],w=T*(m.el?.9:.6),y=by-T*(.45+.62*((D2&&D2.sz)||1.2))*sz;x.fillStyle='rgba(0,0,0,.6)';x.fillRect(cx-w/2,y,w,4);x.fillStyle=m.el?'#e0a030':'#e04050';x.fillRect(cx-w/2,y,w*Math.max(0,m.hp/m.mx),4);}
 if(m.k==='asura'&&m.hp<m.mx/2)gmCellImg(x,'fx/fx_mob',4,3,2,cx,by-T*.6,T*1.4,.55+.2*Math.sin(G.t*10));
 if(m.hid)gmCellImg(x,'fx/fx_mob',4,3,8,cx,by-T*.5,T*1.2,.6);if(m.boss===5&&m.inv>0)gmCellImg(x,'fx/fx_boss1',4,3,4,cx,by-T*1.2,T*2,.75);if(m.boss===8)gmCellImg(x,'fx/fx_boss1',4,3,9,cx,by-T*1.1,T*1.6,.35);
 const si=m.stop>0?0:m.stun>0?1:m.shred>0?7:m.sl.length?4:-1;if(si>=0&&!m.boss){const yy=by-T*(.75+.62*((GM_MOB[m.k]&&GM_MOB[m.k].sz)||1.2))*sz;if(!gmCellImg(x,'fx/fx_status',3,3,si,cx+T*.3,yy,T*.34,1)&&si<2){x.font=Math.round(T*.3)+'px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText(si?'✦':'⛓',cx,by-T*1.2);}}}

/* ---------- 운영자 ---------- */
function aGmCfg(){const C=gmCfg(),N=gmKnobs();
 return '<div class="card adm"><h2>귀문방어전</h2>'+admOpenRow('gm',C.open)+
  '<div class="admrow"><label class="f">열어 둘 마지막 단계 (1~30)<input type="number" id="gmMax" min="1" max="30" value="'+C.max+'" style="width:80px"></label><label class="f">하루 입장 횟수<input type="number" id="gmDaily" min="0" value="'+C.daily+'" style="width:80px"></label><label class="f">무한 모드 하루 입장<input type="number" id="gmEDaily" min="0" value="'+(C.edaily==null?2:C.edaily)+'" style="width:80px"></label></div><p class="muted">입장을 더 주려면 우편이나 유저 관리에서 <b>귀문충전비서</b>를 지급해요. (출석·월정액 보상으로도 지정할 수 있어요)</p>'+
  '<h3 class="serif adh3">밸런스 손잡이</h3><p class="muted">1이 기본이에요. 숫자를 바꾸면 다음 판부터 바로 적용돼요.</p><div class="admrow">'+
  '<label class="f">적 체력 배율<input type="number" step="0.05" id="gmKhp" value="'+N.hp+'" style="width:80px"></label><label class="f">시작 영기<input type="number" id="gmKki0" value="'+N.ki0+'" style="width:80px"></label><label class="f">처치 영기 배율<input type="number" step="0.1" id="gmKkiM" value="'+N.kiM+'" style="width:80px"></label><label class="f">보스 체력 (지옥졸 몇 마리치)<input type="number" id="gmKboss" value="'+N.boss+'" style="width:80px"></label></div>'+
  '<h3 class="serif adh3">반복 클리어 보상 (구역별)</h3>'+GM_ZONE.map((z,i)=>{const v=gmRepRw(i*3+1);return '<div class="admrow"><b style="min-width:96px">'+(i*3+1)+'~'+(i*3+3)+'단계</b><label class="f">환수코인<input type="number" id="gmRepC'+i+'" min="0" value="'+v.c+'" style="width:70px"></label><label class="f">무작위 기운<input type="number" id="gmRepK'+i+'" min="0" value="'+v.kr+'" style="width:70px"></label></div>';}).join('')+'<p class="muted">이미 깬 단계를 다시 깨면 줘요. 무작위 기운은 6가지 기운 중 하나씩 무작위로 줘요.</p>'+
  '<h3 class="serif adh3">단계별 첫 클리어 보상</h3><p class="muted">기본값: 환수코인 5~50 + 홀수 단계 무작위 기운 5~30, 짝수 단계 비서, 보스 단계 시간단축·경험의 비서, <b>10·20·25·30단계 구름알</b></p>'+
  Array.from({length:30},(_,i)=>{const R=gmRw(i+1);return rwRowHtml('gm'+i+'_',R,(i+1)+'단계'+((i+1)%3===0?' ★':'')).replace(/<\/div>$/,'<label class="f">무작위 기운<input type="number" id="gm'+i+'_kr" min="0" value="'+R.kr+'" style="width:70px"></label></div>');}).join('')+
  (isMain()?'<button class="btn teal" data-x="gmSave">저장</button>':'')+'</div>';}
MAIN_ONLY.add('gmSave');
Object.assign(AD,{async gmSave(){const rw=Array.from({length:30},(_,i)=>{const o=rwRead('gm'+i+'_');if(!o)return gmRw(i+1);o.kr=Math.max(0,Math.floor(+document.getElementById('gm'+i+'_kr').value||0));return o;}),num=id=>+document.getElementById(id).value;
 cfg.gm=Object.assign({},cfg.gm||{},{rep:GM_ZONE.map((z,i)=>({c:Math.max(0,Math.floor(num('gmRepC'+i)||0)),kr:Math.max(0,Math.floor(num('gmRepK'+i)||0))})),edaily:Math.max(0,Math.floor(num('gmEDaily'))),daily:Math.max(0,Math.floor(num('gmDaily'))),max:Math.max(1,Math.min(30,Math.floor(num('gmMax')||30))),rw,k:{hp:num('gmKhp')||1,ki0:num('gmKki0')||150,kiM:num('gmKkiM')||2,boss:num('gmKboss')||35}});await saveGlobal('귀문방어전 설정 변경');render();}});
document.addEventListener('click',e=>{const f=e.target.closest('[data-gmfill]');if(f&&!f.disabled){e.stopPropagation();const v=f.dataset.gmfill;return gmRefill(v==='s'||v==='e'?v:'');}const t=e.target.closest('[data-gm]');if(!t||t.disabled)return;e.stopPropagation();const a=t.dataset.gm;SFX.play('tap');
 if(a==='start')return gmStart(GMV.stage);if(a==='estart')return ueStart();if(a==='tab'){GMV.tab=t.dataset.t;if(GMV.tab==='end'&&db)gmRankLoad(GMEK(weekKey(now())),1).then(()=>{if(view==='gm')render();});return render();}if(a==='pick'){GMV.stage=+t.dataset.s;return render();}
 if(a==='deck'){const K=gmAcc(),g=t.dataset.g;if(K.deck.includes(g))return toast('다른 괘를 누르면 가장 먼저 고른 괘와 바뀌어요');K.deck.shift();K.deck.push(g);save();render();}},true);
if(/[?&](test|mock)/.test(location.search))window.__GM={GMV,gmSrvScore,gmMyScore,get GMR(){return GMR;},wkNow:()=>GMEK(weekKey(now())),gmELeft,gmRankLoad,gmNewEndless,showPet,showRepModal,accDaily,gmLeft,gmSpawn,gmStart,gmStep,gmNew,gmSummon,gmMerge,gmCanMerge,gmNextWave,gmFinish,gmAcc,gmCfg,GM_K,go:v=>{view=v;render();}};
/* ---------- 무한 모드: 주간 랭킹 ---------- */
const GMR={};
// 무한 모드 순위: 라운드 → 클리어 여부 → (클리어면 빠른 시간 / 아니면 처치 수) → 먼저 세운 기록
const gmRkCmp=(a,b)=>b.w-a.w||(b.c||0)-(a.c||0)||(a.c&&b.c?(a.t||0)-(b.t||0):(b.k||0)-(a.k||0))||(a.at||0)-(b.at||0);
async function gmRankLoad(wk,force){const o=GMR[wk];if(o&&!force&&Date.now()-o.t<60000)return o;try{const q=await db.collection('gmweek/'+wk+'/s').orderBy('w','desc').limit(100).get();
 const L=q.docs.map(d=>d.data()).sort(gmRkCmp).slice(0,50);GMR[wk]={list:L,t:Date.now()};gmFixClr(wk,q.docs.map(d=>d.data()));}catch(e){GMR[wk]={list:[],err:1,t:Date.now()};}return GMR[wk];}
/* 서버 기록 점수 (내 기기 기록 제외) — 순위를 못 불러왔으면 내 기기 기록으로 */
function gmSrvScore(wk){const o=GMR[wk];if(!o||o.err)return gmMyScore(wk);const m=o.list.find(r=>r.uid===acc.uid);return m?m.w+(m.c?.5:0):0;}
/* 108라운드 클리어했는데 서버에는 보스 실패로 남은 기록 고치기 (예전 보안 규칙이 같은 라운드 덮어쓰기를 막았음) */
function gmFixClr(wk,all){try{if(!acc||MODE!=='player'||!db)return;const K=gmAcc(),m=all.find(r=>r.uid===acc.uid);if(!(K.eb&&K.eb.wk===wk&&K.eb.c&&m&&m.w>=UE_MAXW&&!m.c))return;
 const d=Object.assign({},m,{c:1,at:Date.now()});db.doc('gmweek/'+wk+'/s/'+acc.uid).set(d).then(()=>{const x=GMR[wk]&&GMR[wk].list.find(r=>r.uid===acc.uid);if(x)x.c=1;if(GMR[wk])GMR[wk].list.sort(gmRkCmp);if(view==='gm')render();}).catch(()=>{});}catch(e){}}
function gmMyBest(wk){const o=GMR[wk],m=o&&o.list.find(r=>r.uid===acc.uid),K=gmAcc();return Math.max(m?m.w:0,(K.eb&&K.eb.wk===wk)?K.eb.w:0);}
// 기록 비교용 점수: 라운드 + 클리어(0.5) — 108라운드 보스 실패 기록을 클리어가 덮어쓰게
function gmMyScore(wk){const o=GMR[wk],m=o&&o.list.find(r=>r.uid===acc.uid),K=gmAcc(),a=m?m.w+(m.c?.5:0):0,b=(K.eb&&K.eb.wk===wk)?K.eb.w+(K.eb.c?.5:0):0;return Math.max(a,b);}
function gmFinishEnd(G){const clr=G.over===1,wk=weekKey(now()),w=G.w,sec=Math.max(1,Math.round(G.t)),prev=gmMyBest(wk),best=w>prev;SFX.play(best?'fanfare':'ok');
 if(clr){const K=gmAcc();if(!K.e108){K.e108=1;save();titleCheck();}}
 if(best){const K=gmAcc();K.eb={wk,w};save();if(db&&MODE==='player'&&w<=sec/12+3)db.doc('gmweek/'+wk+'/s/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,title:acc.title||null,w,c:clr?1:0,k:G.kills,t:sec,at:Date.now(),show:showSnap()}).then(()=>{delete GMR[wk];}).catch(()=>{});}
 gmOv(gmPan('<h3 class="serif">'+(clr?'백팔번뇌를 모두 끊었어요!':G.quit?'무한 모드를 마쳤어요':G.capOut?'귀신이 넘쳐 났어요':G.bossOut?'보스를 시간 안에 못 잡았어요':'귀문이 뚫렸어요')+'</h3>'+(clr?'<p class="gmgot">108라운드 클리어 · 칭호 <b>「백팔번뇌를 끊은 자」</b></p>':'')+'<div class="gmendw">'+gmWB(w,clr,1)+'<small>도달 라운드</small><b>'+w+'</b><em>'+(best?'이번 주 최고 기록!':'이번 주 최고 '+prev+'라운드')+'</em></div><div class="gmfacts"><span>처치<b>'+G.kills+'</b></span><span>시간<b>'+dgClock(sec)+'</b></span></div>'+
  '<p class="muted">오늘 남은 무한 모드 입장 <b>'+gmELeft()+'</b></p><div class="gmpbs">'+gmPB('again','다시 하기')+gmPB('close','나가기',1)+'</div>',best?'win':'lose'));}
function vGmEndOld(){const C=gmCfg(),wk=weekKey(now()),mi=gmEMap(),z=GM_ZONE[Math.ceil(mi/3)-1],o=GMR[wk];if(!o&&db)gmRankLoad(wk).then(()=>{if(view==='gm'&&GMV.tab==='end')render();});
 const L=(o&&o.list)||[],me=L.findIndex(r=>r.uid===acc.uid),mb=gmMyBest(wk),left=gmELeft();
 const pod=L.length&&typeof podium==='function'?podium(L.slice(0,3).map(r=>({no:r.show?r.show.no:null,nick:r.nick,val:(r.c?'클리어':r.w+'라운드'),sub:r.c?dgClock(r.t||0):'처치 '+fmt(r.k||0),me:r.uid===acc.uid})),'pb-tower pb-gm'):'';
 return '<div class="gminfo"><div class="gmehd"><img class="gmeemb" src="i/gm/ui/ui_endless.png" alt="" onerror="this.remove()"><h3 class="serif">무한 모드 <span class="gmbt">주간 랭킹</span></h3></div><p class="gmnew">귀신들이 둘레 길을 빙글빙글 돌아요. 필드에 남은 귀신이 '+GM_EK.cap+'마리를 넘거나, 10라운드마다 나오는 시왕을 '+GM_EK.bt+'초 안에 못 잡으면 끝나요. 최대 108라운드! 몇 라운드까지 버티는지로 순위를 겨뤄요.</p>'+
  '<div class="gmfacts"><span>이번 주 맵<b>'+z[1]+'</b></span><span>내 최고<b>'+(mb?gmWB(mb,mb>=GM_EK.max)+mb:'-')+'</b></span><span>내 순위<b>'+(me>=0?(me+1)+'위':'-')+'</b></span></div>'+
  '<p class="gmnew"><small>최고 차수: 1~9라운드 2차 · 10~24라운드 3차 · 25~44라운드 4차 · 45라운드부터 태극·무극<br>✨ 무한 모드에서만 4차·태극을 만들 때 아주 낮은 확률로 신화 타워 <b>백택</b>이 강림해요 (여러 마리 가능 · 강림하면 모두에게 알림)<br>🎫 보스를 잡으면 원하는 괘를 고르는 <b>선택권</b>을 받아요 (10·20라운드 3차 · 30라운드부터 4차 · 70라운드부터 2장)<br>⚔️ 적은 소형·중형·대형이 있어요. 리·진·곤은 진동형(소형에 강함), 건·태는 폭발형(대형에 강함), 나머지는 일반형 · 30·60·100라운드 시왕은 소형!<br>💪 무한 모드에서는 괘 강화가 50단계까지 열려요 · 태극·무극·백택은 판매 불가<br>🏆 108라운드 클리어 시 칭호 「백팔번뇌를 끊은 자」<br>👑 108라운드에는 시왕 대신 <b>귀문왕</b>이 나와요 · 8가지 술법을 쓰고 체력이 줄수록 더 사나워져요 (백택은 귀문왕의 봉인에 걸리지 않아요)<br>🏅 라운드 휘장: '+[0,1,2,3,4].map(i=>gmWB([1,25,50,80,108][i],i===4)+['1~24','25~49','50~79','80~107','클리어'][i]).join(' · ')+'</small></p>'+
  '<p class="gmday">오늘 남은 입장 <b>'+left+'</b> / '+((C.edaily==null?2:+C.edaily)+(accDaily().gmeBonus||0))+' <small>순위는 매주 일요일 오전 6시에 초기화돼요</small></p>'+((!left&&(acc.inv.sec_gm||0)>0)?'<button class="btn soft gmfill" data-gmfill="e"><img class="px" src="'+ITEMS.sec_gm.img+'?'+IMG_V+'" alt="">귀문충전비서 사용 · 무한 모드 입장 +1 (보유 '+acc.inv.sec_gm+')</button>':'')+
  '<button class="btn gmgo" data-gm="estart"'+(left>0?'':' disabled')+'>'+(left>0?'무한 모드 시작':'오늘 입장을 다 썼어요')+'</button></div>'+
  '<div class="gmrank"><h3 class="krh3 serif">이번 주 순위 <small>단상에는 각 유저의 대표 환수가 올라가요 · 대표 환수는 마을에서 정해요</small></h3>'+pod+
  (!o?'<p class="muted">불러오는 중…</p>':L.length?'<ol class="gmrl">'+L.map((r,i)=>'<li class="'+(r.uid===acc.uid?'me':'')+'"><b>'+(i+1)+'</b>'+(r.show?'<img class="px" src="'+img(r.show.no)+'" alt="">':'<span></span>')+'<span class="nm">'+esc(r.nick||'?')+'</span><em>'+gmWB(r.w,r.c)+(r.c?'클리어':r.w+'라운드')+'</em><small>처치 '+fmt(r.k||0)+'</small></li>').join('')+'</ol>':'<p class="muted">아직 이번 주 기록이 없어요. 첫 기록을 세워 보세요!</p>')+'</div>';}
function gmWrapEnd(tb){const K=gmAcc();const deck='<div class="gmdeck"><h3 class="krh3 serif">괘 편성 <small>단계 도전과 같은 편성을 써요</small></h3><div class="gmdk">'+GM_G.map(g=>'<button class="gmdg'+(K.deck.includes(g)?' on':'')+'" data-gm="deck" data-g="'+g+'" style="--c:'+GM_GC[g]+'">'+gmGuaI(g)+'<b>'+GM_GN[g]+'</b><small>'+GM_ROLE[g]+'</small></button>').join('')+'</div></div>';
 return '<section class="card gmcard"><div class="gmhero"><h2 class="serif">귀문방어전</h2></div>'+tb+vGmEnd()+'</section>';}

function gmTyN(g){const t=GM_TSZ[g];return t==='v'?'진동형(소형↑ 대형↓)':t==='x'?'폭발형(대형↑ 소형↓)':'일반형';}
function gmTixPanel(){const G=GMV.G,t=G.tix[0];if(t==null)return gmResume();
 gmOv(gmPan('<h3 class="serif">🎫 '+t+'차 선택권 <small>('+G.tix.length+'장)</small></h3><p class="muted">원하는 괘의 '+t+'차 타워를 바로 받아요. 도박은 20% 확률로 한 단계 위 (최고 차수면 5% 확률로 백택!)</p><div class="gmups">'+
  G.deck.map(g=>'<button class="gmupr gmtixr" style="--c:'+GM_GC[g]+'" data-gmb="tixg" data-g="'+g+'">'+gmGuaI(g)+'<b>'+GM_GN[g]+' · '+GM_AN[g][Math.min(4,t)-1]+'<small>'+GM_ROLE[g]+' · '+gmTyN(g)+'</small></b></button>').join('')+
  '<button class="gmupr gmtixr" style="--c:#ffd98a" data-gmb="tixg" data-g="gamble">'+gmCurI(1,'?')+'<b>도박<small>무작위 괘 · 20% 한 단계 위</small></b></button></div>'+gmPB('resume','나중에 쓰기',1)));}
/* 백택 강림 전체 알림 */
function gmFeedPush(what){if(!db||MODE!=='player')return;try{db.doc('gmfeed/baek').set({nick:acc.nick||acc.id,uid:acc.uid,t:Date.now(),what:String(what||'신화 타워 「백택」').slice(0,30)});}catch(e){}}
let gmFeedOn=0;function gmFeedListen(){if(gmFeedOn||!db||MODE!=='player')return;gmFeedOn=1;try{db.doc('gmfeed/baek').onSnapshot(sn=>{if(!sn.exists)return;const d=sn.data();if(!d||!d.t||d.uid===acc.uid||Date.now()-d.t>600000)return;if(gmFeedOn===d.t)return;gmFeedOn=d.t;toast('✨ '+(d.nick||'누군가')+'님이 귀문방어전에서 '+(d.what||'신화 타워 「백택」')+'을(를) 얻었어요!');});}catch(e){}}

function gmWB(w,c,big){const i=c?4:w>=80?3:w>=50?2:w>=25?1:0;return '<i class="gmwb'+(big?' big':'')+'" data-i="'+i+'" title="'+['구름','달','해','태극','왕관'][i]+' 휘장"></i>';}
if(/[?&](test|mock)/.test(location.search))window.__GMX={gmExDo,gmExSk};
