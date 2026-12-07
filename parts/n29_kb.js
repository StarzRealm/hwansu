/* ===== 깐부대전 (2:2 협동 · 실시간 · AI 상대 최대 30라운드) · 그림: i/kb/ (없으면 단체전 그림·기본 모양으로 대신) =====
   방: kbroom/{주_uidA_uidB} (진행 상태, 방장만 씀) · 각자: kbroom/{방}/m/{uid} (접속·라인업·준비·투표, 본인만 씀) */
const KB_MAXR=30,KB_TRIES=3,KB_STALE=25000,KB_BEAT=8000;
const KB_OPT={heal:['체력 회복','살아 있는 환수 모두 체력 40% 회복','kb_c_heal','💚'],rev:['되살리기','쓰러진 환수 1마리를 체력 50%로 되살려요','kb_c_heal','✨'],coin:['코인 보따리','등반이 끝나면 환수코인 +15','kb_c_coin','💰'],
 atk:['공격 강화','이번 등반 동안 공격력 +12%','kb_c_atk','⚔️'],def:['방어 강화','이번 등반 동안 방어력·체력 +12%','kb_c_def','🛡️'],box:['보물 상자','등반이 끝나면 무작위 보물 1개','kb_c_box','🎁']};
const KB_BOX=[['sus_m',1,40],['sec_t180',1,30],['sus_l',1,15],['egg_n',1,10],['egg_yy',1,5]];
function kbDef(){return{open:0,pairs:{wk:'',list:[]},ms:[{r:10,rw:{coins:30}},{r:20,rw:{coins:60,items:{egg_yy:1}}},{r:30,rw:{coins:100,items:{egg_dk:1}}}]};}
function kbCfg(){const c=Object.assign(kbDef(),(cfg&&cfg.kb)||{});if(!c.pairs||!Array.isArray(c.pairs.list))c.pairs={wk:'',list:[]};c.ms=kbDef().ms;return c;}
function kbOpen(){return !!(kbCfg().open||(typeof TEST!=='undefined'&&TEST));}
function kbWk(t){return sunKey(t);}
// 깐부 짝은 'uidA|uidB' 글자로 저장해요 (Firestore는 배열 안 배열을 못 담아요)
function kbPairs(){const C=kbCfg();if(C.pairs.wk!==kbWk(now()))return [];return C.pairs.list.map(x=>Array.isArray(x)?x:String(x).split('|')).filter(p=>p.length===2&&p[0]&&p[1]);}
function kbPair(uid){return kbPairs().find(p=>p.includes(uid))||null;}
function kbRid(P){return kbWk(now())+'_'+P.slice().sort().join('_');}
// 라운드 보상: 5의 배수 라운드는 물건, 나머지는 코인
function kbRoundRw(r){const ki=n=>({ki:n});if(r%5)return{coins:2+Math.floor(r/5)};
 return({5:ki(1),10:{items:{egg_n:1}},15:{ki:2,items:{sus_m:1}},20:{items:{egg_yy:1}},25:{ki:3,items:{sec_t480:1}},30:{items:{egg_dk:1,egg_yy:1}}})[r]||{coins:5};}
function kbRwAdd(T,R){T.coins=(T.coins||0)+(R.coins||0);T.ki=(T.ki||0)+(R.ki||0);if(R.items){T.items=T.items||{};for(const k in R.items)T.items[k]=(T.items[k]||0)+R.items[k];}return T;}
function kbRwTxt(R){const a=[];if(R.coins)a.push('환수코인 '+R.coins);if(R.ki)a.push('기운세트 '+R.ki);for(const k in (R.items||{}))a.push((ITEMS[k]?ITEMS[k].n:k)+' '+R.items[k]);return a.join(' · ')||'없음';}
function kbGrant(R){acc.coins=(acc.coins||0)+(R.coins||0);if(R.ki)for(const k in KI)acc.inv[KI[k]]=(acc.inv[KI[k]]||0)+R.ki;for(const k in (R.items||{}))acc.inv[k]=(acc.inv[k]||0)+R.items[k];}
/* 적: 도깨비알 계통 환수. 1라운드 2단계 → 30라운드 12단계·최대 레벨·최대 각성·신화 장비 +9 */
const KB_DK=(()=>{const L={};for(let no=282;no<=408;no++){const F=FORMS[no];if(!F||!F.dk)continue;(L[F.st]=L[F.st]||[]).push(no);}return L;})();
function kbEnemy(r,R){const t=(r-1)/(KB_MAXR-1),stL=Object.keys(KB_DK).map(Number).sort((a,b)=>a-b),want=2+Math.round(10*t),st=stL.reduce((a,b)=>Math.abs(b-want)<Math.abs(a-want)?b:a,stL[0]);
 const pool=KB_DK[st],no=pool[Math.floor(R()*pool.length)],lv=Math.max(1,Math.round(maxLv(st)*(.6+.4*t))),star=r>=KB_MAXR?STAR_MAX(no):Math.floor(STAR_MAX(no)*t*t),s=petStats(no,st,lv,star);
 const g=Math.min(5,Math.floor(6*t*t)),p=Math.round(MAXP[g]*t),k=f=>1+f*p;
 s.atk+=GS.w.atk[g]*k(.1);s.pen+=GS.w.pen[g]*k(.1);s.def+=GS.a.def[g]*k(.1)+NG_OPT.def.v[g]*k(.05);s.hp+=GS.a.hp[g]*k(.1)+NG_OPT.hp.v[g]*.4*k(.05);s.crit+=GS.s.crit[g]*k(.05)+NG_OPT.crit.v[g]*.4*k(.05);s.eva+=GS.s.eva[g]*k(.05)+NG_OPT.eva.v[g]*.4*k(.05);
 for(const x in s)s[x]=Math.round(s[x]);return{no,st,lv,star,el:ELOF[no]||'neutral',cp:powerOf(s),bs:{hp:s.hp,atk:s.atk,def:s.def,eva:s.eva,pen:s.pen,crit:s.crit}};}
