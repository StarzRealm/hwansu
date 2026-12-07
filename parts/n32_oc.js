/* ================= 원카드 — 로비 · 실시간 방 · 화면 ================= */
// 방: ocroom/{rid} (방장 기기가 판을 진행) · 멤버: ocroom/{rid}/m/{uid} (접속·준비·내 행동)
const OCV={rid:null,room:null,mem:{},subs:{},unRoom:null,hb:0,tk:0,list:null,listT:0,n:0,on:0,pick:null,sel:null,last:'',lastSeq:-1,busy:0,rules:0};
const OC_ON=12000;
function ocDef(){return {open:0,betMax:1000};}
function ocCfg(){const c=Object.assign(ocDef(),(cfg&&cfg.oc)||{});c.betMax=Math.max(10,Math.floor(+c.betMax||1000));return c;}
function ocOpen(){return !!(ocCfg().open||(typeof TEST!=='undefined'&&TEST));}
const ocMe=()=>acc.uid;
const ocImg=c=>'i/oc/'+(c==='jb'?'oc_joker_b':c==='jc'?'oc_joker_c':'oc_'+c.replace('-','_'))+'.webp';
const ocIsBot=u=>String(u).startsWith('bot:');
function ocNick(u){const R=OCV.room;return (R&&R.nick&&R.nick[u])||(ocIsBot(u)?'연습 봇':'?');}
function ocOnline(u){if(ocIsBot(u))return false;const m=OCV.mem[u];return !!(m&&Date.now()-(m.on||0)<OC_ON);}
function ocHost(){const R=OCV.room;if(!R)return null;return (R.mem||[]).find(u=>u===ocMe()||ocOnline(u))||null;}
const ocIsHost=()=>ocHost()===ocMe();
/* ---------- 로비 ---------- */
async function ocLoadList(force){if(!db||(OCV.list&&!force&&Date.now()-OCV.listT<8000))return;OCV.listT=Date.now();
 try{const q=await db.collection('ocroom').where('st','==','wait').get();const t=Date.now();OCV.list=q.docs.map(d=>d.data()).filter(r=>r&&t-(r.t||0)<10*60000&&(r.mem||[]).length<r.max).sort((a,b)=>b.t-a.t);}catch(e){OCV.list=[];}
 if(view==='oc'&&!OCV.rid)render();}
function vOc(){if(!ocOpen())return krClosed('원카드');if(!OCV.list)ocLoadList();const C=ocCfg(),L=OCV.list||[];
 return '<section class="card oclob"><div class="ochero"><img class="px" src="i/oc/oc_lobby3.webp" alt=""><h2 class="serif">사신 원카드</h2></div>'+
 '<div class="ocbar"><button class="btn teal" data-oc="mk">방 만들기</button><button class="btn" data-oc="quick">빠른 입장</button><button class="btn soft" data-oc="ref">새로고침</button><button class="btn soft" data-oc="rules">'+(OCV.rules?'규칙 닫기':'규칙 보기')+'</button></div>'+
 (OCV.rules?ocRulesH():'')+
 '<h3 class="krh3 serif">기다리는 방 <small>2~4명 · 친선전은 보상 없음 · 내기전은 판돈을 걸어요 (최대 '+fmt(C.betMax)+'코인)</small></h3>'+
 (!OCV.list?'<p class="muted">불러오는 중…</p>':L.length?'<div class="ocrooms">'+L.map(r=>'<button class="ocroom" data-oc="join" data-rid="'+esc(r.rid)+'"><span class="ocrt">'+esc(r.title||'원카드 한 판')+(r.pw?' <small class="ocpw">비밀방</small>':'')+'</span><i class="ocbet '+(r.bet?'ocb':'ocf')+'">'+(r.bet?fmt(r.bet)+'코인':'친선전')+'</i><em>'+(r.mem||[]).length+' / '+r.max+'명 <small>· 방장 '+esc((r.nick||{})[r.host]||'?')+'</small></em></button>').join('')+'</div>':'<p class="muted">기다리는 방이 없어요. 새 방을 만들어 보세요!</p>')+
 '</section>';}
