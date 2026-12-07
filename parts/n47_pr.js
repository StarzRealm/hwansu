/* ================= 선계 풍류각 (v296) =================
   - 위 메뉴 한 칸 (nav_pr) · 유저끼리 엽전을 걸고 노는 곳 (AI전 없음 · 무료 엽전 없음 · 운영자 몫 없음)
   - 환전소: 1코인 = 10엽전 · 사기·팔기 각각 하루 100코인어치(오전 6시) · 수수료 없음 · 엽전 선물·거래 불가
   - 엽전: yeop/{uid} 문서 · 환전은 계정 문서와 한 번에(batch), 베팅·정산은 방 문서와 한 번에(transaction) 바꿔요 → 보안 규칙 1~8
   - 환수 경주: prrace/{rid} · 섯다: prsd/{rid} (+ d/{판번호}: 섞은 덱 · m/{uid}: 접속 표시) · 운영자 로그: prlog
   - 그림: pr/ (없으면 임시 모양) · 섯다 배경에 딜러가 그려져 있으면 PR_BG_DEALER=1 로 바꾸면 딜러 그림을 안 겹쳐요 */
const PR_BG_DEALER=0;
const PR_EX={rate:10,day:100},PR_BASES=[10,50,100],PR_BIG=1000,PR_TURN=20000,PR_HANG=30000,PR_CONF=300000,PR_ON=12000,PR_OFF_MAX=3;
const PRI=n=>'pr/'+n+'.png?'+IMG_V;
const prImg=(n,emo,cls,ex)=>'<img class="px '+(cls||'')+'" src="'+PRI(n)+'" alt="" data-emo="'+(emo||'❔')+'" draggable="false"'+(ex||'')+'>';
const PRV={tab:'lobby',Y:null,unY:null,list:null,listT:0,rid:null,kind:null,room:null,unR:null,unD:null,D:null,mem:{},unM:null,hb:0,tk:0,keys:{},hand:null,busy:0,hands:0,err:''};
function prDef(){return{open:0};}
function prCfg(){return Object.assign(prDef(),(cfg&&cfg.pr)||{});}
function prOpen(){return !!(prCfg().open||(typeof TEST!=='undefined'&&TEST));}
const prDn=()=>Math.floor((Date.now()+3*H)/86400000); /* 오전 6시(한국) 기준 날짜 번호 · 보안 규칙도 같은 식 */
const prMe=()=>acc.uid,prNick=()=>acc.nick||acc.id;
const prBal=()=>(PRV.Y&&PRV.Y.bal)||0;
/* 위 메뉴에 한 칸 */
NAV.splice(NAV.findIndex(n=>n[0]==='lotto')+1,0,['pr','풍류각','nav_pr']);
/* ----- 엽전 문서 ----- */
function prYdef(){return{uid:prMe(),bal:0,dn:prDn(),buy:0,sell:0,rooms:[],t:Date.now()};}
function prYwatch(){if(PRV.unY||!db||!acc)return;PRV.unY=db.doc('yeop/'+prMe()).onSnapshot(s=>{PRV.Y=s.exists?s.data():null;if(view==='pr')prDraw();},()=>{});}
function prYnow(Y){Y=Object.assign(prYdef(),Y||{});if(Y.dn!==prDn()){Y.dn=prDn();Y.buy=0;Y.sell=0;}return Y;}
/* 오늘 벌점 (버티기·끊기기·맞지 않는 확인) */
async function prOffN(){try{const q=await db.collection('prlog').where('u','==',prMe()).where('dn','==',prDn()).get();return q.docs.filter(d=>['hang','quit','mismatch'].includes(d.data().kind)).length;}catch(e){return 0;}}
async function prLog(kind,o){try{await db.collection('prlog').add(Object.assign({kind,dn:prDn(),t:Date.now(),by:prMe()},o||{}));}catch(e){}}
/* ----- 환전 ----- */
async function prExchange(dir,n){n=Math.floor(+n);if(!(n>=1))return toast('1코인 이상 입력해 주세요.');if(PRV.busy)return;PRV.busy=1;
 try{const s=await db.doc('yeop/'+prMe()).get(),Y=prYnow(s.exists?s.data():null),left=PR_EX.day-(dir==='buy'?Y.buy:Y.sell);
  if(n>left){toast('오늘 '+(dir==='buy'?'살':'팔')+' 수 있는 건 '+left+'코인어치까지예요.');return;}
  if(dir==='buy'){if(acc.coins<n){toast('환수코인이 부족해요.');return;}Y.bal+=n*PR_EX.rate;Y.buy+=n;acc.coins-=n;}
  else{if(Y.bal<n*PR_EX.rate){toast('엽전이 부족해요.');return;}Y.bal-=n*PR_EX.rate;Y.sell+=n;acc.coins+=n;}
  Y.t=Date.now();Y.room=null;acc.rev=(acc.rev||0)+1;
  try{await db.batch([{p:'accounts/'+acc.uid,set:JSON.parse(JSON.stringify(acc))},{p:'yeop/'+prMe(),set:Y}]);}catch(e){if(dir==='buy')acc.coins+=n;else acc.coins-=n;toast('환전하지 못했어요: '+(e&&e.code||e));return;}
  PRV.Y=Y;SFX.play('coins');toast(dir==='buy'?'환수코인 '+n+' → 엽전 '+n*PR_EX.rate:'엽전 '+n*PR_EX.rate+' → 환수코인 '+n);render();}
 finally{PRV.busy=0;if(view==='pr')prDraw();}}
function prExModal(){const Y=prYnow(PRV.Y),L=document.getElementById('layer');
 L.innerHTML='<div class="overlay" data-close="1"><div class="prpanel prex" role="dialog" aria-label="환전소">'+prImg('pr_exchange_panel','💱','prpbg')+'<b class="serif prpt">환전소</b><div class="prpin">'+
  '<div class="prbal">'+prImg('pr_coin','🪙','prc')+' 엽전 <b>'+fmt(Y.bal)+'</b> · 환수코인 <b>'+fmt(acc.coins)+'</b></div>'+
  '<div class="prexr"><b>사기</b> 1코인 = 10엽전 · 오늘 남은 '+(PR_EX.day-Y.buy)+'코인어치<div class="prexi"><input id="prBuyN" type="number" min="1" max="'+(PR_EX.day-Y.buy)+'" value="'+Math.min(10,PR_EX.day-Y.buy)+'"><button class="btn teal sm" data-pr="buy" '+(Y.buy>=PR_EX.day?'disabled':'')+'>엽전 사기</button></div></div>'+
  '<div class="prexr"><b>팔기</b> 10엽전 = 1코인 (10 단위) · 오늘 남은 '+(PR_EX.day-Y.sell)+'코인어치<div class="prexi"><input id="prSellN" type="number" min="1" max="'+Math.min(PR_EX.day-Y.sell,Math.floor(Y.bal/10))+'" value="'+Math.max(0,Math.min(10,PR_EX.day-Y.sell,Math.floor(Y.bal/10)))+'"><button class="btn sm" data-pr="sell" '+(Y.sell>=PR_EX.day||Y.bal<10?'disabled':'')+'>코인으로 팔기</button></div></div>'+
  '<small>하루 한도는 오전 6시에 초기화 · 수수료 없음 · 엽전은 풍류각 내기로만 오가요 (선물·거래 불가)</small><button class="btn ghost sm" data-close="1">닫기</button></div></div></div>';}
/* ================= 화면 ================= */
function vPr(){if(!prOpen())return krClosed('선계 풍류각');prYwatch();
 return '<section class="prwrap"><div id="prRoot" class="prroot"></div></section>';}
