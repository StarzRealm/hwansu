/* ================= 월드보스 (흑화한 12지신) ================= */
const BOSSES=[
 {n:'흑화 자신(子神)',a:'쥐',el:'water',sk:{n:'흑류 낫베기',fx:'slash',pal:'water'}},
 {n:'흑화 축신(丑神)',a:'소',el:'earth',sk:{n:'흑우 대지진',fx:'shock',pal:'earth'}},
 {n:'흑화 인신(寅神)',a:'호랑이',el:'wood',sk:{n:'흑림 맹호참',fx:'claw',pal:'wood'}},
 {n:'흑화 묘신(卯神)',a:'토끼',el:'wood',sk:{n:'흑월 가시덩굴',fx:'spike',pal:'wood'}},
 {n:'흑화 진신(辰神)',a:'용',el:'earth',sk:{n:'흑룡 붕산',fx:'rock',pal:'earth'}},
 {n:'흑화 사신(巳神)',a:'뱀',el:'fire',sk:{n:'흑염 독무',fx:'vortex',pal:'fire'}},
 {n:'흑화 오신(午神)',a:'말',el:'fire',sk:{n:'흑염 질주',fx:'wave',pal:'fire'}},
 {n:'흑화 미신(未神)',a:'양',el:'earth',sk:{n:'흑양 석장 강림',fx:'pillar',pal:'earth'}},
 {n:'흑화 신신(申神)',a:'원숭이',el:'metal',sk:{n:'흑철 여의봉',fx:'shock',pal:'metal'}},
 {n:'흑화 유신(酉神)',a:'닭',el:'metal',sk:{n:'흑금 깃칼',fx:'rain',pal:'metal'}},
 {n:'흑화 술신(戌神)',a:'개',el:'earth',sk:{n:'흑견 물어뜯기',fx:'bite',pal:'earth'}},
 {n:'흑화 해신(亥神)',a:'돼지',el:'water',sk:{n:'흑해 해일',fx:'wave',pal:'water'}}];
// 자동 보정: 첫 보스 체력 = 참여 인원 × 3300 × 7일, 이후 = 직전 보스의 하루 평균 피해 × 7일 × 1.2 · 공격력 400 / 방어력 300에서 보스마다 ×1.15
const BOSS_ROUNDS=10, BOSS_DAILY=1, BOSS_DAYS=7;
// 내린 보스 요약 저장 (자동 보정용)
async function bossSaveLast(c,hits){if(!c)return;const tot=(hits||[]).reduce((s,h)=>s+(h.dmg||0),0);const L={iid:c.iid,no:c.no,k:c.k||0,start:c.start,killed:!!c.killed,killedAt:c.killedAt||Date.now(),tot,n:(hits||[]).length,hp:c.maxHp||c.hp0||0};try{await db.doc('boss/last').set(L);BV.last=L;}catch(e){}}
function bossSuggest(){const c=BV.cur||BV.last,live=!!BV.cur,k=c?(c.k||0)+1:0,hits=BV.hits||[];let hp,why;
 const tot0=live?hits.reduce((s,h)=>s+h.dmg,0):(c?c.tot||0:0);
 if(c&&tot0>0){const tot=tot0,end=c.killed?c.killedAt:Date.now(),days=Math.max(1,(end-c.start)/(24*H));hp=Math.round(tot/days*BOSS_DAYS*1.2/1000)*1000;why=(live?'':'내린 보스 기준 · ')+'직전 보스 하루 평균 피해 '+fmt(tot/days)+' × '+BOSS_DAYS+'일 × 1.2';}
 else{const n=Math.max(1,(AS.list||[]).filter(a=>a.role==='player'&&!a.banned).length);hp=Math.round(n*1700*BOSS_DAYS*.9/1000)*1000;why='참여 예상 '+n+'명 × 1,700 × '+BOSS_DAYS+'일 × 0.9 (대략값 · 정확히는 아래 난이도 계산기)';}
 return{k,hp:Math.max(10000,hp),atk:Math.round(150*Math.pow(1.15,k)),def:Math.round(150*Math.pow(1.15,k)),why};}
