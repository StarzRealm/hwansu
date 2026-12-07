/* ===== 칭호 ===== */
const TG_N={normal:'일반',rare:'희귀',hero:'영웅',legend:'전설'};
const EFF_N={xp:'수련 경험치',prod:'마을 생산 시간 단축',cp:'전투력'};
const freedN=()=>Object.values(acc.dex||{}).filter(d=>d&&d.freed).length;
const dexStMax=()=>Object.keys(acc.dex||{}).reduce((m,i)=>Math.max(m,(FORMS[i]&&(FORMS[i].st2||FORMS[i].st))||0),0);
const TITLE_DEF=[
 {n:'초보 환수지기',g:'normal',cond:'환수를 처음으로 3단계까지 진화시키기',eff:{t:'xp',v:2},chk:()=>dexStMax()>=3},
 {n:'마을 촌장',g:'normal',cond:'마을 중심부 3단계 달성',eff:{t:'prod',v:2},chk:()=>acc.vil&&centerLv()>=3},
 {n:'정 많은 이웃',g:'normal',cond:'다른 마을에 하트 30번 보내기',eff:{t:'prod',v:2},chk:()=>(acc.heartsGiven||0)>=30},
 {n:'도감 수집가',g:'rare',cond:'도감 50종 기록하기',eff:{t:'xp',v:3},chk:()=>Object.keys(acc.dex||{}).length>=50},
 {n:'해방의 인도자',g:'rare',cond:'환수 10마리 해방하기',eff:{t:'cp',v:3},chk:()=>freedN()>=10},
 {n:'선계의 인기인',g:'rare',cond:'내 마을이 하트 30개 받기',eff:{t:'prod',v:3},chk:()=>(acc.heartsGot||0)>=30},
 {n:'컬렉션 마스터',g:'hero',cond:'컬렉션 보상 3개 받기',eff:{t:'prod',v:4},chk:()=>Object.keys(acc.colDone||{}).length>=3},
 {n:'무혼의 투사',g:'hero',cond:'환수 대전 공격 누적 30승',eff:{t:'cp',v:5},chk:()=>(acc.pvpWins||0)>=30},
 {n:'극야를 걷는 자',g:'hero',cond:'크리스마스 던전 「극야」 첫 클리어 (이벤트 한정)',eff:{t:'xp',v:5},chk:null},
 {n:'귀문 수호자',g:'hero',cond:'귀문방어전 30단계 클리어',eff:{t:'cp',v:5},chk:()=>(acc.gm&&acc.gm.c||0)>=30},
 {n:'백팔번뇌를 끊은 자',g:'legend',cond:'귀문방어전 무한 모드 108라운드 클리어',eff:{t:'xp',v:8},chk:()=>!!(acc.gm&&acc.gm.e108)},
 {n:'시련의 정복자',g:'legend',cond:'시련의탑 49층 정복',eff:{t:'xp',v:8},chk:()=>!!acc.trialWin},
 {n:'천마를 벤 자',g:'legend',cond:'구천탑 100층 클리어',eff:{t:'cp',v:8},chk:null},
 {n:'최초의 신수',g:'legend',cond:'환수를 12단계까지 키우기',eff:{t:'xp',v:8},chk:()=>dexStMax()>=12}];
const titleDef=n=>TITLE_DEF.find(t=>t.n===n);
function titleEff(t){const d=acc&&acc.title&&titleDef(acc.title);return d&&d.eff.t===t&&(acc.titles||[]).includes(d.n)?d.eff.v:0;}
function titleCheck(){if(!acc||MODE!=='player')return;acc.titles=acc.titles||[];let got=null;TITLE_DEF.forEach(t=>{if(t.chk&&!acc.titles.includes(t.n)){try{if(t.chk()){acc.titles.push(t.n);got=t;}}catch(e){}}});
 if(got){SFX.play('fanfare');toast('새 칭호 「'+got.n+'」을(를) 얻었어요! 마을의 [칭호]에서 장착해 보세요.');}return !!got;}
/* 1~3위 시상대 (구천탑·겨울밤·토벌 공통). L: [{no,nick,title,val,sub,me}] 최대 3개, bg: 배경 클래스 */
function podium(L,bg,mvp){if(!L.length)return '';const P=[[1,'pd2'],[0,'pd1'],[2,'pd3']];
 return '<div class="podwrap '+(bg||'')+'"><div class="podrow">'+P.map(([i,c])=>{const r=L[i];
  return '<div class="pdm '+c+(r?'':' empty')+(r&&r.me?' me':'')+'"><div class="pdbox">'+(r?'<div class="pdtop">'+'<span class="pdmvp r'+(i+1)+'">'+(i===0?(mvp||'1위'):(i+1)+'위')+'</span>'+(r.no!=null?'<img class="px pdpet" src="'+img(r.no)+'" alt="">':'')+'</div>'+
   '':'')+'</div>'+(r?'<div class="pdcap"><span class="pdrk"><img src="i/ui2/rank_'+(i+1)+'.png?m3" alt=""><b>'+(i+1)+'</b></span><span class="pdnick">'+esc(r.nick||'?')+'</span><b class="pdval">'+r.val+'</b>'+(r.sub?'<small>'+r.sub+'</small>':'')+'</div>':'<div class="pdcap empty"></div>')+'</div>';}).join('')+'</div></div>';}
