/* ================= 보상 공통 · 출석 보상 설정 · 월정액 · 후원 ================= */
/* 보상 한 칸: {k:아이템키, n:수량, c:환수코인, egg:환수 알} */
function rwNorm(r){r=r||{};return{k:r.k||'',n:Math.max(1,+r.n||1),c:Math.max(0,+r.c||0),egg:r.egg?1:0};}
function rwParts(r){r=rwNorm(r);const a=[];if(r.egg)a.push('환수 알');if(r.k&&ITEMS[r.k])a.push(ITEMS[r.k].n+(r.n>1?' ×'+r.n:''));if(r.c)a.push('환수코인 '+fmt(r.c));return a;}
function rwInfo(r){r=rwNorm(r);const img=r.egg?'h/00.gif':r.k&&ITEMS[r.k]?ITEMS[r.k].img:r.c?'i/ui/icon_coin.png':'i/q.png';return{n:rwParts(r).join(' · ')||'없음',img};}
function rwGive(r){r=rwNorm(r);if(r.egg){if(giveEgg(0)<0)acc.attEggBag=true;}if(r.k&&ITEMS[r.k])acc.inv[r.k]=(acc.inv[r.k]||0)+r.n;if(r.c)acc.coins=(acc.coins||0)+r.c;}

/* 출석 보상 (운영자 설정 · 기본 7일) */
const ATT_DEF=ATT.map(r=>r.egg?{egg:1}:{k:r.k,n:1});
function attList(){const L=cfg&&cfg.att&&cfg.att.length?cfg.att:ATT_DEF;return L.map(rwNorm);}

/* 월정액: passes/{uid}={start:dayKey,len:30} (운영자만 씀), acc.passLast=마지막으로 받은 dayKey */
const PASS_LEN=30;
function passDays(){const L=(cfg&&cfg.pass&&cfg.pass.days)||[];return Array.from({length:PASS_LEN},(_,i)=>rwNorm(L[i]||{c:50}));}
const dayDiff=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
function passDay(p,t){if(!p||!p.start)return 0;const d=dayDiff(p.start,t||dayKey(now()))+1;return d>=1&&d<=(p.len||PASS_LEN)?d:0;}
function passLeft(p){if(!p||!p.start)return 0;const d=dayDiff(p.start,dayKey(now()));return Math.max(0,(p.len||PASS_LEN)-d);}
/* 월정액 정보는 passes/{uid} (운영자만 쓸 수 있음) 에 있고, 받은 날만 계정(acc.passLast)에 기록 */
async function passLoad(){if(MODE!=='player'||!acc)return;try{const s=await db.doc('passes/'+acc.uid).get();S.pass=s.exists?s.data():null;}catch(e){}
 const pg=passCheck();if(pg){save();render();const L=document.getElementById('layer'),am=L.querySelector('.modal.att');if(am){const q=document.createElement('p');q.className='attpass';q.innerHTML='월정액 '+pg.d+'일차 보상: <b>'+esc(rwInfo(pg.r).n)+'</b> 받았어요! <small>(남은 '+passLeft(S.pass)+'일)</small>';const sm=am.querySelector(':scope > small:last-of-type');am.insertBefore(q,sm||null);}else if(!L.innerHTML)attModal(false,pg);else toast('월정액 '+pg.d+'일차 보상: '+rwInfo(pg.r).n);}else if(view==='support')render();}
setInterval(()=>{if(MODE==='player'&&acc&&!document.hidden)passLoad();},10*60*1000);
function passCheck(){if(MODE!=='player'||!acc||!S.pass)return null;const t=dayKey(now()),d=passDay(S.pass,t);if(!d||acc.passLast===t)return null;const r=passDays()[d-1];rwGive(r);acc.passLast=t;return{d,r};}