const BV={cur:null,hits:null,loaded:false,busy:false,atk:null};
function bossPet(c){const d=BOSSES[c.no-1];return{boss:true,no:c.no,name:d.n,img:'b/'+dexNo(c.no)+'.gif',el:d.el,skill:d.sk,lv:0,cp:0};}
function bossStats(c){return{atk:c.atk,def:c.def!=null?c.def:Math.round(c.atk*.75),eva:c.eva||30,pen:c.pen||30,crit:c.crit||30,el:BOSSES[c.no-1].el};}
function simBoss(A,c,seed){const R=seeded(seed),sa=snapStats(A),bs=bossStats(c);let ha=sa.hp,hd=c.hp,dealt=0;const log=[];
 for(let r=0;r<BOSS_ROUNDS&&ha>0&&hd>0;r++){const a=hitCalc(sa,bs,R),real=Math.min(a.dmg,hd);hd-=real;dealt+=real;log.push([0,a.dmg,a.crit,a.miss,a.adv,ha,hd,0]);if(hd<=0)break;
  const b=hitCalc(bs,sa,R);ha=Math.max(0,ha-b.dmg);let bk=0;if(b.back&&hd>0){bk=Math.min(b.back,hd);hd-=bk;dealt+=bk;}log.push([1,b.dmg,b.crit,b.miss,b.adv,ha,hd,bk]);if(hd<=0)break;}
 return{log,dealt,hpA:sa.hp};}
/* ===== 운영자: 현재 보스 난이도 조정 · 난이도 계산기 ===== */
function bossTuneHtml(c){const v=(id,x,w)=>'<input type="number" id="'+id+'" value="'+x+'" style="width:'+w+'px">';
 return '<h3 class="serif" style="margin:14px 0 6px">난이도 조정 (지금 보스)</h3><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">'
  +'<label class="f">최대 체력'+v('bcMax',c.maxHp,130)+'</label><label class="f">남은 체력'+v('bcHp',c.hp,130)+'</label><label class="f">공격력'+v('bcAtk',c.atk,90)+'</label><label class="f">방어력'+v('bcDef',c.def!=null?c.def:Math.round(c.atk*.75),90)+'</label>'
  +'<button class="btn sm" data-x="bossTune">난이도 적용</button></div><p class="muted" style="margin:6px 0 0">누적 데미지·순위·보상은 그대로 두고 체력·공격력·방어력만 바꿔요. 남은 체력을 0으로 하면 바로 토벌 완료가 돼요.</p>';}
function bossCalcHtml(c){const R=AS.bcalc||{},d=R.days||BOSS_DAYS,per=R.per||BOSS_DAILY,atk=R.atk!=null?R.atk:(c?c.atk:150),def=R.def!=null?R.def:(c?(c.def!=null?c.def:Math.round(c.atk*.75)):150),act=R.act||14;
 let h='<div class="card adm"><h2>난이도 계산기</h2><p class="muted">유저들의 <b>대전 대표 환수</b>로 실제 공격을 수십 번 모의해서, 목표 일수 안에 잡히는 체력을 계산해요.</p>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">보스 공격력<input type="number" id="ccAtk" value="'+atk+'" style="width:90px"></label><label class="f">보스 방어력<input type="number" id="ccDef" value="'+def+'" style="width:90px"></label>'
  +'<label class="f">목표 일수<input type="number" id="ccDays" value="'+d+'" min="1" style="width:70px"></label><label class="f">1인 하루 공격<input type="number" id="ccPer" value="'+per+'" min="1" style="width:70px"></label><label class="f">최근 접속(일)<input type="number" id="ccAct" value="'+act+'" min="1" style="width:70px"></label>'
  +'<button class="btn teal sm" data-x="bossCalc">'+(R.busy?'계산 중…':'추천값 계산')+'</button></div>';
 if(R.res){const r=R.res;h+='<div class="bcalc"><p><b>참여 예상 '+r.n+'명</b> · 대표 환수 전투력 '+fmt(r.cpMin)+' ~ '+fmt(r.cpMax)+' · 1회 평균 '+fmt(r.avg)+' · 하루 합계 <b>'+fmt(r.daily)+'</b></p>'
  +'<table class="t"><tr><th>전투력</th><th>인원</th><th>1회 평균 데미지</th><th>버티는 턴</th></tr>'+r.bands.map(b=>'<tr><td>'+b.k+'</td><td>'+b.n+'</td><td>'+fmt(b.avg)+'</td><td>'+b.turn.toFixed(1)+' / '+BOSS_ROUNDS+'</td></tr>').join('')+'</table>'
  +'<p>추천 <b>최대 체력 '+fmt(r.rec)+'</b> <small class="muted">(하루 합계 × '+r.days+'일 × 0.9 — 빠지는 날 감안)</small>'+(r.recCur!=null?'<br>지금 보스 기준 <b>남은 체력 '+fmt(r.recCur)+'</b> <small class="muted">(남은 '+r.left.toFixed(1)+'일)</small>':'')+'</p>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap">'+(c?'<button class="btn sm" data-x="bossCalcFill">지금 보스 칸에 넣기</button>':'')+'<button class="btn soft sm" data-x="bossCalcFillNew">소환 칸에 넣기</button></div>'
  +(r.n?'':'<p class="muted">대표 환수가 등록된 유저가 없어요. 유저가 대전 화면에 한 번 들어가면 등록돼요.</p>')+'</div>';}
 return h+'</div>';}
