/* ================= 환수 계산 ================= */
const MAX_SLOTS=5,SLOT_PRICE={3:300,4:999};
const MAX_BENCH=3,BENCH_PRICE=[50,300,500];
function benchPrice(){return BENCH_PRICE[(acc.bench||[]).length]||0;}
function petAt(i){if(i>=2000)return gspOf('s2')[i-2000];if(i>=1000)return gspOf('s1')[i-1000];return i>=100?(acc.bench||[])[i-100]:acc.slots[i];}
function gspOf(sr){acc.gsp=acc.gsp||{};acc.gsp[sr]=acc.gsp[sr]||[];return acc.gsp[sr];}
function benchIn(p){p.benchAt=now();}
function benchOut(p){const d=Math.max(0,now()-(p.benchAt||now()));['ts','sleep','fix','fixS','sick','lastPat'].forEach(k=>{if(typeof p[k]==='number'&&p[k])p[k]+=d;});delete p.benchAt;}
function benchBlock(p){if(!p)return '';if(p.train)return '수련 중인 환수는 옮길 수 없어요.';if(p.errand)return '심부름 중인 환수는 옮길 수 없어요.';if(p.result||p.errandResult)return '먼저 결과를 확인해 주세요.';if(p.sick!=null)return '아픈 환수는 대기석에 갈 수 없어요. 먼저 치료해 주세요.';return '';}
function benchMove(k,i){const b=acc.bench,bp=b[k],sp=acc.slots[i];
 if(sp){const w=benchBlock(sp);if(w)return toast(w);if(acc.arenaRep!=null&&sp.born===acc.arenaRep)return toast('대전 대표 환수는 대기석에 둘 수 없어요. 대표를 바꾼 뒤 옮겨 주세요.');}
 if(!bp&&!sp)return;
 if(bp)benchOut(bp);if(sp)benchIn(sp);
 acc.slots[i]=bp||null;b[k]=sp||null;if(bp)acc.notice[i]=null;sel=i;
 SFX.play('equip');toast(bp&&sp?NAMES[bp.no]+'와(과) '+NAMES[sp.no]+'의 자리를 바꿨어요.':bp?NAMES[bp.no]+'이(가) 슬롯 '+(i+1)+'에서 다시 성장해요.':NAMES[sp.no]+'이(가) 대기석에서 쉬어요.');closeLayer();commit();}
const GSP_MAX=30,GSP={s1:{n:'우주비행사 정거장',bg:'i/gsp_s1.jpg',c:'#2a4a9a'},s2:{n:'말랑 친구들의 방',bg:'i/gsp_s2.jpg',c:'#d0608a'}};
function gspSend(i){const sp=acc.slots[i];if(!sp||!isGuest(sp.no))return;const w=benchBlock(sp);if(w)return toast(w);if(acc.arenaRep!=null&&sp.born===acc.arenaRep)return toast('대전 대표 환수는 옮길 수 없어요. 대표를 바꾼 뒤 옮겨 주세요.');
 const sr=gSer(sp.no);if(gspOf(sr).length>=GSP_MAX)return toast(GSP[sr].n+'은(는) 최대 '+GSP_MAX+'마리까지 머물 수 있어요.');benchIn(sp);gspOf(sr).push(sp);acc.slots[i]=null;acc.notice[i]=null;SFX.play('mystic');toast(NAMES[sp.no]+'이(가) '+GSP[sr].n+'(으)로 돌아갔어요.');closeLayer();commit();}
function gspMove(sr,k,i){const L=gspOf(sr),bp=L[k],sp=acc.slots[i];if(!bp)return;
 if(sp){if(!isGuest(sp.no)||gSer(sp.no)!==sr)return toast('같은 시리즈의 스타즈렐름 환수하고만 자리를 바꿀 수 있어요.');const w=benchBlock(sp);if(w)return toast(w);if(acc.arenaRep!=null&&sp.born===acc.arenaRep)return toast('대전 대표 환수는 옮길 수 없어요.');}
 benchOut(bp);if(sp){benchIn(sp);L[k]=sp;}else L.splice(k,1);acc.slots[i]=bp;acc.notice[i]=null;sel=i;
 SFX.play('equip');toast(sp?NAMES[bp.no]+'와(과) '+NAMES[sp.no]+'의 자리를 바꿨어요.':NAMES[bp.no]+'이(가) 슬롯 '+(i+1)+'에서 성장해요.');closeLayer();commit();}
