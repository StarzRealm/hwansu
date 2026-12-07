/* ================= 환수 대전 (비동기) ================= */
const SKILL={cheon:'천광 낙뢰',ji:'지맥 진동',in:'인세 일격',yang:'양기 폭발',yin:'음기 파동',neutral:'음양 구르기',fire:'화염구',water:'물대포',wood:'덩굴채찍',earth:'바위 떨구기',metal:'쇠발톱'};
const PVP_WIN=10, PVP_LOSE=5, DEF_WIN=3, DEF_LOSE=5, PVP_DAILY=3;
const PV={list:null,logs:null,busy:false,atk:null,loaded:false};
/* 약자 보호 (운영자 설정 cfg.pvp)
   range: 내 전투력의 몇 % 이상인 상대만 도전 (위로는 제한 없음) · minN: 범위 안 상대가 적으면 가장 가까운 아래 상대 몇 명까지 허용
   tiers: [상대 전투력 % 미만, 이기면 얻는 메달, 상대가 잃는 메달] · cap: 하루에 방어로 메달을 잃는 최대 횟수 */
const PVP_DEF={range:70,minN:3,cap:3,tiers:[[50,2,1],[80,6,3],[120,10,5],[99999,15,5]]};
function pvpCfg(){const c=(cfg&&cfg.pvp)||{};return{range:c.range!=null?+c.range:PVP_DEF.range,minN:c.minN!=null?+c.minN:PVP_DEF.minN,cap:c.cap!=null?+c.cap:PVP_DEF.cap,tiers:(c.tiers&&c.tiers.length?c.tiers.map(t=>Array.isArray(t)?t:[t.u,t.w,t.l]):PVP_DEF.tiers).map(t=>t.map(Number)).sort((a,b)=>a[0]-b[0])};}
const pvpRatio=(myCp,dCp)=>myCp>0?dCp/myCp*100:100;
function pvpTier(r){const T=pvpCfg().tiers;return T.find(t=>r<t[0])||T[T.length-1];}
/* 12/6(일) 오전 6시 주차부터: 나보다 메달(이번 주)이 많은 상대는 전투력과 상관없이 항상 도전 가능 (순위 지키려고 전투력 낮추는 꼼수 방지) */
const PVP_UP_FROM='2026-12-06';
function pvpAllowed(myCp,list,eff){eff=eff||aEff;const C=pvpCfg(),L=(list||[]).filter(a=>a&&a.pet&&a.uid!==acc.uid),up=sunKey(now())>=PVP_UP_FROM,me=up?(list||[]).find(a=>a&&a.uid===acc.uid):null,myM=eff(me).m,ok=new Set(L.filter(a=>pvpRatio(myCp,a.tcp||a.pet.cp||0)>=C.range||(up&&eff(a).m>myM)).map(a=>a.uid));
 if(ok.size<C.minN)L.filter(a=>!ok.has(a.uid)).sort((x,y)=>(y.tcp||y.pet.cp||0)-(x.tcp||x.pet.cp||0)).slice(0,C.minN-ok.size).forEach(a=>ok.add(a.uid));return ok;}
let arenaKey=null;
function sunKey(t){const d=new Date(dayKey(t)+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-d.getUTCDay());return d.toISOString().slice(0,10);}
// 대전 주 키: 일요일 기준 + 운영자가 주 중간에 초기화하면 r1, r2… 붙음
function arenaWk(t){const s=sunKey(t),R=cfg&&cfg.pvpRst;return R&&R.wk===s&&R.n?s+'r'+R.n:s;}
function aEff(a){return a&&a.week===arenaWk(now())?{m:a.medals,w:a.w||0,l:a.l||0,dw:a.dw||0,dl:a.dl||0}:{m:100,w:0,l:0,dw:0,dl:0};}
function atkPetGet(){const i=atkIdx();if(i==='rep'){const r=repPet();return r?r.p:null;}return i>=0?acc.slots[i]:null;}
// 보여주기용 대표 환수: 마을에서 따로 지정 (약하거나 귀여운 환수도 OK). 안 정하면 대전 1번.
function showPet(){const id=acc.showRep;if(id!=null){const p=allPets().find(q=>q.born===id);if(p)return p;}const L=pvLine();return L[0]||null;}
function showRepModal(){const L=document.getElementById('layer'),cur=acc.showRep,sp=showPet(),all=allPets();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal pickm" role="dialog" aria-label="대표 환수 고르기"><b class="serif" style="font-size:20px">대표 환수</b><p class="muted" style="margin:0">유저 목록 · 랭킹 단상 등에 보이는 환수예요. 약하거나 귀여운 환수도 괜찮아요. 대전에는 지금처럼 출전 1번 환수만 보여요.</p><div class="bmlist">'+
  all.map(p=>{if(!p.born)p.born=Date.now()+Math.floor(Math.random()*1e6);const on=sp&&p.born===sp.born;return '<button class="btn '+(on?'teal':'soft')+' bmrow" data-setshow="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><span><b>'+esc(NAMES[p.no])+'</b> · '+stN(p)+'<small>'+(on?'★ 지금 대표 · ':'')+gradeOf(p.no)+'</small></span></button>';}).join('')+
  '</div>'+(cur!=null?'<button class="btn soft" data-setshow="-1">대표 지정 해제 (대전 1번 환수로)</button>':'')+'<button class="btn ghost" data-close="1">닫기</button></div></div>';}