async function bossCalcRun(){const g=id=>+document.getElementById(id).value,atk=Math.max(1,g('ccAtk')),def=Math.max(0,g('ccDef')),days=Math.max(1,g('ccDays')||BOSS_DAYS),per=Math.max(1,g('ccPer')||1),act=Math.max(1,g('ccAct')||14);
 AS.bcalc={atk,def,days,per,act,busy:true,res:(AS.bcalc||{}).res};render();
 try{const q=await db.collection('arena').get(),ok=new Set((AS.list||[]).filter(a=>!a.banned&&a.role!=='admin').map(a=>a.uid)),cut=Date.now()-act*24*H;
  const L=q.docs.map(d=>d.data()).filter(a=>a&&a.pet&&(!ok.size||ok.has(a.uid))&&(a.t||0)>=cut);
  const c=BV.cur,no=c?c.no:(+(document.getElementById('bNo')||{}).value||1),boss={no,hp:1e12,maxHp:1e12,atk,def};
  const rows=L.map((a,i)=>{let t=0,turns=0;for(let s=0;s<40;s++){const r=simBoss(a.pet,boss,i*977+s*31+7);t+=r.dealt;turns+=r.log.filter(x=>x[0]===0).length;}return{cp:a.pet.cp||0,avg:t/40,turn:turns/40};});
  const B=[[0,500],[500,800],[800,1100],[1100,1500],[1500,1e9]],bands=B.map(([lo,hi])=>{const X=rows.filter(r=>r.cp>=lo&&r.cp<hi);return{k:hi>1e8?fmt(lo)+' 이상':fmt(lo)+' ~ '+fmt(hi-1),n:X.length,avg:X.length?Math.round(X.reduce((s,r)=>s+r.avg,0)/X.length):0,turn:X.length?X.reduce((s,r)=>s+r.turn,0)/X.length:0};}).filter(b=>b.n);
  const sum=rows.reduce((s,r)=>s+r.avg,0),daily=Math.round(sum*per),rec=Math.max(1000,Math.round(daily*days*.9/1000)*1000);
  let left=null,recCur=null;if(c&&!c.killed){left=Math.max(.5,days-(Date.now()-c.start)/(24*H));recCur=Math.max(1000,Math.round(daily*left*.9/1000)*1000);}
  const cps=rows.map(r=>r.cp);AS.bcalc={atk,def,days,per,act,res:{n:rows.length,cpMin:cps.length?Math.min(...cps):0,cpMax:cps.length?Math.max(...cps):0,avg:rows.length?Math.round(sum/rows.length):0,daily,rec,recCur,left,days,bands}};
 }catch(e){AS.bcalc.busy=false;toast('계산 실패: '+(e&&e.message||e));}
 AS.bcalc.busy=false;render();}
async function loadBoss(){if(!acc)return;BV.loaded=true;try{const s=await db.doc('boss/current').get();BV.cur=s.exists?s.data():null;if(MODE!=='player'){try{const l=await db.doc('boss/last').get();BV.last=l.exists?l.data():null;}catch(e){}}
  if(BV.cur){const q=await db.collection('bosshits').where('iid','==',BV.cur.iid).get();BV.hits=q.docs.map(d=>gFixDoc(d.data())).sort((a,b)=>b.dmg-a.dmg);}else BV.hits=[];}
 catch(e){BV.cur=BV.cur||null;BV.hits=BV.hits||[];if(MODE==='player')toast('월드보스 정보를 불러오지 못했어요.');}
 if(MODE==='admin'||(view==='boss'&&!document.getElementById('layer').innerHTML))render();}