/* 한 라운드 계산: 내 환수 1 + 깐부 환수 1 vs 적 2 · 쓰러지면 그 사람의 다음 환수가 바로 나와요 */
function kbSim(S,E,seed){const R=seeded(seed),bf=S.buf||{},mul=(st,a,d)=>Object.assign({},st,{atk:st.atk*(1+a),def:st.def*(1+d),hp:st.hp*(1+d)});
 const P=[0,1].map(i=>({line:S.line[i].map(x=>mul(snapStats(x),bf.atk||0,bf.def||0)),hp:S.hp[i].slice(),idx:S.idx[i],el:S.line[i].map(x=>x.el)}));
 const EN=E.map(e=>({s:snapStats(e),hp:snapStats(e).hp,max:snapStats(e).hp,el:e.el,cp:e.cp}));const log=[];let turn=0;
 const cur=i=>P[i].idx<P[i].line.length?P[i]:null,aliveE=()=>EN.filter(e=>e.hp>0);
 while(aliveE().length&&(cur(0)||cur(1))&&turn<160){const acts=[['t',0],['t',1],['e',0],['e',1]].map(a=>[R(),a]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
  for(const [sd,i] of acts){if(!aliveE().length||!(cur(0)||cur(1)))break;turn++;
   if(sd==='t'){const p=cur(i);if(!p)continue;const me=p.line[p.idx],el=p.el[p.idx],E2=aliveE(),av=E2.filter(e=>isAdv(el,e.el)),t=(av.length?av:E2).slice().sort((x,y)=>x.hp/x.max-y.hp/y.max)[0],ti=EN.indexOf(t),r=hitCalc(me,t.s,R);t.hp=Math.max(0,t.hp-r.dmg);log.push([0,i,ti,r.dmg,r.crit,r.miss,r.adv,t.hp]);}
   else{const e=EN[i];if(e.hp<=0)continue;const C=[0,1].filter(k=>cur(k));if(!C.length)break;const lo=C.slice().sort((x,y)=>P[x].hp[P[x].idx]/P[x].line[P[x].idx].hp-P[y].hp[P[y].idx]/P[y].line[P[y].idx].hp)[0],k=R()<.6?lo:C[Math.floor(R()*C.length)],p=P[k],r=hitCalc(e.s,p.line[p.idx],R);
    p.hp[p.idx]=Math.max(0,p.hp[p.idx]-r.dmg);if(r.back)e.hp=Math.max(0,e.hp-r.back);log.push([1,i,k,r.dmg,r.crit,r.miss,r.adv,p.hp[p.idx],e.hp,r.back||0]);if(p.hp[p.idx]<=0){p.idx++;while(p.idx<p.line.length&&p.hp[p.idx]<=0)p.idx++;log.push(['s',k,p.idx]);}}}}
 return{win:!aliveE().length,log,hp:P.map(p=>p.hp),idx:P.map(p=>p.idx),emax:EN.map(e=>e.max)};}

/* --- 실시간 방 --- */
const KB={rid:null,pair:null,room:null,mem:{},un:[],beat:0,play:null,busy:0,lastAct:''};
function kbMe(){return acc&&acc.uid;}
function kbHost(){const P=KB.pair;if(!P)return false;const on=u=>{const m=KB.mem[u];return m&&Date.now()-(m.online||0)<KB_STALE;},a=P.slice().sort();return (on(a[0])?a[0]:a[1])===kbMe();}
function kbOn(u){const m=KB.mem[u];return !!(m&&Date.now()-(m.online||0)<KB_STALE);}
function kbOther(){return KB.pair?KB.pair.find(u=>u!==kbMe()):null;}
async function kbEnter(){const P=kbPair(kbMe());if(!P)return toast('이번 주 깐부가 아직 정해지지 않았어요.');KB.pair=P;KB.rid=kbRid(P);
 const ref=db.doc('kbroom/'+KB.rid);try{const s=await ref.get();if(!s.exists)await ref.set({rid:KB.rid,wk:kbWk(now()),mem:P,state:'lobby',tries:0,best:0,ph:0,t:Date.now()});}catch(e){return toast('깐부방을 열지 못했어요.');}
 await kbMeSet({online:Date.now()},true);
 KB.un.forEach(f=>{try{f();}catch(e){}});KB.un=[ref.onSnapshot(s=>{KB.room=s.exists?kbNorm(s.data()):null;kbTick();})].concat(P.map(u=>db.doc('kbroom/'+KB.rid+'/m/'+u).onSnapshot(s=>{if(s.exists)KB.mem[u]=s.data();kbTick();})));
 clearInterval(KB.beat);KB.beat=setInterval(()=>{if(!document.getElementById('kbw'))return kbLeave();kbMeSet({online:Date.now()});kbTick();},KB_BEAT);
 const L=document.getElementById('layer');L.innerHTML='<div class="kbw" id="kbw"><div class="kbin" id="kbin"></div></div>';document.documentElement.classList.add('dgon');kbDraw();}
function kbLeave(){KB.un.forEach(f=>{try{f();}catch(e){}});KB.un=[];clearInterval(KB.beat);if(KB.rid&&acc)db.doc('kbroom/'+KB.rid+'/m/'+kbMe()).update({online:0}).catch(()=>{});KB.rid=null;KB.play=null;document.documentElement.classList.remove('dgon');}
async function kbMeSet(o,create){const ref=db.doc('kbroom/'+KB.rid+'/m/'+kbMe());const base={uid:kbMe(),nick:acc.nick||acc.id};try{if(create){const s=await ref.get();if(!s.exists){await ref.set(Object.assign(base,{line:[],ready:false,vote:null},o));return;}}await ref.update(Object.assign({nick:base.nick},o));}catch(e){}}
// Firestore는 배열 안 배열을 못 담아서 진행 상태는 글자(JSON)로 저장해요
function kbNorm(d){if(!d)return null;const r=Object.assign({},d);try{r.run=d.runS?JSON.parse(d.runS):null;if(d.bt){r.bt=Object.assign({},d.bt,{E:JSON.parse(d.bt.ES||'[]'),res:JSON.parse(d.bt.resS||'{}')});}}catch(e){}return r;}
async function kbRoomSet(o){if(!KB.rid)return;const w=Object.assign({t:Date.now()},o);if('run' in w){w.runS=w.run?JSON.stringify(w.run):null;delete w.run;}
 if(w.bt){const b=w.bt;w.bt={key:b.key,r:b.r,at:b.at,done:b.done||0,logS:b.logS,ES:b.ES||JSON.stringify(b.E||[]),resS:b.resS||JSON.stringify(b.res||{})};}
 try{await db.doc('kbroom/'+KB.rid).update(w);}catch(e){console.warn('kbRoomSet',e);}}
function kbTick(){if(!document.getElementById('kbw'))return;const R=KB.room;if(!R)return kbDraw();
 if(kbHost()&&!KB.busy)kbHostStep();
 if(R.state==='battle'&&R.bt&&(!KB.play||KB.play.key!==R.bt.key))kbPlay(R.bt);
 kbDraw();}
// 방장이 하는 일: 시작 · 라운드 계산 · 선택지 적용 · 끝내기
async function kbHostStep(){const R=KB.room,P=KB.pair,me=kbMe(),o=kbOther();if(!R)return;KB.busy=1;try{
 if(R.state==='lobby'){const ma=KB.mem[P[0]],mb=KB.mem[P[1]];if(ma&&mb&&ma.ready&&mb.ready&&kbOn(P[0])&&kbOn(P[1])&&(R.tries||0)<KB_TRIES&&(ma.line||[]).length&&(mb.line||[]).length){
   const line=[ma.line,mb.line],run={id:Date.now()+'_'+Math.floor(Math.random()*1e6),seed:Math.floor(Math.random()*4294967296),line,hp:line.map(L=>L.map(x=>snapStats(x).hp)),idx:[0,0],buf:{},rw:{},r:0};
   await kbRoomSet({state:'battle',tries:(R.tries||0)+1,run,bt:null,ph:(R.ph||0)+1});await Promise.all(P.map(u=>u===me?kbMeSet({ready:false,vote:null}):Promise.resolve()));}return;}
 if(R.state==='battle'&&R.run&&!R.bt){await kbNextRound();return;}
 if(R.state==='battle'&&R.bt&&R.bt.done){const run=Object.assign({},R.run),b=R.bt;run.hp=b.res.hp;run.idx=b.res.idx;run.r=b.r;
   if(!b.res.win){await kbRoomSet({state:'end',run,best:Math.max(R.best||0,b.r-1),last:{id:run.id,r:b.r-1,rw:run.rw,at:Date.now()},bt:null});return;}
   run.rw=kbRwAdd(Object.assign({},run.rw),kbRoundRw(b.r));
   if(b.r>=KB_MAXR){await kbRoomSet({state:'end',run,best:KB_MAXR,last:{id:run.id,r:KB_MAXR,rw:run.rw,at:Date.now(),clear:1},bt:null});return;}
   if(b.r%5===0){const ks=Object.keys(KB_OPT).filter(k=>k!=='rev'||run.idx.some((ix,i)=>ix>0)),rr=seeded(run.seed+b.r),opts=ks.map(k=>[rr(),k]).sort((x,y)=>x[0]-y[0]).slice(0,3).map(x=>x[1]);
    await kbRoomSet({state:'choice',run,opts,bt:null,best:Math.max(R.best||0,b.r)});return;}
   await kbRoomSet({run,bt:null,best:Math.max(R.best||0,b.r)});return;}
 if(R.state==='choice'){const va=KB.mem[me]&&KB.mem[me].vote,vb=KB.mem[o]&&KB.mem[o].vote,r=R.run.r,ok=x=>x&&x.r===r&&R.opts.includes(x.k);
   const pick=ok(va)&&(!kbOn(o)||(ok(vb)&&vb.k===va.k))?va.k:null;if(!pick)return;const run=JSON.parse(JSON.stringify(R.run)),mx=run.line.map(L=>L.map(x=>snapStats(x).hp));
   if(pick==='heal')run.hp=run.hp.map((H,i)=>H.map((h,j)=>h>0?Math.min(mx[i][j],h+mx[i][j]*.4):0));
   if(pick==='rev'){let best=null;run.hp.forEach((H,i)=>H.forEach((h,j)=>{if(h<=0&&(!best||mx[i][j]>best[2]))best=[i,j,mx[i][j]];}));if(best){run.hp[best[0]][best[1]]=best[2]*.5;run.idx=run.hp.map(H=>{const k=H.findIndex(h=>h>0);return k<0?H.length:k;});}}
   if(pick==='coin')run.rw=kbRwAdd(run.rw||{},{coins:15});
   if(pick==='atk')run.buf.atk=(run.buf.atk||0)+.12;if(pick==='def')run.buf.def=(run.buf.def||0)+.12;
   if(pick==='box'){const rr=seeded(run.seed+r*7),tot=KB_BOX.reduce((a,x)=>a+x[2],0);let v=rr()*tot,it=KB_BOX[0];for(const x of KB_BOX){v-=x[2];if(v<0){it=x;break;}}run.rw=kbRwAdd(run.rw||{},{items:{[it[0]]:it[1]}});}
   run.picks=(run.picks||[]).concat([pick]);await kbRoomSet({state:'battle',run,opts:null,bt:null});return;}
 }finally{KB.busy=0;}}
async function kbNextRound(){const R=KB.room,run=R.run,r=(run.r||0)+1,rr=seeded(run.seed+r*101),E=[kbEnemy(r,rr),kbEnemy(r,rr)],res=kbSim({line:run.line,hp:run.hp,idx:run.idx,buf:run.buf},E,run.seed+r);
 await kbRoomSet({bt:{key:run.id+'_'+r,r,E,logS:JSON.stringify(res.log),res,at:Date.now()+1200,done:0}});}
/* --- 화면 --- */
function kbIm(k,ext){return 'i/kb/'+k+'.'+(ext||'png')+'?'+IMG_V;}
function kbIc(k,emo,cls){return '<img class="px '+(cls||'')+'" src="'+kbIm(k)+'" alt="" onerror="this.outerHTML=\'<span class=&quot;kbemo '+(cls||'')+'&quot;>'+emo+'</span>\'">';}
function kbDraw(){const el=document.getElementById('kbin');if(!el)return;const R=KB.room,P=KB.pair||[],me=kbMe(),o=kbOther();
 if(KB.play&&R&&R.state==='battle'&&R.bt&&KB.play.key===R.bt.key&&!KB.play.done)return;
 const mm=KB.mem[me]||{},mo=KB.mem[o]||{},tries=R?R.tries||0:0,left=Math.max(0,KB_TRIES-tries);
 const head='<div class="kbhead"><span class="kbtt">'+kbIc('kb_seal','🤝','kbseal')+'<b class="serif">깐부대전</b></span><span>이번 주 최고 <b>'+(R?R.best||0:0)+'</b> / '+KB_MAXR+'라운드 · 남은 도전 <b>'+left+'/'+KB_TRIES+'</b></span><button class="btn soft sm" data-kb="exit">나가기</button></div>';
 const slot=(u,m,mine)=>{const on=kbOn(u),L=(m.line||[]);return '<div class="kbslotw"><div class="kbslot'+(on?'':' off')+'"><span class="kbsp">'+(L[0]?'<img class="px" src="'+img(L[0].no)+'" alt="">':'<span class="kbemo">'+(mine?'🙂':'🤝')+'</span>')+'</span><div class="kbsn"><b>'+esc(m.nick||(mine?acc.nick||acc.id:'깐부'))+'</b><small>'+(on?'● 접속 중':'○ 접속 안 함')+'</small></div>'+[0,1,2].map(k=>'<span class="kbsq q'+k+'">'+(L[k]?'<img class="px" src="'+img(L[k].no)+'" alt=""><small>'+fmt(L[k].cp)+'</small>':'<em>'+(k+1)+'</em>')+'</span>').join('')+(m.ready?'<div class="kbready">'+kbIc('kb_ready','✅','kbrd')+'</div>':'')+'</div>'+(m.ready?'<b class="kbrdt">준비 완료</b>':'')+(mine&&R&&R.state==='lobby'?'<div class="kbbtns"><button class="btn soft sm" data-kb="line">라인업 정하기</button><button class="btn '+(m.ready?'ghost':'teal')+' sm" data-kb="ready" '+(L.length&&left?'':'disabled')+'>'+(m.ready?'준비 취소':'준비')+'</button></div>':'')+'</div>';};
 let body='';
 if(!R)body='<p class="muted">방을 불러오는 중…</p>';
 else if(R.state==='lobby'){body='<p class="kbtip">둘 다 접속해서 <b>준비</b>를 누르면 시작해요. 시작하면 라인업은 바꿀 수 없어요. 한 주에 '+KB_TRIES+'번 도전할 수 있어요.</p><div class="kbslots">'+slot(me,mm,1)+slot(o,mo,0)+'</div>'+(left?'':'<p class="kbtip"><b>이번 주 도전을 다 썼어요.</b> 일요일 오전 6시에 새 깐부와 다시 시작해요.</p>')+(R.last?kbLastHtml(R.last):'');}
 else if(R.state==='choice'){const v=mm.vote&&mm.vote.r===R.run.r?mm.vote.k:null,vo=mo.vote&&mo.vote.r===R.run.r?mo.vote.k:null;
  body='<div class="kbround">'+kbIc('kb_round','','kbrdb')+'<b>'+R.run.r+'라운드 돌파!</b></div><p class="kbtip">둘이 상의해서 <b>같은 카드</b>를 골라 주세요. '+(kbOn(o)?'':'(깐부가 접속하지 않아 내가 고르면 바로 정해져요)')+'</p><div class="kbcards">'+R.opts.map(k=>{const O=KB_OPT[k];return '<button class="kbcard'+(v===k?' on':'')+'" data-kbv="'+k+'"><span class="kbci">'+kbIc(O[2],O[3])+'</span><span class="kbct"><b>'+O[0]+'</b><small>'+O[1]+'</small></span>'+(vo===k?'<em>깐부 선택</em>':'')+(v===k?'<i>내 선택</i>':'')+'</button>';}).join('')+'</div>'+(v&&vo&&v!==vo?'<p class="kbwarn">서로 다른 카드를 골랐어요. 같은 카드로 맞춰 주세요.</p>':'')+kbRunHtml(R);}
 else if(R.state==='battle')body='<p class="kbtip">'+(R.run?(R.run.r||0)+1:1)+'라운드 준비 중…</p>'+kbRunHtml(R);
 else if(R.state==='end'){body=kbLastHtml(R.last,1)+'<div class="kbbtns c"><button class="btn teal" data-kb="again" '+(kbHost()?'':'disabled')+'>대기실로</button></div>';kbClaim(R);}
 el.innerHTML=head+body;}
function kbRunHtml(R){const run=R.run;if(!run)return '';const mx=run.line.map(L=>L.map(x=>snapStats(x).hp));
 return '<div class="kbrun">'+[0,1].map(i=>'<div><small>'+esc((KB.mem[KB.pair[i]]||{}).nick||'')+'</small>'+run.line[i].map((x,j)=>{const w=Math.max(0,run.hp[i][j]/mx[i][j]*100);return '<span class="kbrp'+(w<=0?' dead':'')+'"><img class="px" src="'+img(x.no)+'" alt=""><i><i style="width:'+w+'%"></i></i></span>';}).join('')+'</div>').join('')+
  '<p class="muted">쌓인 보상: '+kbRwTxt(run.rw||{})+(run.buf&&(run.buf.atk||run.buf.def)?' · 강화 공격 +'+Math.round((run.buf.atk||0)*100)+'% 방어 +'+Math.round((run.buf.def||0)*100)+'%':'')+'</p></div>';}
function kbLastHtml(L,big){if(!L)return '';return '<div class="kblast'+(big?' big':'')+'"><b class="serif">'+(L.clear?'30라운드 완주!':'등반 끝 · '+L.r+'라운드까지')+'</b><small>받은 보상: '+kbRwTxt(L.rw||{})+'</small></div>';}
// 등반 끝 보상: 두 사람 각자 자기 계정에 받아요 (같은 등반은 한 번만)
function kbClaim(R){const L=R.last;if(!L||!L.id)return;acc.kb=acc.kb||{};const K=acc.kb,wk=kbWk(now());if(K.wk!==wk){K.wk=wk;K.ms=[];}K.got=K.got||{};if(K.got[L.id])return;K.got[L.id]=1;
 const keys=Object.keys(K.got);if(keys.length>30)keys.slice(0,keys.length-30).forEach(k=>delete K.got[k]);
 const R0=JSON.parse(JSON.stringify(L.rw||{})),msg=[];kbGrant(R0);if(kbRwTxt(R0)!=='없음')msg.push(kbRwTxt(R0));
 kbCfg().ms.forEach(({r:m,rw})=>{if((R.best||0)>=m&&!K.ms.includes(m)){K.ms.push(m);kbGrant(rw);msg.push(m+'라운드 달성 보상 '+kbRwTxt(rw));}});
 save();SFX.play('fanfare');if(msg.length)toast('깐부대전 보상: '+msg.join(' / '));}
/* --- 전투 재생 (두 사람 화면에서 같은 시각에 시작) --- */
function kbPlay(bt){const R=KB.room,run=R.run,log=JSON.parse(bt.logS||'[]'),P=KB.pair,el=document.getElementById('kbin');if(!el)return;
 KB.play={key:bt.key,done:false};const st={key:bt.key};const mx=run.line.map(L=>L.map(x=>snapStats(x).hp)),hp=run.hp.map(H=>H.slice()),idx=run.idx.slice(),eh=bt.res.emax.slice(),emx=bt.res.emax;
 const nick=i=>esc((KB.mem[P[i]]||{}).nick||'');fxPreload(run.line.flat().map(x=>x.no).concat(bt.E.map(e=>e.no)));
 const unit=(id,cls,src,mine)=>'<div class="tbu '+cls+'" id="'+id+'"><img class="tbspot" src="i/tb/spot.png?'+IMG_V+'" alt=""><img class="px tbpet" src="'+src+'" alt=""><i class="tbmini"><i></i></i>'+(mine&&!kbOn(P[mine-1])?'<span class="kbai">'+kbIc('kb_ai','🤖')+'</span>':'')+'</div>';
 const bg=bt.r>15?2:1;
 el.innerHTML='<div class="kbbox"><div class="tbf0 kbf" id="kbfield" style="background-image:url('+kbIm('kb_bg'+bg)+'),url(i/tb/bg'+(bg===1?2:3)+'.jpg?'+IMG_V+')"><div class="tbnames"><span>'+nick(0)+' · '+nick(1)+'</span></div><div class="kbrtag">'+kbIc('kb_round','','kbrdb')+'<b>'+bt.r+'라운드</b></div>'+
  unit('kt0','me p0',img(run.line[0][Math.min(idx[0],run.line[0].length-1)].no),1)+unit('kt1','me p2',img(run.line[1][Math.min(idx[1],run.line[1].length-1)].no),2)+unit('ke0','op p0',pim(bt.E[0]))+unit('ke1','op p2',pim(bt.E[1]))+
  '<img class="tbturn" id="kbturn" src="i/tb/turn.png?'+IMG_V+'" alt="" hidden><div id="abfx"></div></div>'+
  '<div class="tbpanel kbpanel"><div class="tbmine kbmine">'+[0,1].map(i=>'<div class="kbrow"><small>'+nick(i)+'</small>'+run.line[i].map((x,j)=>'<span class="kbfa" id="kf'+i+'_'+j+'"><span class="tbfc"><img class="px" src="'+img(x.no)+'" alt=""></span><span class="tbhp"><i id="kh'+i+'_'+j+'"></i></span></span>').join('')+'</div>').join('')+'</div><div class="tbops">'+bt.E.map((e,i)=>'<div class="tbo"><span>'+esc(pnm(e))+'</span><span class="tbhp"><i id="keh'+i+'"></i></span></div>').join('')+'</div></div><div class="abmsg" id="kbMsg">'+bt.r+'라운드 시작!</div></div>';
 const $=id=>document.getElementById(id),alive=()=>KB.play&&KB.play.key===st.key&&$('kbfield'),msg=t=>{const m=$('kbMsg');if(m)m.innerHTML=t;};
 const draw=()=>{[0,1].forEach(i=>run.line[i].forEach((x,j)=>{const w=Math.max(0,hp[i][j]/mx[i][j]*100),b=$('kh'+i+'_'+j);if(b){b.style.width=w+'%';b.style.background=w>50?'#4caf50':w>20?'#f0b429':'#e5484d';}const f=$('kf'+i+'_'+j);if(f){f.classList.toggle('dead',w<=0);f.classList.toggle('cur',j===idx[i]);}}));
  [0,1].forEach(i=>{const w=Math.max(0,eh[i]/emx[i]*100),b=$('keh'+i);if(b){b.style.width=w+'%';b.style.background=w>50?'#4caf50':w>20?'#f0b429':'#e5484d';}const u=$('ke'+i);if(u){u.querySelector('.tbmini i').style.width=w+'%';u.classList.toggle('dead',w<=0);}});
  [0,1].forEach(i=>{const u=$('kt'+i);if(!u)return;const j=Math.min(idx[i],run.line[i].length-1),w=idx[i]>=run.line[i].length?0:Math.max(0,hp[i][j]/mx[i][j]*100);u.querySelector('.tbmini i').style.width=w+'%';u.classList.toggle('dead',w<=0);});};
 const num=(el2,txt,cls)=>{const f=$('abfx'),box=$('kbfield');if(!el2||!f||!box)return;const B=box.getBoundingClientRect(),r=el2.getBoundingClientRect(),n=document.createElement('div');n.className='abdmg '+(cls||'');n.textContent=txt;n.style.left=(r.left-B.left+r.width/2)+'px';n.style.top=(r.top-B.top)+'px';f.appendChild(n);setTimeout(()=>n.remove(),1000);};
 draw();let i=0;const sp=1.6;
 function end(){if(!alive())return;KB.play.done=true;const t=$('kbturn');if(t)t.hidden=true;msg(bt.res.win?'<b style="color:#ffd36e">'+bt.r+'라운드 승리!</b> '+kbRwTxt(kbRoundRw(bt.r)):'<b style="color:#ff8a7a">모든 환수가 쓰러졌어요…</b>');SFX.play(bt.res.win?'fanfare':'sad');
  setTimeout(()=>{if(KB.play&&KB.play.key===st.key){if(kbHost()&&KB.room&&KB.room.bt&&KB.room.bt.key===st.key)kbRoomSet({'bt':Object.assign({},KB.room.bt,{done:1})});kbDraw();}},1800);}
 function step(){if(!alive())return;if(i>=log.length)return end();const e=log[i++];
  if(e[0]==='s'){const [_,k,ni]=e;idx[k]=ni;const u=$('kt'+k);if(u&&ni<run.line[k].length){u.querySelector('.tbpet').src=img(run.line[k][ni].no);u.classList.remove('dead');msg(nick(k)+'의 '+esc(NAMES[run.line[k][ni].no])+' 등장!');SFX.play('whoosh');}else if(u){u.classList.add('dead');msg(nick(k)+'의 환수가 모두 쓰러졌어요!');}draw();return setTimeout(step,Math.round(700/sp));}
  const [sd,a,t,dmg,crit,miss,adv,thp,ehp,bk]=e,ae=$(sd?'ke'+a:'kt'+a),te=$(sd?'kt'+t:'ke'+t),Pa=sd?bt.E[a]:run.line[a][Math.min(idx[a],run.line[a].length-1)],sk=skillOf(Pa),tn=$('kbturn');
  if(tn&&ae){const B=$('kbfield').getBoundingClientRect(),q=ae.getBoundingClientRect();tn.hidden=false;tn.style.left=(q.left-B.left+q.width/2)+'px';tn.style.top=(q.top-B.top-6)+'px';}
  msg(esc(pnm(Pa))+'의 <b>'+esc(sk.n)+'</b>!');if(ae){ae.classList.remove('lunge');void ae.offsetWidth;ae.classList.add('lunge');}
  let hitAt=300;try{const hs=fxSprite(Pa,sk,$('kbfield'),ae.querySelector('.tbpet'),te.querySelector('.tbpet'));hitAt=hs!=null?hs:skillFx(sk,$('kbfield'),ae.querySelector('.tbpet'),te.querySelector('.tbpet'));}catch(x){}
  setTimeout(()=>{if(!alive())return;const ti=te&&te.querySelector('.tbpet');if(sd&&bk)setTimeout(()=>{if(!alive())return;eh[a]=ehp;num(ae&&ae.querySelector('.tbpet'),(miss?'반격 -':'반사 -')+fmt(bk),miss?'crit':'');draw();},200);if(miss){num(ti,'빗나감','miss');}else{if(sd)hp[t][idx[t]]=thp;else eh[t]=thp;if(te){te.classList.remove('hit');void te.offsetWidth;te.classList.add('hit');}num(ti,'-'+fmt(dmg),crit?'crit':adv?'adv':'');SFX.play(crit?'up':'clank');draw();}
   setTimeout(step,Math.round(650/sp));},Math.round(hitAt/sp));}
 const wait=Math.max(0,(bt.at||0)-Date.now());if(Date.now()-(bt.at||0)>log.length*900){i=log.length;log.forEach(e=>{if(e[0]==='s')idx[e[1]]=e[2];else if(e[0]){hp[e[2]][idx[e[2]]]=e[7];if(e[9])eh[e[1]]=e[8];}else eh[e[2]]=e[7];});draw();end();}else setTimeout(step,wait);}
/* --- 라인업 --- */
function kbLineModal(){const L=document.getElementById('kbin');const mm=KB.mem[kbMe()]||{},pk=(KB.pick=KB.pick||(mm.line||[]).map(x=>x.born)),all=pvAll().filter(p=>!noArena(p.no));
 const box=document.createElement('div');box.className='overlay kbov';box.innerHTML='<div class="modal"><b class="serif" style="font-size:20px">깐부대전 라인업</b><p class="muted" style="margin:0">누른 순서대로 1·2·3번으로 나가요. 시작한 뒤에는 바꿀 수 없어요.</p><div class="bmlist">'+all.map(p=>{const k=pk.indexOf(p.born);return '<button class="btn '+(k>=0?'teal':'soft')+' bmrow" data-kbp="'+p.born+'" '+(p.sick!=null?'disabled':'')+'><img class="px" src="'+img(p.no)+'" alt=""><span>'+(k>=0?'<b class="pvbadge">'+(k+1)+'번</b> ':'')+esc(NAMES[p.no])+' · '+stN(p)+' · 전투력 '+fmt(cp(p))+'<small>'+elName(ELOF[p.no])+(p.sick!=null?' · 아픔':'')+'</small></span></button>';}).join('')+'</div><div style="display:flex;gap:8px;justify-content:center"><button class="btn teal" data-kb="linesave" '+(pk.length?'':'disabled')+'>저장</button><button class="btn ghost" data-kb="lineclose">닫기</button></div></div>';
 document.querySelectorAll('.kbov').forEach(x=>x.remove());document.getElementById('kbw').appendChild(box);}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-kb],[data-kbv],[data-kbp]');if(!t||t.disabled)return;e.stopPropagation();const d=t.dataset,R=KB.room;
 if(d.kb==='enter'){SFX.play('tap');return kbEnter();}
 if(d.kb==='exit'){kbLeave();closeLayer();return render();}
 if(d.kb==='line'){KB.pick=null;return kbLineModal();}
 if(d.kb==='lineclose'){document.querySelectorAll('.kbov').forEach(x=>x.remove());return;}
 if(d.kbp){const b=Number(d.kbp),k=KB.pick.indexOf(b);if(k>=0)KB.pick.splice(k,1);else if(KB.pick.length<3)KB.pick.push(b);SFX.play('tap');return kbLineModal();}
 if(d.kb==='linesave'){const all=pvAll(),line=KB.pick.map(b=>all.find(p=>p.born===b)).filter(Boolean).map(p=>Object.assign(petSnap(p),{born:p.born}));document.querySelectorAll('.kbov').forEach(x=>x.remove());await kbMeSet({line,ready:false});SFX.play('equip');return;}
 if(d.kb==='ready'){const m=KB.mem[kbMe()]||{};await kbMeSet({ready:!m.ready});SFX.play('tap');return;}
 if(d.kbv){if(!R||R.state!=='choice')return;await kbMeSet({vote:{r:R.run.r,k:d.kbv}});SFX.play('tap');return;}
 if(d.kb==='again'){if(kbHost())await kbRoomSet({state:'lobby',run:null,bt:null,opts:null});return;}},true);