function ocRulesH(){return '<div class="ocrules"><b>기본</b> 바닥 카드와 같은 무늬나 같은 숫자를 내요. 낼 게 없으면 1장 먹어요. 손패를 먼저 다 털면 1등!<br>'+
 '<b>무늬</b> 청룡·현무는 흑, 주작·백호는 적 · 처음 7장 (4인전은 5장)<br>'+
 '<b>공격</b> 2 = 2장 · A = 3장 · 청룡 A = 5장 · 흑백 조커(혼돈) = 5장 · 컬러 조커(도철) = 10장. 같거나 더 센 공격 카드로 받아치면 장수가 쌓여요. 받아칠 게 없으면 다 먹어요.<br>'+
 '<b>조커</b> 흑백 조커는 흑 무늬 위에, 컬러 조커는 적 무늬 위에 낼 수 있어요. 조커 다음에는 아무 카드나 낼 수 있어요.<br>'+
 '<b>특수</b> J 건너뛰기 · Q 방향 바꾸기 (2인전은 한 번 더) · K 한 번 더 · 7 무늬 바꾸기<br>'+
 '<b>원카드</b> 1장 남으면 3초 안에 원카드 버튼! 다른 사람이 먼저 누르면 1장 먹어요.<br>'+
 '<b>파산</b> 손패가 20장이 되면 탈락 · 한 턴 15초, 시간이 지나면 자동으로 먹어요<br>'+
 '<b>판돈</b> 2·3인전은 1등이 전부, 4인전은 1등 70% · 2등 30% · 게임 중에 나가면 판돈을 잃고 봇이 대신 둬요</div>';}
function ocMkPanel(){const C=ocCfg();const L=document.getElementById('layer');
 L.innerHTML='<div class="overlay"><div class="modal ocmk"><b class="serif">방 만들기</b><label class="f">방 이름<input id="ocT" maxlength="20" placeholder="원카드 한 판"></label>'+
 '<div class="ocopt"><span>인원</span>'+[2,3,4].map(n=>'<label><input type="radio" name="ocN" value="'+n+'"'+(n===4?' checked':'')+'>'+n+'명</label>').join('')+'</div>'+
 '<div class="ocopt"><span>모드</span><label><input type="radio" name="ocM" value="f" checked>친선전</label><label><input type="radio" name="ocM" value="b">내기전</label></div>'+
 '<label class="f">판돈 (내기전 · 10~'+fmt(C.betMax)+'코인)<input id="ocB" type="number" min="10" max="'+C.betMax+'" value="100"></label>'+
 '<label class="f">비밀번호 (선택 · 숫자 4자리)<input id="ocP" inputmode="numeric" maxlength="4" placeholder="없으면 공개방"></label>'+
 '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn teal" data-oc="mkgo">만들기</button><button class="btn ghost" data-oc="close">취소</button></div></div></div>';}
async function ocCreate(){const v=id=>document.getElementById(id),n=+(document.querySelector('input[name=ocN]:checked')||{}).value||4,bm=(document.querySelector('input[name=ocM]:checked')||{}).value==='b',C=ocCfg();
 let bet=bm?Math.floor(+v('ocB').value||0):0;if(bm&&(bet<10||bet>C.betMax))return toast('판돈은 10~'+fmt(C.betMax)+'코인이에요.');if(bet&&acc.coins<bet)return toast('환수코인이 판돈보다 적어요.');
 const pw=String(v('ocP').value||'').trim();if(pw&&!/^\d{4}$/.test(pw))return toast('비밀번호는 숫자 4자리로 해 주세요.');
 const rid='r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),me=ocMe();
 const R={rid,title:String(v('ocT').value||'').trim().slice(0,20)||'원카드 한 판',max:n,bet,pw,host:me,mem:[me],nick:{[me]:acc.nick||acc.id},show:{[me]:(showSnap()||{}).no||null},st:'wait',t:Date.now(),gid:''};
 try{await db.doc('ocroom/'+rid).set(R);}catch(e){return toast('방을 만들지 못했어요.');}closeLayer();await ocEnter(rid);}