async function bossAttack(){if(BV.busy)return;const c=BV.cur;if(!c||c.killed)return toast('지금은 공격할 수 있는 보스가 없어요.');const ad=accDaily();if((ad.boss||0)>=BOSS_DAILY+(ad.bossBonus||0))return toast('오늘 공격 횟수를 다 썼어요. 토벌재도전비서로 한 번 더 도전할 수 있어요.');
 const ai=BV.atk!=null&&fpArr()[BV.atk]&&!noArena(fpArr()[BV.atk].no)?BV.atk:fpArr().findIndex(q=>q&&!noArena(q.no)),ap=fpArr()[ai];if(!ap)return toast(fpArr().some(q=>q)?'스타즈렐름·게스트 등급은 토벌에 나갈 수 없어요. 다른 환수를 키워 주세요.':'공격할 환수가 없어요.');if(noArena(ap.no))return toast('스타즈렐름·게스트 등급은 토벌에 나갈 수 없어요.');if(ap.sick!=null)return toast('아픈 환수는 토벌에 나갈 수 없어요.');if(ap.train)return toast('수련 중인 환수는 토벌에 나갈 수 없어요.');if(ap.errand)return toast('심부름 중인 환수는 토벌에 나갈 수 없어요.');
 BV.busy=true;try{const ref=db.doc('boss/current'),s=await ref.get();if(!s.exists){toast('보스가 사라졌어요.');return;}const cur=s.data();if(cur.iid!==c.iid||cur.killed){BV.cur=cur;render();toast('이미 토벌된 보스예요.');return;}
  const A=rlSnap(ap,'boss'),res=simBoss(A,cur,Math.floor(rnd()*4294967296));
  ad.boss=(ad.boss||0)+1;await save();
  await ref.incr('hp',-res.dealt);const after=(await ref.get()).data();let killed=false;
  if(after.hp<=0&&!after.killed){await ref.update({hp:0,killed:true,killedAt:Date.now(),killer:acc.nick||acc.id});killed=true;}
  const hRef=db.doc('bosshits/'+cur.iid+'_'+acc.uid),hs=await hRef.get(),old=hs.exists?hs.data():null;const myTotal=(old?old.dmg:0)+res.dealt;
  await hRef.set({iid:cur.iid,uid:acc.uid,nick:acc.nick||acc.id,title:acc.title||null,dmg:myTotal,n:(old?old.n:0)+1,last:Date.now(),best:Math.max(old?old.best||0:0,res.dealt),pet:{no:A.no,st:A.st},gm:1,claimed:old?!!old.claimed:false});
  const D=bossPet(cur);render();
  battleAnim({kind:'boss',t:Date.now(),a:{nick:acc.nick||acc.id,pet:A},d:{nick:D.name,pet:D},hpA:res.hpA,hpD:cur.maxHp,hpD0:cur.hp,logS:JSON.stringify(res.log),dealt:res.dealt,myTotal,killed},'atk');
 }catch(e){toast('공격에 실패했어요: '+(e&&e.message||e));}finally{BV.busy=false;}}
// 보상 우편 만들기 (유저 직접 받기 · 운영자 일괄 발송 공용)
function bossMails(c,uid,hits){const top=(hits||[])[0],mvp=top&&top.uid===uid;const mk=(r,title)=>Object.assign({id:newMailId(),t:Date.now(),from:'월드보스',title,msg:pnm(bossPet(c))+' 토벌 보상이에요.',coins:0,eggs:0,items:{},gear:[]},r||{},{id:newMailId(),title});
 const ms=[];const has=r=>r&&(r.coins||r.eggs||r.yyEggs||Object.keys(r.items||{}).length||(r.gear||[]).length);if(has(c.reward))ms.push(mk(c.reward,'월드보스 토벌 보상'));if(mvp&&has(c.mvpReward))ms.push(mk(c.mvpReward,'월드보스 MVP 보상'));return{ms,mvp};}