let prDrawQ=0;function prDraw(){if(prDrawQ)return;prDrawQ=requestAnimationFrame(()=>{prDrawQ=0;const el=document.getElementById('prRoot');if(!el)return;el.innerHTML=PRV.rid?(PRV.kind==='race'?prRaceH():prSdH()):prLobbyH();prAfter();});}
const _prRender=render;render=function(){_prRender();if(view==='pr')prDraw();else if(PRV.rid)prLeaveSilently();};
/* 방을 떠난 뒤 끝난 판의 몫: 로비에 들어올 때 받아요 (30초마다) */
async function prPending(){if(PRV.pendT&&Date.now()-PRV.pendT<30000)return;PRV.pendT=Date.now();const L=((PRV.Y&&PRV.Y.rooms)||[]).filter(r=>r!==PRV.rid);
 for(const rid of L){try{const a=await db.doc('prrace/'+rid).get();if(a.exists){const R=a.data();if(prMyBet(R)&&!(R.paid||{})[prMe()]&&(R.st==='cancel'||R.st==='run'&&prTs(R.go)&&Date.now()>=prTs(R.go)+PR_RACE.run))await prRaceClaim(rid,R);continue;}
  const b=await db.doc('prsd/'+rid).get();if(b.exists){const G=b.data().g;if(G&&(G.ph==='done'||G.ph==='void')&&G.seat.includes(prMe())&&(G.paid||{})[prMe()]==null)await prClaim(rid);}}catch(e){}}}
function prLobbyH(){const Y=prYnow(PRV.Y);if(PRV.Y)prPending();
 let h='<div class="prlob">'+prImg('pr_lobby','🏮','prbg')+'<div class="prtitle">'+prImg('pr_title','🎴','prtimg')+'<b class="serif">선계 풍류각</b></div>'+
  '<div class="prtop"><span class="prbal">'+prImg('pr_coin_32','🪙','prc')+' 엽전 <b>'+fmt(Y.bal)+'</b></span><button class="prbtn" data-pr="ex">'+prImg('pr_btn','','prbtnbg')+'<b>환전소</b></button><button class="prbtn" data-pr="hands">'+prImg('pr_btn','','prbtnbg')+'<b>족보</b></button></div>'+
  '<button class="prarch l" data-pr="tab:sd"><b class="serif">섯다</b><small>2~4명 친선전 · 판돈 10/50/100</small></button><button class="prarch r" data-pr="tab:race"><b class="serif">환수 경주</b><small>최대 10명 · 1등 맞히기</small></button></div>';
 if(PRV.tab==='sd'||PRV.tab==='race'){if(!PRV.list||PRV.listKind!==PRV.tab||Date.now()-PRV.listT>8000)prLoadList(PRV.tab);const L=(PRV.list||[]);
  h+='<div class="card prlist"><div class="prlh"><h2 class="serif">'+(PRV.tab==='sd'?'섯다 방':'환수 경주')+'</h2><button class="btn teal sm" data-pr="mk">'+(PRV.tab==='sd'?'방 만들기':'경주 열기')+'</button>'+(PRV.tab==='sd'?'<span class="prcode"><input id="prCode" placeholder="방 코드" maxlength="6"><button class="btn sm soft" data-pr="code">코드로 들어가기</button></span>':'')+'<button class="btn sm soft" data-pr="ref">새로고침</button></div>'+
   (PRV.tab==='sd'?'<div class="prmk"><label>기본 판돈 <select id="prBase">'+PR_BASES.map(b=>'<option value="'+b+'">'+b+'엽전</option>').join('')+'</select></label><label>인원 <select id="prMax"><option>2</option><option>3</option><option selected>4</option></select></label><small>들어오려면 기본 판돈의 10배 이상 엽전이 있어야 해요</small></div>':'<small class="muted">경주를 열면 환수 5마리가 무작위로 나와요 · 마감까지 2분 · 10~1,000엽전 · 확률은 모두 20%</small>')+
   (!PRV.list?'<p class="muted">불러오는 중…</p>':L.length?'<div class="prrooms">'+L.map(r=>PRV.tab==='sd'?'<button class="prroom" data-pr="join:'+r.rid+'"><b>'+esc(r.title||'섯다 한 판')+'</b><i>판돈 '+r.base+'</i><em>'+(r.mem||[]).length+' / '+r.max+'명 · 방장 '+esc((r.nick||{})[r.host]||'?')+(r.st==='play'?' · 진행 중':'')+'</em></button>':'<button class="prroom" data-pr="join:'+r.rid+'"><b>'+esc(r.title||'환수 경주')+'</b><i>판돈 '+fmt(r.pot||0)+'</i><em>'+(r.n||0)+' / '+PR_RACE.max+'명 · '+(r.st==='open'?'마감 '+Math.max(0,Math.ceil((r.t+PR_RACE.close-Date.now())/1000))+'초':'달리는 중')+'</em></button>').join('')+'</div>':'<p class="muted">열린 방이 없어요. 새로 만들어 보세요!</p>')+'</div>';}
 return h;}
async function prLoadList(kind){PRV.listT=Date.now();PRV.listKind=kind;const col=kind==='sd'?'prsd':'prrace';
 try{const A=[];for(const st of kind==='sd'?['wait','play']:['open','run']){const q=await db.collection(col).where('st','==',st).get();q.docs.forEach(d=>A.push(d.data()));}const t=Date.now();PRV.list=A.filter(r=>r&&t-(r.t||0)<(kind==='sd'?6*H:10*MIN)).sort((a,b)=>b.t-a.t);}catch(e){PRV.list=[];}if(view==='pr')prDraw();}