function rankBoard(k,title,heads,cols,rows,empty){
 return '<div class="rkb">'+(title?'<div class="rkt rkt-'+k+' serif">'+title+'</div>':'')+'<div class="rkscroll"><div class="rkh" style="grid-template-columns:'+cols+'">'+heads.map(x=>'<span>'+x+'</span>').join('')+'</div>'+
  (rows.length?rows.map((r,i)=>'<div class="rkr r'+(i<3?i+1:'n')+(r.me?' me':'')+'" style="grid-template-columns:'+cols+'"><span class="rkm'+(i<3?' top':'')+'"><img class="px" src="i/ui2/rank_'+(i<3?i+1:'n')+'.png?m3" alt=""><b>'+(i+1)+'</b></span>'+r.cells.map(c=>'<span>'+c+'</span>').join('')+'</div>').join(''):'<p class="muted rkempty">'+(empty||'아직 기록이 없어요.')+'</p>')+'</div></div>';}
function nickT(nick,title){return '<span class="nickt">'+(title?tPlate(title,1):'')+'<b class="nk">'+esc(nick||'?')+'</b></span>';}
function tPlate(n,sm){const d=titleDef(n);if(!n)return '';return '<span class="tplate g-'+(d?d.g:'normal')+(sm?' sm':'')+'"><b>'+esc(n)+'</b></span>';}
function titleModal(){titleCheck();const L=document.getElementById('layer'),own=acc.titles||[],cur=acc.title&&own.includes(acc.title)?acc.title:null;
 const row=t=>{const o=own.includes(t.n),on=cur===t.n;return '<div class="trow'+(o?'':' lock')+(on?' on':'')+'">'+tPlate(t.n)+'<div class="ti"><small class="tg g-'+t.g+'">'+TG_N[t.g]+'</small><small>'+esc(t.cond)+'</small><small class="te">장착 효과: '+EFF_N[t.eff.t]+' +'+t.eff.v+'%</small></div>'+(o?(on?'<button class="btn soft sm" data-tequip="">해제</button>':'<button class="btn teal sm" data-tequip="'+esc(t.n)+'">장착</button>'):'<span class="tlock">미획득</span>')+'</div>';};
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal tmodal" role="dialog" aria-label="칭호"><div class="tmhd"><img src="i/ui2/icon_title.png" alt=""><b class="serif">칭호</b></div>'+
  '<div class="tcur">'+(cur?'<small>장착 중</small>'+tPlate(cur)+'<small class="te">'+EFF_N[titleDef(cur).eff.t]+' +'+titleDef(cur).eff.v+'%</small>':'<small>장착한 칭호가 없어요</small>')+'</div>'+
  '<p class="muted" style="margin:0">칭호는 하나만 장착할 수 있어요. 장착한 칭호는 대전 유저 목록과 순위에 표시돼요. 획득 '+own.filter(n=>titleDef(n)).length+' / '+TITLE_DEF.length+'</p>'+
  '<div class="tlist">'+TITLE_DEF.map(row).join('')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function titleEquip(n){if(n&&!(acc.titles||[]).includes(n))return;acc.title=n||null;SFX.play('equip');toast(n?'「'+n+'」 칭호를 장착했어요.':'칭호를 해제했어요.');commit();syncVillage(true);syncArena(true);titleModal();}

/* ===== 공개 마을 (구경용 스냅샷) ===== */
let vilKey=null,vilT=0;
function vilSnap(){const v=acc.vil;if(!v)return null;
 return{b:v.b.filter(b=>b.lv>0).map(b=>({u:b.u,k:b.k,lv:b.lv,x:b.x,y:b.y,pets:b.pets||[]})),o:v.o.map(o=>Object.assign({k:o.k,x:o.x,y:o.y,u:o.u},o.i?{i:o.i}:{})),pets:vilPets().map(p=>Object.assign({no:p.no,st:p.st,born:p.born,vx:p.vx||0,vy:p.vy||0},p.vb?{vb:p.vb}:{},p.isl?{isl:p.isl}:{})),cap:v.cap,skin:v.skin||'base',isls:v.isls||[]};}
async function syncVillage(force){if(MODE!=='player'||!acc||!db||!acc.vil)return;const sn=vilSnap(),key=JSON.stringify([sn,acc.title||null,acc.nick]);if(!force&&(key===vilKey||Date.now()-vilT<20000))return;vilKey=key;vilT=Date.now();
 const d={uid:acc.uid,id:acc.id,nick:acc.nick||acc.id,title:acc.title||null,vil:sn,gm:1,t:Date.now()},ref=db.doc('villages/'+acc.uid);try{try{await ref.update(d);}catch(e){await ref.set(Object.assign({hearts:0},d));}}catch(e){vilKey=null;}}
/* ===== 유저 목록·구경·하트·방명록 ===== */
const SO={users:null,loading:false,visit:null,gb:null,tab:'rec'};
async function loadUsers(){if(SO.loading)return;SO.loading=true;try{const q=await db.collection('villages').get();SO.users=q.docs.map(d=>gFixDoc(d.data())).filter(u=>u&&u.uid);const me=SO.users.find(u=>u.uid===acc.uid);if(me){const hg=me.hearts||0;if(hg!==acc.heartsGot){acc.heartsGot=hg;titleCheck();}}}catch(e){SO.users=SO.users||[];}
 SO.loading=false;if((view==='pvp'||view==='visit')&&!document.getElementById('layer').innerHTML)render();}
const heartsToday=()=>accDaily().likeTo||[];
function heartBtn(uid){const sent=heartsToday().includes(uid),left=5-heartsToday().length;if(uid===acc.uid)return '';
 return '<button class="hbtn'+(sent?' on':'')+'" data-heart="'+esc(uid)+'" '+(sent||left<=0?'disabled':'')+' title="'+(sent?'오늘 하트를 보냈어요':left<=0?'오늘 하트를 다 썼어요':'하트 보내기 (남은 '+left+'개)')+'"><img src="i/ui2/icon_heart_'+(sent?'on':'off')+'.png" alt="하트"></button>';}
async function sendHeart(uid){const ad=accDaily();ad.likeTo=ad.likeTo||[];if(uid===acc.uid||ad.likeTo.includes(uid))return;if(ad.likeTo.length>=5)return toast('하트는 하루에 5개까지 보낼 수 있어요.');
 const day=dayKey(now());try{await db.doc('likes/'+day+'_'+acc.uid+'_'+uid).set({from:acc.uid,to:uid,day,t:Date.now()});await db.doc('villages/'+uid).incr('hearts',1);}catch(e){return toast('하트를 보내지 못했어요. 잠시 뒤에 다시 해 주세요.');}
 ad.likeTo.push(uid);acc.heartsGiven=(acc.heartsGiven||0)+1;const c=1+Math.floor(rnd()*5);acc.coins+=c;const u=(SO.users||[]).find(x=>x.uid===uid);if(u)u.hearts=(u.hearts||0)+1;if(SO.visit&&SO.visit.uid===uid)SO.visit.hearts=(SO.visit.hearts||0)+1;
 titleCheck();SFX.play('coins');toast('💗 하트를 보냈어요! 환수코인 +'+c+' (오늘 남은 하트 '+(5-ad.likeTo.length)+'개)');commit();}
async function visitOpen(uid){if(uid===acc.uid){view='village';return render();}SO.visit={uid,loading:true};SO.visitIsl='main';view='visit';render();
 try{const d=await db.doc('villages/'+uid).get();SO.visit=d.exists?Object.assign({uid},gFixDoc(d.data())):{uid,none:true};}catch(e){SO.visit={uid,none:true};}render();setTimeout(vCenter,0);}
function vVisit(){const V=SO.visit;if(!V||V.loading)return '<div class="card">마을을 불러오는 중…</div>';
 if(V.none||!V.vil)return '<div class="card"><p>아직 마을을 공개하지 않은 유저예요.</p><button class="btn soft" data-view="pvp">대전장으로 돌아가기</button></div>';
 const mine=acc.vil,iv=VS.isl,ip=VS.place;let html='';try{acc.vil=JSON.parse(JSON.stringify(V.vil));acc.vil.g=2;acc.vil.store={};VS.isl=(V.vil.isls||[]).includes(SO.visitIsl)?SO.visitIsl:'main';VS.place=null;VS.visiting=true;GEO=null;
  const k=curIsl(),main=k==='main',G=geo(),z=VS.z||.8,os=acc.vil.o.filter(inIsl),objs=os.filter(isTile).map(o=>objHtml(o)).join('')+os.filter(o=>!isTile(o)).concat(main?acc.vil.b:[]).map(o=>objHtml(o)).join(''),pets=vilPets().map((p,i)=>(main?(!p.isl||p.vb):(p.isl===k&&!p.vb))?petHtml(p,i):'').join('');
  const tabs='<div class="isltabs">'+['main'].concat(V.vil.isls||[]).map(x=>'<button class="'+(x===k?'on':'')+'" data-visitisl="'+x+'">'+(x==='main'?'🏯 마을':THEMES[x].ic+' '+THEMES[x].n)+'</button>').join('')+'</div>';
  html='<div class="vwrap visit isl-'+k+'"><div class="vtool visitbar"><button class="btn ghost sm" data-view="pvp">← 대전장</button><img class="vav" src="i/ui2/icon_visit.png" alt=""><b class="serif">'+esc(V.nick||'')+'님의 마을</b>'+tPlate(V.title,1)+'<span class="hcount"><img src="i/ui2/icon_heart_on.png" alt="">'+(V.hearts||0)+'</span>'+tabs+'<span style="margin-left:auto"></span>'+heartBtn(V.uid)+'<button class="btn soft sm" data-gbopen="'+esc(V.uid)+'"><img src="i/ui2/icon_guestbook.png" alt="" class="vic"> 방명록</button><button class="btn soft sm" data-vzoom="-1">－</button><button class="btn soft sm" data-vzoom="1">＋</button></div>'+
   '<div class="vview" id="vview" style="background:'+skyBg()+'"><div class="vsize" style="width:'+VMW*z+'px;height:'+VMH*z+'px"><div class="vmap skin-'+(acc.vil.skin||'base')+'" id="vmap" style="transform:scale('+z+')">'+skyHtml()+islImgTag(G)+objs+pets+skyFront()+'</div></div></div><canvas id="vwx" class="vwx"'+wxAttr()+'></canvas></div>';}
 finally{acc.vil=mine;VS.isl=iv;VS.place=ip;VS.visiting=false;GEO=null;}
 setTimeout(()=>{const s=VS.isl;VS.isl=SO.visitIsl;wxVisit(V);VS.isl=s;},0);return html;}
function wxVisit(V){const mine=acc.vil;acc.vil=V.vil;try{wxStart();}finally{acc.vil=mine;}}
/* 방명록 */
async function gbOpen(uid){SO.gb={uid,list:null};gbRender();try{const q=await db.collection('guestbook').where('to','==',uid).limit(60).get();SO.gb.list=q.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>b.t-a.t);}catch(e){SO.gb.list=[];}gbRender();}
function gbRender(){const G=SO.gb;if(!G)return;const L=document.getElementById('layer'),mine=G.uid===acc.uid;
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal gbmodal" role="dialog" aria-label="방명록"><div class="tmhd"><img src="i/ui2/icon_guestbook.png" alt=""><b class="serif">'+(mine?'내 마을 방명록':'방명록')+'</b></div>'+
  (mine?'':'<div class="gbw"><textarea id="gbMsg" maxlength="120" rows="2" placeholder="마을 구경 소감을 남겨 주세요 (120자)"></textarea><div class="gbwb"><label class="gbanon"><input type="checkbox" id="gbAnon"><img src="i/ui2/icon_anon.png" alt=""> 익명으로 쓰기</label><button class="btn teal sm" data-gbsend="'+esc(G.uid)+'">남기기</button></div></div>')+
  '<div class="gblist">'+(G.list==null?'<p class="muted">불러오는 중…</p>':G.list.length?G.list.map(e=>'<div class="gbe"><div class="gbh">'+(e.anon?'<img src="i/ui2/icon_anon.png" alt=""><b>익명</b>':'<b>'+esc(e.nick||'')+'</b>')+'<small>'+new Date(e.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'</small>'+(mine?'<button class="gbdel" data-gbdel="'+esc(e.id)+'" title="지우기">✕</button>':'')+'</div><p>'+esc(e.msg)+'</p></div>').join(''):'<p class="muted">아직 남긴 글이 없어요.</p>')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
async function gbSend(uid){const t=document.getElementById('gbMsg'),msg=(t&&t.value||'').trim(),anon=!!(document.getElementById('gbAnon')||{}).checked;if(!msg)return toast('내용을 적어 주세요.');const ad=accDaily();if((ad.gbN||0)>=10)return toast('방명록은 하루 10번까지 쓸 수 있어요.');
 try{const tm=Date.now();const ref=await db.collection('guestbook').add(Object.assign({to:uid,msg,anon,t:tm},anon?{}:{nick:acc.nick||acc.id,from:acc.uid}));await db.doc('gblog/'+ref.id).set({to:uid,toNick:(SO.visit&&SO.visit.nick)||'',from:acc.uid,fromId:acc.id,fromNick:acc.nick||acc.id,msg,anon,t:tm});}catch(e){return toast('방명록을 남기지 못했어요.');}
 ad.gbN=(ad.gbN||0)+1;save();SFX.play('ok');toast('방명록을 남겼어요.');gbOpen(uid);}
async function gbDel(id){confirmBox('방명록','이 글을 지울까요?',async()=>{try{await db.doc('guestbook/'+id).delete();}catch(e){return toast('지우지 못했어요.');}gbOpen(acc.uid);});}