// 운영자: 아직 안 받은 참여자에게 우편으로 보내기
async function bossSendUnclaimed(c){if(!c||!c.killed)return{ok:0,fail:0};const snap=await db.collection('bosshits').where('iid','==',c.iid).get();const hits=snap.docs.map(d=>d.data()).sort((x,y)=>y.dmg-x.dmg);let ok=0,fail=0;
 for(const h of hits){if(h.claimed)continue;const{ms}=bossMails(c,h.uid,hits);try{for(const m of ms)await db.doc('accounts/'+h.uid).pushMail(stampMail(Object.assign({},m,{msg:m.msg+' (받지 않은 보상을 우편으로 보내 드려요)'})));await db.doc('bosshits/'+c.iid+'_'+h.uid).update({claimed:true});ok++;}catch(e){fail++;}}
 return{ok,fail};}
async function bossClaim(){const c=BV.cur;if(!c||!c.killed)return;const ref=db.doc('bosshits/'+c.iid+'_'+acc.uid),s=await ref.get();if(!s.exists)return toast('이번 토벌에 참여하지 않았어요.');const h=s.data();if(h.claimed)return toast('이미 보상을 받았어요.');
 const{ms,mvp}=bossMails(c,acc.uid,BV.hits);
 await ref.update({claimed:true});acc.mail=(acc.mail||[]).concat(ms);SFX.play('fanfare');toast(ms.length?'보상을 우편함으로 보냈어요!'+(mvp?' (MVP 보상 포함)':''):'이번 보스에는 설정된 보상이 없어요.');await commit();loadBoss();}
function bossCard(c,hits,admin){if(!c)return '<div class="card" style="text-align:center;padding:36px 16px"><img class="px" src="i/q.png" alt="" style="width:56px;opacity:.5"><p class="muted">지금은 출현한 월드보스가 없어요.'+(admin?'':' 운영자가 보스를 소환하면 알려드릴게요.')+'</p></div>';
 const D=bossPet(c),pct=Math.max(0,c.hp/c.maxHp*100),tot=(hits||[]).reduce((s,h)=>s+h.dmg,0);
 return '<div class="card bossc'+(c.killed?' dead':'')+'"><div class="bossimg"><img class="px" src="'+D.img+'" alt="">'+(c.killed?'<span class="bossdead">討伐</span>':'')+'</div><div class="bossinfo"><small class="muted">12지신 · '+BOSSES[c.no-1].a+'</small><b class="serif" style="font-size:26px">'+esc(D.name)+'</b><div>'+elTag(D.el)+' <span class="muted">고유기: '+esc(D.skill.n)+' · 공격력 '+fmt(c.atk)+' · 방어력 '+fmt(bossStats(c).def)+'</span></div>'+
  '<div class="bosshp"><i style="width:'+pct+'%"></i><span>'+fmt(c.hp)+' / '+fmt(c.maxHp)+' ('+pct.toFixed(1)+'%)</span></div><small class="muted">'+(c.killed?'토벌 완료 · 마지막 일격 '+esc(c.killer||'')+' · '+new Date(c.killedAt).toLocaleString('ko-KR'):'출현 '+new Date(c.start).toLocaleString('ko-KR')+' · 참여 '+(hits||[]).length+'명 · 누적 데미지 '+fmt(tot))+'</small>'+
  '<div class="mchips" style="margin-top:6px"><span class="muted" style="font-size:12px;align-self:center">참여 보상</span>'+(mailParts(c.reward||{}).length?mailIcons(c.reward):'<span class="muted" style="font-size:12px">없음</span>')+'</div>'+
  (mailParts(c.mvpReward||{}).length?'<div class="mchips" style="margin-top:4px"><span class="muted" style="font-size:12px;align-self:center">MVP(누적 1위)</span>'+mailIcons(c.mvpReward)+'</div>':'')+'</div></div>';}