async function ocJoin(rid,pw0){let d;try{d=await db.doc('ocroom/'+rid).get();}catch(e){}if(!d||!d.exists){toast('없어진 방이에요.');return ocLoadList(1);}
 const R=d.data(),me=ocMe();if((R.mem||[]).includes(me))return ocEnter(rid);
 if(R.st!=='wait')return toast('이미 게임이 시작된 방이에요.');if((R.mem||[]).length>=R.max)return toast('방이 꽉 찼어요.');
 if(R.bet&&acc.coins<R.bet)return toast('판돈 '+fmt(R.bet)+'코인이 필요해요.');
 if(R.pw&&pw0!==R.pw){const p=prompt('비밀번호 4자리');if(p==null)return;if(String(p).trim()!==R.pw)return toast('비밀번호가 달라요.');}
 const mem=(R.mem||[]).concat([me]),nick=Object.assign({},R.nick,{[me]:acc.nick||acc.id}),show=Object.assign({},R.show,{[me]:(showSnap()||{}).no||null});
 try{await db.doc('ocroom/'+rid).update({mem,nick,show,t:Date.now()});}catch(e){return toast('들어가지 못했어요.');}await ocEnter(rid);}
async function ocQuick(){await ocLoadList(1);const r=(OCV.list||[]).find(r=>!r.pw&&(!r.bet||acc.coins>=r.bet));if(!r)return toast('들어갈 수 있는 방이 없어요. 방을 만들어 보세요!');ocJoin(r.rid);}
/* ---------- 방 접속 ---------- */
async function ocEnter(rid){ocLeaveSubs();OCV.rid=rid;OCV.room=null;OCV.mem={};OCV.lastSeq=-1;OCV.sel=null;OCV.pick=null;
 const me=ocMe(),md=db.doc('ocroom/'+rid+'/m/'+me);let cur=null;try{const s=await md.get();cur=s.exists?s.data():null;}catch(e){}
 OCV.n=Math.max((cur&&cur.a&&cur.a.n)||0,(cur&&cur.one&&cur.one.n)||0);
 await md.set(Object.assign({uid:me,nick:acc.nick||acc.id,rdy:0},cur||{},{on:Date.now()})).catch(()=>{});
 OCV.unRoom=db.doc('ocroom/'+rid).onSnapshot(s=>{if(!s.exists){if(OCV.rid===rid){toast('방이 닫혔어요.');ocExit(1);}return;}OCV.room=s.data();ocSyncSubs();ocOnRoom();},()=>{});
 OCV.hb=setInterval(()=>{if(!OCV.rid)return;db.doc('ocroom/'+OCV.rid+'/m/'+me).update({on:Date.now()}).catch(()=>{});const R=OCV.room;if(R&&R.st==='wait'&&ocIsHost()&&Date.now()-(R.t||0)>20000)db.doc('ocroom/'+OCV.rid).update({t:Date.now()}).catch(()=>{});},4000);
 OCV.tk=setInterval(ocTick,300);ocDraw();}
function ocSyncSubs(){const R=OCV.room;if(!R)return;const want=new Set((R.mem||[]).concat((R.g&&R.g.order)||[]).filter(u=>!ocIsBot(u)));
 for(const u of want)if(!OCV.subs[u])OCV.subs[u]=db.doc('ocroom/'+OCV.rid+'/m/'+u).onSnapshot(s=>{if(s.exists)OCV.mem[u]=s.data();else delete OCV.mem[u];if(ocIsHost())ocHostStep();ocDraw();},()=>{});
 for(const u in OCV.subs)if(!want.has(u)){try{OCV.subs[u]();}catch(e){}delete OCV.subs[u];delete OCV.mem[u];}}
function ocLeaveSubs(){if(OCV.unRoom){try{OCV.unRoom();}catch(e){}OCV.unRoom=null;}for(const u in OCV.subs){try{OCV.subs[u]();}catch(e){}}OCV.subs={};clearInterval(OCV.hb);clearInterval(OCV.tk);OCV.hb=OCV.tk=0;}
async function ocExit(gone){const rid=OCV.rid,R=OCV.room,me=ocMe();ocLeaveSubs();OCV.rid=null;OCV.room=null;const w=document.getElementById('ocw');if(w)w.remove();OCV.html='';document.body.classList.remove('ocon');
 if(!gone&&rid&&R){const mem=(R.mem||[]).filter(u=>u!==me);const humans=mem.filter(u=>!ocIsBot(u));
  try{if(!humans.length&&R.st!=='play')await db.doc('ocroom/'+rid).delete();else await db.doc('ocroom/'+rid).update({mem,t:Date.now()});}catch(e){}
  db.doc('ocroom/'+rid+'/m/'+me).delete().catch(()=>{});}
 OCV.list=null;render();}
