/* ================= 공통 렌더 / 로그인 ================= */
const MODE=(document.body.dataset.mode||'player');

/* ================= 사운드 (Web Audio로 직접 합성 · 파일 없음) ================= */
const SFX=(()=>{
 let ctx=null,fx=null,bg=null,bgT=null,last=0,lastKey='';
 const pref=k=>{try{return localStorage.getItem('hs_'+k)!=='0';}catch(e){return true;}};
 const st={sfx:pref('sfx'),bgm:pref('bgm')};
 function init(){if(ctx){if(ctx.state==='suspended')ctx.resume();return true;}const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ctx=new AC();
  const out=ctx.createDynamicsCompressor();out.connect(ctx.destination);fx=ctx.createGain();fx.gain.value=st.sfx?1:0;fx.connect(out);bg=ctx.createGain();bg.gain.value=st.bgm?1:0;bg.connect(out);if(st.bgm)startBgm();return true;}
 function tone(f,d,o={}){const t=ctx.currentTime+(o.at||0),g=ctx.createGain(),os=ctx.createOscillator();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
  const v=o.vol||.15,a=o.atk||.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.dest||fx);os.start(t);os.stop(t+d+.05);}
 let nb=null;function noise(d,o={}){if(!nb){nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1;}
  const t=ctx.currentTime+(o.at||0),s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nb;s.loop=true;f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.f||1200,t);if(o.fto)f.frequency.exponentialRampToValueAtTime(o.fto,t+d);f.Q.value=o.q||1;
  const v=o.vol||.15;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.atk||.005));g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(fx);s.start(t);s.stop(t+d+.05);}
 const seq=(ns,step,o)=>ns.forEach((f,i)=>f&&tone(f,o.d||step*1.6,Object.assign({},o,{at:(o.at||0)+i*step})));
 const N={C4:262,D4:294,E4:330,G4:392,A4:440,C5:523,D5:587,E5:659,G5:784,A5:880,C6:1047,E6:1319,G6:1568,C7:2093};
 const S={
  tap:()=>tone(720,.06,{vol:.05,to:820}),
  charge:()=>{tone(180,2.6,{to:900,type:'triangle',vol:.05,atk:.4});for(let k=0;k<10;k++)tone(500+k*90,.06,{type:'square',vol:.025+k*.003,at:k*k*.026});},
  nope:()=>{tone(240,.1,{type:'square',vol:.04});tone(180,.14,{type:'square',vol:.04,at:.09});},
  coins:()=>{[0,.09,.18].forEach((a,i)=>{tone(988+i*60,.08,{type:'square',vol:.05,at:a});tone(1319+i*80,.3,{type:'square',vol:.05,at:a+.06});});},
  buy:()=>{noise(.05,{ft:'highpass',f:3000,vol:.08});tone(1568,.12,{type:'triangle',vol:.1,at:.04});tone(2093,.4,{type:'triangle',vol:.09,at:.12});},
  munch:()=>{[0,.13,.26].forEach(a=>noise(.07,{f:900,vol:.18,at:a}));tone(N.G5,.15,{type:'triangle',vol:.1,at:.42});tone(N.C6,.3,{type:'triangle',vol:.1,at:.52});},
  drip:()=>{tone(500,.14,{to:1500,vol:.14});tone(700,.16,{to:1900,vol:.1,at:.2});},
  bubble:()=>{for(let i=0;i<7;i++){const f=500+Math.random()*700;tone(f,.07,{to:f*1.8,vol:.09,at:i*.06});}},
  pat:()=>{tone(N.E5,.16,{type:'triangle',vol:.13});tone(N.A5,.3,{type:'triangle',vol:.13,at:.12});},
  play:()=>seq([N.C5,N.E5,N.G5,N.C6,N.G5,N.C6,N.E6],.075,{type:'triangle',vol:.11}),
  sleep:()=>seq([N.G5,N.E5,N.D5,N.C5],.28,{vol:.1,atk:.04,d:.6}),
  wake:()=>seq([N.C5,N.E5,N.G5,N.C6],.09,{type:'triangle',vol:.1}),
  heal:()=>{seq([N.C6,N.E6,N.G6,N.C7],.07,{vol:.07,d:.6});seq([N.G5,N.C6,N.E6],.09,{vol:.05,at:.05,d:.6});},
  thud:()=>{tone(140,.35,{to:55,vol:.25});noise(.2,{f:400,vol:.1});},
  sad:()=>seq([N.C5,466,N.G4,370],.22,{type:'triangle',vol:.1,d:.4}),
  whoosh:()=>{noise(.6,{ft:'bandpass',f:400,fto:2400,q:2,vol:.22,atk:.15});tone(300,.5,{to:900,vol:.04,atk:.1});},
  magic:()=>{for(let i=0;i<9;i++)tone(800+i*170+Math.random()*60,.25,{vol:.05,at:i*.04});},
  up:()=>{for(let i=0;i<8;i++)tone(N.C5*Math.pow(2,i/5),.2,{type:'triangle',vol:.08,at:i*.045});tone(N.C7,.6,{vol:.06,at:.38});},
  clank:()=>{tone(220,.12,{type:'square',vol:.07});noise(.15,{ft:'highpass',f:2500,vol:.1});tone(165,.3,{type:'triangle',vol:.1,at:.08});},
  crash:()=>{noise(.9,{f:3000,fto:200,vol:.3});tone(110,.6,{to:40,vol:.25});tone(90,.5,{type:'square',vol:.05,at:.05});},
  equip:()=>{tone(1250,.12,{type:'triangle',vol:.1});tone(1870,.25,{type:'triangle',vol:.07,at:.05});},
  egg:()=>{S.magic();tone(N.C6,.8,{vol:.08,at:.35});tone(N.G6,.8,{vol:.05,at:.4});},
  mystic:()=>[N.C4,N.G4,N.D5,N.A5].forEach((f,i)=>tone(f,1.6,{vol:.06,atk:.4,at:i*.12})),
  huh:()=>{tone(N.E5,.15,{type:'triangle',vol:.1});tone(N.A5,.25,{type:'triangle',vol:.1,at:.18,to:N.C6});},
  boom:()=>{noise(1.1,{f:5000,fto:150,vol:.3});tone(70,.9,{to:35,vol:.3});S.magic();},
  fanfare:()=>{seq([N.C5,N.E5,N.G5],.11,{type:'square',vol:.06});tone(N.C6,.9,{type:'square',vol:.06,at:.33});tone(N.E6,.9,{type:'triangle',vol:.05,at:.33});tone(N.C4,.9,{type:'triangle',vol:.12,at:.33});},
  great:()=>{S.fanfare();S.magic();},
  ok:()=>{tone(N.A5,.6,{type:'triangle',vol:.1});tone(N.E6,.8,{vol:.06,at:.08});},
  fail:()=>S.sad(),
  lvup:()=>seq([N.G5,N.C6,N.E6,N.G6],.08,{type:'square',vol:.05,at:.5}),
  sick:()=>{tone(300,.6,{to:200,type:'triangle',vol:.08});tone(310,.6,{to:190,type:'triangle',vol:.06,at:.05});}
 };
 function play(k){if(MODE!=='player'||!st.sfx||!S[k])return;if(!init())return;if(k!=='tap')last=performance.now();try{S[k]();}catch(e){}}
 function evoBlip(t){if(!st.sfx||!init())return;tone(300+t*.25,.05,{type:'triangle',vol:.07});}
 // 선계 배경음: 오음계로 가야금 뜯듯 잔잔하게 + 낮은 바탕음
 const PENT=[N.C4,N.D4,N.E4,N.G4,N.A4,N.C5,N.D5,N.E5,N.G5,N.A5];let nextT=0,pad=0;
 /* 기본 배경음악: snd/bgm_main.mp3 (테마섬 배경음이 나올 때는 잠시 멈춤) */
 let BGA=null,bgHold=0;
 function bgmEl(){if(!BGA){BGA=new Audio('snd/bgm_main.mp3?'+(typeof IMG_V!=='undefined'?IMG_V:''));BGA.loop=true;BGA.volume=.3;BGA.preload='auto';}return BGA;}
 function startBgm(){bgT=1;if(bgHold||document.hidden)return;const a=bgmEl();if(a.paused)a.play().catch(()=>{});}
 function stopBgm(){bgT=null;if(BGA)BGA.pause();}
 function bgmHold(on){bgHold=on?1:0;if(on){if(BGA)BGA.pause();}else if(st.bgm&&MODE==='player')startBgm();}
 document.addEventListener('visibilitychange',()=>{if(!BGA)return;if(document.hidden)BGA.pause();else if(st.bgm&&bgT&&!bgHold)BGA.play().catch(()=>{});});
 function toggle(k){st[k]=!st[k];try{localStorage.setItem('hs_'+k,st[k]?'1':'0');}catch(e){}if(!init())return;const g=k==='sfx'?fx:bg;g.gain.setTargetAtTime(st[k]?1:0,ctx.currentTime,.05);if(k==='bgm'){if(st.bgm)startBgm();else stopBgm();}if(k==='sfx'&&st.sfx)S.tap();}
 function nopeMaybe(){if(performance.now()-last>200)play('nope');}
 function once(key,k){if(key===lastKey)return;lastKey=key;setTimeout(()=>play(k),0);}
 return {play,evoBlip,toggle,init,st,nopeMaybe,once,bgmHold};
})();
document.addEventListener('pointerdown',()=>{if(MODE==='player')SFX.init();},{capture:true});
let HS=null, unsubMe=null;
function normAcc(d){const a=gMigrate(JSON.parse(JSON.stringify(d)));a.notice=a.notice||[null,null,null];a.gear=a.gear||[];a.inv=a.inv||{};a.dex=a.dex||{};a.slots=a.slots||[null,null,null];a.mail=a.mail||[];delete a.bench;
 {const seen=new Set();a.gear=a.gear.filter(g=>g&&g.t&&TN[g.t]);a.gear.forEach(g=>{if(!g.u||seen.has(g.u))g.u=uid36('g');seen.add(g.u);if(g.g==null)g.g=0;if(g.p==null)g.p=0;if(g.t==='n'){if(!NG_OPT[g.o])g.o='def';if(g.r==null)g.r=Math.random();ngFill(g);}if(g.t==='b'){if(!BELL[g.k])g.k='prod';if(g.r==null)g.r=Math.random();}});}
 a.gsp=a.gsp||{};a.gsp.s1=a.gsp.s1||[];a.gsp.s2=a.gsp.s2||[];a.vil=a.vil||null;
 a.slots.concat(a.gsp.s1,a.gsp.s2,(a.vil&&a.vil.pets)||[]).forEach(p=>{if(!p)return;p.eq=Object.assign({w:null,a:null,s:null,n:null,b:null},p.eq||{});if(!p.g){p.g=newGauge();p.gT=newGauge();}p.gT=p.gT||newGauge();p.star=p.star||0;p.acc=p.acc||{roll:0,low:0};if(p.aff==null)p.aff=10;delete p.el;delete p.elT;delete p.lock;if(!FORMS[p.no]){p.no=0;p.st=1;}});
 a.offset=0;return a;}