function bossRank(c,hits){hits=hits||[];const tot=hits.reduce((s,h)=>s+h.dmg,0)||1,mi=acc?hits.findIndex(h=>h.uid===acc.uid):-1,me=mi>=0?hits[mi]:null;
 const pod=podium(hits.slice(0,3).map(h=>({no:h.pet?h.pet.no:0,nick:h.nick,title:h.title,val:fmt(h.dmg),sub:(h.dmg/tot*100).toFixed(1)+'% · '+h.n+'회',me:!!(acc&&h.uid===acc.uid)})),'pb-boss','MVP');
 let mine='';if(c&&!c.killed||me){if(me){const up=mi>0?hits[mi-1].dmg-me.dmg+1:0;mine='<div class="bmine"><div><small>내 순위</small><b>'+(mi+1)+'위</b></div><div><small>내 누적 데미지</small><b>'+fmt(me.dmg)+'</b></div><div><small>비중</small><b>'+(me.dmg/tot*100).toFixed(1)+'%</b></div><div class="bgoal">'+(mi===0?'<b>👑 지금 MVP예요! 자리를 지켜 주세요.</b>':'<small>'+mi+'위까지</small><b>'+fmt(up)+'</b><small>데미지 더!</small>')+'</div></div>';}
  else mine='<div class="bmine none"><b>아직 공격 기록이 없어요.</b><small>한 번만 공격해도 참여 보상을 받고, 가장 많이 때린 사람은 MVP 보상을 받아요.</small></div>';}
 return '<div class="card twrankc bossrk">'+mine+pod+rankBoard('boss','누적 데미지 순위',['순위','유저','누적 데미지','공격','비중'],'64px minmax(0,2fr) 120px 64px 70px',(hits||[]).map(h=>({me:!!(acc&&h.uid===acc.uid),cells:['<img class="px rkpet" src="'+img(h.pet?h.pet.no:0)+'" alt=""> '+nickT(h.nick,h.title),'<b>'+fmt(h.dmg)+'</b>',h.n+'회',(h.dmg/tot*100).toFixed(1)+'%']})),'아직 공격한 유저가 없어요.')+'</div>';}
function bossRetry(){const ad=accDaily();if((ad.boss||0)<BOSS_DAILY+(ad.bossBonus||0))return toast('아직 공격 기회가 남아 있어요.');if(!take('sec_boss'))return;ad.bossBonus=(ad.bossBonus||0)+1;SFX.play('magic');toast('월드보스 공격 기회가 1번 늘었어요!');commit();}
function vBoss(){if(!BV.loaded)setTimeout(loadBoss,0);const c=BV.cur,ad=accDaily(),lim=BOSS_DAILY+(ad.bossBonus||0),used=(ad.boss||0)>=lim;
 let h='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div class="pgtitle t-boss serif" style="margin:0">월드보스 토벌</div><span class="muted">하루 '+BOSS_DAILY+'번 공격 (토벌재도전비서로 추가) · 서버 모두가 함께 체력을 깎아요</span></div><div style="margin-top:12px">'+bossCard(c,BV.hits)+'</div>';
 if(c&&!c.killed){const ai=BV.atk!=null&&fpArr()[BV.atk]&&!noArena(fpArr()[BV.atk].no)?BV.atk:fpArr().findIndex(q=>q&&!noArena(q.no));
  h+='<div class="card"><h2>출전할 환수</h2>'+(ai<0?(fpArr().some(q=>q)?'<p class="muted">스타즈렐름·게스트 등급은 토벌에 나갈 수 없어요. 출전할 수 있는 환수가 없어요.</p>':'<p class="muted">키우는 환수가 없어요.</p>'):'<div class="slots" style="margin:0">'+fpArr().map((q,i)=>{if(!q)return '';if(noArena(q.no))return '<button class="slot" disabled style="opacity:.45"><img class="px" src="'+img(q.no)+'" alt=""><span><b>'+esc(NAMES[q.no])+'</b><small>스타즈렐름·게스트 등급은 토벌 불가</small></span></button>';const el=ELOF[q.no],a=isAdv(el,BOSSES[c.no-1].el)?'<span class="advg">상성 유리</span>':isAdv(BOSSES[c.no-1].el,el)?'<span class="advb">상성 불리</span>':'';
   return '<button class="slot'+(ai===i?' on':'')+'" data-batk="'+i+'"><img class="px" src="'+img(q.no)+'" alt=""><span><b>'+esc(NAMES[q.no])+' '+a+fpTag(i)+'</b><small>'+elName(el)+' · 전투력 '+fmt(cp(q))+(q.sick!=null?' · 아픔':q.train?' · 수련 중':'')+'</small></span></button>';}).join('')+'</div>')+
   '<div style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap"><button class="btn teal" data-bossgo="1" style="min-height:48px;font-size:17px" '+(used||ai<0||BV.busy?'disabled':'')+'>'+(used?'오늘 공격 완료':'공격하기 ('+(lim-(ad.boss||0))+'/'+lim+')')+'</button>'+(used?'<button class="btn sm" data-bossretry="1" '+((acc.inv.sec_boss||0)?'':'disabled')+'><img class="px" src="i/sec_boss.gif" alt="" style="width:22px;height:22px;vertical-align:-6px"> 토벌재도전비서 사용 (보유 '+(acc.inv.sec_boss||0)+')</button>':'')+'<span class="muted">한 번에 최대 '+BOSS_ROUNDS+'번 공격해요. 체력이 0이 되면 그 자리에서 물러나요. 단계가 낮으면 보스에게 금방 쓰러져요.</span></div></div>';}
 if(c&&c.killed){const mine=(BV.hits||[]).find(x=>x.uid===acc.uid);h+='<div class="card" style="text-align:center">'+(mine?(mine.claimed?'<p class="muted">토벌 보상을 이미 받았어요.</p>':'<p>토벌에 참여했어요! 보상을 받으세요.</p><button class="btn" data-bossclaim="1" style="background:#f0c75e">토벌 보상 받기</button>'):'<p class="muted">이번 토벌에는 참여하지 않았어요.</p>')+'</div>';}
 h+=bossRank(c,BV.hits);return h;}