async function setShowRep(born){if(born==='-1')acc.showRep=null;else{const p=allPets().find(q=>String(q.born)===String(born));if(!p)return;acc.showRep=p.born;toast(NAMES[p.no]+'을(를) 대표 환수로 정했어요.');}closeLayer();SFX.play('equip');await commit();syncArena(true);render();}
function showSnap(){const p=showPet();return p?{no:p.no,st:p.st||1,lv:p.lv||1}:null;}
function repPet(){const id=acc.arenaRep;if(id==null)return null;const i=acc.slots.findIndex(q=>q&&q.born===id);if(i>=0)return{i,p:acc.slots[i]};const p=(acc.vil&&acc.vil.pets||[]).find(q=>q.born===id);return p?{i:-1,p}:null;}
function repModal(keep){const L=document.getElementById('layer'),all=acc.slots.map((p,i)=>p?{p,w:'성장 슬롯 '+(i+1)}:null).filter(Boolean).concat(vilPets().map(p=>({p,w:p.vb?(BLD[(bOf(p.vb)||{}).k]||{n:'건물'}).n+'에서 일하는 중':'마을'})));
 if(!keep)PV.pick=pvLine().map(p=>p.born);const pk=PV.pick||[];
 const top='<div class="pvpk">'+[0,1,2].map(k=>{const q=all.find(x=>x.p.born===pk[k]);return '<div class="pvpks'+(q?' on':'')+'"><span class="pvn">'+(k+1)+'</span>'+(q?'<img class="px" src="'+img(q.p.no)+'" alt=""><small>'+esc(NAMES[q.p.no])+'</small>':'<small>'+(k===0?'대표':'숨김')+'</small>')+'</div>';}).join('')+'</div>';
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="출전 순서 정하기"><b class="serif" style="font-size:20px">개인전 출전 순서</b><p class="muted" style="margin:0">누른 순서대로 1·2·3번이 돼요. 다시 누르면 빠져요. 1번(대표)만 다른 유저에게 보이고, 2·3번은 전투에서 나올 때 공개돼요. 스타즈렐름·게스트 등급은 고를 수 없어요.</p>'+top+'<div class="bmlist">'+
  all.map(({p,w})=>{if(!p.born)p.born=Date.now()+Math.floor(Math.random()*1e6);const no=noArena(p.no)||stLock(p),k=pk.indexOf(p.born);return '<button class="btn '+(k>=0?'teal':'soft')+' bmrow" data-pvpick="'+p.born+'" '+(no?'disabled':'')+'><img class="px" src="'+img(p.no)+'" alt=""><span>'+(k>=0?'<b class="pvbadge">'+(k+1)+'번</b> ':'')+esc(NAMES[p.no])+' · '+stN(p)+' · 전투력 '+fmt(cp(p))+'<small>'+w+(p.sick!=null?' · 아픔':'')+(no?' · 대전 불가 등급':'')+'</small></span></button>';}).join('')+'</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn teal" data-pvsave="1" '+(pk.length?'':'disabled')+'>저장</button><button class="btn ghost" data-close="1">닫기</button></div></div></div>';}
