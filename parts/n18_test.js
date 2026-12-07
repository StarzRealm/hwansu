/* ================= 테스트 모드 (index.html?test) ================= */
async function testSeed(){
 const as=(location.search.match(/[?&]as=(\w+)/)||[])[1];if(as){const id='tester_'+as;try{await HS.signIn(id,'test1234');}catch(e){const uid=await HS.register(id,'test1234');const a=blankAcc(id,uid,'player','테스터'+as);a.coins=5000;const q=newPet(39);q.st=FORMS[39].st;q.lv=10;q.born=Date.now();a.slots=[q,null,null];a.dex[39]=1;await db.doc('accounts/'+uid).set(a);}return;}
 try{await HS.signIn('tester','test1234');}catch(e){
  const uid=await HS.register('tester','test1234');const a=blankAcc('tester',uid,'player','테스터');a.coins=99999;
  Object.keys(ITEMS).forEach(k=>a.inv[k]=20);Object.values(KI).forEach(k=>a.inv[k]=600);
  const mk=(no,lv)=>{const q=newPet(no);q.st=FORMS[no].st;q.lv=Math.min(maxLvP(q),lv);q.born=Date.now()+no;q.aff=80;return q;};
  a.slots=[mk(40,60),mk(72,60),mk(24,50),mk(160,60),mk(20,20)];a.notice=[null,null,null,null,null];
  a.slots.forEach(q=>{a.dex[q.no]=1;});
  GT.forEach(t=>[0,1,2,3,4].forEach(g=>a.gear.push(gearNew(t,g))));
  await db.doc('accounts/'+uid).set(a);
  const bots=[['bot1','연습상대 해치',[4,30]],['bot2','연습상대 백호',[72,60]],['bot3','연습상대 봉황',[23,45]],['bot4','연습상대 현무',[56,55]]];
  for(const [u,n,[no,lv]] of bots){await db.doc('arena/'+u).set({uid:u,id:u,nick:n,week:arenaWk(now()),medals:100,w:0,l:0,dw:0,dl:0,pet:petSnap(mk(no,lv)),t:Date.now()});}
  const s0=twSeason();
  for(const [u,n,b,no] of [['tb1','청룡왕',35,40],['tb2','백호짱',28,72],['tb3','주작님',21,24]]){await db.doc('tower/'+u).set({uid:u,id:u,nick:n,season:s0,rv:TW_RV,best:b,t:Date.now()-b*6e5,no,title:null});await db.doc('tower/'+u+'_p').set({uid:u+'_p',id:u,nick:n,season:twPrevSeason(),best:b+40,t:1,no,title:null});}
  await testBoss();
 }}