/* ---------- 내 행동 (멤버 문서에 적으면 방장이 처리) ---------- */
function ocSend(a){const R=OCV.room;if(!R||!R.g)return;OCV.n++;db.doc('ocroom/'+OCV.rid+'/m/'+ocMe()).update({a:Object.assign({n:OCV.n,gid:R.gid},a),on:Date.now()}).catch(()=>{});if(ocIsHost())setTimeout(ocHostStep,50);}
function ocCallOne(){const R=OCV.room;if(!R||!R.g||!R.g.one)return;OCV.n++;SFX.play('clank');db.doc('ocroom/'+OCV.rid+'/m/'+ocMe()).update({one:{n:OCV.n,gid:R.gid},on:Date.now()}).catch(()=>{});if(ocIsHost())setTimeout(ocHostStep,50);}
async function ocReady(){const m=OCV.mem[ocMe()]||{},R=OCV.room;if(!m.rdy&&R&&R.bet&&acc.coins<R.bet)return toast('판돈 '+fmt(R.bet)+'코인이 필요해요.');await db.doc('ocroom/'+OCV.rid+'/m/'+ocMe()).update({rdy:m.rdy?0:1,on:Date.now()}).catch(()=>{});}
async function ocAddBot(){const R=OCV.room;if(!R||R.bet||R.st!=='wait'||!ocIsHost())return;if(R.mem.length>=R.max)return toast('자리가 없어요.');
 let k=1;while(R.mem.includes('bot:'+k))k++;const u='bot:'+k,mem=R.mem.concat([u]),nick=Object.assign({},R.nick,{[u]:['청룡','주작','백호','현무'][(k-1)%4]+' 봇'}),show=Object.assign({},R.show,{[u]:[39,55,71,23][(k-1)%4]});
 await db.doc('ocroom/'+OCV.rid).update({mem,nick,show,t:Date.now()}).catch(()=>toast('봇을 넣지 못했어요.'));}
async function ocKick(u){const R=OCV.room;if(!R||R.st!=='wait'||!ocIsHost())return;await db.doc('ocroom/'+OCV.rid).update({mem:R.mem.filter(x=>x!==u),t:Date.now()}).catch(()=>{});}
async function ocStart(){const R=OCV.room;if(!R||R.st!=='wait'||!ocIsHost())return;const M=R.mem.filter(u=>ocIsBot(u)||ocOnline(u));
 if(M.length<2)return toast('2명 이상 있어야 시작할 수 있어요.');if(M.some(u=>u!==ocMe()&&!ocIsBot(u)&&!(OCV.mem[u]||{}).rdy))return toast('모두 준비해야 시작할 수 있어요.');
 if(R.bet&&acc.coins<R.bet)return toast('판돈 '+fmt(R.bet)+'코인이 필요해요.');
 const g=ocNew(ocShuf(M.slice()));g.pn={};g.po={};const now=Date.now();
 for(const u of M){const m=OCV.mem[u];g.pn[u]=(m&&m.a&&m.a.n)||0;g.po[u]=(m&&m.one&&m.one.n)||0;}
 g.dl=now+(ocIsBot(g.turn)?1200:OC_K.turn*1000);g.tt=now;
 await db.doc('ocroom/'+OCV.rid).update({st:'play',g,gid:'g'+now.toString(36),mem:M,res:null,t:now}).catch(()=>toast('시작하지 못했어요.'));}