function pvPick(b){const all=pvAll(),q=all.find(p=>String(p.born)===String(b));if(!q||noArena(q.no))return;PV.pick=PV.pick||[];const k=PV.pick.indexOf(q.born);if(k>=0)PV.pick.splice(k,1);else if(PV.pick.length<PV_N)PV.pick.push(q.born);else return toast('최대 '+PV_N+'마리까지 고를 수 있어요. 먼저 하나를 빼 주세요.');SFX.play('tap');repModal(1);}
async function pvSave(){const pk=(PV.pick||[]).slice(0,PV_N);if(!pk.length)return;acc.pvLine=pk;acc.arenaRep=pk[0];closeLayer();SFX.play('equip');toast('출전 순서를 저장했어요.');await commit();await syncArena(true);loadArena();render();}
async function setRep(born){PV.pick=[Number(born)].concat((pvLine().map(p=>p.born)).filter(b=>String(b)!==String(born))).slice(0,PV_N);return pvSave();}
// 스타즈렐름·게스트 등급은 대전에 나갈 수 없어요 (방어·공격 모두)
const noArena=no=>isGuest(no)||GRADE_N[no]===-2||(typeof isYs==='function'&&isYs(no));
/* 개인전 출전 순서 (최대 3마리): acc.pvLine=[born…] · 1번이 대표(상대에게 보임), 2·3번은 숨김 */
const PV_N=3;
function pvAll(){return acc.slots.filter(Boolean).concat(vilPets());}
function pvLine(){let L=Array.isArray(acc.pvLine)?acc.pvLine.slice(0,PV_N):[];if(!L.length&&acc.arenaRep!=null)L=[acc.arenaRep];const all=pvAll(),out=[];
 L.forEach(b=>{const p=all.find(q=>q.born===b);if(p&&!noArena(p.no)&&!stLock(p)&&!out.includes(p))out.push(p);});return out;}
function pvLineFix(){const L=pvLine(),b=L.map(p=>p.born);if(JSON.stringify(b)!==JSON.stringify(acc.pvLine||[])){acc.pvLine=b;}if(L[0]&&acc.arenaRep!==L[0].born)acc.arenaRep=L[0].born;}
function pvTcp(L){return L.reduce((a,p)=>a+(p.cp!=null&&p.bs?p.cp:pvSnap(p).cp),0);}
function atkIdx(){if(PV.atk==='rep'){const r=repPet();if(r&&!noArena(r.p.no)&&r.p.sick==null)return r.i>=0?r.i:'rep';}if(PV.atk!=null&&PV.atk!=='rep'&&acc.slots[PV.atk]&&!noArena(acc.slots[PV.atk].no))return PV.atk;return acc.slots.findIndex(q=>q&&q.sick==null&&!noArena(q.no));}
function petSnap(p){const s=statsOf(p),dv=dvOf(p),o={no:p.no,st:p.st,lv:p.lv,star:p.star||0,cp:powerOf(s),el:ELOF[p.no]||'fire',bs:{hp:s.hp,atk:s.atk,def:s.def,eva:s.eva,pen:s.pen,crit:s.crit}};if(dv)o.dv=dv;return o;}
/* 대표 환수가 비었거나(미등록·해방·삭제) 대전에 못 나가는 환수면 → 가진 환수 중 전투력이 가장 높은 환수로 자동 등록 */
function autoRep(){const L=pvLine();if(L.length){const ch=acc.arenaRep!==L[0].born||JSON.stringify(acc.pvLine||[])!==JSON.stringify(L.map(p=>p.born));pvLineFix();return ch;}const r=repPet();if(r&&!noArena(r.p.no)){acc.pvLine=[r.p.born];return true;}
 const all=acc.slots.filter(Boolean).concat(vilPets()).filter(p=>!noArena(p.no)&&!stLock(p));if(!all.length)return false;
 let best=all[0],bc=cp(best);all.slice(1).forEach(p=>{const c=cp(p);if(c>bc){best=p;bc=c;}});
 if(!best.born)best.born=Date.now()+Math.floor(Math.random()*1e6);acc.arenaRep=best.born;acc.pvLine=[best.born];return true;}
async function syncArena(force){if(MODE!=='player'||!acc||!db)return;if(autoRep()){force=true;save();}if(acc.arenaRep==null&&!force)return;const L=pvLine(),line=L.map(pvSnap),pet=line[0]||null,tcp=line.reduce((a,x)=>a+x.cp,0);
 const key=pet?JSON.stringify([line.map(x=>[x.no,x.st,x.lv,x.cp,x.bs]),acc.title||'']):'none';if(!force&&key===arenaKey)return;arenaKey=key;
 const ref=db.doc('arena/'+acc.uid);try{const s=await ref.get();if(!s.exists){if(!pet)return;await ref.set({uid:acc.uid,id:acc.id,nick:acc.nick||acc.id,week:arenaWk(now()),medals:100,w:0,l:0,dw:0,dl:0,pet,line,tcp,show:showSnap(),title:acc.title||null,t:Date.now()});}else await ref.update({pet,line,tcp,show:showSnap(),nick:acc.nick||acc.id,title:acc.title||null,t:Date.now()});}catch(e){arenaKey=null;}}
