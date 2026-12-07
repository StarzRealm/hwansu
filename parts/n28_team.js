/* ===== 단체전 (3:3 한 화면 자동 전투) · 그림: i/tb/ ===== */
const TM_DAILY=3,TM_MAXST=6,TM_POS=['위','가운데','아래'],TM_TAC=[null,['체력 낮은 적 먼저','남은 체력 비율이 가장 낮은 적부터 노려요'],['상성 유리한 적 먼저','내 속성이 이기는 적을 먼저 노려요'],['가장 센 적 먼저','전투력이 가장 높은 적부터 노려요']];
const TM={list:null,logs:null,busy:false,loaded:false,tab:'rec',pickPos:null};
function tmCfg(){return Object.assign({open:0},(cfg&&cfg.tm)||{});}
function tmOpen(){return !!(tmCfg().open||(typeof TEST!=='undefined'&&TEST));}
function tmWk(t){return sunKey(t);}
function tmEff(a){return a&&a.week===tmWk(now())?{m:a.medals,w:a.w||0,l:a.l||0,dw:a.dw||0,dl:a.dl||0}:{m:100,w:0,l:0,dw:0,dl:0};}
function tmOk(p){return p&&!noArena(p.no)&&!stLock(p)&&(p.st||1)<=TM_MAXST;}
function tmTeam(){const T=acc.tmTeam&&typeof acc.tmTeam==='object'?acc.tmTeam:{b:[null,null,null],tac:1};if(!Array.isArray(T.b))T.b=[null,null,null];T.tac=[1,2,3].includes(T.tac)?T.tac:1;acc.tmTeam=T;return T;}
function tmPets(){const T=tmTeam(),all=pvAll();return T.b.map(b=>{const p=b==null?null:all.find(q=>q.born===b);return tmOk(p)?p:null;});}
function tmSnaps(){return tmPets().map(p=>p?pvSnap(p):null);}
async function tmSync(force){if(MODE!=='player'||!acc||!db)return;const team=tmSnaps();if(!team.some(Boolean))return;const T=tmTeam(),tcp=team.reduce((a,x)=>a+(x?x.cp:0),0),key=JSON.stringify([team.map(x=>x&&[x.no,x.st,x.lv,x.cp]),T.tac,acc.title||'']);
 if(!force&&key===TM.key)return;TM.key=key;const ref=db.doc('teamar/'+acc.uid),pet=team.find(Boolean);
 try{const s=await ref.get();if(!s.exists)await ref.set({uid:acc.uid,id:acc.id,nick:acc.nick||acc.id,week:tmWk(now()),medals:100,w:0,l:0,dw:0,dl:0,team,pet,tac:T.tac,tcp,title:acc.title||null,t:Date.now()});
  else await ref.update({team,pet,tac:T.tac,tcp,nick:acc.nick||acc.id,title:acc.title||null,t:Date.now()});}catch(e){TM.key=null;}}
async function loadTeam(){if(!acc)return;TM.loaded=true;try{const wk=tmWk(now()),q=await db.collection('teamar').get();TM.list=q.docs.map(d=>d.data()).filter(a=>a&&Array.isArray(a.team)&&a.team.some(Boolean));
  const b1=await db.collection('tbattles').where('duid','==',acc.uid).where('week','==',wk).get(),b2=await db.collection('tbattles').where('auid','==',acc.uid).where('week','==',wk).get();
  TM.logs=b1.docs.map(d=>Object.assign({id:d.id,role:'def'},d.data())).concat(b2.docs.map(d=>Object.assign({id:d.id,role:'atk'},d.data()))).sort((x,y)=>y.t-x.t).slice(0,20);}
 catch(e){TM.list=TM.list||[];TM.logs=TM.logs||[];}
 if(view==='team'&&!document.getElementById('layer').innerHTML)render();}