function gspModal(sr,k){const bp=gspOf(sr)[k],L=document.getElementById('layer');if(!bp)return;
 const rows=acc.slots.map((sp,i)=>{let w='';if(sp){if(!isGuest(sp.no)||gSer(sp.no)!==sr)w='일반 환수가 있어요';else w=benchBlock(sp)||(acc.arenaRep!=null&&sp.born===acc.arenaRep?'대전 대표':'');}
  const lab=sp?'슬롯 '+(i+1)+' · '+NAMES[sp.no]+'와(과) 자리 바꾸기':'빈 슬롯 '+(i+1)+'(으)로 데려가기';
  return '<button class="btn '+(w?'soft':'teal')+' bmrow" data-gmv="'+sr+':'+k+':'+i+'" '+(w?'disabled':'')+'><img class="px" src="'+(sp?img(sp.no):'i/q.png')+'" alt=""><span>'+esc(lab)+(w?'<small>'+esc(w.replace(/\..*$/,''))+'</small>':'')+'</span></button>';}).join('');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="전용 공간"><div style="display:flex;gap:12px;align-items:center"><img class="px" src="'+img(bp.no)+'" alt="" style="width:72px;height:72px;object-fit:contain"><div><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(NAMES[bp.no])+'</b> '+gradeTag(bp.no)+'<div class="muted">no.'+dexNo(bp.no)+' · '+stN(bp)+' · Lv '+bp.lv+' · '+elName(ELOF[bp.no])+'</div></div></div><p class="muted" style="margin:0">성장 슬롯으로 데려갈까요? 같은 시리즈의 스타즈렐름가 있으면 서로 자리를 바꿔요.</p><div class="bmlist">'+rows+'</div><button class="btn soft" data-close="1">닫기</button></div></div>';}
function hasGuest(){return Object.keys(acc.dex||{}).some(k=>isGuest(+k))||gspOf('s1').length||gspOf('s2').length;}
function vGuest(){const sr=S.gsr||'s1',G=GSP[sr],L=gspOf(sr);
 const inSlot=acc.slots.map((q,i)=>q&&isGuest(q.no)&&gSer(q.no)===sr?'<div class="gsl"><img class="px" src="'+img(q.no)+'" alt=""><span><b>'+esc(NAMES[q.no])+'</b><small>슬롯 '+(i+1)+' · '+stN(q)+' · Lv '+q.lv+'</small></span><button class="btn sm teal" data-gsend="'+i+'" '+(L.length>=GSP_MAX?'disabled':'')+'>'+(L.length>=GSP_MAX?'공간이 가득 찼어요':'공간으로 보내기')+'</button></div>':'').join('');
 return '<div class="tmode">'+Object.keys(GSP).map(k=>'<button class="'+(sr===k?'on':'')+'" data-gsr="'+k+'">'+GSP[k].n+' ('+gspOf(k).length+'/'+GSP_MAX+')</button>').join('')+'</div>'+
  '<div class="groom gr-'+sr+'" style="background-image:url('+G.bg+'?'+IMG_V+')"><div class="grh"><img src="i/tag_starz.png?'+IMG_V+'" alt="GUEST" class="guestb" onerror="'+GTAG_FB+'"><b class="serif">'+G.n+'</b><span class="chip">'+L.length+' / '+GSP_MAX+'</span><small>스타즈렐름 환수 전용 공간 · 상태가 줄지 않아요 · 눌러서 성장 슬롯으로 데려가기</small></div><div class="grpets">'+
  (L.length?L.map((q,k)=>'<button class="grp" data-gsp="'+sr+':'+k+'" style="animation-delay:-'+(k*0.37%3).toFixed(2)+'s"><img class="px" src="'+img(q.no)+'" alt=""><span class="bn">'+esc(NAMES[q.no])+'<small>'+stN(q)+' · Lv '+q.lv+'</small></span></button>').join(''):'<p class="grempty">아직 이 공간에 있는 스타즈렐름 환수가 없어요.</p>')+'</div></div>'+
  '<div class="card"><h2>성장 슬롯의 '+G.n+' 스타즈렐름</h2>'+(inSlot||'<p class="muted">성장 슬롯에 이 시리즈의 스타즈렐름 환수가 없어요.</p>')+'</div>';}