function bStat(s){const b=snapStats(s);return{hp:b.hp,atk:b.atk};}
function simBattle(A,D,seed){const R=seeded(seed),sa=snapStats(A),sd=snapStats(D);let ha=sa.hp,hd=sd.hp;const log=[];let turn=0;
 while(ha>0&&hd>0&&turn<40){const aT=turn%2===0,r=hitCalc(aT?sa:sd,aT?sd:sa,R);
  if(aT){hd=Math.max(0,hd-r.dmg);if(r.back)ha=Math.max(0,ha-r.back);}else{ha=Math.max(0,ha-r.dmg);if(r.back)hd=Math.max(0,hd-r.back);}
  log.push([aT?0:1,r.dmg,r.crit,r.miss,r.adv,ha,hd,r.back||0]);turn++;}
 const win=hd<=0?true:ha<=0?false:(ha/sa.hp)>(hd/sd.hp);
 return{log,win,hpA:sa.hp,hpD:sd.hp};}
/* 개인전 연전: 1번끼리 싸우고, 이긴 환수가 남은 체력 그대로 상대 다음 환수와 싸워요 (회복 없음) */
function simChain(AL,DL,seed){const R=seeded(seed),SA=AL.map(snapStats),SD=DL.map(snapStats),ha=SA.map(x=>x.hp),hd=SD.map(x=>x.hp),seg=[];let ia=0,id=0;
 while(ia<SA.length&&id<SD.length&&seg.length<6){const a0=ha[ia],d0=hd[id],log=[];let x=a0,y=d0,turn=0;
  while(x>0&&y>0&&turn<40){const aT=turn%2===0,r=hitCalc(aT?SA[ia]:SD[id],aT?SD[id]:SA[ia],R);if(aT){y=Math.max(0,y-r.dmg);if(r.back)x=Math.max(0,x-r.back);}else{x=Math.max(0,x-r.dmg);if(r.back)y=Math.max(0,y-r.back);}log.push([aT?0:1,r.dmg,r.crit,r.miss,r.adv,x,y,r.back||0]);turn++;}
  let ko;if(y<=0)ko='d';else if(x<=0)ko='a';else ko=(x/SA[ia].hp)>(y/SD[id].hp)?'d':'a';
  ha[ia]=ko==='a'?0:x;hd[id]=ko==='d'?0:y;seg.push({ia,id,a0,d0,log,ko});if(ko==='a')ia++;else id++;}
 return{seg,win:id>=SD.length,hpA:SA.map(x=>x.hp),hpD:SD.map(x=>x.hp)};}
function pvAnim(b,role){if(!b.segS)return battleAnim(b,role);const seg=JSON.parse(b.segS),AL=b.a.line||[b.a.pet],DL=b.d.line||[b.d.pet];
 const hid='<img src="i/pv/pv_hidden.png?'+IMG_V+'" alt="숨은 환수">';
 const bar=i=>{const sg=seg[i],side=(L,cur,hide)=>L.map((p,j)=>'<span class="pvb'+(j===cur?' cur':'')+(j<cur?' dead':'')+'">'+(hide&&j>cur?hid:'<img class="px" src="'+pim(p)+'" alt="">')+'</span>').join('');
  return '<div class="pvbar"><div class="pvside a">'+side(AL,sg.ia,role==='def')+'</div><b>'+(i+1)+'전</b><div class="pvside d">'+side(DL,sg.id,role==='atk'&&!b.showAll)+'</div></div>';};
 const play=(i,inst)=>{const sg=seg[i],pv=seg[i-1],last=i===seg.length-1;
  const o=Object.assign({},b,{a:{nick:b.a.nick,pet:AL[sg.ia]},d:{nick:b.d.nick,pet:DL[sg.id]},hpA:(b.hpAL||[])[sg.ia]||b.hpA,hpD:(b.hpDL||[])[sg.id]||b.hpD,hpA0:sg.a0,hpD0:sg.d0,logS:JSON.stringify(sg.log),chainBar:bar(i),
   chain:{i,last,ko:sg.ko,instant:!!inst,who:pv?(pv.ko==='a'?b.a.nick:b.d.nick):'',next:()=>play(i+1),skip:()=>play(seg.length-1,true)}});battleAnim(o,role);};
 play(0);}