/* 화면 갱신: 통째로 갈아끼우지 않고 바뀐 부분만 고친다 → 모바일 깜빡임·메뉴 가로 스크롤 초기화 방지 */
function patchHTML(root,html,full){if(full||!root.firstChild){const nav=document.querySelector('header nav.main'),nl=nav?nav.scrollLeft:0;root.innerHTML=html;const n2=document.querySelector('header nav.main');if(n2&&nl)n2.scrollLeft=nl;return;}
 const t=document.createElement('template');t.innerHTML=html;morphKids(root,t.content);}
const isKeep=n=>n.nodeType===1&&n.hasAttribute('data-keep');
function morphKids(a,b){const A=[...a.childNodes].filter(n=>!isKeep(n)),B=[...b.childNodes];for(let i=0;i<B.length;i++){const nb=B[i],na=A[i];if(!na){a.appendChild(nb.cloneNode(true));continue;}morphNode(na,nb);}for(let i=B.length;i<A.length;i++)A[i].remove();}
function morphNode(na,nb){if(na.nodeType!==nb.nodeType||na.nodeName!==nb.nodeName||(na.nodeType===1&&(na.id!==nb.id))){na.replaceWith(nb.cloneNode(true));return;}
 if(na.nodeType===3||na.nodeType===8){if(na.nodeValue!==nb.nodeValue)na.nodeValue=nb.nodeValue;return;}
 if(na.nodeType!==1)return;const tag=na.nodeName;
 if(tag==='CANVAS'&&na.dataset.keep)return;
 const AA=na.attributes,BA=nb.attributes;for(let k=AA.length-1;k>=0;k--){const n=AA[k].name;if(!nb.hasAttribute(n))na.removeAttribute(n);}
 for(let k=0;k<BA.length;k++){const {name,value}=BA[k];if(na.getAttribute(name)!==value)na.setAttribute(name,value);}
 if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'){if(document.activeElement!==na){if(na.type==='checkbox'||na.type==='radio')na.checked=nb.hasAttribute('checked');else if(tag!=='SELECT'&&na.value!==(nb.getAttribute('value')||nb.textContent||''))na.value=nb.getAttribute('value')||(tag==='TEXTAREA'?nb.textContent:'');}if(tag!=='SELECT'&&tag!=='TEXTAREA')return;}
 morphKids(na,nb);
 if(tag==='SELECT'&&document.activeElement!==na){const sel=nb.querySelector('option[selected]');if(sel)na.value=sel.value;}}