/* ----- 플레이어: 후원 탭 ----- */
const SUP_DEF={intro:'스타즈 렐름을 응원해 주셔서 감사해요! 후원금은 서버 운영에 쓰여요.',how:'구매는 디스코드에서 운영자에게 DM으로 문의해 주세요. 확인 후 운영자가 직접 지급해요.',items:[{n:'월정액',d:'30일 동안 매일 접속하면 그날의 보상을 받아요.',won:0,rp:9900,img:'i/sup/pass.png',pass:1}]};
/* 운영자 [추천 상품 불러오기] 용 기본 구성 (가격은 제안값 · 자유 수정) */
const SUP_PRESET=[
 {n:'월정액',d:'30일 동안 매일 접속하면 그날의 보상을 받아요.',won:0,rp:9900,img:'i/sup/pass.png',pass:1},
 {n:'첫 구매 패키지',d:'음양알 1 · 환수코인 300 · 성장 비서 세트 (1회 한정)',won:0,rp:5000,img:'i/sup/starter.png',pass:0},
 {n:'환수코인 300',d:'환수코인 300',won:0,rp:3000,img:'i/sup/coins_s.png',pass:0},
 {n:'환수코인 550',d:'환수코인 500 + 보너스 50',won:0,rp:5000,img:'i/sup/coins_m.png',pass:0},
 {n:'환수코인 1,200',d:'환수코인 1,000 + 보너스 200',won:0,rp:10000,img:'i/sup/coins_l.png',pass:0},
 {n:'음양알',d:'음양알 1개 (주 1개 한정)',won:0,rp:3000,img:'i/sup/egg_yy.png',pass:0},
 {n:'성장 비서 세트',d:'시간단축 30분×5 · 행동력 회복×3 · 생활수치고정×3',won:0,rp:1000,img:'i/sup/set_grow.png',pass:0},
 {n:'심부름 세트',d:'심부름충전비서×3',won:0,rp:2000,img:'i/sup/set_errand.png',pass:0},
 {n:'도전 비서 세트',d:'탑재도전×3 · 대전재도전×3 · 토벌재도전×3',won:0,rp:1500,img:'i/sup/set_challenge.png',pass:0},
 {n:'강화 세트',d:'강화축복×3 · 파괴방지×1',won:0,rp:3000,img:'i/sup/set_forge.png',pass:0}];
function supCfg(){const s=cfg&&cfg.sup;return s&&s.items?s:SUP_DEF;}
function vSupport(){const S_=supCfg(),me=S.pass,left=passLeft(me),dNow=passDay(me),days=passDays();
 let h='<div class="pgtitle t-sup serif">후원</div><div class="card supintro"><p class="pgdesc" style="margin:0">'+esc(S_.intro||'')+'</p></div>';
 h+='<div class="supgrid">'+(S_.items||[]).map(it=>'<div class="supc'+(it.pass?' pass':'')+'">'+(it.img?'<img class="supimg" src="'+esc(it.img)+'" alt="" onerror="this.outerHTML=\'<div class=&quot;supimg ph&quot;>'+(it.pass?'月':'✦')+'</div>\'">':'<div class="supimg ph">'+(it.pass?'月':'✦')+'</div>')+
  '<div class="supb"><b class="serif">'+esc(it.n||'')+'</b><p>'+esc(it.d||'')+'</p><div class="supp">'+(+it.won?'<span class="won">'+fmt(+it.won)+'원</span>':'')+(+it.rp?'<span class="rp">'+fmt(+it.rp)+' RP</span>':'')+'</div>'+
  (it.pass?'<small class="supst">'+(left?'이용 중 · '+dNow+'일차 · 남은 '+left+'일':'이용 중이 아니에요')+'</small>':'')+'</div></div>').join('')+'</div>';
 if((S_.items||[]).some(x=>x.pass))h+='<div class="card"><h2 class="serif" style="margin:0 0 8px">월정액 30일 보상</h2><div class="passgrid">'+days.map((r,i)=>{const w=rwInfo(r),got=me&&dNow&&(i+1<dNow||(i+1===dNow&&acc.passLast===dayKey(now())));return '<div class="passc'+(got?' on':'')+(dNow===i+1?' today':'')+'"><span>'+(i+1)+'일</span><img class="px" src="'+w.img+'" alt=""><small>'+esc(w.n)+'</small></div>';}).join('')+'</div><p class="muted" style="margin:8px 0 0">시작한 날부터 30일 동안, 접속한 날마다 그날 칸의 보상이 들어와요. 접속하지 않은 날의 보상은 사라져요.</p></div>';
 h+='<div class="card suphow"><h2 class="serif" style="margin:0 0 6px">구매 방법</h2><p style="margin:0;white-space:pre-line">'+esc(S_.how||'')+'</p></div>';
 return h;}