async function ocAgain(){const R=OCV.room;if(!R||R.st!=='end'||!ocIsHost())return;await db.doc('ocroom/'+OCV.rid).update({st:'wait',g:null,res:null,t:Date.now()}).catch(()=>{});}
/* ---------- 방장: 판 진행 ---------- */
let ocHostBusy=0;
function ocHostStep(){const R=OCV.room;if(!R||R.st!=='play'||!R.g||!ocIsHost()||ocHostBusy)return;const g=JSON.parse(JSON.stringify(R.g)),now=Date.now();let ch=0,sq=g.seq,tu=g.turn;
 const human=u=>!ocIsBot(u)&&(R.mem||[]).includes(u)&&ocOnline(u);
 // 원카드 외치기 (먼저 도착한 순)
 const calls=[];for(const u of g.order){const m=OCV.mem[u];if(m&&m.one&&m.one.gid===R.gid&&m.one.n>(g.po[u]||0)){g.po[u]=m.one.n;ch=1;calls.push(u);}}
 for(const u of calls){if(g.one){ocOne(g,u,now);}}
 if(g.one){const o=g.one.u,el=now-g.one.at;
  if(!human(o)&&el>800){ocOne(g,o,now);ch=1;}
  else if(el>1700+((g.seq*37)%900)&&g.alive.some(u=>u!==o&&!human(u))){ocOne(g,g.alive.find(u=>u!==o&&!human(u)),now);ch=1;}
  else if(el>OC_K.one*1000+400){g.one=null;ch=1;}}
 // 행동
 if(!g.done){const u=g.turn,m=OCV.mem[u];
  if(m&&m.a&&m.a.gid===R.gid&&m.a.n>(g.pn[u]||0)){g.pn[u]=m.a.n;ocAct(g,u,m.a,now);ch=1;}
  else if(!human(u)&&now-(g.tt||0)>1100){ocAct(g,u,ocBot(g,u),now);ch=1;}
  else if(now>(g.dl||0)){ocAct(g,u,{k:'draw'},now);g.last.to=1;ch=1;}
  // 차례 아닌 사람이 보낸 행동은 버림
  for(const v of g.order){const mm=OCV.mem[v];if(v!==g.turn&&mm&&mm.a&&mm.a.gid===R.gid&&mm.a.n>(g.pn[v]||0)){g.pn[v]=mm.a.n;ch=1;}}}
 if(!ch)return;
 if(g.seq!==sq||g.turn!==tu){g.tt=now;g.dl=now+(g.turn&&!human(g.turn)?1200:OC_K.turn*1000);}
 const up={g,t:now};if(g.done){up.st='end';up.res={rank:g.rank,pay:ocPay(g.order.length,R.bet||0,g.rank)};}
 ocHostBusy=1;db.doc('ocroom/'+OCV.rid).update(up).catch(()=>{}).finally(()=>{ocHostBusy=0;});R.g=g;if(up.st){R.st=up.st;R.res=up.res;}}
function ocTick(){if(!OCV.rid)return;if(ocIsHost())ocHostStep();const R=OCV.room;if(!R||!R.g)return;
 if(R.st==='play'){const left=Math.max(0,(R.g.dl||0)-Date.now()),tot=Math.max(1200,(R.g.dl||0)-(R.g.tt||0));document.querySelectorAll('.octm').forEach(el=>{el.style.setProperty('--p',Math.max(0,Math.min(1,left/tot)));const s=el.firstChild;if(s)s.textContent=left>1500?Math.ceil(left/1000):'';});}
 const ob=document.getElementById('ocOne');if(ob){const on=!!(R.g.one&&Date.now()-(R.g.one.at||0)<OC_K.one*1000+400);ob.classList.toggle('on',on);}}
/* ---------- 판돈 · 결과 ---------- */
function ocOnRoom(){const R=OCV.room,me=ocMe();if(!R)return;
 if(R.st==='play'&&R.bet&&R.g&&R.g.order.includes(me)&&acc.ocp!==R.gid){acc.ocp=R.gid;acc.coins=Math.max(0,acc.coins-R.bet);commit();toast('판돈 '+fmt(R.bet)+'코인을 냈어요.');}
 if(R.st==='end'&&R.res&&acc.ocw!==R.gid&&R.g&&R.g.order.includes(me)){acc.ocw=R.gid;const c=(R.res.pay||{})[me]||0;const st=acc.ocst=acc.ocst||{p:0,w:0,c:0};st.p++;if(R.res.rank[0]===me)st.w++;st.c+=c-(R.bet||0);if(c)acc.coins+=c;commit();
  SFX.play(R.res.rank[0]===me?'fanfare':'sad');if(c)toast('🎉 판돈 '+fmt(c)+'코인을 받았어요!');}
 if(R.st==='wait'&&OCV.mem[me]&&OCV.mem[me].rdy&&R.gid&&OCV.lastGid!==R.gid){}
 if(R.g&&R.g.seq!==OCV.lastSeq){const L=R.g.last;if(L&&OCV.lastSeq>=0){if(L.k==='play')SFX.play(ocAtk(L.c)?'boom':'tap');else if(L.k==='draw')SFX.play('whoosh');else if(L.k==='caught')SFX.play('nope');else if(L.k==='safe')SFX.play('ok');}OCV.lastSeq=R.g.seq;OCV.sel=null;}
 if(R.st!=='play')OCV.pick=null;
 ocDraw();}