function vKb(){if(!kbOpen())return krClosed('깐부대전');const P=kbPair(acc.uid),C=kbCfg(),users={};(SO.users||[]).forEach(u=>{users[u.uid]=u;});if(SO.users==null)setTimeout(loadUsers,0);
 const o=P?P.find(u=>u!==acc.uid):null,on=o&&users[o]?users[o].nick||users[o].id:'깐부';
 return '<div class="kbwrap"><div class="kbban" style="background-image:url('+kbIm('kb_banner')+'),url(i/tb/banner.jpg?'+IMG_V+')"><b class="serif">깐부대전</b><small>깐부와 함께 AI 상대로 최대 '+KB_MAXR+'라운드 · 2:2 실시간 협동</small></div>'+
  '<div class="card kbinfo">'+(P?'<div class="kbpair">'+kbIc('kb_seal','🤝','kbseal')+'<div><small>이번 주 나의 깐부</small><b class="serif">'+esc(on)+'</b></div></div><button class="btn teal kbgo" data-kb="enter">깐부방 입장</button>':'<p class="muted" style="margin:0">이번 주 깐부가 아직 정해지지 않았어요. 매주 일요일 운영자가 깐부를 정해 줘요.</p>')+
  '<h3 class="krh3 serif">규칙</h3><ul class="kbrules"><li>둘 다 접속해서 각자 환수 3마리 라인업을 정하고 준비하면 시작해요. 시작하면 라인업은 바꿀 수 없어요.</li><li>한 라운드는 <b>내 환수 1 + 깐부 환수 1 vs AI 2마리</b>. 체력은 이어지고, 쓰러지면 다음 환수가 바로 나와요.</li><li>갈수록 적이 강해져요. '+KB_MAXR+'라운드 적은 최대 각성·신화 장비를 갖춘 12단계 도깨비 환수예요. 상성을 노려 보세요.</li><li>5라운드마다 둘이 상의해서 강화 카드 하나를 골라요.</li><li>라운드마다 환수코인, 5라운드마다 기운세트·알 같은 보상이 쌓이고, 등반이 끝나면 <b>두 사람 모두</b> 받아요.</li><li>깐부가 중간에 나가면 깐부 환수는 AI가 대신 싸우고, 다시 들어오면 이어서 봐요.</li><li>한 주에 '+KB_TRIES+'번 도전할 수 있어요. 이번 주 최고 라운드에 따라 '+C.ms.map(({r:m,rw})=>m+'라운드: '+kbRwTxt(rw)).join(' · ')+' 를 한 번씩 더 받아요.</li></ul></div></div>';}