function pvDLine(dd){return Array.isArray(dd.line)&&dd.line.length?dd.line:dd.pet?[dd.pet]:[];}
async function loadArena(){if(!acc)return;PV.loaded=true;try{const wk=arenaWk(now());const q=await db.collection('arena').get();PV.list=q.docs.map(d=>d.data()).filter(a=>a&&a.pet);
  const b1=await db.collection('battles').where('duid','==',acc.uid).where('week','==',wk).get();const b2=await db.collection('battles').where('auid','==',acc.uid).where('week','==',wk).get();
  PV.logs=b1.docs.map(d=>Object.assign({id:d.id,role:'def'},d.data())).concat(b2.docs.map(d=>Object.assign({id:d.id,role:'atk'},d.data()))).sort((x,y)=>y.t-x.t).slice(0,20);}
 catch(e){PV.list=PV.list||[];PV.logs=PV.logs||[];toast('대전 정보를 불러오지 못했어요.');}
 if(view==='pvp'&&!document.getElementById('layer').innerHTML)render();}
async function setRep_old(i){const q=acc.slots[i];if(!q)return;if(!q.born)q.born=Date.now()+i;acc.arenaRep=q.born;SFX.play('equip');toast(NAMES[q.no]+'을(를) 대표 환수로 정했어요.');await commit();await syncArena(true);loadArena();}
async function fight(uid,re){if(PV.busy)return;const ad=accDaily();
 if(re){if(!(acc.inv.sec_pvp>0))return toast('대전재도전비서가 없어요. 상점에서 살 수 있어요.');}
 else{if((ad.pvp||0)>=PVP_DAILY)return toast('오늘 공격 횟수를 다 썼어요. 내일 오전 6시에 다시 할 수 있어요.');
 if((ad.pvpTo||[]).includes(uid))return toast('같은 상대는 하루에 한 번만 도전할 수 있어요. (대전재도전비서로 한 번 더 할 수 있어요)');}
 if(autoRep())save();const ML=pvLine().filter(p=>p.sick==null);if(!pvLine().length)return toast('대전에 나갈 수 있는 환수가 없어요.');if(!ML.length)return toast('출전 순서의 환수가 모두 아파요. 치료하거나 순서를 바꿔 주세요.');
 PV.busy=true;try{
  const dRef=db.doc('arena/'+uid),ds=await dRef.get();if(!ds.exists||!ds.data().pet){toast('상대 정보를 찾지 못했어요.');return;}const dd=ds.data();
  const myRef=db.doc('arena/'+acc.uid);let ms=await myRef.get();if(!ms.exists){await syncArena(true);ms=await myRef.get();}const mine=ms.exists?ms.data():null;
  const AL=ML.map(pvSnap),DL=pvDLine(dd),A=AL[0],D=DL[0],aT=AL.reduce((x,q)=>x+q.cp,0),dT=dd.tcp||DL.reduce((x,q)=>x+(q.cp||0),0);
  if(!pvpAllowed(aT,(PV.list||[]).map(a=>a.uid===uid?dd:a).concat((PV.list||[]).some(a=>a.uid===uid)?[]:[dd])).has(uid)){toast('전투력 차이가 너무 커서 도전할 수 없어요. (내 전투력의 '+pvpCfg().range+'% 이상'+(sunKey(now())>=PVP_UP_FROM?'이거나 나보다 무혼패가 많은 상대만)':'인 상대만)'));return;}
  const res=simChain(AL,DL,Math.floor(rnd()*4294967296)),T=pvpTier(pvpRatio(aT,dT)),C=pvpCfg(),today=dayKey(now());
  const dc=dd.dcap&&dd.dcap.d===today?dd.dcap.n:0,shield=res.win&&dc>=C.cap;/* 오늘 방어로 메달 잃은 횟수가 상한이면 보호막 */
  const wk=arenaWk(now()),ea=aEff(mine),ed=aEff(dd),na=Math.max(0,ea.m+(res.win?T[1]:-PVP_LOSE)),nd=Math.max(0,ed.m+(res.win?(shield?0:-T[2]):DEF_WIN));
  if(re){acc.inv.sec_pvp--;ad.pvpRe=(ad.pvpRe||0)+1;if(!(ad.pvpTo||[]).includes(uid))ad.pvpTo=(ad.pvpTo||[]).concat([uid]);}else{ad.pvp=(ad.pvp||0)+1;ad.pvpTo=(ad.pvpTo||[]).concat([uid]);}await save();
  if(res.win)acc.pvpWins=(acc.pvpWins||0)+1;
  await myRef.update({week:wk,medals:na,w:ea.w+(res.win?1:0),l:ea.l+(res.win?0:1),dw:ea.dw,dl:ea.dl});
  await dRef.update({week:wk,medals:nd,w:ed.w,l:ed.l,dw:ed.dw+(res.win?0:1),dl:ed.dl+(res.win?1:0),dcap:{d:today,n:dc+(res.win&&!shield?1:0)}});
  const b={t:Date.now(),week:wk,kind:'chain',auid:acc.uid,duid:uid,a:{nick:acc.nick||acc.id,pet:A,line:AL},d:{nick:dd.nick,pet:D,line:DL},win:res.win,da:na-ea.m,dd:nd-ed.m,shield:shield?1:0,ma:na,md:nd,hpA:res.hpA[0],hpD:res.hpD[0],hpAL:res.hpA,hpDL:res.hpD,segS:JSON.stringify(res.seg)};
  try{await db.collection('battles').add(b);}catch(e){}
  render();pvAnim(b,'atk');
 }catch(e){toast('대전에 실패했어요: '+(e&&e.message||e));}finally{PV.busy=false;}}