/* ----- 운영자 공통: 보상 한 줄 편집 ----- */
function rwRowHtml(p,r,label){r=rwNorm(r);const opts='<option value="">아이템 없음</option>'+Object.keys(ITEMS).filter(k=>ITEMS[k].cat!=='인게임').map(k=>'<option value="'+k+'"'+(k===r.k?' selected':'')+'>'+esc(ITEMS[k].n)+'</option>').join('');
 return '<div class="rwrow"><b>'+label+'</b><label class="f">아이템<select id="'+p+'k">'+opts+'</select></label><label class="f">수량<input type="number" id="'+p+'n" value="'+r.n+'" min="1" style="width:60px"></label><label class="f">환수코인<input type="number" id="'+p+'c" value="'+r.c+'" min="0" style="width:80px"></label><label class="f gmchk" style="color:inherit"><input type="checkbox" id="'+p+'e"'+(r.egg?' checked':'')+'>환수 알</label></div>';}
function rwRead(p){const v=id=>document.getElementById(p+id);if(!v('k'))return null;return rwNorm({k:v('k').value,n:+v('n').value,c:+v('c').value,egg:v('e').checked});}

/* ----- 운영자: 출석 보상 ----- */
function aAtt(){if(!AS.att)AS.att=attList();const L=AS.att,main=isMain();
 return '<div class="card adm"><h2>출석 보상</h2><p class="muted">매일 오전 6시에 출석이 열려요. 마지막 날까지 채우면 1일차부터 다시 시작하고, 하루라도 빠지면 1일차로 돌아가요. (기본 7일)</p>'+
  L.map((r,i)=>rwRowHtml('at'+i+'_',r,(i+1)+'일차')).join('')+
  (main?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn soft sm" data-x="attAdd" '+(L.length>=14?'disabled':'')+'>하루 늘리기</button><button class="btn soft sm" data-x="attDel" '+(L.length<=1?'disabled':'')+'>마지막 날 빼기</button><button class="btn soft sm" data-x="attDef">기본값(7일)</button><button class="btn teal sm" data-x="attSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+'</div>';}
function attRead(){AS.att=(AS.att||[]).map((r,i)=>rwRead('at'+i+'_')||r);}

/* ----- 운영자: 월정액 ----- */
function aPass(){if(!AS.pdays)AS.pdays=passDays();if(!AS.passes){AS.passes={};passAdmLoad();}const PS=AS.passes;const main=isMain(),today=dayKey(now()),q=(AS.pq||'').toLowerCase(),sel=AS.psel||(AS.psel={});
 const users=(AS.list||[]).filter(a=>a.role!=='main'&&a.role!=='sub').filter(a=>!q||(a.id+' '+(a.nick||'')).toLowerCase().includes(q)).sort((a,b)=>(passLeft((AS.passes||{})[b.uid])-passLeft((AS.passes||{})[a.uid]))||String(a.id).localeCompare(b.id));
 let h='<div class="card adm"><h2>월정액 대상 플레이어</h2><p class="muted">체크한 유저에게 시작일부터 30일 월정액을 걸어요. 그 유저가 접속한 날마다 그날 칸의 보상이 자동으로 들어가요.</p>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-bottom:8px"><label class="f">검색<input type="text" id="pQ" value="'+esc(AS.pq||'')+'" placeholder="아이디·닉네임" style="width:150px"></label><button class="btn soft sm" data-x="passFind">검색</button><label class="f">시작일<input type="date" id="pStart" value="'+today+'"></label>'+
  (main?'<button class="btn teal sm" data-x="passOn">체크한 유저 월정액 시작 (30일)</button><button class="btn red sm" data-x="passOff">체크한 유저 해제</button>':'')+'</div>'+
  '<div class="passusers"><label class="pu head"><input type="checkbox" data-x="passAll"'+(users.length&&users.every(a=>sel[a.uid])?' checked':'')+'><span>전체 ('+users.length+'명)</span><span>상태</span></label>'+
  users.map(a=>{const ps=PS[a.uid],l=passLeft(ps),d=passDay(ps,today);return '<label class="pu'+(l?' on':'')+'"><input type="checkbox" data-xpsel="'+a.uid+'"'+(sel[a.uid]?' checked':'')+'><span><b>'+esc(a.nick||a.id)+'</b> <small class="muted">'+esc(a.id)+'</small></span><span>'+(l?'<b style="color:#2b6a4e">이용 중</b> '+d+'일차 · 남은 '+l+'일 <small class="muted">('+esc(ps.start)+' 시작'+(a.passLast===today?' · 오늘 받음':'')+')</small>':ps&&ps.start?'<span class="muted">끝남 ('+esc(ps.start)+')</span>':'<span class="muted">없음</span>')+'</span></label>';}).join('')+'</div></div>';
 h+='<div class="card adm"><h2>월정액 1~30일차 보상</h2><p class="muted">비워 두면 기본값(환수코인 50)이 들어가요.</p>'+AS.pdays.map((r,i)=>rwRowHtml('pd'+i+'_',r,(i+1)+'일차')).join('')+
  (main?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><label class="f">한 번에 채우기 · 환수코인<input type="number" id="pFillC" value="50" style="width:80px"></label><button class="btn soft sm" data-x="passFill">30칸 모두 이 코인으로</button><button class="btn teal sm" data-x="passSave">보상 저장</button></div>':'')+'</div>';
 return h;}
function passRead(){AS.pdays=(AS.pdays||[]).map((r,i)=>rwRead('pd'+i+'_')||r);}
async function passSet(on){const ids=Object.keys(AS.psel||{}).filter(k=>AS.psel[k]);if(!ids.length)return toast('유저를 먼저 체크해 주세요.');const st=document.getElementById('pStart').value||dayKey(now());
 confirmBox(on?'월정액 시작':'월정액 해제',ids.length+'명에게 '+(on?st+'부터 30일 월정액을 걸까요?':'월정액을 해제할까요?'),async()=>{let ok=0;for(const uid of ids){try{const ref=db.doc('passes/'+uid);if(on)await ref.set({uid,start:st,len:PASS_LEN,by:acc.id,t:Date.now()});else await ref.delete();ok++;}catch(e){}}
  log('월정액 '+(on?'시작 '+st:'해제')+': '+ids.map(u=>{const a=(AS.list||[]).find(x=>x.uid===u);return a?a.id:u;}).join(', '));AS.psel={};toast(ok+'명 '+(on?'월정액을 걸었어요. 유저가 접속하면(또는 10분 안에) 적용돼요.':'해제했어요.'));await passAdmLoad();});}
async function passAdmLoad(){try{const q=await db.collection('passes').get();AS.passes={};q.docs.forEach(d=>{const x=d.data();if(x&&x.uid)AS.passes[x.uid]=x;});}catch(e){toast('월정액 목록을 못 불러왔어요: '+(e&&e.message||e));}render();}

/* ----- 운영자: 후원 페이지 ----- */
function aSup(){if(!AS.sup){AS.sup=JSON.parse(JSON.stringify(supCfg()));let mv=0;(AS.sup.items||[]).forEach(it=>{if(+it.won>0&&!(+it.rp)){it.rp=+it.won;it.won=0;mv++;}});AS.supMv=mv;}const S_=AS.sup,main=isMain();
 return (AS.supMv?'<div class="card adm"><p class="warn" style="margin:0">원으로 적혀 있던 가격 '+AS.supMv+'개를 RP 칸으로 옮겨 두었어요. 아래 [저장]을 눌러야 유저 화면에 적용돼요.</p></div>':'')+'<div class="card adm"><h2>후원 페이지</h2><p class="muted">플레이어 [후원] 탭에 보이는 내용이에요. 가격은 현금(원)·렐름포인트(RP) 중 쓰는 것만 적으면 돼요 (0이면 안 보여요).</p>'+
  '<label class="f" style="display:block">소개 문구<textarea id="sIntro" rows="2" style="width:100%">'+esc(S_.intro||'')+'</textarea></label>'+
  '<label class="f" style="display:block;margin-top:6px">구매 방법<textarea id="sHow" rows="3" style="width:100%">'+esc(S_.how||'')+'</textarea></label>'+
  '<h3 class="serif" style="margin:14px 0 6px">상품</h3>'+(S_.items||[]).map((it,i)=>'<div class="rcpe"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">상품 이름<input type="text" id="si'+i+'n" value="'+esc(it.n||'')+'" style="width:140px"></label><label class="f">현금 (원)<input type="number" id="si'+i+'w" value="'+(+it.won||0)+'" min="0" style="width:90px"></label><label class="f">렐름포인트 (RP)<input type="number" id="si'+i+'r" value="'+(+it.rp||0)+'" min="0" style="width:90px"></label><label class="f">그림 경로<input type="text" id="si'+i+'i" value="'+esc(it.img||'')+'" placeholder="i/sup/pass.png" style="width:140px"></label><label class="f gmchk" style="color:inherit"><input type="checkbox" id="si'+i+'p"'+(it.pass?' checked':'')+'>월정액 상품 (30일 보상표 표시)</label>'+(main?'<button class="btn red sm" data-xsupdel="'+i+'">삭제</button>':'')+'</div><label class="f" style="display:block;margin-top:6px">설명<input type="text" id="si'+i+'d" value="'+esc(it.d||'')+'" style="width:100%"></label></div>').join('')+
  (main?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn soft sm" data-x="supAdd">상품 추가</button><button class="btn soft sm" data-x="supPreset">추천 상품 불러오기</button><button class="btn teal sm" data-x="supSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+'</div>';}
function supRead(){const S_=AS.sup,v=id=>document.getElementById(id);if(!v('sIntro'))return;S_.intro=v('sIntro').value;S_.how=v('sHow').value;S_.items=(S_.items||[]).map((it,i)=>v('si'+i+'n')?{n:v('si'+i+'n').value.trim(),d:v('si'+i+'d').value.trim(),won:Math.max(0,+v('si'+i+'w').value||0),rp:Math.max(0,+v('si'+i+'r').value||0),img:v('si'+i+'i').value.trim(),pass:v('si'+i+'p').checked?1:0}:it);}

/* ----- 운영자 버튼 ----- */
['attSave','passSave','passOn','passOff','supSave'].forEach(k=>MAIN_ONLY.add(k));
Object.assign(AD,{
 async pvpReset(){const wk=sunKey(now()),R=cfg.pvpRst;if(!confirm('이번 주 개인전 무혼패·승패를 모두 초기화할까요? 되돌릴 수 없어요.'))return;cfg.pvpRst={wk,n:(R&&R.wk===wk?R.n:0)+1};await saveGlobal('개인전 주간 초기화 ('+wk+' '+cfg.pvpRst.n+'번째)');render();},
 attAdd(){attRead();if(AS.att.length<14)AS.att.push({c:10});render();},
 attDel(){attRead();if(AS.att.length>1)AS.att.pop();render();},
 attDef(){AS.att=ATT_DEF.map(rwNorm);render();},
 async attSave(){attRead();cfg.att=AS.att.map(rwNorm);AS.att=null;await saveGlobal('출석 보상 변경 ('+cfg.att.length+'일)');},
 passFind(){passRead();AS.pq=document.getElementById('pQ').value.trim();render();},
 passAll(t){passRead();const q=(AS.pq||'').toLowerCase(),on=t.checked;AS.psel=AS.psel||{};(AS.list||[]).filter(a=>a.role!=='main'&&a.role!=='sub').filter(a=>!q||(a.id+' '+(a.nick||'')).toLowerCase().includes(q)).forEach(a=>{if(on)AS.psel[a.uid]=1;else delete AS.psel[a.uid];});render();},
 passFill(){passRead();const c=Math.max(0,+document.getElementById('pFillC').value||0);AS.pdays=AS.pdays.map(()=>({c}));render();},
 async passSave(){passRead();cfg.pass=Object.assign({},cfg.pass||{},{days:AS.pdays.map(rwNorm)});AS.pdays=null;await saveGlobal('월정액 30일 보상 변경');},
 passOn(){passRead();return passSet(true);},
 passOff(){passRead();return passSet(false);},
 supPreset(){supRead();confirmBox('추천 상품 불러오기','상품 목록을 추천 구성 '+SUP_PRESET.length+'개(그림 포함)로 바꿀까요? 저장을 눌러야 유저 화면에 반영돼요. 필요 없는 상품은 [삭제]로 빼 주세요.',()=>{AS.sup.items=JSON.parse(JSON.stringify(SUP_PRESET));render();});},
 supAdd(){supRead();AS.sup.items=(AS.sup.items||[]).concat([{n:'새 상품',d:'',won:0,rp:0,img:'',pass:0}]);render();},
 async supSave(){supRead();cfg.sup=JSON.parse(JSON.stringify(AS.sup));AS.sup=null;await saveGlobal('후원 페이지 변경 ('+(cfg.sup.items||[]).length+'개 상품)');}
});

/* ----- 운영자: 대전 약자 보호 설정 ----- */
function aPvpCfg(){const C=pvpCfg(),main=isMain(),T=C.tiers,R=cfg.pvpRst,wk=sunKey(now());
 return '<div class="card adm"><h2>개인전 주간 초기화</h2><p class="muted">지금 주('+wk+' 주)의 무혼패·승패를 모두 처음(100)으로 되돌리고 새로 시작해요. 이전 기록은 시즌 보상 정산에서 빠져요. 이번 주 키: <b>'+arenaWk(now())+'</b>'+(R&&R.wk===wk?' (이번 주 '+R.n+'번 초기화함)':'')+'</p>'+(main?'<button class="btn red" data-x="pvpReset">이번 주 개인전 지금 초기화</button>':'')+'</div><div class="card adm"><h2>대전 설정 (약자 보호)</h2><p class="muted">강한 대표 환수가 약한 유저만 골라 때리지 못하게 해요. 바꾸면 유저가 새로고침했을 때 적용돼요.</p>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">도전 가능 범위 (내 전투력의 %)<input type="number" id="pvR" value="'+C.range+'" min="0" max="100" style="width:80px"></label><label class="f">최소 상대 수<input type="number" id="pvN" value="'+C.minN+'" min="0" style="width:70px"></label><label class="f">하루 방어 메달 손실 횟수<input type="number" id="pvC" value="'+C.cap+'" min="0" style="width:70px"></label></div>'+
  '<p class="muted" style="margin:6px 0">· 범위 안 상대가 [최소 상대 수]보다 적으면, 범위 밖에서 가장 강한 상대부터 그 수만큼 도전할 수 있어요.<br>· 하루 방어 손실 횟수를 넘으면 그날은 져도 메달이 줄지 않아요 (보호막).</p>'+
  '<h3 class="serif" style="margin:12px 0 6px">전투력 차이별 메달</h3><table class="t"><tr><th>상대 전투력 (내 기준 %) 미만</th><th>이기면 얻는 메달</th><th>상대가 잃는 메달</th></tr>'+
  T.map((t,i)=>'<tr><td>'+(i===T.length-1?'그 이상 (나머지 전부)<input type="hidden" id="pvT'+i+'a" value="99999">':'<input type="number" id="pvT'+i+'a" value="'+t[0]+'" style="width:80px"> %')+'</td><td><input type="number" id="pvT'+i+'b" value="'+t[1]+'" style="width:70px"></td><td><input type="number" id="pvT'+i+'c" value="'+t[2]+'" style="width:70px"></td></tr>').join('')+'</table>'+
  '<p class="muted" style="margin:6px 0">공격에 지면 공격자는 -'+PVP_LOSE+', 방어에 성공하면 방어자는 +'+DEF_WIN+' (그대로).</p>'+
  (main?'<div style="display:flex;gap:8px;margin-top:8px"><button class="btn soft sm" data-x="pvpDef">기본값</button><button class="btn teal sm" data-x="pvpSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+'</div>';}
MAIN_ONLY.add('pvpSave');
Object.assign(AD,{
 pvpDef(){cfg.pvp=null;render();toast('기본값을 불러왔어요. [저장]을 눌러야 적용돼요.');},
 async pvpSave(){const g=id=>+document.getElementById(id).value,T=pvpCfg().tiers.map((_,i)=>[g('pvT'+i+'a'),Math.max(0,g('pvT'+i+'b')),Math.max(0,g('pvT'+i+'c'))]).sort((a,b)=>a[0]-b[0]);
  cfg.pvp={range:Math.max(0,Math.min(100,g('pvR'))),minN:Math.max(0,g('pvN')),cap:Math.max(0,g('pvC')),tiers:T.map(([u,w,l])=>({u,w,l}))};/* Firestore는 배열 안 배열 저장 불가 → 객체로 */await saveGlobal('대전 약자 보호 설정 변경');}
});