/* --- 운영자: 깐부 정하기 (직접 · 룰렛) --- */
const KBA={users:null,sel:{},spin:0};
async function kbAdmUsers(){try{const q=await db.collection('accounts').get();KBA.users=q.docs.map(d=>d.data()).filter(a=>a&&a.uid&&!a.deleted).map(a=>({uid:a.uid,id:a.id,nick:a.nick||a.id}));}catch(e){KBA.users=[];}if(MODE==='admin'&&AS.tab==='kbcfg')render();}
function aKbCfg(){const C=kbCfg(),wk=kbWk(now()),cur=kbPairs();if(!KBA.users)kbAdmUsers();const U=KBA.users||[],nm=u=>{const x=U.find(y=>y.uid===u);return x?esc(x.nick)+' <small class="muted">('+esc(x.id)+')</small>':esc(u);},used=new Set(cur.flat());
 return '<div class="card adm"><h2>깐부대전</h2>'+admOpenRow('kb',C.open)+'<p class="muted">매주 일요일 오전 6시에 깐부가 풀려요. 새 주가 되면 아래에서 깐부를 다시 정해 주세요. (이번 주: '+wk+')</p>'+
 '<h3 class="serif adh3">이번 주 깐부 ('+cur.length+'팀)</h3>'+(cur.length?'<table class="t"><tr><th>팀</th><th>깐부</th><th></th></tr>'+cur.map((p,i)=>'<tr><td>'+(i+1)+'</td><td>'+nm(p[0])+' 🤝 '+nm(p[1])+'</td><td>'+(isMain()?'<button class="btn red sm" data-x="kbDel" data-i="'+i+'">풀기</button>':'')+'</td></tr>').join('')+'</table>':'<p class="muted">아직 없어요.</p>')+
 (isMain()?'<h3 class="serif adh3">직접 정하기</h3><div class="admrow"><select id="kbA"><option value="">유저 1</option>'+U.filter(u=>!used.has(u.uid)).map(u=>'<option value="'+u.uid+'">'+esc(u.nick)+' ('+esc(u.id)+')</option>').join('')+'</select><select id="kbB"><option value="">유저 2</option>'+U.filter(u=>!used.has(u.uid)).map(u=>'<option value="'+u.uid+'">'+esc(u.nick)+' ('+esc(u.id)+')</option>').join('')+'</select><button class="btn teal sm" data-x="kbAdd">깐부 맺기</button></div>'+
 '<h3 class="serif adh3">룰렛으로 정하기</h3><p class="muted">참가할 유저를 고르고 룰렛을 돌리면 무작위로 둘씩 짝지어요. (홀수면 한 명은 남아요 · 이미 깐부가 있는 유저는 빠져요)</p><div class="kbsel">'+U.filter(u=>!used.has(u.uid)).map(u=>'<label class="gmchk"><input type="checkbox" class="kbck" value="'+u.uid+'"'+(KBA.sel[u.uid]?' checked':'')+'>'+esc(u.nick)+'</label>').join('')+'</div>'+
 '<div class="kbwheel"><img class="px" id="kbWheel" src="'+kbIm('kb_wheel')+'" alt="" onerror="this.style.display=\'none\'"><img class="px kbpin" src="'+kbIm('kb_pin')+'" alt="" onerror="this.style.display=\'none\'"></div><div class="admrow"><button class="btn teal" data-x="kbSpin">룰렛 돌리기</button><button class="btn soft sm" data-x="kbAll">모두 고르기</button></div><div id="kbSpinRes"></div>':'')+
 '<h3 class="serif adh3">달성 보상 (이번 주 최고 라운드 · 한 번씩)</h3><p class="muted">'+C.ms.map(({r:m,rw})=>m+'라운드: '+kbRwTxt(rw)).join('<br>')+'</p><p class="muted">라운드 보상: 1~4라운드 코인 2 · 6~9라운드 코인 3 … · 5라운드 기운세트 1 · 10라운드 환수알 · 15라운드 기운세트 2+수상한 기운(중) · 20라운드 음양알 · 25라운드 기운세트 3+시간단축비서(8시간) · 30라운드 도깨비알+음양알</p></div>';}