/* 운영자 마을 미리보기: 다시 그려도 보던 위치 유지, 처음엔 섬 가운데로 */
function admVvScroll(osc){const e=document.querySelector('.admvv');if(!e)return;const id=AS.tgt&&AS.tgt.uid;
 if(osc&&osc[2]===id){e.scrollLeft=osc[0];e.scrollTop=osc[1];return;}const vs=e.querySelector('.vsize'),w=vs?vs.offsetWidth:e.scrollWidth,h=vs?vs.offsetHeight:e.scrollHeight;e.scrollLeft=(w-e.clientWidth)/2;e.scrollTop=(h-e.clientHeight)/2;}
function render(){if(TEST)setTimeout(testBar,0);
 const app=document.getElementById('app');
 if(!acc){app.innerHTML=loginView(S.loginMsg||'');return;}
 if(MODE==='admin'){const ov=document.querySelector('.admvv'),osc=ov?[ov.scrollLeft,ov.scrollTop,AS.tgt&&AS.tgt.uid]:null;app.innerHTML=isAdmin()?adminHeader()+'<main>'+adminBody()+'</main>':'<main><div class="card">운영자 계정이 아니에요. <button class="btn sm" data-a2="logout">로그아웃</button></div></main>';if(isAdmin()){admIcons();admVvScroll(osc);}return;}
 const keep=document.activeElement&&document.activeElement.id;
 const body={village:vVillage,home:vHome,train:vTrainHub,gear:vGear,bag:vBag,shop:vShop,code:vCode,dex:vDex,pvp:vArena,boss:vBoss,tower:vTower,xmas:vXmas,visit:vVisit,guest:vGuest,mail:vMail,support:vSupport,dgn:vDgn,kr:vKr,lotto:vLotto,sj:vSj,team:vTeam,kb:vKb,gm:vGm,oc:vOc,rj:vRj,jp:vJp,yg:vYg,trial:vTrial,pr:vPr,jm:vJm,isle:vIsle}[view]||vVillage;
 let inner;try{inner=subNav()+body();}catch(e){console.error(e);inner='<div class="card"><b>화면을 그리는 중 문제가 생겼어요.</b><p class="muted">'+esc(String(e&&e.message||e))+'</p><button class="btn sm" data-view="home">환수 화면으로</button></div>';}
 const sv0=document.getElementById('vview'),ks=sv0&&view==='village'?[sv0.scrollLeft,sv0.scrollTop]:null,wy=window.scrollY,same=S._lastView===view;if(!same&&view==='village')S._vEnter=1;S._lastView=view;
 patchHTML(app,header()+'<main class="v-'+view+'">'+inner+'</main>'+resultOverlay()+errandOverlay(),!same);
 if(same){if(ks){const s2=document.getElementById('vview');if(s2){s2.scrollLeft=ks[0];s2.scrollTop=ks[1];}}if(Math.abs(window.scrollY-wy)>1)window.scrollTo(0,wy);}if(view==='village')vFit();decoMount();
 if(keep){const el=document.getElementById(keep);if(el)el.focus();}
}
function loginView(msg){
 const boot=MODE==='admin'&&S.needBoot;
 return '<header class="sky" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px"><div style="display:flex;flex-direction:column;gap:14px;width:min(460px,100%)"><form data-form="login" class="card" style="display:flex;flex-direction:column;gap:12px;border:2px solid var(--gold)"><div style="text-align:center"><h1 style="margin:0"><img src="title.png" alt="starz realm 환수키우기" style="width:100%;height:auto;display:block"></h1>'+(MODE==='admin'?'<p class="serif" style="margin:6px 0 0;font-size:18px;font-weight:700;color:#2b5a5e">운영자 사이트</p>':'')+'</div><label class="f">아이디<input type="text" name="id" autocomplete="username" required></label><label class="f">비밀번호<input type="password" name="pw" autocomplete="current-password" required></label><button class="btn teal" style="min-height:48px">들어가기</button>'+(msg?'<p class="warn" style="margin:0">'+esc(msg)+'</p>':'')+'<p class="muted" style="margin:0">계정은 운영자가 발급해요.</p></form>'+
 (boot?'<form data-form="boot" class="card adm" style="display:flex;flex-direction:column;gap:10px"><b class="serif" style="font-size:18px">첫 메인 운영자 만들기</b><p class="muted" style="margin:0">아직 운영자가 없어요. 처음 한 번만 나오는 화면이에요. 여기서 만든 계정이 메인 운영자가 돼요.</p><label class="f">아이디 (영문·숫자 3~20자)<input type="text" name="id" required></label><label class="f">비밀번호 (6자 이상)<input type="password" name="pw" minlength="6" required></label><label class="f">마크 닉네임<input type="text" name="nick"></label><button class="btn">메인 운영자 만들기</button></form>':'')+'</div></header>';}