function benchBar(){const b=acc.bench||[];let h='<div class="bench" style="background-image:url(i/bench_bg.jpg)"><div class="bnh"><b class="serif">환수 대기석</b><small>쉬는 동안 상태가 줄지 않아요 · 자리를 눌러 바꾸기</small></div><div class="bseats">';
 for(let k=0;k<MAX_BENCH;k++){if(k<b.length){const p=b[k];h+='<button class="bseat s'+k+(p?' has':' empty')+'" data-bench="'+k+'"><img class="px cush" src="i/bench_seat.png" alt="">'+(p?'<img class="px bpet" src="'+img(p.no)+'" alt=""><img class="px brest" src="i/bench_rest.png" alt=""><span class="bn">'+esc(NAMES[p.no])+'<small>'+stN(p)+' · Lv '+p.lv+'</small></span>':'<span class="bn">빈 대기석</span>')+'</button>';}
  else if(k===b.length)h+='<button class="bseat s'+k+' lock" data-bbuy="1"><img class="px cush" src="i/bench_lock.png" alt=""><span class="bn">대기석 열기<small>'+benchPrice()+'코인</small></span></button>';
  else h+='<div class="bseat s'+k+' lock off"><img class="px cush" src="i/bench_lock.png" alt=""><span class="bn"><small>'+BENCH_PRICE[k]+'코인</small></span></div>';}
 return h+'</div></div>';}