async function kbSaveList(list,why){const wk=kbWk(now());cfg.kb=Object.assign({},cfg.kb||{},{pairs:{wk,list:list.map(p=>Array.isArray(p)?p.join('|'):String(p))}});delete cfg.kb.ms;try{await saveGlobal(why);}catch(e){toast('저장 실패: '+(e&&e.message||e));}render();}
MAIN_ONLY.add('kbAdd');MAIN_ONLY.add('kbDel');MAIN_ONLY.add('kbSpin');
Object.assign(AD,{
 async kbAdd(){const a=document.getElementById('kbA').value,b=document.getElementById('kbB').value;if(!a||!b||a===b)return toast('서로 다른 유저 두 명을 골라 주세요.');if(kbPairs().some(p=>p.includes(a)||p.includes(b)))return toast('이미 깐부가 있는 유저예요.');const cur=kbPairs().slice();cur.push([a,b]);await kbSaveList(cur,'깐부 맺기');},
 async kbDel(t){const cur=kbPairs().slice();cur.splice(+t.dataset.i,1);await kbSaveList(cur,'깐부 풀기');},
 kbAll(){document.querySelectorAll('.kbck').forEach(c=>{c.checked=true;KBA.sel[c.value]=1;});},
 async kbSpin(){const ids=[...document.querySelectorAll('.kbck:checked')].map(c=>c.value);if(ids.length<2)return toast('두 명 이상 골라 주세요.');
  const w=document.getElementById('kbWheel');if(w){KBA.spin+=1440+Math.floor(Math.random()*360);w.style.transition='transform 2.6s cubic-bezier(.15,.8,.2,1)';w.style.transform='rotate('+KBA.spin+'deg)';}
  await new Promise(r=>setTimeout(r,2700));const s=ids.slice();for(let i=s.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s[i],s[j]]=[s[j],s[i]];}
  const add=[];for(let i=0;i+1<s.length;i+=2)add.push([s[i],s[i+1]]);const cur=kbPairs().slice();KBA.sel={};
  await kbSaveList(cur.concat(add),'깐부 룰렛 ('+add.length+'팀)'+(s.length%2?' · 1명 남음':''));toast('깐부 '+add.length+'팀을 맺었어요.'+(s.length%2?' 한 명은 짝이 없어 남았어요.':''));}});