/* ---------- 화면 ---------- */
function ocSeatOrder(R){const me=ocMe(),O=R.g?R.g.order:R.mem;const i=O.indexOf(me);if(i<0)return {me:null,others:O.slice()};return {me,others:O.slice(i+1).concat(O.slice(0,i))};}
function ocLastTxt(R){const g=R.g;if(!g||!g.last)return '';const L=g.last,n=esc(ocNick(L.u));
 if(L.k==='play')return n+' · '+ocName(L.c)+(L.s&&ocRank(L.c)==='7'?' → '+OC_SN[L.s]+' 무늬로':'')+(ocAtk(L.c)?' (공격 '+g.atk+'장)':ocRank(L.c)==='J'?' (건너뛰기)':ocRank(L.c)==='Q'?' (방향 바꾸기)':ocRank(L.c)==='K'?' (한 번 더)':'');
 if(L.k==='draw')return n+'님이 '+L.n+'장 먹었어요'+(L.to?' (시간 초과)':'')+(L.atk?' — 공격을 맞았어요!':'');
 if(L.k==='caught')return '원카드! '+esc(ocNick(L.by))+'님이 먼저 눌러서 '+n+'님이 1장 먹었어요';
 if(L.k==='safe')return n+'님 원카드!';return '';}
function ocSeat(R,u,pos){const g=R.g,act=g&&g.turn===u&&R.st==='play',sh=(R.show||{})[u],n=g?(g.hands[u]||[]).length:null,bust=g&&g.bust.includes(u),m=OCV.mem[u]||{};
 const rk=R.st==='end'&&R.res?R.res.rank.indexOf(u):-1;const off=!ocIsBot(u)&&!ocOnline(u);
 return '<div class="ocseat p'+pos+(act?' ocact':'')+(bust?' bust':'')+(off?' off':'')+'"><div class="ocsf"><span class="ocav">'+(act?'<i class="octm"><s></s></i>':'')+(sh?'<img class="px" src="'+img(sh)+'" alt="">':'')+'</span><b>'+esc(ocNick(u))+(u===ocHost()?' <small>방장</small>':'')+'</b>'+
 (g?'<em>'+(bust?'파산':n+'장')+(g.one&&g.one.u===u?' · 1장!':'')+'</em>':'<em>'+(ocIsBot(u)?'봇':m.rdy||u===ocHost()?'준비 완료':'대기 중')+'</em>')+
 (rk>=0?'<i class="ocrk r'+Math.min(3,rk)+'">'+(rk+1)+'등</i>':'')+'</div>'+
 (g&&pos!=='me'&&!bust?'<div class="ocbacks">'+Array.from({length:Math.min(n,10)},()=>'<i></i>').join('')+'</div>':'')+'</div>';}