function benchModal(k){const b=acc.bench,bp=b[k],L=document.getElementById('layer');
 const rows=acc.slots.map((sp,i)=>{const w=sp?benchBlock(sp)||(acc.arenaRep!=null&&sp.born===acc.arenaRep?'대전 대표':''):'';if(!bp&&!sp)return '';
  const lab=bp?(sp?'슬롯 '+(i+1)+' · '+NAMES[sp.no]+'와(과) 자리 바꾸기':'빈 슬롯 '+(i+1)+'(으)로 보내기'):'슬롯 '+(i+1)+' · '+NAMES[sp.no]+' 쉬게 하기';
  return '<button class="btn '+(w?'soft':'teal')+' bmrow" data-bmv="'+k+':'+i+'" '+(w?'disabled':'')+'>'+(sp?'<img class="px" src="'+img(sp.no)+'" alt="">':'<img class="px" src="i/q.png" alt="">')+'<span>'+esc(lab)+(w?'<small>'+esc(w.replace(/\..*$/,''))+'</small>':'')+'</span></button>';}).join('');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="대기석"><b class="serif" style="font-size:22px;color:#ffd36e">대기석 '+(k+1)+(bp?' · '+esc(NAMES[bp.no]):'')+'</b><p class="muted" style="margin:0">'+(bp?'어느 슬롯으로 보낼까요? 슬롯에 환수가 있으면 서로 자리를 바꿔요.':'어떤 환수를 쉬게 할까요?')+'</p><div class="bmlist">'+(rows||'<p class="muted">옮길 수 있는 환수가 없어요.</p>')+'</div><button class="btn soft" data-close="1">닫기</button></div></div>';}
function curePet(p){p.sick=null;p.acc.sickA=0;['hu','th','cl'].forEach(k=>{p[k]=Math.max(p[k]||0,30);});p.zf=false;}
function slotPrice(){return SLOT_PRICE[acc.slots.length]||0;}
function addSlot(){if(acc.slots.length>=MAX_SLOTS)return false;acc.slots.push(null);acc.notice=acc.notice||[];while(acc.notice.length<acc.slots.length)acc.notice.push(null);return true;}
function slotFx(){SFX.play('mystic');SFX.play('fanfare');toast('환수 슬롯이 '+acc.slots.length+'칸으로 늘었어요!');}
function giveEgg(no){no=no||0;const key=no===80?'egg_yy':no===155?'egg_x':'egg_n';acc.inv[key]=(acc.inv[key]||0)+1;return -1;}
function hatch(key){const k=acc.slots[sel]==null?sel:acc.slots.findIndex(q=>!q);if(k<0)return toast('빈 슬롯이 없어요. 해방하거나 선계로 돌려보낸 뒤 부화시켜 주세요.');if(!take(key))return;const no=key==='egg_yy'?80:key==='egg_x'?155:key==='egg_g1'?gno('s1-00'):key==='egg_g2'?gno('s2-00'):0;acc.slots[k]=newPet(no);acc.notice[k]=null;dexAdd(no);sel=k;view='home';SFX.play('egg');toast(ITEMS[key].n+'을(를) 슬롯 '+(k+1)+'에 꺼냈어요!');commit();}
function newPet(no){return{no:no||0,st:1,lv:1,exp:0,el:{fire:0,water:0,wood:0,earth:0,metal:0},elT:{fire:0,water:0,wood:0,earth:0,metal:0},lock:null,hu:100,th:100,cl:100,aff:0,en:100,sick:null,sleep:null,train:null,eq:{w:null,a:null,s:null,n:null},ts:now(),acc:{roll:0,low:0,zero:0,nopat:0,sickA:0},zf:false,daily:{d:'',pat:0,play:0,sleep:0},prev:null,result:null,lastPat:now(),born:now()};}
function gearOf(u){return acc.gear.find(g=>g.u===u);}
function gstat(t,g,p,key){const v=GS[t][key][g];return v[0]+v[1]*p;}
function stats(p){const r={cp:0,en:0,res:0,decay:0,regen:0,exp:0,aff:0,affEl:null};for(const t of ['w','a','s']){const g=p.eq&&p.eq[t]?gearOf(p.eq[t]):null;if(!g)continue;for(const k in GS[t])r[k]+=gstat(t,g.g,g.p,k);if(t==='s')r.affEl=g.aff||'fire';}return r;}
const maxEn=p=>100+stats(p).en;
const hearts=p=>HEART_T.filter(x=>p.aff>=x).length;
function autoOn(p){return p.autoSleep===undefined?acc.autoSleep===true:p.autoSleep===true;}
function fix45(){if(MODE!=='player'||!acc||acc.fx45)return false;acc.fx45=1;const today=dayKey(now());
 if(today==='2026-11-23')acc.slots.forEach(q=>{if(q&&q.daily&&q.daily.d===today)q.daily.sleep=0;});
 if(today<='2026-11-30'){acc.mail=acc.mail||[];acc.mail.push(stampMail({title:'자동 수면 오류 보상',msg:'수련 후 자동 수면이 재우기 횟수를 잘못 차감하는 오류가 있었어요. 오늘 재우기 횟수를 모두 되돌려 드렸고, 불편을 드려 작은 보상을 보내드려요.',coins:10,items:{sec_t60:1},from:'운영자'}));}
 return true;}
function fixOverlap(p,a,b){if(!p.fix)return 0;const s0=Math.max(a,p.fixS||0),e0=Math.min(b,p.fix);return Math.max(0,e0-s0);}
function daily(p,t){const d=dayKey(t==null?now():t);if(!p.daily||p.daily.d!==d){if(p.daily&&t!=null&&p.daily.d>d)return{d,pat:0,play:0,sleep:0};p.daily={d,pat:0,play:0,sleep:0};}return p.daily;}
function weekKey(t){const d=new Date(dayKey(t)+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
function accWeekly(){const w=weekKey(now());if(!acc.weekly||acc.weekly.w!==w)acc.weekly={w,egg:0};return acc.weekly;}
const EGG_PRICE=50,EGG_WEEK=1;
function accDaily(){const d=dayKey(now());if(!acc.daily||acc.daily.d!==d)acc.daily={d,sus_s:0,sus_m:0,sus_l:0,sec_active:0};return acc.daily;}
function cp(p){const s=p.st-1,st=stats(p);let v=10+50*s*s+5*(s+1)*(p.lv-1)+st.cp;v*=1+HEART_CP[hearts(p)]/100;if(isGuest(p.no))v*=GUEST_CPX;else if(PREMIUM(p.no))v*=1.2;const a=(p.hu+p.th+p.cl)/3;v*=a>=70?1.1:a>=40?1:.7;return Math.round(v);}
const huRate=p=>p.st===2?100/3:10;
function addAff(p,v){p.aff=Math.max(0,Math.min(100,p.aff+v));}
function addEl(p,e,amt){const cur=p.el[e];let cap=50;if(p.lock){const r=p.lock.indexOf(e);cap=[50,40,30,10,10][r];}const nv=Math.min(cap,cur+amt);if(nv>cur){p.el[e]=nv;p.elT[e]=now();}
 if(!p.lock&&p.el[e]>=50){p.lock=[...EL].sort((a,b)=>p.el[b]-p.el[a]||p.elT[a]-p.elT[b]);toast(ELK[p.lock[0]]+' 오행이 50에 닿아 순위가 고정됐어요!');}}
function addExp(p,amt){if(p.st>=12)return;const mx=maxLvP(p);p.exp+=amt;while(p.lv<mx&&p.exp>=needP(p)){p.exp-=needP(p);p.lv++;}if(p.lv>=mx){p.lv=mx;p.exp=0;}}
function lvUp(p,n){const mx=maxLvP(p);p.lv=Math.min(mx,p.lv+n);if(p.lv>=mx)p.exp=0;}
function randEl(){return EL[Math.floor(rnd()*5)];}
function makeSick(p,t){if(p.sick==null){p.sick=t;SFX.play('sick');addAff(p,-5);if(p.train){p.train=null;}}}

function finishTraining(p,t){
 const sp=SPOTS[p.train.s],dur=Math.max(0,(p.train.end-p.train.start)-fixOverlap(p,p.train.start,p.train.end))/H,st=stats(p),m=.5*(1-st.decay/100);
 const ded=(k,rate)=>{const v=p[k];if(v>10)p[k]=Math.max(10,v-rate*dur*m);};
 ded('hu',huRate(p));ded('th',10);ded('cl',100/24);
 const ratio=cp(p)/sp.rec;let fail=10,great=15;if(ratio<1){fail=Math.min(85,10+(1-ratio)*70);great=5;}else if(ratio>=1.5){fail=5;great=22;}
 const r=rnd()*100,out=r<fail?'fail':r<fail+great?'great':'ok';
 const noExp=out==='fail'&&ratio<FAIL_ZERO;
 let exp=(noExp?0:sp.exp*{fail:.3,ok:1,great:2}[out])*(1+(st.exp+HEART_EXP[hearts(p)])/100)*(cfg.expMult||1);
 const lvFrom=p.lv;let coins=0;
 let gearT=null;
 // 인카운트: 개수를 먼저 정하고(1개 10%·2개 5%·3개 1%), 가중치 풀에서 겹치지 않게 뽑아요
 const er=rnd()*100,en=er<1?3:er<6?2:er<16?1:0;
 const pool=Object.keys(ENC_W).filter(k=>(k!=='dosa'||p.st>=5));let encs=[];
 for(let j=0;j<en&&pool.length;j++){const tot=pool.reduce((s2,k)=>s2+ENC_W[k],0);let x=rnd()*tot,pick=pool.length-1;for(let z=0;z<pool.length;z++){x-=ENC_W[pool[z]];if(x<0){pick=z;break;}}encs.push(pool.splice(pick,1)[0]);}
 const has=k=>encs.includes(k);
 if(has('bless'))exp*=1.5;
 if(p.train&&p.train.seal)exp*=1.5;
 addExp(p,Math.round(exp));
 if(has('luck')){const [lo,hi]=LUCK[p.st-1];coins=lo+Math.floor(rnd()*(hi-lo+1));acc.coins+=coins;}
 let eggTo=null;if(has('egg')){eggTo=giveEgg(0);}
 if(has('gear')){gearT=['w','a','s'][Math.floor(rnd()*3)];acc.gear.push({u:'g'+Date.now()+Math.floor(rnd()*1e6),t:gearT,g:0,p:0,aff:'fire'});}
 if(has('secret')){acc.inv.sec_instant=(acc.inv.sec_instant||0)+1;}
 let susK=null;if(has('susluck')){const z=rnd();susK=z<.6?'sus_s':z<.9?'sus_m':'sus_l';acc.inv[susK]=(acc.inv[susK]||0)+1;}
 if(has('blesssec')){acc.inv.sec_bless=(acc.inv.sec_bless||0)+1;}
 if(has('snack')){p.hu=Math.min(100,p.hu+30);p.th=Math.min(100,p.th+30);}
 if(has('lost')){addEl(p,randEl(),2);}
 if(has('dosa')){lvUp(p,1);}
 p.result={spot:sp.n,out,noExp,enc:encs[0]||null,encs,exp:Math.round(exp),lvFrom,lvTo:p.lv,coins,gearT,susK,eggBag:eggTo===-1,max:p.lv>=maxLvP(p)};
 p.train=null;
 const d=daily(p,t);if(autoOn(p)&&d.sleep<2){p.sleep=t+8*H;d.sleep++;}
}
// 시간 흐름: 반환 'vanish'면 소멸
function advance(p,to){
 let t=p.ts;if(!(to>t))return;let ev=false;
 while(t<to){
  let step=Math.min(to-t,10*MIN);
  if(p.train&&p.train.end>t&&p.train.end<t+step)step=p.train.end-t;
  if(p.sleep&&p.sleep>t&&p.sleep<t+step)step=p.sleep-t;
  if(p.fix&&p.fix>t&&p.fix<t+step)step=p.fix-t;
  if(p.sick!=null&&p.sick+24*H>t&&p.sick+24*H<t+step)step=p.sick+24*H-t;
  const h=step/H,st=stats(p),training=p.train&&t<p.train.end;
  p.en=Math.min(100+st.en,p.en+5*(1+st.regen/100)*h);
  if(!training){
   const m=(p.fix&&t<p.fix&&t>=(p.fixS||0)?0:1)*(p.sleep&&t<p.sleep?.4:1)*(1-st.decay/100);
   p.hu=Math.max(0,p.hu-huRate(p)*m*h);p.th=Math.max(0,p.th-10*m*h);p.cl=Math.max(0,p.cl-(100/24)*m*h);
   const zero=p.hu<=0||p.th<=0||p.cl<=0;
   if(zero&&p.sick==null){makeSick(p,t);ev=true;}
   if(zero&&!p.zf){p.zf=true;}
   if(!zero)p.zf=false;
   p.acc.roll+=h;
   while(p.acc.roll>=1){p.acc.roll-=1;if(p.sick==null){const c=.1*(1-Math.min(60,st.res)/100);if((p.hu<=10&&rnd()<c)||(p.th<=10&&rnd()<c)||(p.cl<=20&&rnd()<c)){makeSick(p,t);ev=true;}}}
  }
  const low=p.hu<=50||p.th<=50||p.cl<=50;
  if(low){p.acc.low+=h;while(p.acc.low>=6){p.acc.low-=6;addAff(p,-3);}}else p.acc.low=0;
  if(p.zf){p.acc.zero+=h;while(p.acc.zero>=6){p.acc.zero-=6;addAff(p,-5);}}else p.acc.zero=0;
  p.acc.nopat+=h;while(p.acc.nopat>=24){p.acc.nopat-=24;addAff(p,-5);}
  if(p.sick!=null){p.acc.sickA+=h;while(p.acc.sickA>=1){p.acc.sickA-=1;addAff(p,-2);}}
  t+=step;
  if(p.train&&t>=p.train.end){finishTraining(p,p.train.end);ev=true;}
  if(p.sleep&&t>=p.sleep)p.sleep=null;
  if(p.sick!=null&&t-p.sick>=24*H){p.ts=t;return 'vanish';}
 }
 p.ts=to;return ev?'event':null;
}
function tickAll(){let changed=false;acc.slots.forEach((p,i)=>{if(!p)return;const r=advance(p,now());if(acc.slots[i]&&p.errand&&now()>=p.errand.end){finishErrand(p);changed=true;}if(r==='vanish'){vanish(i,'병을 이기지 못하고 선계로 돌아갔어요.');changed=true;}else if(r)changed=true;});return changed;}
function freeGear(p){}
function vanish(i,msg){const p=acc.slots[i];SFX.play('sad');acc.notice[i]=NAMES[p.no]+'은(는) '+msg;acc.slots[i]=null;}
function topEls(p){const mx=Math.max(...EL.map(e=>p.el[e]));return{mx,tops:mx>0?EL.filter(e=>p.el[e]===mx):[]};}
function evoCheck(p){
 if(p.st>=12)return{done:true,reason:'완성된 최종 단계예요'};
 if(isGFinal(p.no))return{done:true,reason:'스타즈렐름 환수는 더 진화하지 않고 Lv '+GUEST_MAX+'까지 성장해요'};
 const kids=CHILD[p.no];if(!kids.length)return{done:true,reason:'최종 형태예요'};
 const {mx,tops}=topEls(p);let target=null;
 if(isGuest(p.no)){if(kids.length===1)target=kids[0];else{if(!p.gpick||!kids.includes(p.gpick))p.gpick=gRoll(kids);target=p.gpick;}}
 else if(kids.length===1&&!FORMS[kids[0]].cond)target=kids[0];
 else for(const k of kids){const c=FORMS[k].cond;
  if(c==='zero'&&mx===0)target=k;
  else if(c&&c.el&&tops.length===1&&tops[0]===c.el)target=k;
  else if(c&&c.grp&&tops.length>=1&&tops.every(e=>GRP[c.grp].includes(e)))target=k;
  else if(c&&c.any&&mx>0&&tops.length>=1&&tops.every(e=>c.any.includes(e)))target=k;
  else if(c&&c.tie&&mx>0&&tops.length===2&&c.tie.every(e=>tops.includes(e)))target=k;
  else if(c&&c.top&&tops.length===1&&tops[0]===c.top){const rest=EL.filter(e=>e!==c.top),m2=Math.max(...rest.map(e=>p.el[e])),sec=rest.filter(e=>p.el[e]===m2);if(m2>0&&sec.every(e=>c.sec.includes(e)))target=k;}}
 let why='';if(!target)why='진화 조건이 충족되지 않았어요';
 const ml=maxLvP(p);
 if(p.lv<ml)return{ok:false,target,reason:'Lv '+ml+' 필요'+(target?'':' · '+why)};
 if(!target)return{ok:false,stuck:true,reason:why};
 if(p.sick!=null)return{ok:false,target,reason:'아파서 진화할 수 없어요'};
 if(p.train)return{ok:false,target,reason:'수련 중이에요'};
 if(p.sleep)return{ok:false,target,reason:'자는 중이에요'};
 return{ok:true,target};
}
function condText(no){return '';}
function dexAdd(no){if(!acc.dex[no])acc.dex[no]={d:dayKey(now()).slice(5).replace('-','.'),freed:false};}
function badgeOf(p){const e=evoCheck(p);return e.stuck?'wait':e.done?'final':'';}