/* ----- 족보 판 ----- */
const PR_HANDS=[['38광땡',[4,14],'gd'],['18광땡',[0,14],'gd'],['13광땡',[0,4],'gd'],['장땡',[18,19],'dd'],['9땡~삥땡',[16,17],'dd'],['알리',[0,2],'sp'],['독사',[0,6],'sp'],['구삥',[0,16],'sp'],['장삥',[0,18],'sp'],['장사',[6,18],'sp'],['세륙',[6,10],'sp'],['갑오 (9끗)',[2,14],'kk'],['망통 (0끗)',[4,15],'kk'],['땡잡이 · 1~9땡을 이겨요',[4,12],'x'],['암행어사 · 13·18광땡을 이겨요',[6,12],'x'],['구사 · 알리 이하면 다시',[6,16],'x']];
const PR_RN={gd:'광땡',dd:'땡',sp:'특별',kk:'끗',x:'특수'};
function prStamp(r,txt){return '<span class="prstamp">'+prImg('pr_rank_'+r,'🔖','')+'<b>'+esc(txt||PR_RN[r])+'</b></span>';}
function prHandsModal(){const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="prpanel prhp" role="dialog" aria-label="족보">'+prImg('pr_hands_panel','📜','prpbg')+'<b class="serif prpt">족보</b><div class="prpin prhands">'+PR_HANDS.map(([n,c,r])=>'<div class="prhr">'+prImg(prCardImg(c[0],1),'🎴','prmini')+prImg(prCardImg(c[1],1),'🎴','prmini')+prStamp(r)+'<span>'+esc(n)+'</span></div>').join('')+'<small>위로 갈수록 강해요 · 끗은 두 월을 더한 일의 자리</small></div></div></div>';}
/* ================= 방 공통 ================= */
async function prJoin(rid){const kind=PRV.tab==='race'?'race':'sd';const col=kind==='sd'?'prsd':'prrace';
 if(await prOffN()>PR_OFF_MAX)return toast('오늘은 풍류각에 들어갈 수 없어요 (버티기·끊기기 '+PR_OFF_MAX+'번 초과).');
 if(acc.prBan)return toast('운영자가 풍류각 이용을 막았어요.');
 try{let R=null;await db.tx(async T=>{const s=await T.get(col+'/'+rid);if(!s.exists)throw new Error('없는 방이에요.');R=s.data();
   if(kind==='sd'&&!R.mem.includes(prMe())){if(R.st!=='wait')throw new Error('이미 시작한 방이에요.');if(R.mem.length>=R.max)throw new Error('방이 가득 찼어요.');if(prBal()<R.base*10)throw new Error('기본 판돈의 10배('+fmt(R.base*10)+'엽전) 이상 있어야 들어갈 수 있어요.');R.mem=R.mem.concat([prMe()]);R.nick=Object.assign({},R.nick,{[prMe()]:prNick()});T.set(col+'/'+rid,R);}});
  prEnter(kind,rid);}catch(e){toast(e.message||'들어가지 못했어요.');}}
function prEnter(kind,rid){prLeaveSilently();PRV.kind=kind;PRV.rid=rid;PRV.room=null;PRV.D=null;PRV.mem={};PRV.hand=null;PRV.err='';const col=kind==='sd'?'prsd':'prrace';
 PRV.unR=db.doc(col+'/'+rid).onSnapshot(s=>{PRV.room=s.exists?s.data():null;if(!PRV.room){toast('방이 사라졌어요.');prLeave();return;}prOnRoom();},()=>{});
 if(kind==='sd'){PRV.unM={};PRV.hb=setInterval(prBeat,4000);prBeat();}
 PRV.tk=setInterval(prTick,1000);prDraw();}
function prLeaveSilently(){if(PRV.unR)PRV.unR();if(PRV.unD)PRV.unD();Object.values(PRV.unM||{}).forEach(f=>f&&f());clearInterval(PRV.hb);clearInterval(PRV.tk);PRV.unR=PRV.unD=null;PRV.unM={};PRV.rid=null;PRV.room=null;PRV.D=null;}
async function prLeave(){const R=PRV.room,rid=PRV.rid,kind=PRV.kind;prLeaveSilently();
 if(kind==='sd'&&R&&R.st==='wait'){try{await db.tx(async T=>{const s=await T.get('prsd/'+rid);if(!s.exists)return;const X=s.data();if(X.st!=='wait')return;X.mem=X.mem.filter(u=>u!==prMe());delete X.ready[prMe()];if(!X.mem.length){T.delete('prsd/'+rid);return;}if(X.host===prMe())X.host=X.mem[0];T.set('prsd/'+rid,X);});}catch(e){}}
 PRV.list=null;if(view==='pr')prDraw();}
function prOnRoom(){if(PRV.kind==='race')prRaceOn();else{prBeatSub();prSdOn();}prDraw();}
function prBeatSub(){const R=PRV.room;if(R&&PRV.rid)(R.mem||[]).forEach(u=>{if(!PRV.unM[u])PRV.unM[u]=db.doc('prsd/'+PRV.rid+'/m/'+u).onSnapshot(s=>{if(s.exists)PRV.mem[u]=s.data();},()=>{});});}
function prTick(){if(view!=='pr'){return;}if(PRV.kind==='race')prRaceTick();else prSdTick();prDraw();}
function prAfter(){if(PRV.kind==='race'&&PRV.rid)prRaceAnim();}
/* ================= 환수 경주 ================= */
function prRacePets(){const L=[];for(let no=1;no<NAMES.length&&L.length<400;no++)if(NAMES[no]&&FORMS[no]&&!isGuest(no))L.push(no);const out=[];while(out.length<5){const n=L[Math.floor(Math.random()*L.length)];if(!out.includes(n))out.push(n);}return out;}
async function prRaceMake(){const rid=uid36('r').slice(-8),R={rid,ridn:1+Math.floor(Math.random()*1e9),host:prMe(),nick:{[prMe()]:prNick()},title:prNick()+'의 경주',t:Date.now(),ts:'__ST__',st:'open',pets:prRacePets(),Bm:{},T:[0,0,0,0,0],n:0,pot:0,go:null,paid:{}};
 try{await db.batch([{p:'prrace/'+rid,set:R}]);}catch(e){return toast('경주를 열지 못했어요.');}prEnter('race',rid);}
const prBets=R=>Object.keys(R.Bm||{}).map(u=>({u,h:R.Bm[u].h,a:R.Bm[u].a}));
const prMyBet=R=>R&&R.Bm&&R.Bm[prMe()]?{u:prMe(),h:R.Bm[prMe()].h,a:R.Bm[prMe()].a}:null;
async function prRaceBet(h,a){a=Math.floor(+a);if(!(a>=PR_RACE.min&&a<=PR_RACE.maxBet))return toast(PR_RACE.min+'~'+fmt(PR_RACE.maxBet)+'엽전을 걸 수 있어요.');if(PRV.busy)return;PRV.busy=1;
 try{await db.tx(async T=>{const rs=await T.get('prrace/'+PRV.rid),ys=await T.get('yeop/'+prMe());const R=rs.data(),Y=prYnow(ys.exists?ys.data():null);
   if(R.st!=='open'||Date.now()>=R.t+PR_RACE.close)throw new Error('마감됐어요.');if(prMyBet(R))throw new Error('이미 걸었어요.');if((R.n||0)>=PR_RACE.max)throw new Error('자리가 가득 찼어요 (최대 10명).');if(Y.bal<a)throw new Error('엽전이 부족해요.');
   R.Bm=Object.assign({},R.Bm,{[prMe()]:{h,a}});R.T=R.T.map((x,i)=>i===h?x+a:x);R.n=(R.n||0)+1;R.pot+=a;R.nick=Object.assign({},R.nick,{[prMe()]:prNick()});Y.bal-=a;Y.room=PRV.rid;Y.rooms=(Y.rooms||[]).filter(x=>x!==PRV.rid).concat([PRV.rid]).slice(-20);Y.t=Date.now();
   T.set('prrace/'+PRV.rid,R);T.set('yeop/'+prMe(),Y);});SFX.play('coins');toast('걸었어요!');}catch(e){toast(e.message||'걸지 못했어요.');}finally{PRV.busy=0;}}
async function prRaceCancelBet(){if(PRV.busy)return;PRV.busy=1;try{await db.tx(async T=>{const rs=await T.get('prrace/'+PRV.rid),ys=await T.get('yeop/'+prMe());const R=rs.data(),Y=prYnow(ys.exists?ys.data():null),m=prMyBet(R);
  if(!m||R.st!=='open'||Date.now()>=R.t+PR_RACE.close)throw new Error('취소할 수 없어요.');const Bm=Object.assign({},R.Bm);delete Bm[prMe()];R.Bm=Bm;R.T=R.T.map((x,i)=>i===m.h?x-m.a:x);R.n--;R.pot-=m.a;Y.bal+=m.a;Y.room=PRV.rid;Y.rooms=(Y.rooms||[]).filter(x=>x!==PRV.rid);Y.t=Date.now();T.set('prrace/'+PRV.rid,R);T.set('yeop/'+prMe(),Y);});toast('취소하고 돌려받았어요.');}catch(e){toast(e.message||'취소하지 못했어요.');}finally{PRV.busy=0;}}
/* 마감: 아무 참가자 기기나 '출발'을 서버 시각으로 찍어요 (보안 규칙: 마감 시각 이후에만) */
async function prRaceGo(){const R=PRV.room;if(!R||R.st!=='open'||Date.now()<R.t+PR_RACE.close+500||PRV.going)return;PRV.going=1;
 try{await db.tx(async T=>{const s=await T.get('prrace/'+PRV.rid),X=s.data();if(X.st!=='open')return;X.st=prRaceCancel(prBets(X))?'cancel':'run';X.go='__ST__';T.set('prrace/'+PRV.rid,X);});
  if(R.pot>=PR_BIG)prLog('big',{game:'race',rid:PRV.rid,pot:R.pot,u:R.host,mem:prBets(R).map(x=>x.u)});}catch(e){}finally{setTimeout(()=>{PRV.going=0;},3000);}}
/* 정산: 각자 자기 몫을 받아요 (한 번만) */
async function prRaceClaim(rid0,R0){const rid=rid0||PRV.rid,R=R0||PRV.room;if(!R||PRV.claiming)return;const m=prMyBet(R);if(!m||(R.paid||{})[prMe()])return;const go=prTs(R.go);if(R.st==='run'&&(!go||Date.now()<go+PR_RACE.run))return;if(R.st!=='run'&&R.st!=='cancel')return;PRV.claiming=1;
 try{let got=0;await db.tx(async T=>{const rs=await T.get('prrace/'+rid),ys=await T.get('yeop/'+prMe());const X=rs.data(),Y=prYnow(ys.exists?ys.data():null);if((X.paid||{})[prMe()])return;
   const me=prMyBet(X);if(!me)return;if(X.st==='cancel')got=me.a;else{const win=prRaceWin(X.go,X.ridn),P=prRacePay(prBets(X),X.pot,win);got=P.pay[prMe()]||0;}
   X.paid=Object.assign({},X.paid,{[prMe()]:got});Y.bal+=got;Y.room=rid;Y.rooms=(Y.rooms||[]).filter(x=>x!==rid);Y.t=Date.now();T.set('prrace/'+rid,X);T.set('yeop/'+prMe(),Y);});
  if(got)SFX.play('coins');if(rid0){if(got)toast('지난 환수 경주에서 엽전 '+fmt(got)+'을(를) 받았어요.');return;}{const X=PRV.room,w=X&&X.st==='run'?prRaceWin(X.go,X.ridn):-1,nob=X&&!prBets(X).some(x=>x.h===w);PRV.raceMsg=R.st==='cancel'?'판이 취소돼서 '+fmt(got)+'엽전을 돌려받았어요.':nob?'아무도 1등을 못 맞혀서 '+fmt(got)+'엽전을 돌려받았어요.':got?'맞혔어요! 엽전 '+fmt(got)+'을(를) 받았어요!':'아쉽게 못 맞혔어요.';}}catch(e){}finally{PRV.claiming=0;}}
function prRaceOn(){const R=PRV.room;if(!R)return;if(R.st==='cancel'||(R.st==='run'&&prTs(R.go)&&Date.now()>=prTs(R.go)+PR_RACE.run))prRaceClaim();}
function prRaceTick(){const R=PRV.room;if(!R)return;if(R.st==='open'&&Date.now()>=R.t+PR_RACE.close+500)prRaceGo();prRaceOn();}
function prRaceH(){const R=PRV.room;if(!R)return '<p class="muted">불러오는 중…</p>';const t=Date.now(),go=prTs(R.go),run=R.st==='run'&&go,el=run?(t-go)/1000:0,win=run?prRaceWin(R.go,R.ridn):-1,fin=run&&el>=PR_RACE.run/1000,m=prMyBet(R);
 const tot=R.T||[0,0,0,0,0],odd=h=>tot[h]?(R.pot/tot[h]).toFixed(2)+'배':'-';
 let h='<div class="prrace" id="prRace"><div class="prstage">'+prImg('pr_race_bg','🏇','prbg')+prImg('pr_flag_start','🚩','prflag s')+prImg('pr_flag_goal','🏁','prflag g')+prImg(R.st==='open'&&R.t+PR_RACE.close-t<5000||run&&el<1.2?'pr_race_host_shout':'pr_race_host','🧑','prhost')+
  '<div class="prrtop"><b class="serif">'+esc(R.title||'환수 경주')+'</b><span>'+(R.st==='open'?'마감까지 <b>'+Math.max(0,Math.ceil((R.t+PR_RACE.close-t)/1000))+'초</b>':R.st==='cancel'?'판 취소 (한 명만 걸었거나 모두 같은 환수)':fin?'경주 끝!':run?'달리는 중…':'출발 준비')+'</span><span>판돈 <b>'+fmt(R.pot)+'</b>엽전 · '+(R.n||0)+'/'+PR_RACE.max+'명</span><button class="btn sm ghost" data-pr="leave">나가기</button></div>';
 [0,1,2,3,4].forEach(i=>{const y=PR_LANE[i];h+='<div class="prlane" style="top:'+y+'%">'+'<span class="prtag">'+prImg('pr_lane_tag','⭕','')+'<b>'+(i+1)+'</b></span><div class="prrunner" id="prRun'+i+'" style="left:'+(13+(run?prRacePos(PRV.track||(PRV.track=prRaceTrack(R.go,R.ridn,win)),i,el)*74:0))+'%"><img class="px" src="'+img(R.pets[i])+'" alt="">'+(run&&el<PR_RACE.run/1000?prImg('pr_dust_sheet','💨','prdust'):'')+'</div>'+(fin&&i===win?'<span class="prwin">'+prImg('pr_trophy','🏆','')+'</span>':'')+'</div>';});
 if(fin&&win>=0)h+=prImg('pr_firework','🎆','prfw');
 h+='</div><div class="prboard"><div class="prbimg">'+prImg('pr_bet_board','📋','prpbg')+'<b class="serif prbt">경주 베팅</b><div class="prbrows">'+[0,1,2,3,4].map(i=>'<div class="prbrow'+(m&&m.h===i?' me':'')+(fin&&i===win?' win':'')+'"><img class="px" src="'+img(R.pets[i])+'" alt=""><span><b>'+(i+1)+'. '+esc(NAMES[R.pets[i]]||'')+'</b><small>'+fmt(tot[i])+'엽전 · '+odd(i)+'</small></span>'+(R.st==='open'&&!m?'<button class="btn sm teal" data-pr="bet:'+i+'">걸기</button>':'')+'</div>').join('')+'</div></div><div class="prbctl">'+
  (R.st==='open'&&!m?'<div class="prbin">'+prImg('pr_coin_32','🪙','prc')+'<input id="prBetA" type="number" min="10" max="1000" value="'+Math.min(100,Math.max(10,prBal()))+'"><small>가진 엽전 '+fmt(prBal())+'</small></div>':'')+
  (m?'<div class="prbin"><small>내 베팅: '+(m.h+1)+'번에 '+fmt(m.a)+'엽전</small>'+(R.st==='open'?'<button class="btn sm ghost" data-pr="cancelbet">취소</button>':'')+'</div>':'')+(PRV.raceMsg&&(fin||R.st==='cancel')?'<div class="prmsg">'+esc(PRV.raceMsg)+'</div>':'')+'</div></div></div>';
 return h;}
const PR_LANE=[38,47.5,57.5,67.5,77.5];
function prRaceAnim(){const R=PRV.room;if(!R||R.st!=='run'||!prTs(R.go))return;const el=(Date.now()-prTs(R.go))/1000;if(el>PR_RACE.run/1000+.5)return;const win=prRaceWin(R.go,R.ridn);PRV.track=PRV.track||prRaceTrack(R.go,R.ridn,win);
 cancelAnimationFrame(PRV.raf);const step=()=>{if(!PRV.room||PRV.kind!=='race')return;const e=(Date.now()-prTs(PRV.room.go))/1000;for(let i=0;i<5;i++){const d=document.getElementById('prRun'+i);if(d)d.style.left=(13+prRacePos(PRV.track,i,e)*74)+'%';}if(e<PR_RACE.run/1000+.2)PRV.raf=requestAnimationFrame(step);};PRV.raf=requestAnimationFrame(step);}
/* ================= 섯다 ================= */
async function prSdMake(code){const base=+(document.getElementById('prBase')||{}).value||10,max=+(document.getElementById('prMax')||{}).value||4;if(prBal()<base*10)return toast('기본 판돈의 10배('+fmt(base*10)+'엽전) 이상 있어야 방을 만들 수 있어요.');
 const rid=Math.random().toString(36).slice(2,8).toUpperCase(),R={rid,title:prNick()+'의 섯다',host:prMe(),base,max,mem:[prMe()],nick:{[prMe()]:prNick()},ready:{},st:'wait',t:Date.now(),carry:0,g:null,n:0};
 try{await db.doc('prsd/'+rid).set(R);}catch(e){return toast('방을 만들지 못했어요.');}prEnter('sd',rid);}
function prBeat(){if(!PRV.rid||PRV.kind!=='sd')return;try{db.doc('prsd/'+PRV.rid+'/m/'+prMe()).set(Object.assign({uid:prMe(),on:Date.now()},PRV.myConf?{conf:PRV.myConf}:{}));}catch(e){}prBeatSub();}
const prOn=u=>u===prMe()||!!(PRV.mem[u]&&Date.now()-(PRV.mem[u].on||0)<PR_ON);
/* 판 상태 g: {n, ph:'ante'|'shuf'|'unlock'|'bet'|'keys'|'conf'|'done'|'void', seat:[uid], stake:{}, pot, high, turn, raises, acted:{}, fold:{}, ts, keys:{}, conf:{}, res:{win,redo,why}, pay:{}, paid:{}, ref:{}} */
const prG=()=>PRV.room&&PRV.room.g;
const prSeatI=u=>prG()?prG().seat.indexOf(u):-1;
/* 이 판의 내 열쇠 (이 기기에만 · 판이 끝나면 공개) */
function prMyKey(n){const k=PRV.rid+':'+n;if(!PRV.keys[k]){try{const s=sessionStorage.getItem('prk:'+k);if(s)PRV.keys[k]=JSON.parse(s);}catch(e){}}if(!PRV.keys[k]){PRV.keys[k]=prKey();try{sessionStorage.setItem('prk:'+k,JSON.stringify(PRV.keys[k]));}catch(e){}}return PRV.keys[k];}
async function prRoomTx(fn){if(PRV.busy)return;PRV.busy=1;try{await db.tx(async T=>{const s=await T.get('prsd/'+PRV.rid);if(!s.exists)throw new Error('방이 없어요.');const R=s.data();const r=await fn(R,T);if(r!==false)T.set('prsd/'+PRV.rid,R);});}catch(e){if(e&&e.message&&!/^-/.test(e.message))toast(e.message);}finally{PRV.busy=0;}}
/* 준비 · 시작 */
function prReady(){prRoomTx(R=>{if(R.st!=='wait')return false;R.ready=Object.assign({},R.ready,{[prMe()]:R.ready&&R.ready[prMe()]?0:1});});}
function prStart(){prRoomTx(R=>{if(R.st!=='wait'&&!(R.g&&['done','void'].includes(R.g.ph)))return false;const M=R.mem.filter(u=>R.ready&&R.ready[u]&&prOn(u));if(M.length<2)throw new Error('준비한 사람이 2명 이상이어야 해요.');if(R.mem.length!==M.length&&R.st==='wait')throw new Error('모두 준비해야 시작할 수 있어요.');
  R.n=(R.n||0)+1;R.st='play';const rot=R.n%M.length;const seat=M.slice(rot).concat(M.slice(0,rot));
  R.g={n:R.n,ph:'ante',seat,stake:{},pot:R.carry||0,high:R.base,turn:0,raises:0,acted:{},fold:{},ts:Date.now(),keys:{},conf:{},res:null,pay:{},paid:{},ref:{},carry0:R.carry||0,sh:0,un:0};R.carry=0;});}
/* 판돈 내기·베팅: 내 엽전과 판돈을 한 번에 */
async function prPut(x,mut){if(PRV.busy)return;PRV.busy=1;try{await db.tx(async T=>{const rs=await T.get('prsd/'+PRV.rid),ys=await T.get('yeop/'+prMe());const R=rs.data(),Y=prYnow(ys.exists?ys.data():null),g=R.g;if(!g)throw new Error('판이 없어요.');
  const amt=typeof x==='function'?x(R):x;if(amt<0)throw new Error('-');if(Y.bal<amt)throw new Error('엽전이 부족해요.');
  if(mut(R,amt)===false)throw new Error('-');if(amt>0){g.stake=Object.assign({},g.stake,{[prMe()]:(g.stake[prMe()]||0)+amt});g.pot+=amt;Y.bal-=amt;}Y.room=PRV.rid;Y.rooms=(Y.rooms||[]).filter(r=>r!==PRV.rid).concat([PRV.rid]).slice(-20);Y.t=Date.now();
  T.set('prsd/'+PRV.rid,R);T.set('yeop/'+prMe(),Y);});}catch(e){if(e&&e.message&&e.message!=='-')toast(e.message);}finally{PRV.busy=0;}}
function prAnte(){prPut(R=>R.g.ph==='ante'&&!R.g.stake[prMe()]&&R.g.seat.includes(prMe())?R.base:-1,(R)=>{const g=R.g;if(g.seat.every(u=>u===prMe()||g.stake[u])){g.ph='shuf';g.sh=0;g.ts=Date.now();}else g.ts=Date.now();});}
/* 섞기: 내 차례에 내 자물쇠를 20장 모두에 걸고 섞어요 */
async function prShufMine(){const g=prG();if(!g||g.ph!=='shuf'||g.seat[g.sh]!==prMe()||PRV.busy)return;const n=g.n,K=prMyKey(n);PRV.busy=1;
 try{await db.tx(async T=>{const rs=await T.get('prsd/'+PRV.rid),ds=await T.get('prsd/'+PRV.rid+'/d/'+n);const R=rs.data(),G=R.g;if(G.ph!=='shuf'||G.seat[G.sh]!==prMe())return;const D=ds.exists?ds.data():{n,st:[],un:[]};
   const prev=D.st.length?D.st[D.st.length-1].deck:PR_PLAIN;if(D.st.some(x=>x.u===prMe()))return;D.st=D.st.concat([{u:prMe(),deck:prShuffle(prLock(prev,K.e))}]);G.sh++;G.ts=Date.now();if(G.sh>=G.seat.length){G.ph='unlock';G.un=0;}
   T.set('prsd/'+PRV.rid+'/d/'+n,D);T.set('prsd/'+PRV.rid,R);});}catch(e){}finally{PRV.busy=0;}}
/* 나눠 주기: 위에서부터 한 사람당 2장 · 내 차례에 남의 카드에서 내 자물쇠만 풀어요 */
function prDealt(D,seat){const F=D.st[D.st.length-1].deck;const V=seat.map((u,i)=>[F[2*i],F[2*i+1]]);return V;}
async function prUnlockMine(){const g=prG();if(!g||g.ph!=='unlock'||g.seat[g.un]!==prMe()||PRV.busy)return;const n=g.n,K=prMyKey(n);PRV.busy=1;
 try{await db.tx(async T=>{const rs=await T.get('prsd/'+PRV.rid),ds=await T.get('prsd/'+PRV.rid+'/d/'+n);const R=rs.data(),G=R.g,D=ds.data();if(G.ph!=='unlock'||G.seat[G.un]!==prMe())return;
   const cur=D.un.length?D.un[D.un.length-1].v:prDealt(D,G.seat).flat();const me=G.seat.indexOf(prMe());const nx=cur.map((h,i)=>Math.floor(i/2)===me?h:prUnlock([h],K.d)[0]);
   D.un=D.un.concat([{u:prMe(),v:nx}]);G.un++;G.ts=Date.now();if(G.un>=G.seat.length){G.ph='bet';G.turn=0;G.high=R.base;G.raises=0;G.acted={};}
   T.set('prsd/'+PRV.rid+'/d/'+n,D);T.set('prsd/'+PRV.rid,R);});}catch(e){}finally{PRV.busy=0;}}
/* 내 패 보기: 다른 사람이 다 풀어 준 내 2장을 내 열쇠로 */
function prMyHand(){const g=prG(),D=PRV.D;if(!g||!D||!D.un||D.un.length<g.seat.length)return null;const i=g.seat.indexOf(prMe());if(i<0)return null;const V=D.un[D.un.length-1].v,K=prMyKey(g.n);const c=prUnlock([V[2*i],V[2*i+1]],K.d).map(prCardOf);return c.some(x=>x<0)?null:c;}
/* 베팅: 콜 · 하프(판돈 절반 더) · 따당(앞 사람의 두 배) · 다이 · 한 바퀴 올리기 최대 2번 */
function prBetAmt(R,a){const g=R.g,my=g.stake[prMe()]||0;if(a==='call')return Math.max(0,g.high-my);if(a==='half')return Math.max(0,g.high+Math.floor(g.pot/2)-my);if(a==='dd')return Math.max(0,g.high*2-my);return 0;}
function prBet(a){const g=prG();if(!g||g.ph!=='bet'||g.seat[g.turn]!==prMe())return;
 prPut(R=>{const G=R.g;if(G.ph!=='bet'||G.seat[G.turn]!==prMe())return -1;if((a==='half'||a==='dd')&&G.raises>=2)return -1;return prBetAmt(R,a);},(R,amt)=>{const G=R.g;
  if(a==='die')G.fold=Object.assign({},G.fold,{[prMe()]:1});else{const ns=(G.stake[prMe()]||0)+amt;if(a==='half'||a==='dd'){G.raises++;G.acted={};}if(ns>G.high)G.high=ns;}
  G.acted=Object.assign({},G.acted,{[prMe()]:1});G.log=(G.log||[]).concat([prMe()+':'+a]).slice(-12);prNextTurn(R);});}
function prNextTurn(R){const G=R.g,live=G.seat.filter(u=>!G.fold[u]);G.ts=Date.now();
 if(live.length<=1){G.ph='done';G.res={win:live,redo:false,why:'다이'};prPayMap(R);return;}
 const allDone=live.every(u=>G.acted[u]&&(G.stake[u]||0)>=G.high);if(allDone){G.ph='keys';return;}
 for(let k=1;k<=G.seat.length;k++){const i=(G.turn+k)%G.seat.length;if(!G.fold[G.seat[i]]){G.turn=i;return;}}}
/* 결과 → 받을 몫 (비기면 나누고, 나누고 남는 엽전은 다음 판으로) */
function prPayMap(R){const G=R.g,W=G.res.win;G.pay={};if(G.res.redo||!W.length){R.carry=(R.carry||0)+G.pot;return;}const each=Math.floor(G.pot/W.length);W.forEach(u=>{G.pay[u]=each;});R.carry=(R.carry||0)+(G.pot-each*W.length);}
/* 열쇠 공개 → 각자 검증 · 판정 → '확인' */
function prKeysMine(){const g=prG();if(!g||g.ph!=='keys'||(g.keys||{})[prMe()])return;const K=prMyKey(g.n);prRoomTx(R=>{const G=R.g;if(G.ph!=='keys'||G.keys[prMe()])return false;G.keys=Object.assign({},G.keys,{[prMe()]:K});G.ts=Date.now();if(G.seat.every(u=>G.keys[u]))G.ph='conf';});}
function prResult(){const g=prG(),D=PRV.D;if(!g||!D||!g.seat.every(u=>g.keys[u]))return null;const err=prVerify(D.st,g.keys);if(err)return{err};
 let V=prDealt(D,g.seat).flat();g.seat.forEach(u=>{V=prUnlock(V,g.keys[u].d);});const ids=V.map(prCardOf),H={};g.seat.forEach((u,i)=>{if(!g.fold[u])H[u]=[ids[2*i],ids[2*i+1]];});const all={};g.seat.forEach((u,i)=>{all[u]=[ids[2*i],ids[2*i+1]];});
 const J=prJudge(H);return{win:J.win.slice().sort(),redo:J.redo,why:J.why,best:J.best,all};}
const prResKey=r=>r.err?'ERR':(r.redo?'redo':'win:'+r.win.join(','));
async function prConfMine(){const g=prG();if(!g||g.ph!=='conf'||(g.conf||{})[prMe()]||PRV.confing)return;const r=prResult();if(!r)return;const k=prResKey(r);PRV.confing=1;
 /* 내 확인 값은 나만 쓸 수 있는 m 문서에 먼저 (보안 규칙이 승자 확정 때 모두 대조) */
 PRV.myConf={n:g.n,win:r.err?['ERR']:r.win,redo:!!r.redo};try{await db.doc('prsd/'+PRV.rid+'/m/'+prMe()).set({uid:prMe(),on:Date.now(),conf:PRV.myConf});}catch(e){}PRV.confing=0;
 prRoomTx(R=>{const G=R.g;if(G.ph!=='conf'||G.conf[prMe()])return false;G.conf=Object.assign({},G.conf,{[prMe()]:k});G.ts=Date.now();
  if(G.seat.every(u=>G.conf[u])){const ks=new Set(G.seat.map(u=>G.conf[u]));if(ks.size!==1||k==='ERR'){G.ph='void';G.why='확인 내용이 서로 달라요';prVoid(R,null);prLog('mismatch',{game:'sd',rid:PRV.rid,u:G.seat.join(','),n:G.n});}else{G.ph='done';G.res={win:r.win,redo:r.redo,why:r.why};prPayMap(R);}}});}
/* 판 무효: 각자 건 만큼 돌려받기 · 끊긴 사람은 기본 판돈만 잃어요(나머지 사람에게 나눠요) */
function prVoid(R,bad){const G=R.g;G.ref={};const others=G.seat.filter(u=>u!==bad);G.seat.forEach(u=>{G.ref[u]=G.stake[u]||0;});if(bad&&G.ref[bad]){const lose=Math.min(R.base,G.ref[bad]);G.ref[bad]-=lose;const each=Math.floor(lose/Math.max(1,others.length));others.forEach(u=>{G.ref[u]+=each;});R.carry=(R.carry||0)+(lose-each*others.length);}
 R.carry=(R.carry||0)+(G.carry0||0);G.pay={};}
/* 받기: 판돈(승자) 또는 돌려받기(무효) · 한 판에 한 번 */
async function prClaim(rid0){const rid=rid0||PRV.rid,g=rid0?null:prG();if(!rid0&&(!g||(g.paid||{})[prMe()]!=null))return;const amt=g?(g.ph==='done'?((g.pay||{})[prMe()]||0):g.ph==='void'?((g.ref||{})[prMe()]||0):null):0;if(amt==null)return;if(PRV.claiming)return;PRV.claiming=1;
 try{await db.tx(async T=>{const rs=await T.get('prsd/'+rid),ys=await T.get('yeop/'+prMe());if(!rs.exists)return;const R=rs.data(),G=R.g,Y=prYnow(ys.exists?ys.data():null);if(!G||!G.seat.includes(prMe())||G.paid[prMe()]!=null)return;const a=G.ph==='done'?(G.pay[prMe()]||0):G.ph==='void'?(G.ref[prMe()]||0):null;if(a==null)return;
   G.paid=Object.assign({},G.paid,{[prMe()]:a});Y.bal+=a;Y.room=rid;Y.rooms=(Y.rooms||[]).filter(r=>r!==rid);Y.t=Date.now();if(G.seat.every(u=>G.paid[u]!=null)){R.st='wait';R.ready={};}
   T.set('prsd/'+rid,R);T.set('yeop/'+prMe(),Y);});if(amt>0)SFX.play('coins');if(g&&g.ph==='done'&&g.pot>=PR_BIG&&g.res&&g.res.win[0]===prMe())prLog('big',{game:'sd',rid:PRV.rid,pot:g.pot,u:prMe(),mem:g.seat});}catch(e){}finally{PRV.claiming=0;}}
/* 시간 지킴이: 차례 20초 → 자동 다이 · 섞기·풀기·열쇠 30초 → 판 무효 · 확인 5분 → 돌려받기 */
function prSdTick(){const R=PRV.room,g=R&&R.g;if(!g)return;const t=Date.now();
 if(g.ph==='ante'&&!g.stake[prMe()]&&g.seat.includes(prMe()))prAnte();
 if(g.ph==='shuf'&&g.seat[g.sh]===prMe())prShufMine();
 if(g.ph==='unlock'&&g.seat[g.un]===prMe())prUnlockMine();
 if(g.ph==='keys'&&!g.keys[prMe()])prKeysMine();
 if(g.ph==='conf'&&!g.conf[prMe()])prConfMine();
 if((g.ph==='done'||g.ph==='void')&&(g.paid||{})[prMe()]==null&&g.seat.includes(prMe()))prClaim();
 /* 기다리는 사람 처리는 가장 앞자리의 접속 중인 사람이 */
 const boss=g.seat.find(u=>prOn(u)&&!(g.ph==='bet'&&g.fold[u]))||g.seat.find(prOn);if(boss!==prMe())return;
 if(g.ph==='bet'&&t-g.ts>PR_TURN){const u=g.seat[g.turn];prRoomTx(X=>{const G=X.g;if(G.ph!=='bet'||G.seat[G.turn]!==u||Date.now()-G.ts<=PR_TURN)return false;G.fold=Object.assign({},G.fold,{[u]:1});G.acted=Object.assign({},G.acted,{[u]:1});G.log=(G.log||[]).concat([u+':auto']).slice(-12);prNextTurn(X);});}
 if(['ante','shuf','unlock','keys'].includes(g.ph)&&t-g.ts>PR_HANG){const who=g.ph==='ante'?g.seat.find(u=>!g.stake[u]):g.ph==='shuf'?g.seat[g.sh]:g.ph==='unlock'?g.seat[g.un]:g.seat.find(u=>!g.keys[u]);
  prRoomTx(X=>{const G=X.g;if(G.ph!==g.ph||Date.now()-G.ts<=PR_HANG)return false;G.ph='void';G.why=(X.nick[who]||'?')+'님이 응답하지 않아 판이 무효가 됐어요';prVoid(X,who);});prLog('hang',{game:'sd',rid:PRV.rid,u:who,ph:g.ph});}
 if(g.ph==='conf'&&t-g.ts>PR_CONF){const who=g.seat.filter(u=>!g.conf[u]);prRoomTx(X=>{const G=X.g;if(G.ph!=='conf'||Date.now()-G.ts<=PR_CONF)return false;G.ph='void';G.why='확인을 누르지 않은 사람이 있어 판돈을 돌려줬어요';prVoid(X,null);});who.forEach(u=>prLog('hang',{game:'sd',rid:PRV.rid,u,ph:'conf'}));}}
function prSdOn(){const R=PRV.room,g=R&&R.g;if(g&&(!PRV.D||PRV.D.n!==g.n)){if(PRV.unD)PRV.unD();PRV.D=null;PRV.unD=db.doc('prsd/'+PRV.rid+'/d/'+g.n).onSnapshot(s=>{PRV.D=s.exists?s.data():null;prSdTick();prDraw();},()=>{});}prSdTick();}
/* 섯다 화면 */
const PR_SEATPOS=[[50,86,'b'],[15,60,'l'],[50,33,'t'],[85,60,'r']];
function prSdH(){const R=PRV.room;if(!R)return '<p class="muted">불러오는 중…</p>';const g=R.g,me=prMe(),t=Date.now();
 const order=g?g.seat:R.mem,mi=Math.max(0,order.indexOf(me)),rot=u=>((order.indexOf(u)-mi)%order.length+order.length)%order.length,pos=u=>{const n=order.length,k=rot(u);return PR_SEATPOS[n===2?[0,2][k]:n===3?[0,1,3][k]:k];};
 const hand=g&&['bet','keys','conf','done','void'].includes(g.ph)?prMyHand():null,res=g&&(g.ph==='conf'||g.ph==='done')?prResult():null;
 const dealerF=!g?'pr_dealer_idle':g.ph==='shuf'?'pr_dealer_shuffle':g.ph==='unlock'?'pr_dealer_deal':'pr_dealer_idle';
 const line=!g?'"자리에 앉으시오. 모두 준비하면 시작하겠소."':g.ph==='ante'?'"판돈 '+R.base+'엽전씩 걸어 주시오."':g.ph==='shuf'?'"패를 섞겠소." · '+esc(R.nick[g.seat[g.sh]]||'')+'님을 기다리는 중':g.ph==='unlock'?'"한 장씩 돌리겠소." · '+esc(R.nick[g.seat[g.un]]||'')+'님을 기다리는 중':g.ph==='bet'?'"패를 보시오." · '+esc(R.nick[g.seat[g.turn]]||'')+'님 차례':g.ph==='keys'||g.ph==='conf'?'"패를 펼치시오!"':g.ph==='void'?esc(g.why||'판이 무효가 됐어요'):g.res&&g.res.redo?'"'+esc(g.res.why||'')+'! 판을 다시 하겠소."':'"'+esc((g.res&&g.res.win||[]).map(u=>R.nick[u]).join(', '))+'님이 가져가시오!"';
 let h='<div class="prsd">'+prImg('pr_sd_bg','🎴','prbg')+(PR_BG_DEALER?'':prImg(dealerF,'🧙','prdealer'))+'<div class="prline">'+line+'</div>'+
  '<div class="prrtop"><b class="serif">'+esc(R.title)+'</b><span>방 코드 <b>'+esc(R.rid)+'</b> · 판돈 '+R.base+' · '+(R.mem||[]).length+'/'+R.max+'명</span><span>'+prImg('pr_coin_32','🪙','prc')+' 내 엽전 <b>'+fmt(prBal())+'</b></span><button class="prhbtn" data-pr="hands">'+prImg('pr_hands_btn','📜','')+'</button><button class="btn sm ghost" data-pr="leave" '+(R.st==='play'&&g&&g.seat.includes(me)&&!['done','void'].includes(g.ph)?'disabled title="판이 끝나면 나갈 수 있어요"':'')+'>나가기</button></div>';
 /* 판 가운데: 판돈 · 카드 */
 h+='<div class="prpot">'+prImg('pr_coin_pile','💰','prpile')+'<b>'+fmt(g?g.pot:R.carry||0)+'</b>엽전'+(R.carry&&(!g||g.ph==='done'||g.ph==='void')?'<small>다음 판으로 '+fmt(R.carry)+'</small>':'')+'</div>';
 order.forEach(u=>{const [x,y]=pos(u),turn=g&&g.ph==='bet'&&g.seat[g.turn]===u,fd=g&&g.fold[u],st=g?(g.stake[u]||0):0,on=prOn(u),cards=res&&res.all?res.all[u]:null,hv=cards&&res.best&&res.best[u];
  h+='<div class="prseat s'+pos(u)[2]+(turn?' turn':'')+(fd?' fold':'')+(u===me?' me':'')+'" style="left:'+x+'%;top:'+y+'%">'+prImg(turn?'pr_seat_turn':'pr_seat','🪑','prseatbg')+'<b>'+esc(R.nick[u]||'?')+(u===R.host?' 👑':'')+'</b><small>'+(on?'':'(연결 끊김) ')+(g?'건 엽전 '+fmt(st)+(fd?' · 다이':''):R.ready&&R.ready[u]?'준비!':'대기')+'</small>'+
   (turn?'<span class="prtimer">'+prImg('pr_timer','⏳','')+'<i style="--p:'+Math.max(0,Math.min(1,1-(t-g.ts)/PR_TURN))+'"></i></span>':'')+
   '<div class="prcards">'+(u===me&&hand?hand.map(c=>prImg(prCardImg(c),'🎴','prcard')).join(''):cards?cards.map(c=>prImg(prCardImg(c),'🎴','prcard'+(res.win.includes(u)?' win':''))).join(''):g&&['bet','keys','conf'].includes(g.ph)?prImg('pr_hback','🂠','prcard')+prImg('pr_hback','🂠','prcard'):'')+(cards&&res.win.includes(u)?prImg('pr_card_glow','','prglow'):'')+'</div>'+(hv?prStamp(hv.r,hv.n):u===me&&hand?prStamp(prHand(hand[0],hand[1]).r,prHand(hand[0],hand[1]).n):'')+'</div>';});
 /* 버튼 */
 if(!g||g.ph==='done'||g.ph==='void'){const rd=R.ready&&R.ready[me];h+='<div class="prbtns">'+(R.st==='wait'?'<button class="btn teal" data-pr="ready">'+(rd?'준비 취소':'준비')+'</button>'+(R.host===me?'<button class="btn" data-pr="start">시작</button>':''):'<small class="muted">판 정산 중…</small>')+'</div>';}
 else if(g.ph==='bet'&&g.seat[g.turn]===me&&!g.fold[me]){const can=a=>prBal()>=prBetAmt(R,a)&&(a!=='half'&&a!=='dd'||g.raises<2);
  h+='<div class="prbtns">'+[['call','콜','pr_bet_call'],['half','하프','pr_bet_half'],['dd','따당','pr_bet_double'],['die','다이','pr_bet_die']].map(([a,n,im])=>'<button class="prbet" data-pr="bet:'+a+'" '+(can(a)?'':'disabled')+'>'+prImg(im,'','prbetbg')+'<b>'+n+'</b><small>'+(a==='die'?'포기':'+'+fmt(prBetAmt(R,a)))+'</small></button>').join('')+'</div>';}
 if(g&&g.log&&g.log.length)h+='<div class="prlog">'+g.log.slice(-4).map(x=>{const [u,a]=x.split(':');return esc(R.nick[u]||'?')+' '+({call:'콜',half:'하프',dd:'따당',die:'다이',auto:'시간 초과 · 다이'}[a]||a);}).join(' · ')+'</div>';
 if(res&&res.err)h+='<div class="prmsg warn">'+esc(res.err)+'</div>';
 return h+'</div>';}
/* ----- 클릭 ----- */
function prClick(ds){const a=ds.pr;if(!a)return false;const [k,v]=a.split(':');
 if(k==='ex'){prExModal();return true;}
 if(k==='buy'){prExchange('buy',(document.getElementById('prBuyN')||{}).value).then(()=>prExModal());return true;}
 if(k==='sell'){prExchange('sell',(document.getElementById('prSellN')||{}).value).then(()=>prExModal());return true;}
 if(k==='hands'){prHandsModal();return true;}
 if(k==='tab'){PRV.tab=PRV.tab===v?'lobby':v;PRV.list=null;prDraw();return true;}
 if(k==='ref'){PRV.list=null;prDraw();return true;}
 if(k==='mk'){if(PRV.tab==='race')prRaceMake();else prSdMake();return true;}
 if(k==='code'){const c=String((document.getElementById('prCode')||{}).value||'').trim().toUpperCase();if(c){PRV.tab='sd';prJoin(c);}return true;}
 if(k==='join'){if(PRV.tab==='race')prEnter('race',v);else prJoin(v);return true;}
 if(k==='leave'){prLeave();return true;}
 if(k==='bet'&&PRV.kind==='race'){prRaceBet(+v,(document.getElementById('prBetA')||{}).value);return true;}
 if(k==='cancelbet'){prRaceCancelBet();return true;}
 if(k==='ready'){prReady();return true;}
 if(k==='start'){prStart();return true;}
 if(k==='bet'){prBet(v);return true;}
 return false;}
/* 운영자: 풍류각 로그 · 열기/닫기 */
async function prAdmLoad(){try{const q=await db.collection('prlog').orderBy('t','desc').limit(200).get();PRV.adm=q.docs.map(d=>d.data());}catch(e){PRV.adm=[];}if(MODE==='admin')render();}
function prAdmH(){if(!PRV.adm)prAdmLoad();const L=PRV.adm||[],pair={};L.filter(x=>x.mem&&x.mem.length===2).forEach(x=>{const k=x.mem.slice().sort().join('~');pair[k]=(pair[k]||0)+1;});
 const KN={big:'큰 판(1,000엽전 이상)',hang:'버티기·끊기기',mismatch:'확인 내용 다름',quit:'이탈'};
 return '<div class="card adm"><h2>선계 풍류각</h2>'+admOpenRow('pr',prCfg().open)+'<p class="muted">유저 이용 막기: 계정 문서에 prBan=true · 하루 벌점 '+PR_OFF_MAX+'번 넘으면 그날 자동 입장 불가</p>'+
  (Object.keys(pair).filter(k=>pair[k]>=3).length?'<p class="warn">같은 두 사람이 자주 만나요: '+Object.keys(pair).filter(k=>pair[k]>=3).map(k=>esc(k)+' ×'+pair[k]).join(' · ')+'</p>':'')+
  '<table class="admtbl"><tr><th>시각</th><th>종류</th><th>게임</th><th>유저</th><th>판돈</th></tr>'+L.map(x=>'<tr><td>'+new Date(x.t).toLocaleString('ko-KR')+'</td><td>'+(KN[x.kind]||esc(x.kind))+'</td><td>'+esc(x.game||'')+'</td><td>'+esc(x.u||'')+(x.mem?' ('+esc(x.mem.join(','))+')':'')+'</td><td>'+(x.pot?fmt(x.pot):'')+'</td></tr>').join('')+'</table><button class="btn soft sm" data-x="prlog">새로고침</button></div>';}
if(/[?&](test|mock)/.test(location.search))window.__PR={PRV,PR_RACE,prExchange,prRaceMake,prRaceBet,prRaceGo,prRaceClaim,prSdMake,prJoin,prEnter,prReady,prStart,prBet,prAnte,prMyHand,prResult,prLeave,prDraw,prYnow,prDn,prVoid,prPayMap,prSdTick,prMyKey,prAdmH};
/* 운영자 메뉴: 콘텐츠 → 선계 풍류각 · 선계주막 */
try{const g=ADM_GROUPS.find(x=>x[0]==='cont');g[3].push(['prcfg','선계 풍류각'],['jmcfg','선계주막']);}catch(e){}
if(typeof AD!=='undefined'){AD.prlog=()=>{PRV.adm=null;prAdmLoad();};AD.jmfind=async()=>{const id=String((document.getElementById('jmFindId')||{}).value||'').trim();if(!id)return;try{const q=await db.collection('accounts').where('id','==',id).get();PRV.jmU=q.docs.map(d=>d.data())[0]||null;if(!PRV.jmU)toast('없는 아이디예요.');}catch(e){toast('찾지 못했어요.');}render();};
 AD.jmreset=async()=>{const U=PRV.jmU;if(!U||!U.jm)return;if(!confirm('「'+U.jm.name+'」 주막 이름을 초기화할까요? (유저가 다음에 주막을 열 때 새로 지어요)'))return;try{const d=await db.doc('accounts/'+U.uid).get();const a=d.data();a.jm=a.jm||{};const old=a.jm.name;a.jm.name='';a.jm.nameAt=0;a.rev=(a.rev||0)+1;await db.doc('accounts/'+U.uid).set(a);await db.doc('jmreset/'+U.uid).set({uid:U.uid,t:Date.now(),by:acc.id});await db.collection('adminlogs').add({t:Date.now(),by:acc.id,kind:'jm_name_reset',target:U.id,old});PRV.jmU=a;toast('초기화했어요.');}catch(e){toast('실패: '+(e&&e.message||e));}render();};}
function jmAdmH(){const U=PRV.jmU;return '<div class="card adm"><h2>선계주막</h2><p class="muted">부적절한 주막 이름 초기화 · 경영 점수가 맞지 않으면 「변경 기록」에 jm_invalid 로 남아요</p><div class="row"><input id="jmFindId" type="text" placeholder="유저 아이디"><button class="btn sm" data-x="jmfind">찾기</button></div>'+(U?'<p>'+esc(U.nick||U.id)+' · 주막 이름: <b>'+esc((U.jm&&U.jm.name)||'(없음)')+'</b> · 명성 '+((U.jm&&U.jm.rep)||0)+'</p>'+(U.jm&&U.jm.name?'<button class="btn sm red" data-x="jmreset">이름 초기화</button>':''):'')+'</div>';}