function vArena(){if(!PV.loaded)setTimeout(loadArena,0);if(SO.users==null)setTimeout(loadUsers,0);titleCheck();
 const r=pvLine()[0]||null,me=(PV.list||[]).find(a=>a.uid===acc.uid),e=aEff(me),ad=accDaily(),used=(ad.pvp||0)>=PVP_DAILY,left=Math.max(0,PVP_DAILY-(ad.pvp||0)),tab=SO.tab||'rec';
 const MP='<img class="px mp" src="i/ui2/muhon_pae.png" alt="무혼패">';
 let h='<div class="duel"><div class="dban"><b class="serif">무혼 대전장</b></div><div class="dtop"><span class="dmp">'+MP+'<b>'+e.m+'</b><small>이번 주 무혼패</small></span><span class="dleft"><img src="i/ui2/icon_duel.png" alt=""> 남은 도전 <b>'+left+'/'+PVP_DAILY+'</b></span><span class="dhs"><img src="i/ui2/icon_heart_on.png" alt=""> 오늘 남은 하트 <b>'+(5-heartsToday().length)+'/5</b></span><span class="muted">매주 일요일 오전 6시 무혼패 초기화 (기본 100)</span></div>';
 const LN=pvLine();
 h+='<div class="dgrid"><div class="dleftcol"><div class="dcaph">개인전 출전 순서 <small>· 이 순서로 공격·방어에 나가요</small></div><div class="dcard pvline">';
 if(LN.length){h+=[0,1,2].map(k=>{const q=LN[k];if(!q)return '<div class="pvl empty"><span class="pvn">'+(k+1)+'</span><small>비어 있음</small></div>';const sn=petSnap(q);return '<div class="pvl'+(k===0?' rep':'')+(q.sick!=null?' sick':'')+'"><span class="pvn">'+(k+1)+'</span><img class="px" src="'+img(sn.no)+'" alt=""><div><b>'+esc(NAMES[sn.no])+'</b><small>'+elTag(sn.el)+' '+stN(sn)+' · 전투력 '+fmt(sn.cp)+(q.sick!=null?' · 아픔':'')+'</small><small class="pvtag">'+(k===0?'대표 · 상대에게 보여요':'숨김 · 전투에서 공개')+'</small></div></div>';}).join('')+
  '<div class="pvsum">팀 전투력 <b>'+fmt(pvTcp(LN))+'</b>'+tPlate(acc.title,1)+'<small class="dc-rec">공격 '+e.w+'승 '+e.l+'패 · 방어 '+e.dw+'승 '+e.dl+'패</small></div>';}
 else h+=[0,1,2].map(k=>'<div class="pvl empty"><span class="pvn">'+(k+1)+'</span><small>비어 있음</small></div>').join('')+'<div class="pvsum"><small>[순서 정하기]에서 출전할 환수를 골라 주세요.</small></div>';
 h+='</div><button class="btn soft dgo" data-repmodal="1"><img src="i/ui2/icon_go_village.png" alt=""> 순서 정하기</button>';
 h+='<p class="muted dnote pgdesc" style="margin:6px 2px 0">연전 방식: 1번끼리 먼저 싸우고, 이긴 환수는 <b>남은 체력 그대로</b> 상대 다음 환수와 싸워요. 한쪽 환수가 모두 쓰러지면 끝나요.</p>';
 h+='</div><div class="drightcol"><div class="dtabs">'+[['rec','추천 상대','icon_recommend'],['all','전체 유저','icon_users'],['rank','순위','icon_rank'],['log','대전 기록','icon_history']].map(([k,n,ic])=>'<button class="'+(tab===k?'on':'')+'" data-dtab="'+k+'"><img src="i/ui2/'+ic+'.png" alt="">'+n+'</button>').join('')+'<button class="btn soft sm" data-pvprefresh="1" style="margin-left:auto">새로고침</button></div>';
 const users={};(SO.users||[]).forEach(u=>{users[u.uid]=u;});
 const atkEl=r?ELOF[r.no]:null;
 const myCp=pvTcp(pvLine()),allow=pvpAllowed(myCp,PV.list);
 const fightBtn=a=>{if(!r||!a.pet)return '';if(!allow.has(a.uid))return '<button class="btn soft sm dbtn" disabled title="내 전투력의 '+pvpCfg().range+'% 미만인 상대예요">너무 약한 상대</button>';const gm=pvpTier(pvpRatio(myCp,a.tcp||a.pet.cp||0))[1];if((ad.pvpTo||[]).includes(a.uid))return (acc.inv.sec_pvp||0)>0?'<button class="btn sm dbtn" data-refight="'+esc(a.uid)+'" '+(PV.busy?'disabled':'')+'><img src="'+ITEMS.sec_pvp.img+'" alt=""> 재도전</button>':'<button class="btn soft sm dbtn" disabled>오늘 도전함</button>';
  if(used)return (acc.inv.sec_pvp||0)>0?'<button class="btn sm dbtn" data-refight="'+esc(a.uid)+'" '+(PV.busy?'disabled':'')+'><img src="'+ITEMS.sec_pvp.img+'" alt=""> 추가 도전</button>':'';return '<button class="btn sm dbtn" data-fight="'+esc(a.uid)+'" '+(PV.busy?'disabled':'')+'><img src="i/ui2/icon_duel.png" alt=""> 도전 <small class="dgain">+'+gm+'</small></button>';};
 const rowH=(uid,a,extra,rk,sh)=>{const u=users[uid]||{},pet=a&&a.pet,shw=sh&&a&&a.show,me2=uid===acc.uid,adv=pet&&atkEl?(isAdv(atkEl,pet.el)?'<span class="advg">상성 유리</span>':isAdv(pet.el,atkEl)?'<span class="advb">상성 불리</span>':''):'';
  const pim=shw?'<img class="px" src="'+img(shw.no)+'" alt="">':pet?'<img class="px" src="'+img(pet.no)+'" alt="">':'<img src="i/ui2/icon_users.png" alt="" style="opacity:.6">';
  return '<div class="drow'+(me2?' me':'')+(rk&&rk<=3?' rk'+rk:'')+(rk?' drkrow':'')+'"><div class="dframe">'+(rk?'<div class="dmirror dmedal">'+(extra||'')+'</div><div class="dpet">'+pim+'</div>':(extra||'')+'<div class="dmirror">'+pim+'</div>')+'<div class="dinfo"><div class="dname">'+nickT(u.nick||(a&&a.nick)||'?',u.title||(a&&a.title)||null)+'</div><small class="dsub">'+(pet?esc(NAMES[pet.no])+' '+elTag(pet.el)+' '+adv+' · '+(a&&pvDLine(a).length>1?'팀 전투력 '+fmt(a.tcp||pvDLine(a).reduce((x,q)=>x+(q.cp||0),0))+' ('+pvDLine(a).length+'마리)':'전투력 '+fmt(pet.cp))+(a&&pvDLine(a).length>1?' <span class="pvhid" title="전투에서 공개돼요">'+pvDLine(a).slice(1).map(()=>'<img src="i/pv/pv_hidden.png?'+IMG_V+'" alt="숨은 환수">').join('')+'</span>':''):'대표 환수 없음')+'</small><small class="dsub">'+(a?MP.replace('class="px mp"','class="px mp sm"')+' '+aEff(a).m+' · ':'')+'<img class="hico" src="i/ui2/icon_heart_on.png" alt=""> '+(u.hearts||0)+'</small></div></div><div class="dbtns">'+(me2?'<span class="muted">나</span>':fightBtn(a||{uid})+(u.vil?'<button class="btn soft sm dbtn" data-visit="'+esc(uid)+'"><img src="i/ui2/icon_visit.png" alt=""> 마을 구경</button>':'')+(u.uid?heartBtn(uid):''))+'</div></div>';};
 const arena={};(PV.list||[]).forEach(a=>{arena[a.uid]=a;});
 if(tab==='rec'){const opp=(PV.list||[]).filter(a=>a.uid!==acc.uid).map(a=>Object.assign({},a,{em:aEff(a).m,ok:allow.has(a.uid)?0:1})).sort((x,y)=>x.ok-y.ok||Math.abs(x.em-e.m)-Math.abs(y.em-e.m)||y.em-x.em).slice(0,10);
  h+=PV.list==null?'<p class="muted">불러오는 중…</p>':opp.length?'<div class="drows">'+opp.map(a=>rowH(a.uid,a)).join('')+'</div>':'<p class="muted">아직 도전할 상대가 없어요.</p>';
  {const C=pvpCfg();h+='<p class="muted dnote pgdesc">약자 보호: 내 전투력의 '+C.range+'% 이상인 상대만 도전할 수 있어요. 비슷하거나 강한 상대를 이길수록 메달을 많이 받아요 ('+C.tiers.map(t=>t[0]>=9999?'그 이상 +'+t[1]:t[0]+'% 미만 +'+t[1]).join(' · ')+'). 방어로 메달을 잃는 건 하루 '+C.cap+'번까지예요.</p>';}
  h+='<p class="muted dnote pgdesc">상성: 나무 → 땅 → 물 → 불 → 쇠 → 나무 (화살표 쪽을 이겨요) · 양과 음은 서로를 이겨요. 상성 유리 피해 ×1.2 · 치명 ×1.6 · 직격은 방어 일부 무시.</p>';}
 if(tab==='all'){const ids=[...new Set((SO.users||[]).map(u=>u.uid).concat((PV.list||[]).map(a=>a.uid)))];ids.sort((x,y)=>((users[y]||{}).hearts||0)-((users[x]||{}).hearts||0));
  h+=SO.users==null?'<p class="muted">불러오는 중…</p>':ids.length?'<div class="drows">'+ids.map(id=>rowH(id,arena[id],null,0,1)).join('')+'</div>':'<p class="muted">아직 유저가 없어요.</p>';}
 if(tab==='rank'){h+=spNote('a');const rank=(PV.list||[]).map(a=>Object.assign({},a,{em:aEff(a).m})).sort((x,y)=>y.em-x.em).slice(0,20);
  h+=rank.length?'<div class="drows">'+rank.map((a,i)=>rowH(a.uid,a,'<div class="drk'+(i<3?' top':'')+'"><img src="i/ui2/'+(i<3?'rank_'+(i+1):'rank_n')+'.png?m3" alt=""><b>'+(i+1)+'</b></div>',i+1)).join('')+'</div>':'<p class="muted">아직 없어요.</p>';}
 if(tab==='log'){h+=PV.logs&&PV.logs.length?'<div class="dlogs">'+PV.logs.map(b=>{const mw=b.role==='atk'?b.win:!b.win,op=b.role==='atk'?b.d:b.a,dm=b.role==='atk'?b.da:b.dd;
   return '<div class="blog"><img class="seal" src="i/ui2/icon_'+(mw?'win':'lose')+'.png" alt="'+(mw?'승리':'패배')+'"><b style="color:'+(mw?'#2e7d3a':'#b02a1f')+'">'+(b.role==='atk'?'공격 ':'방어 ')+(mw?'승리':'패배')+'</b><span style="flex:1">vs '+esc(op.nick)+' <small class="muted">('+esc(NAMES[op.pet.no])+')</small></span><span class="muted">'+(dm>0?'+':'')+dm+'</span><button class="btn soft sm" data-replay="'+esc(b.id)+'">다시 보기</button></div>';}).join('')+'</div>':'<p class="muted">이번 주 기록이 없어요.</p>';}
 return h+'</div></div></div>';}