// 운영자: 월드보스 관리
function aBoss(){const c=BV.cur;if(!BV.loaded)setTimeout(loadBoss,0);const main=isMain();
 const sel=AS.bossNo||(c?c.no:1),i=sel-1,SG=bossSuggest();
 let h='<div class="card adm"><h2>현재 월드보스</h2>'+bossCard(c,BV.hits,true)+(c?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn soft sm" data-x="bossReload">새로고침</button>'+(main?'<button class="btn soft sm" data-x="bossHeal">체력 가득 채우기</button><button class="btn red sm" data-x="bossEnd">보스 내리기</button>':'')+'</div>':'')+(c&&main?bossTuneHtml(c):'')+'</div>';
 h+=bossCalcHtml(c);
 h+='<div class="card adm"><h2>월드보스 지정 · 소환</h2><p class="muted">새로 소환하면 지금 보스와 누적 기록이 새 회차로 바뀌어요. (이전 회차 기록은 남아 있어요)</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">보스<select id="bNo">'+BOSSES.map((d,k)=>'<option value="'+(k+1)+'"'+(k===i?' selected':'')+'>'+(k+1)+'. '+d.n+' ('+d.a+' · '+ELK[d.el]+')</option>').join('')+'</select></label><label class="f">체력<input type="number" id="bHp" value="'+SG.hp+'" style="width:130px"></label><label class="f">공격력<input type="number" id="bAtk" value="'+SG.atk+'" style="width:90px"></label><label class="f">방어력<input type="number" id="bDef" value="'+SG.def+'" style="width:90px"></label><button class="btn soft sm" data-x="bossPreset">자동 보정값</button></div>'+
  '<div class="bosspreview"><img class="px" src="b/'+String(sel).padStart(2,'0')+'.gif" alt=""><span class="muted">자동 보정값: '+esc(SG.why)+' (목표 '+BOSS_DAYS+'일 토벌) · '+(SG.k+1)+'번째 보스 공격력·방어력 ×1.15<sup>'+SG.k+'</sup></span></div>'+
  '<h3 class="serif" style="margin:14px 0 6px">토벌 보상 (참여한 모두)</h3>'+mailForm('bR',c&&c.reward||{title:'토벌 보상'})+'<h3 class="serif" style="margin:14px 0 6px">MVP 보상 (누적 데미지 1위 추가)</h3>'+mailForm('bM',c&&c.mvpReward||{title:'MVP 보상'})+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'+(main?'<button class="btn teal" data-x="bossSpawn">이 보스 소환</button>':'')+(c&&main?'<button class="btn sm" data-x="bossSaveReward">현재 보스 보상만 바꾸기</button>':'')+'</div>'+(main?'':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+'</div>'+bossRank(c,BV.hits);
 return h;}