if(/[?&](test|mock)/.test(location.search))window.__KB={balMax:(T)=>{const out=[];for(let tr=0;tr<(T||6);tr++){const rr0=seeded(5000+tr),L=[0,1,2].map(()=>kbEnemy(30,rr0)),line=[L,[0,1,2].map(()=>kbEnemy(30,rr0))],st={line,hp:line.map(x=>x.map(y=>snapStats(y).hp)),idx:[0,0],buf:{}};let r;for(r=1;r<=KB_MAXR;r++){const rr=seeded(tr*999+r),E=[kbEnemy(r,rr),kbEnemy(r,rr)],res=kbSim(st,E,tr*77+r);if(!res.win)break;st.hp=res.hp;st.idx=res.idx;if(r%5===0)st.hp=st.hp.map((H,i)=>H.map((h,j)=>h>0?Math.min(snapStats(line[i][j]).hp,h+snapStats(line[i][j]).hp*.4):0));}out.push(r-1);}return out.join(',');},bal:(T,lineCp)=>{const all=acc.slots.filter(Boolean).sort((a,b)=>cp(b)-cp(a)),L=all.slice(0,3).map(p=>petSnap(p)),line=[L,L],out=[];for(let tr=0;tr<(T||4);tr++){const st={line,hp:line.map(x=>x.map(y=>snapStats(y).hp)),idx:[0,0],buf:{}};let r;for(r=1;r<=KB_MAXR;r++){const rr=seeded(tr*999+r),E=[kbEnemy(r,rr),kbEnemy(r,rr)],res=kbSim(st,E,tr*77+r);if(!res.win)break;st.hp=res.hp;st.idx=res.idx;if(r%5===0)st.hp=st.hp.map((H,i)=>H.map((h,j)=>h>0?Math.min(snapStats(line[i][j]).hp,h+snapStats(line[i][j]).hp*.4):0));}out.push(r-1);}
 const e=r=>kbEnemy(r,seeded(1));return 'team '+L.map(x=>NAMES[x.no]+x.cp).join(',')+' reached '+out.join(',')+' | enemy cp r1 '+e(1).cp+' r10 '+e(10).cp+' r20 '+e(20).cp+' r30 '+e(30).cp+' '+NAMES[e(30).no];},KB,kbSim,kbEnemy,kbRoundRw,kbPair,kbRid,kbHost,kbEnter,kbLeave,kbCfg};