function ocDraw(){if(!OCV.rid){return;}let w=document.getElementById('ocw');if(!w){w=document.createElement('div');w.id='ocw';document.body.appendChild(w);document.body.classList.add('ocon');}
 const R=OCV.room;if(!R){OCV.html='';w.innerHTML='<div class="ocwrap"><p class="ocload">방에 들어가는 중…</p></div>';return;}
 const g=R.g,me=ocMe(),S=ocSeatOrder(R),host=ocIsHost(),myT=g&&R.st==='play'&&g.turn===me;
 const top='<div class="octop"><b class="serif">'+esc(R.title)+'</b><i class="ocbet '+(R.bet?'ocb':'ocf')+'">'+(R.bet?'판돈 '+fmt(R.bet):'친선전')+'</i><span>'+(R.mem||[]).length+'/'+R.max+'</span><button class="btn ghost sm" data-oc="rulesg">규칙</button><button class="btn ghost sm" data-oc="exit">나가기</button></div>';
 const others=S.others.map((u,i)=>ocSeat(R,u,S.others.length===1?'t':S.others.length===2?['tl','tr'][i]:['l','t','r'][i])).join('');
 let mid='';
 if(g){const tp=g.pile[g.pile.length-1],es=g.suit;
  mid='<div class="ocmid"><div class="ocdir'+(g.dir<0?' rev':'')+'"></div><button class="ocdeck'+(myT?' can':'')+'" data-oc="draw"'+(myT?'':' disabled')+'><img src="i/oc/oc_deck.png" alt=""><span>'+g.deck.length+'</span>'+(myT?'<small>'+(g.atk?g.atk+'장 먹기':'1장 먹기')+'</small>':'')+'</button>'+
  '<div class="ocpile">'+g.pile.slice(-3).map((c,i,a)=>'<img class="occ" style="--r:'+((g.pile.length-a.length+i)*37%21-10)+'deg" src="'+ocImg(c)+'" alt="'+ocName(c)+'">').join('')+
  (es?'<i class="ocsuit s'+OC_S.indexOf(es)+'" title="'+OC_SN[es]+' 무늬"></i>':'')+(g.atk?'<i class="ocatk"><b>+'+g.atk+'</b></i>':'')+'</div></div>'+
  '<p class="oclog">'+(R.st==='play'?(myT?'<b>내 차례!</b> ':'<b>'+esc(ocNick(g.turn))+'</b> 차례 · '):'')+ocLastTxt(R)+'</p>';}
 else mid='<div class="ocmid wait"><p>'+(R.st==='wait'?'모두 준비하면 방장이 시작해요'+(R.bet?' · 시작할 때 판돈 '+fmt(R.bet)+'코인을 내요':''):'')+'</p>'+
  (host?'<div class="ocwb">'+(R.bet?'':'<button class="btn soft" data-oc="bot"'+((R.mem||[]).length>=R.max?' disabled':'')+'>연습 봇 넣기</button>')+'<button class="btn teal" data-oc="start">시작하기</button></div>'+((R.mem||[]).filter(ocIsBot).length?'<div class="ockick">'+R.mem.filter(ocIsBot).map(u=>'<button class="btn ghost sm" data-oc="kick" data-u="'+u+'">'+esc(ocNick(u))+' 빼기</button>').join('')+'</div>':''):'<button class="btn teal" data-oc="ready">'+((OCV.mem[me]||{}).rdy?'준비 취소':'준비')+'</button>')+'</div>';
 let hand='';
 if(g&&S.me){const H=(g.hands[me]||[]).slice().sort((a,b)=>ocCmp(a,b));const can=new Set(myT?ocPlayable(g,me):[]);
  hand='<div class="ochand'+(H.length>9?' tight':'')+'">'+H.map(c=>'<button class="occard'+(can.has(c)?' can':myT?' no':'')+(OCV.sel===c?' sel':'')+'" data-oc="card" data-c="'+c+'"'+(myT&&can.has(c)?'':' tabindex="-1"')+'><img src="'+ocImg(c)+'" alt="'+ocName(c)+'"><b class="ocix '+(ocJoker(c)?'j':ocSuit(c))+'">'+(ocJoker(c)?'J★':ocRank(c))+'</b></button>').join('')+'</div>';}
 const meSeat=S.me?ocSeat(R,me,'me'):'';
 const oneBtn=g&&R.st==='play'?'<button class="ocone" id="ocOne" data-oc="one" aria-label="원카드"></button>':'';
 let over='';
 if(R.st==='end'&&R.res){const pay=R.res.pay||{};over='<div class="ocres"><h3 class="serif">'+(R.res.rank[0]===me?'🎉 1등이에요!':esc(ocNick(R.res.rank[0]))+'님 승리!')+'</h3>'+'<div class="ocrrw">'+R.res.rank.map((u,i)=>'<div class="ocrr r'+Math.min(3,i)+'"><b>'+(i+1)+'등</b><span>'+esc(ocNick(u))+(g&&g.bust.includes(u)?' (파산)':'')+'</span><em>'+(R.bet?(pay[u]?'+'+fmt(pay[u]):'-'+fmt(R.bet)):(g?(g.hands[u]||[]).length+'장':''))+'</em></div>').join('')+'</div>'+
  '<div class="ocwb">'+(host?'<button class="btn teal" data-oc="again">한 판 더</button>':'<p class="muted">방장이 한 판 더를 누르면 다시 준비해요</p>')+'<button class="btn ghost" data-oc="exit">나가기</button></div></div>';}
 const pick=OCV.pick?'<div class="ocpick"><b>바꿀 무늬를 골라요</b><div>'+OC_S.map((s,i)=>'<button data-oc="suit" data-s="'+s+'" class="s'+i+'" aria-label="'+OC_SN[s]+'"></button>').join('')+'</div><button class="btn ghost sm" data-oc="nopick">취소</button></div>':'';
 const rules=OCV.rules?'<div class="ocrulesg" data-oc="rulesg">'+ocRulesH()+'<small>눌러서 닫기</small></div>':'';
 const html='<div class="ocwrap n'+((g?g.order:R.mem)||[]).length+'">'+top+'<div class="octable">'+others+mid+'</div><div class="ocbottom">'+meSeat+hand+oneBtn+'</div>'+over+pick+rules+'</div>';if(html!==OCV.html){OCV.html=html;w.innerHTML=html;}}