async function testBoss(){await db.doc('boss/current').set({iid:'t'+Date.now().toString(36),no:1,maxHp:200000,hp:200000,atk:800,start:Date.now(),killed:false,reward:{coins:30},mvpReward:{coins:50},by:'test'});}
function testBar(){if(!TEST||!acc||document.getElementById('testbar'))return;
 const B=[['coins','코인 +1000'],['evc','이벤트 코인 +500'],['items','아이템 전부 +5'],['limits','하루·주간 제한 초기화'],['finish','수련·심부름·건설 바로 끝 (생산 +6시간)'],['fill','생활 수치 채우기'],['tower','탑 기회 3회 충전'],['towerreset','탑 진행 초기화'],['boss','월드보스 새로 소환'],['wipe','테스트 데이터 처음부터']];
 document.body.insertAdjacentHTML('beforeend','<div id="testbar" class="testbar"><button class="tbh" data-tt="toggle">🧪 테스트 모드 <small>실제 서버와 무관</small></button><div class="tbb">'+B.map(([k,n])=>'<button data-tt="'+k+'">'+n+'</button>').join('')+'</div></div>');
 document.getElementById('testbar').addEventListener('click',async e=>{const b=e.target.closest('[data-tt]');if(!b)return;const k=b.dataset.tt;
  if(k==='toggle')return document.getElementById('testbar').classList.toggle('open');
  if(k==='wipe'){if(!confirm('테스트 데이터를 모두 지우고 처음 상태로 돌릴까요?'))return;localStorage.removeItem('hs_test_v1');return location.reload();}
  if(k==='coins')acc.coins+=1000;
  if(k==='evc')acc.evc=(acc.evc||0)+500;
  if(k==='items')Object.keys(ITEMS).forEach(x=>acc.inv[x]=(acc.inv[x]||0)+5);
  if(k==='limits'){acc.daily=null;acc.weekly=null;if(acc.dg)acc.dg.tk=3;acc.slots.forEach(q=>{if(q)q.daily={d:'',pat:0,play:0,sleep:0};});}
  if(k==='finish'){acc.slots.forEach(q=>{if(!q)return;if(q.train)q.train.end=now();if(q.errand)q.errand.end=now();});if(acc.vil)acc.vil.b.forEach(b=>{if(b.bt)b.bt.e=now();if(b.job)b.job.e=now();b.pt=(b.pt||now())-6*H;});tickAll();}
  if(k==='fill')acc.slots.forEach(q=>{if(!q)return;q.hu=q.th=q.cl=100;q.aff=100;q.en=Math.max(q.en||0,100);q.sick=null;q.sleep=null;});
  if(k==='tower')acc.twTk={n:TW_CAP,d:dayKey(now())};
  if(k==='towerreset'){acc.tower=null;try{await db.doc('tower/'+acc.uid).delete();}catch(err){}TV.rank=null;TV.loaded=false;}
  if(k==='boss'){await testBoss();BV.loaded=false;toast('월드보스를 새로 소환했어요.');}
  SFX.play('ok');if(k!=='boss')toast(b.textContent+' 완료');commit();});}
(async function boot(){
 const app=document.getElementById('app');
 try{HS=(TEST||/[?&]mock/.test(location.search))?makeMock():await makeFirebase();if(TEST){db=HS.db;await testSeed();}}catch(e){app.innerHTML='<main><div class="card">서버에 연결하지 못했어요. 잠시 뒤 새로고침해 주세요.<br><small class="muted">'+esc(e&&e.message||e)+'</small></div></main>';return;}
 db=HS.db;if(TEST)window.__T={pvpAllowed,aEff,tmEff,arenaWk,tmWk,skyGot,skyCnt,spSettle,spRank,spPrev,spNote,get cfg(){return cfg;},bossSendUnclaimed,bossSaveLast,bossSuggest,BV,get db(){return db;},GRADE_N,repPet,bModal,RCP,vErrand,evoAnimA,evoAnimB,wanderTick,petStats,powerOf,simBoss,maxLv,ELOF,BOSSES,get acc(){return acc;},set acc(v){acc=v;},vilInit,render,commit,tickAll,bOf,vilTick,evoCheck,statsOf,cp,TMAP,ITEMS,FORMS,NAMES,newPet,gCap,set view(v){view=v;},get VS(){return VS;},get PV(){return PV;},get SO(){return SO;},pgSimon,pgCatch,pgMem,bossRank,podium,get XV(){return XV;},get TV(){return TV;}};if(/[?&]mock/.test(location.search))window.__dbg={evoCheck,newPet,cp,needP,isAdv,maxLv,statsOf,petStats,evoTargets};
 if(MODE==='admin'){try{const b=await db.doc('config/bootstrap').get();S.needBoot=!b.exists;}catch(e){S.needBoot=false;}}
 let first=true;
 HS.onAuth(async uid=>{
  try{const c=await db.doc('config/global').get();if(c.exists)cfg=Object.assign({expMult:1},c.data());}catch(e){}
  applyCfg();
  if(uid&&first&&!acc){first=false;try{await loadAccount(uid);}catch(e){S.loginMsg='불러오지 못했어요: '+(e&&e.message||e);acc=null;render();}return;}
  first=false;if(!uid&&!acc)render();
 });
})();

window.addEventListener('error',e=>{try{toast('오류: '+(e.message||'알 수 없음'));}catch(_){}});window.addEventListener('unhandledrejection',e=>{try{const m=e.reason&&e.reason.message||String(e.reason);if(!/permission|network|offline/i.test(m))toast('오류: '+m);}catch(_){}});