/* 전투 계산: 6마리가 매 라운드 무작위 순서로 한 번씩 공격 · 가운데(앞줄)는 30% 확률로 먼저 맞아요 · 30라운드 넘으면 남은 체력 비율로 판정 */
function simTeam(A,D,tacA,tacD,seed){const R=seeded(seed),U=[];[[A,0],[D,1]].forEach(([L,sd])=>L.forEach((p,i)=>{if(!p)return;const s=snapStats(p);U.push({sd,pos:i,s,hp:s.hp,max:s.hp,el:p.el,cp:p.cp||0});}));
 const log=[],alive=sd=>U.filter(u=>u.sd===sd&&u.hp>0);let rd=0;
 while(alive(0).length&&alive(1).length&&rd<30){rd++;const ord=U.filter(u=>u.hp>0).map(u=>[R(),u]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  for(const u of ord){if(u.hp<=0)continue;const E=alive(1-u.sd);if(!E.length)break;const tac=u.sd?tacD:tacA;let t=null;const mid=E.find(e=>e.pos===1);
   if(mid&&E.length>1&&R()<.3)t=mid;else if(tac===2){const av=E.filter(e=>isAdv(u.el,e.el));t=(av.length?av:E).slice().sort((x,y)=>x.hp/x.max-y.hp/y.max)[0];}
   else if(tac===3)t=E.slice().sort((x,y)=>y.cp-x.cp)[0];else t=E.slice().sort((x,y)=>x.hp/x.max-y.hp/y.max)[0];
   const r=hitCalc(u.s,t.s,R);t.hp=Math.max(0,t.hp-r.dmg);if(r.back)u.hp=Math.max(0,u.hp-r.back);log.push([u.sd,u.pos,t.pos,r.dmg,r.crit,r.miss,r.adv,t.hp,rd,u.hp,r.back||0]);}}
 const ra=sd=>U.filter(u=>u.sd===sd).reduce((a,u)=>a+u.hp/u.max,0)/Math.max(1,U.filter(u=>u.sd===sd).length);
 const win=!alive(1).length?true:!alive(0).length?false:ra(0)>ra(1);
 const mx=sd=>[0,1,2].map(i=>{const u=U.find(x=>x.sd===sd&&x.pos===i);return u?u.max:0;});
 return{log,win,maxA:mx(0),maxD:mx(1),rounds:rd};}
async function tmFight(uid,re){if(TM.busy)return;const ad=accDaily();
 if(re){if(!(acc.inv.sec_pvp>0))return toast('대전재도전비서가 없어요.');}
 else{if((ad.tm||0)>=TM_DAILY)return toast('오늘 단체전 공격 횟수를 다 썼어요. 대전재도전비서로 더 할 수 있어요.');if((ad.tmTo||[]).includes(uid))return toast('같은 상대는 하루에 한 번만 도전할 수 있어요. (대전재도전비서로 한 번 더)');}
 const P=tmPets();if(!P.some(Boolean))return toast('먼저 단체전 팀을 짜 주세요.');if(P.some(p=>p&&p.sick!=null))return toast('아픈 환수가 팀에 있어요. 치료하거나 팀을 바꿔 주세요.');
 TM.busy=true;try{await tmSync(true);const dRef=db.doc('teamar/'+uid),ds=await dRef.get();if(!ds.exists){toast('상대 정보를 찾지 못했어요.');return;}const dd=ds.data();
  const myRef=db.doc('teamar/'+acc.uid),ms=await myRef.get(),mine=ms.exists?ms.data():null;const A=tmSnaps(),D=dd.team,T=tmTeam(),aT=A.reduce((x,q)=>x+(q?q.cp:0),0),dT=dd.tcp||0;
  if(!pvpAllowed(aT,(TM.list||[]).map(a=>a.uid===uid?dd:a),tmEff).has(uid)){toast('전투력 차이가 너무 커서 도전할 수 없어요. (내 팀 전투력의 '+pvpCfg().range+'% 이상'+(sunKey(now())>=PVP_UP_FROM?'이거나 나보다 메달이 많은 팀만)':'인 팀만)'));return;}
  const res=simTeam(A,D,T.tac,dd.tac||1,Math.floor(rnd()*4294967296)),TR=pvpTier(pvpRatio(aT,dT)),C=pvpCfg(),today=dayKey(now());
  const dc=dd.dcap&&dd.dcap.d===today?dd.dcap.n:0,shield=res.win&&dc>=C.cap,wk=tmWk(now()),ea=tmEff(mine),ed=tmEff(dd),na=Math.max(0,ea.m+(res.win?TR[1]:-PVP_LOSE)),nd=Math.max(0,ed.m+(res.win?(shield?0:-TR[2]):DEF_WIN));
  if(re){acc.inv.sec_pvp--;if(!(ad.tmTo||[]).includes(uid))ad.tmTo=(ad.tmTo||[]).concat([uid]);}else{ad.tm=(ad.tm||0)+1;ad.tmTo=(ad.tmTo||[]).concat([uid]);}await save();
  await myRef.update({week:wk,medals:na,w:ea.w+(res.win?1:0),l:ea.l+(res.win?0:1),dw:ea.dw,dl:ea.dl});
  await dRef.update({week:wk,medals:nd,w:ed.w,l:ed.l,dw:ed.dw+(res.win?0:1),dl:ed.dl+(res.win?1:0),dcap:{d:today,n:dc+(res.win&&!shield?1:0)}});
  const b={t:Date.now(),week:wk,auid:acc.uid,duid:uid,a:{nick:acc.nick||acc.id,team:A,tac:T.tac},d:{nick:dd.nick,team:D,tac:dd.tac||1},win:res.win,da:na-ea.m,dd:nd-ed.m,shield:shield?1:0,ma:na,md:nd,maxA:res.maxA,maxD:res.maxD,bg:1+Math.floor(rnd()*3),logS:JSON.stringify(res.log)};
  try{await db.collection('tbattles').add(b);}catch(e){}
  render();tmAnim(b,'atk');
 }catch(e){toast('단체전에 실패했어요: '+(e&&e.message||e));}finally{TM.busy=false;}}

/* --- 전투 연출 --- */
function tmAnim(b,role){const L=document.getElementById('layer'),log=JSON.parse(b.logS||'[]'),mine=role!=='def',my=mine?b.a:b.d,op=mine?b.d:b.a,mySd=mine?0:1;
 fxPreload(b.a.team.concat(b.d.team).filter(Boolean).map(p=>p.no));let sp=1,i=0,done=false,alive=true;
 const hp={0:b.maxA.slice(),1:b.maxD.slice()},mx={0:b.maxA,1:b.maxD},team={0:b.a.team,1:b.d.team};
 const uid=(sd,pos)=>'tu'+(sd===mySd?'m':'o')+pos;
 const unit=(sd,pos)=>{const p=team[sd][pos];if(!p)return '';const me=sd===mySd;return '<div class="tbu '+(me?'me':'op')+' p'+pos+'" id="'+uid(sd,pos)+'"><img class="tbspot" src="i/tb/spot.png?'+IMG_V+'" alt=""><img class="px tbpet" src="'+pim(p)+'" alt=""><i class="tbmini"><i></i></i></div>';};
 const face=(sd,pos)=>{const p=team[sd][pos];if(!p)return '<div class="tbf empty"></div>';return '<div class="tbf" id="tf'+pos+'"><span class="tbfc"><img class="px" src="'+pim(p)+'" alt=""></span><div><b>'+esc(pnm(p))+'</b><span class="tbhp"><i id="th'+pos+'"></i></span><small id="tn'+pos+'">'+fmt(mx[sd][pos])+' / '+fmt(mx[sd][pos])+'</small></div></div>';};
 const orow=(sd,pos)=>{const p=team[sd][pos];if(!p)return '';return '<div class="tbo"><span>'+esc(pnm(p))+'</span><span class="tbhp"><i id="to'+pos+'"></i></span></div>';};
 L.innerHTML='<div class="overlay"><div class="tbox" role="dialog" aria-label="단체전"><div class="tbf0" id="tbfield" style="background-image:url(i/tb/bg'+(b.bg||1)+'.jpg?'+IMG_V+')"><div class="tbnames"><span>'+esc(my.nick)+' <small>'+TM_TAC[my.tac||1][0]+'</small></span><b>VS</b><span>'+esc(op.nick)+' <small>'+TM_TAC[op.tac||1][0]+'</small></span></div>'+
  [0,1,2].map(p=>unit(mySd,p)).join('')+[0,1,2].map(p=>unit(1-mySd,p)).join('')+'<img class="tbturn" id="tbturn" src="i/tb/turn.png?'+IMG_V+'" alt="" hidden><div id="abfx"></div><div class="tbround" id="tbrd">1라운드</div></div>'+
  '<div class="tbpanel"><div class="tbmine">'+[0,1,2].map(p=>face(mySd,p)).join('')+'</div><div class="tbops">'+[0,1,2].map(p=>orow(1-mySd,p)).join('')+'</div></div>'+
  '<div class="abmsg" id="tbMsg">전투 시작!</div><div class="abbtns" id="tbBtns"><button class="btn soft sm" id="tbFast">빨리 보기</button><button class="btn soft sm" id="tbSkip">결과 바로 보기</button></div></div></div>';
 const $=id=>document.getElementById(id),ok=()=>alive&&$('tbfield'),msg=t=>{const m=$('tbMsg');if(m)m.innerHTML=t;};
 const draw=()=>{[0,1].forEach(sd=>[0,1,2].forEach(pos=>{if(!team[sd][pos])return;const w=Math.max(0,hp[sd][pos]/mx[sd][pos]*100),col=w>50?'#4caf50':w>20?'#f0b429':'#e5484d',u=$(uid(sd,pos));
  if(u){const m=u.querySelector('.tbmini i');m.style.width=w+'%';m.style.background=col;if(hp[sd][pos]<=0)u.classList.add('dead');}
  const bar=sd===mySd?$('th'+pos):$('to'+pos);if(bar){bar.style.width=w+'%';bar.style.background=col;}if(sd===mySd){const n=$('tn'+pos);if(n)n.textContent=fmt(Math.ceil(hp[sd][pos]))+' / '+fmt(mx[sd][pos]);const f=$('tf'+pos);if(f)f.classList.toggle('dead',hp[sd][pos]<=0);}}));};
 const num=(el,txt,cls)=>{const f=$('abfx'),box=$('tbfield');if(!el||!f||!box)return;const B=box.getBoundingClientRect(),r=el.getBoundingClientRect(),n=document.createElement('div');n.className='abdmg '+(cls||'');n.textContent=txt;n.style.left=(r.left-B.left+r.width/2)+'px';n.style.top=(r.top-B.top)+'px';f.appendChild(n);setTimeout(()=>n.remove(),1000);};
 draw();
 function finish(quick){if(done||!ok())return;done=true;log.forEach(e=>{hp[1-e[0]][e[2]]=e[7];if(e[10])hp[e[0]][e[1]]=e[9];});draw();const tn=$('tbturn');if(tn)tn.hidden=true;const meWin=mine?b.win:!b.win;msg('<b>'+esc(b.win?b.a.nick:b.d.nick)+'</b> 팀의 승리!');const bt=$('tbBtns');if(bt)bt.innerHTML='';
  setTimeout(()=>{if(!ok())return;const delta=mine?b.da:b.dd,total=mine?b.ma:b.md;SFX.play(meWin?'fanfare':'sad');const res=document.createElement('div');res.className='abres';
   res.innerHTML='<span class="serif" style="font-size:40px;font-weight:700;color:'+(meWin?'#ffd36e':'#c9d8d5')+'">'+(meWin?'승리!':'패배…')+'</span><div style="display:flex;align-items:center;gap:10px;justify-content:center"><img class="px" src="i/ui/nav_team.png" alt="" width="48" height="48"><b style="font-size:28px;color:'+(delta>=0?'#ffd36e':'#ff8a7a')+'">'+(delta>=0?'+':'')+delta+'</b><span style="color:#e8fff8">→ 단체전 메달 '+total+'</span></div><small style="color:#c9d8d5">'+(mine?'공격':'방어')+' 기록 · '+new Date(b.t).toLocaleString('ko-KR')+'</small><button class="btn" id="tbOk" style="background:#f0c75e;margin-top:8px">확인</button>';
   document.querySelector('.tbox').appendChild(res);$('tbOk').onclick=()=>{alive=false;closeLayer();if(role==='atk')loadTeam();else render();};},quick?150:700);}
 function step(){if(done||!ok())return;if(i>=log.length)return finish();const [sd,pos,tpos,dmg,crit,miss,adv,thp,rd,ahp,bk]=log[i++],P=team[sd][pos],T=team[1-sd][tpos],ae=$(uid(sd,pos)),te=$(uid(1-sd,tpos));
  const r=$('tbrd');if(r)r.textContent=rd+'라운드';const sk=skillOf(P),pc=(PAL[sk.pal]||PAL.fire)[2],tn=$('tbturn');
  if(tn&&ae){const B=$('tbfield').getBoundingClientRect(),q=ae.getBoundingClientRect();tn.hidden=false;tn.style.left=(q.left-B.left+q.width/2)+'px';tn.style.top=(q.top-B.top-6)+'px';}
  msg('<b>'+esc((sd?b.d:b.a).nick)+'</b>의 '+esc(pnm(P))+'의 <b style="color:'+pc+'">'+esc(sk.n)+'</b>! → '+esc(pnm(T)));
  if(ae){ae.classList.remove('lunge');void ae.offsetWidth;ae.classList.add('lunge');}
  let hitAt=320;try{const pi=ae&&ae.querySelector('.tbpet'),ti=te&&te.querySelector('.tbpet'),hs=fxSprite(P,sk,$('tbfield'),pi,ti);hitAt=hs!=null?hs:skillFx(sk,$('tbfield'),pi,ti);}catch(e){}
  setTimeout(()=>{if(done||!ok())return;const ti=te&&te.querySelector('.tbpet');
   if(bk)setTimeout(()=>{if(done||!ok())return;hp[sd][pos]=ahp;num(ae&&ae.querySelector('.tbpet'),(miss?'반격 -':'반사 -')+fmt(bk),miss?'crit':'');draw();},220);
   if(miss){num(ti,'빗나감','miss');SFX.play('nope');}else{if(te){te.classList.remove('hit');void te.offsetWidth;te.classList.add('hit');}hp[1-sd][tpos]=thp;num(ti,'-'+fmt(dmg),crit?'crit':adv?'adv':'');SFX.play(crit?'up':'clank');draw();
    if(thp<=0)msg($('tbMsg').innerHTML+' <b style="color:#ff8a7a">'+esc(pnm(T))+' 쓰러짐!</b>');else if(crit)msg($('tbMsg').innerHTML+' <b style="color:#ffd36e">치명타!</b>');}
   setTimeout(step,Math.round(720/sp));},Math.round(hitAt/sp));}
 $('tbFast').onclick=()=>{sp=sp>1?1:3;$('tbFast').textContent=sp>1?'보통 속도':'빨리 보기';};$('tbSkip').onclick=()=>finish(true);
 SFX.play('whoosh');setTimeout(step,1100);}

/* --- 팀 짜기 --- */
function tmPickModal(pos){TM.pickPos=pos;const L=document.getElementById('layer'),T=tmTeam(),all=pvAll().filter(p=>!noArena(p.no));
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="단체전 자리 고르기"><b class="serif" style="font-size:20px">'+TM_POS[pos]+' 자리 환수</b><p class="muted" style="margin:0">단체전은 <b>'+TM_MAXST+'단계 이하</b> 환수만 나갈 수 있어요. 가운데 자리는 앞으로 나와 있어서 더 자주 공격받아요.</p><div class="bmlist">'+
  '<button class="btn ghost bmrow" data-tmset="none"><span>이 자리 비우기</span></button>'+
  all.map(p=>{const ok=tmOk(p),at=T.b.indexOf(p.born);return '<button class="btn '+(at===pos?'teal':'soft')+' bmrow" data-tmset="'+p.born+'" '+(ok?'':'disabled')+'><img class="px" src="'+img(p.no)+'" alt=""><span>'+(at>=0?'<b class="pvbadge">'+TM_POS[at]+'</b> ':'')+esc(NAMES[p.no])+' · '+stN(p)+' · 전투력 '+fmt(cp(p))+'<small>'+elName(ELOF[p.no])+(ok?'':' · '+(noArena(p.no)?'대전 불가 등급':TM_MAXST+'단계 초과'))+(p.sick!=null?' · 아픔':'')+'</small></span></button>';}).join('')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
async function tmSet(v){const T=tmTeam(),pos=TM.pickPos;if(pos==null)return;const b=v==='none'?null:Number(v);if(b!=null){const k=T.b.indexOf(b);if(k>=0)T.b[k]=null;}T.b[pos]=b;closeLayer();SFX.play('equip');await commit();await tmSync(true);loadTeam();render();}
async function tmTac(t){const T=tmTeam();T.tac=+t;SFX.play('tap');await commit();await tmSync(true);render();}

/* --- 화면 --- */
function vTeam(){if(!tmOpen())return krClosed('단체전');if(!TM.loaded)setTimeout(()=>{tmSync();loadTeam();},0);if(SO.users==null)setTimeout(loadUsers,0);
 const T=tmTeam(),P=tmPets(),me=(TM.list||[]).find(a=>a.uid===acc.uid),e=tmEff(me),ad=accDaily(),left=Math.max(0,TM_DAILY-(ad.tm||0)),tab=TM.tab;
 const myT=P.reduce((a,p)=>a+(p?pvSnap(p).cp:0),0),allow=pvpAllowed(myT,TM.list,tmEff),users={};(SO.users||[]).forEach(u=>{users[u.uid]=u;});
 let h='<div class="duel tbwrap"><div class="tbban" style="background-image:url(i/tb/banner.jpg?'+IMG_V+')"><b class="serif">단체전</b><small>3:3 한 화면 대결 · '+TM_MAXST+'단계 이하 환수만</small></div>';
 h+='<div class="dtop"><span class="dmp"><img class="px mp" src="i/ui/nav_team.png" alt=""><b>'+e.m+'</b><small>이번 주 단체전 메달</small></span><span class="dleft"><img src="i/ui2/icon_duel.png" alt=""> 남은 도전 <b>'+left+'/'+TM_DAILY+'</b></span><span class="dleft"><img src="'+ITEMS.sec_pvp.img+'" alt=""> 대전재도전비서 <b>'+(acc.inv.sec_pvp||0)+'</b></span><span class="muted">매주 일요일 오전 6시 초기화 (기본 100) · 공격 '+e.w+'승 '+e.l+'패 · 방어 '+e.dw+'승 '+e.dl+'패</span></div>';
 h+='<div class="dgrid"><div class="dleftcol"><div class="dcaph">나의 단체전 팀 <small>· 공격·방어 모두 이 팀으로</small></div><div class="tbset">'+[0,1,2].map(pos=>{const p=P[pos];return '<button class="tbslot p'+pos+'" data-tmpick="'+pos+'"><img class="tbspot" src="i/tb/spot'+(p?'_on':'')+'.png?'+IMG_V+'" alt="">'+(p?'<img class="px tbpet" src="'+img(p.no)+'" alt="">':'<span class="tbplus">+</span>')+'<span class="tbsl"><b>'+TM_POS[pos]+'</b>'+(p?'<small>'+esc(NAMES[p.no])+' · '+fmt(cp(p))+'</small>':'<small>비어 있음</small>')+'</span></button>';}).join('')+'</div>'+
  '<div class="tbtacs">'+[1,2,3].map(t=>'<button class="tbtac'+(T.tac===t?' on':'')+'" data-tmtac="'+t+'" title="'+TM_TAC[t][1]+'"><img src="i/tb/tac'+t+'.png?'+IMG_V+'" alt=""><small>'+TM_TAC[t][0]+'</small></button>').join('')+'</div>'+
  '<p class="muted dnote pgdesc" style="margin:4px 2px 0">팀 전투력 <b>'+fmt(myT)+'</b> · 작전: '+TM_TAC[T.tac][1]+'. 6마리가 라운드마다 무작위 순서로 한 번씩 공격해요. 가운데 자리는 앞줄이라 더 자주 맞아요.</p></div>';
 h+='<div class="drightcol"><div class="dtabs">'+[['rec','추천 상대','icon_recommend'],['rank','순위','icon_rank'],['log','대전 기록','icon_history']].map(([k,n,ic])=>'<button class="'+(tab===k?'on':'')+'" data-tmtab="'+k+'"><img src="i/ui2/'+ic+'.png" alt="">'+n+'</button>').join('')+'<button class="btn soft sm" data-tmref="1" style="margin-left:auto">새로고침</button></div>';
 const btn=a=>{if(!P.some(Boolean))return '';if(!allow.has(a.uid))return '<button class="btn soft sm dbtn" disabled>너무 약한 상대</button>';const gm=pvpTier(pvpRatio(myT,a.tcp||0))[1];
  if((ad.tmTo||[]).includes(a.uid))return (acc.inv.sec_pvp||0)>0?'<button class="btn sm dbtn" data-tmre="'+esc(a.uid)+'"><img src="'+ITEMS.sec_pvp.img+'" alt=""> 재도전</button>':'<button class="btn soft sm dbtn" disabled>오늘 도전함</button>';
  if(left<=0)return (acc.inv.sec_pvp||0)>0?'<button class="btn sm dbtn" data-tmre="'+esc(a.uid)+'"><img src="'+ITEMS.sec_pvp.img+'" alt=""> 추가 도전</button>':'';return '<button class="btn sm dbtn" data-tmfight="'+esc(a.uid)+'" '+(TM.busy?'disabled':'')+'><img src="i/ui2/icon_duel.png" alt=""> 도전 <small class="dgain">+'+gm+'</small></button>';};
 const row=(a,rk)=>{const u=users[a.uid]||{},me2=a.uid===acc.uid;return '<div class="tbrow'+(me2?' me':'')+(rk&&rk<=3?' top':'')+'">'+(rk?'<span class="tbrk">'+rk+'</span>':'')+'<div class="tbri"><div class="dname">'+nickT(u.nick||a.nick||'?',u.title||a.title||null)+'</div><div class="tbrt">'+(a.team||[]).map(p=>p?'<img class="px" src="'+img(p.no)+'" alt="" title="'+esc(NAMES[p.no])+'">':'<span class="tbe"></span>').join('')+'<small>팀 '+fmt(a.tcp||0)+' · 메달 '+tmEff(a).m+'</small></div></div>'+(me2?'<span class="muted">나</span>':btn(a))+'</div>';};
 if(tab==='rec'){const opp=(TM.list||[]).filter(a=>a.uid!==acc.uid).map(a=>Object.assign({},a,{ok:allow.has(a.uid)?0:1,em:tmEff(a).m})).sort((x,y)=>x.ok-y.ok||Math.abs(x.em-e.m)-Math.abs(y.em-e.m)).slice(0,10);
  h+=TM.list==null?'<p class="muted">불러오는 중…</p>':!P.some(Boolean)?'<p class="muted">왼쪽에서 팀을 먼저 짜 주세요.</p>':opp.length?'<div class="tbrows">'+opp.map(a=>row(a)).join('')+'</div>':'<p class="muted">아직 도전할 팀이 없어요.</p>';}
 if(tab==='rank'){h+=spNote('m');const rk=(TM.list||[]).map(a=>Object.assign({},a,{em:tmEff(a).m})).sort((x,y)=>y.em-x.em).slice(0,20);h+=rk.length?'<div class="tbrows">'+rk.map((a,i)=>row(a,i+1)).join('')+'</div>':'<p class="muted">아직 없어요.</p>';}
 if(tab==='log'){h+=TM.logs&&TM.logs.length?'<div class="dlogs">'+TM.logs.map(b=>{const mw=b.role==='atk'?b.win:!b.win,op=b.role==='atk'?b.d:b.a,dm=b.role==='atk'?b.da:b.dd;return '<div class="blog"><img class="seal" src="i/ui2/icon_'+(mw?'win':'lose')+'.png" alt=""><b style="color:'+(mw?'#2e7d3a':'#b02a1f')+'">'+(b.role==='atk'?'공격 ':'방어 ')+(mw?'승리':'패배')+'</b><span style="flex:1">vs '+esc(op.nick)+'</span><span class="muted">'+(dm>0?'+':'')+dm+'</span><button class="btn soft sm" data-tmreplay="'+esc(b.id)+'">다시 보기</button></div>';}).join('')+'</div>':'<p class="muted">이번 주 기록이 없어요.</p>';}
 return h+'</div></div></div>';}
function aTmCfg(){const C=tmCfg();return '<div class="card adm"><h2>단체전</h2>'+admOpenRow('tm',C.open)+'<p class="muted">3:3 자동 전투 · '+TM_MAXST+'단계 이하 환수만 · 하루 공격 '+TM_DAILY+'번 (대전재도전비서는 개인전과 공용) · 매주 일요일 오전 6시 초기화. 주간 순위 보상은 <b>콘텐츠 › 시즌 보상</b>의 단체전 항목에서 정해요. 약자 보호 범위·메달 표는 개인전 설정을 같이 써요.</p></div>';}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tmpick],[data-tmset],[data-tmtac],[data-tmtab],[data-tmref],[data-tmfight],[data-tmre],[data-tmreplay]');if(!t||t.disabled)return;e.stopPropagation();const d=t.dataset;
 if(d.tmpick!=null)return tmPickModal(+d.tmpick);if(d.tmset!=null)return tmSet(d.tmset);if(d.tmtac!=null)return tmTac(d.tmtac);if(d.tmtab){TM.tab=d.tmtab;SFX.play('tap');return render();}
 if(d.tmref){TM.loaded=false;return loadTeam();}if(d.tmfight)return tmFight(d.tmfight);if(d.tmre)return tmFight(d.tmre,true);if(d.tmreplay){const b=(TM.logs||[]).find(x=>x.id===d.tmreplay);if(b)tmAnim(b,b.role);}},true);