function kickModal(){const L=document.getElementById('layer');L.innerHTML='<div class="overlay"><div class="modal" role="dialog" aria-label="다른 기기 접속"><b class="serif" style="font-size:22px;color:#ffd36e">다른 기기에서 접속했어요</b><p style="margin:0">같은 계정이 다른 기기(PC·모바일)에서 열렸어요. 기록이 서로 덮어써지지 않도록 이 화면은 저장을 멈췄어요.</p><p class="muted" style="color:#c9d8d5;margin:0">이 기기에서 계속하면 다른 기기의 화면이 멈추고, 지금 서버에 있는 최신 기록으로 이어서 해요.</p><button class="btn teal" id="kickGo">이 기기에서 계속하기</button></div></div>';document.getElementById('kickGo').onclick=async()=>{try{const d=await db.doc('accounts/'+acc.uid).get();if(d.exists){const uid=acc.uid;acc=normAcc(d.data());acc.uid=uid;vilInit();}}catch(e){}S.kicked=false;closeLayer();tickAll();await save();render();toast('이 기기에서 이어서 해요.');};}
async function loadAccount(uid){
 const d=await db.doc('accounts/'+uid).get();
 if(!d.exists){S.loginMsg='계정 정보가 없어요. 운영자에게 문의하세요.';acc=null;await HS.signOut();return render();}
 if(d.data().banned){S.loginMsg='정지된 계정이에요. 운영자에게 문의하세요.';acc=null;await HS.signOut();return render();}
 acc=normAcc(d.data());acc.uid=uid;S.loginMsg='';S.kicked=false;if(MODE==='player')vilInit();
 if(MODE==='player'){tickAll();try{dgSettle();}catch(e){}render();save();
  arenaKey=null;PV.list=null;PV.logs=null;PV.loaded=false;syncArena();
  {const st=attCheck();if(st){save();render();attModal(true);}passLoad();}
  try{if(typeof giftStart==='function'&&MODE==='player')giftStart();}catch(e){}try{if(typeof gmFeedListen==='function')setTimeout(gmFeedListen,3000);}catch(e){}if(unsubMe)unsubMe();unsubMe=db.doc('accounts/'+uid).onSnapshot(s=>{if(!s.exists||!acc||s.metadata&&s.metadata.hasPendingWrites)return;const r=s.data();if(MODE==='player'&&r.sess&&r.sess!==SESS){if(!S.kicked){S.kicked=true;acc=normAcc(r);acc.uid=uid;vilInit();render();kickModal();}return;}if((r.rev||0)>(acc.rev||0)){if(r.banned){toast('정지된 계정이에요.');return logout();}const before=(acc.mail||[]).length;acc=normAcc(r);acc.uid=uid;vilInit();tickAll();render();if(acc.mail.length>before){SFX.play('egg');toast('우편이 도착했어요! 우편함을 확인해 주세요.');}else toast('계정 정보가 새로 바뀌었어요.');}},()=>{});}
 else{render();if(isAdmin()){AD.loadList();setTimeout(spAuto,2000);setTimeout(()=>{try{rjSettle();}catch(e){}},4000);setTimeout(()=>{try{jpSettle();}catch(e){}},6000);}}
}
async function logout(){if(unsubMe){unsubMe();unsubMe=null;}acc=null;AS.tgt=null;AS.list=null;try{await HS.signOut();}catch(e){}render();}