function ocCmp(a,b){const k=c=>ocJoker(c)?999+(c==='jc'):OC_S.indexOf(ocSuit(c))*20+OC_R.indexOf(ocRank(c));return k(a)-k(b);}
/* ---------- 클릭 ---------- */
document.addEventListener('click',async e=>{const t=e.target.closest('[data-oc]');if(!t)return;const a=t.dataset.oc;e.preventDefault();
 if(a==='mk')return ocMkPanel();if(a==='close')return closeLayer();if(a==='mkgo')return ocCreate();if(a==='ref'){OCV.list=null;return ocLoadList(1);}
 if(a==='rules'){OCV.rules=!OCV.rules;return render();}if(a==='quick')return ocQuick();if(a==='join')return ocJoin(t.dataset.rid);
 if(a==='rulesg'){OCV.rules=!OCV.rules;return ocDraw();}
 if(a==='exit'){const R=OCV.room;if(R&&R.st==='play'&&R.g&&R.g.alive.includes(ocMe()))return confirmBox('게임 나가기','지금 나가면 '+(R.bet?'판돈을 잃고 ':'')+'봇이 대신 둬요. 나갈까요?',()=>ocExit());return ocExit();}
 if(a==='ready')return ocReady();if(a==='start')return ocStart();if(a==='bot')return ocAddBot();if(a==='kick')return ocKick(t.dataset.u);if(a==='again')return ocAgain();
 if(a==='one')return ocCallOne();
 const R=OCV.room;if(!R||!R.g||R.st!=='play'||R.g.turn!==ocMe())return;
 if(a==='draw'){OCV.sel=null;return ocSend({k:'draw'});}
 if(a==='card'){const c=t.dataset.c;if(!ocCan(R.g,c)){SFX.play('nope');return;}
  if(ocRank(c)==='7'&&!ocJoker(c)){OCV.pick=c;return ocDraw();}OCV.sel=c;ocDraw();return ocSend({k:'play',c});}
 if(a==='suit'&&OCV.pick){const c=OCV.pick;OCV.pick=null;OCV.sel=c;ocDraw();return ocSend({k:'play',c,s:t.dataset.s});}
 if(a==='nopick'){OCV.pick=null;return ocDraw();}});
/* ---------- 운영자 ---------- */
function aOcCfg(){const C=ocCfg();return '<div class="card adm"><h2>원카드</h2>'+admOpenRow('oc',C.open)+
 '<div class="admrow"><label class="f">내기전 최대 판돈<input type="number" id="ocBetMax" min="10" value="'+C.betMax+'" style="width:120px"></label></div><p class="muted">일일 제한은 없어요. 친선전은 보상이 없고, 내기전은 2·3인전 1등이 전부 · 4인전 1등 70% · 2등 30%를 가져가요 (수수료 없음).</p>'+
 (isMain()?'<button class="btn teal" data-x="ocSave">저장</button>':'')+'</div>';}
MAIN_ONLY.add('ocSave');
Object.assign(AD,{async ocSave(){cfg.oc=Object.assign({},cfg.oc||{},{betMax:Math.max(10,Math.floor(+document.getElementById('ocBetMax').value||1000))});await saveGlobal('원카드 설정 변경');render();}});
if(/[?&](test|mock)/.test(location.search))window.__OC={OCV,ocNew,ocAct,ocCan,ocBot,ocHostStep,ocJoin,ocEnter,ocExit,ocCreate,db:()=>db};
