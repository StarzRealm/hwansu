/* ================= 선계주막 · 경영 미니게임 (v296 · PC 웹 전용) =================
   - 5분 · 손님 28명(마지막 30초 마감 러시) · 자리 8개 · 주문 → 솥에 재료 → 조리 → 서빙 → 계산 → 치우기
   - 플레이어: 선반 재료를 솥에 끌어 넣고(눌러서도 돼요) 「조리」, 주문표 순서 바꾸기, 간식 내주기, 도깨비 쫓기, 밀린 일 직접 거들기(직원 50% 속도)
   - 직원: 화 요리 · 수 잔 따르기 · 목 서빙 · 금 치우기 · 토 계산·문지기(도둑 절반 자동) · 음양 비어 있는 일 75% · 두 번째 속성 일은 50%
   - 화면은 1280×720 무대를 창 크기에 맞춰 줄여요 · 로직(jmgStep)은 화면과 따로라 시뮬레이션에도 써요 */
const JMG={G:null,raf:0,last:0,sel:null,drag:null};
const jmgR=G=>{G.seed=(Math.imul(G.seed^(G.seed>>>15),2246822507)+12345)>>>0;return G.seed/4294967296;};
/* 테이블 자리 (1280×720 무대 · 손님 발밑 = 테이블 윗면) */
const JMG_TB=[[331,346],[541,346],[747,346],[960,346],[320,446],[540,446],[760,446],[980,446]];
const JMG_SH=i=>[69+127*(i%10),570+(i<10?43:106)];
/* ----- 판 만들기 ----- */
/* opt: {staff:[{st,cp,el,el2}], menu, drinks:[{k,a,cups}], shelf:{k:n}, snack:[k], dex, rank, taste, regular, practice, seed, nCust} */
/* v296: 직원 단계별 일 속도 배수 (뉴비 구성이 기획 목표 34~38코인에 맞게) · [0]은 안 써요 */
const JM_STF=[1,.66,.66,.66,.66,.66,.66,.72,.78,.85,.9,.95,1];
if(/[?&](test|mock)/.test(location.search))window.__JMSTF=JM_STF;
function jmgNew(o){const G={t:0,dur:o.practice?90:JM_GAME.dur,seed:o.seed>>>0||1,practice:!!o.practice,score:0,served:0,left:0,fails:0,miss:0,perfectOk:1,rank:o.rank||0,taste:o.taste,menu:o.menu.slice(),dex:Object.assign({},o.dex),newDex:[],
  shelf:Object.keys(o.shelf).slice(0,JM_GAME.shelf).map(k=>({k,n:o.shelf[k]})),used:{},drinks:o.drinks.map(d=>Object.assign({},d)),cupUsed:{},snack:o.snack.slice(),snackUsed:0,
  tables:JMG_TB.map((_,i)=>({i,c:null,dirty:0})),cust:[],queue:[],pass:[],tasks:[],thieves:[],fx:[],workers:[],pots:[],ev:[],nCust:o.nCust||(o.practice?3:JM_GAME.cust),regular:o.regular||[],regNext:!!o.regNext,lastLocal:[],done:0,uid:1};
 /* 직원 → 역할별 일꾼 */
 const ROLE={fire:'cook',water:'bar',wood:'serve',metal:'clean',earth:'pay'};
 o.staff.forEach((s,i)=>{const sp=Math.min(2,1+.5*Math.sqrt(Math.max(0,s.cp)/3000))*(JM_STF[Math.max(1,Math.min(12,s.st||1))]||1),W={i,n:s.n||'',no:s.no,el:s.el,sp,roles:{},busy:null,st:s.st};
  if(ROLE[s.el])W.roles[ROLE[s.el]]=1;if(s.el2&&ROLE[s.el2]&&!W.roles[ROLE[s.el2]])W.roles[ROLE[s.el2]]=.5;if(s.el==='yin'||s.el==='yang')W.yy=1;G.workers.push(W);});
 const cooks=G.workers.filter(w=>w.roles.cook===1),yy=G.workers.find(w=>w.yy);
 cooks.forEach(w=>G.pots.push({w:w.i,f:1,cap:jmCan(w.st||1),items:[],st:'idle'}));
 if(!G.pots.length){if(yy)G.pots.push({w:yy.i,f:.75,cap:jmCanYY(yy.st||1),items:[],st:'idle'});else G.pots.push({w:-1,f:.5,cap:5,items:[],st:'idle'});}
 G.barCap=Math.min(...G.workers.filter(w=>w.roles.bar===1).map(w=>jmCan(w.st||1)).concat(G.workers.filter(w=>w.yy).map(w=>jmCanYY(w.st||1)),[5]));
 G.gate=G.workers.some(w=>w.roles.pay===1||(w.yy&&!G.workers.some(x=>x.roles.pay)));
 /* 손님 일정: 처음 2초부터 고르게, 마지막 30초에 남은 손님이 한꺼번에 */
 const N=G.nCust,rushN=G.practice?0:Math.max(2,Math.round(N*.12)),normal=N-rushN,endN=G.dur-JM_GAME.rush-15;
 /* 단체 손님은 2명으로 세요 (모두 N명) */
 for(let i=0,h=0;h<N;i++){const at=h<normal?2+h*(endN-2)/Math.max(1,normal):G.dur-JM_GAME.rush+(h-normal)*1.2;const c=jmgMkCust(G,i,at,N-h);G.cust.push(c);h+=JM_CUST[c.type].two?2:1;}
 /* 도깨비 도둑 3~6번 (1분부터) */
 if(!G.practice){const n=3+Math.floor(jmgR(G)*4);for(let i=0;i<n;i++){const L=Object.keys(JM_THIEF).filter(k=>JM_THIEF[k].rep?G.rank>=1:true);const k=L[Math.floor(jmgR(G)*L.length)],T=JM_THIEF[k],at=Math.max(T.from,60)+jmgR(G)*(G.dur-30-Math.max(T.from,60));G.thieves.push({id:G.uid++,k,at,hp:T.hits,st:'wait'});}}
 return G;}
function jmgMenuOk(G,k){const D=JM_DISH[k];if(!D)return false;if(G.dex[k]){const need=D[2];return need.every(x=>JM_BRW[x]?false:G.shelf.some(s=>s.k===x&&s.n>0));}return true;}
function jmgMkCust(G,i,at,room){const W=[['walker',10],['local',6],['gourmet',3]];if(room>=2)W.push(['group',3]);const hasSul=G.drinks.some(d=>JM_BRW[d.k][3]==='s');if(hasSul)W.push(['drinker',3]);
 let type;if(i===0&&G.regNext)type='local';else{if(G.rank>=3&&!G.cust.some(c=>c.type==='vip')&&jmgR(G)<.12&&G.drinks.some(d=>JM_BRW[d.k][3]==='s'&&JM_BRW[d.k][1]<=2))type='vip';else{const tw=W.reduce((a,x)=>a+x[1],0);let r=jmgR(G)*tw;for(const [k,w] of W){r-=w;if(r<0){type=k;break;}}}}
 if(G.practice)type='walker';const C=JM_CUST[type];return{id:G.uid++,i,type,look:jmgR(G)<.5?'a':'b',at,st:'out',tb:null,pat:100,patS:C.pat,orders:[],fast:1,score:0,line:null,lineT:0};}
function jmgPickDish(G,c){const M=G.menu.filter(k=>jmgMenuOk(G,k));if(!M.length)return null;let L=M;
 if(c.type==='gourmet'){const g=M.filter(k=>JM_DISH[k][1]<=3);if(g.length)L=g;else{const best=Math.min(...M.map(k=>JM_DISH[k][1]));L=M.filter(k=>JM_DISH[k][1]===best);c.noFast=1;}}
 else if(c.type==='vip'){const g=M.filter(k=>JM_DISH[k][1]<=2);if(g.length)L=g;}
 else if(c.type==='local'){const r=G.regular.filter(k=>M.includes(k));if(r.length)L=r;}
 if(c.type!=='vip'&&c.type!=='gourmet'&&G.taste&&jmgR(G)<.45){const t=L.filter(k=>JM_DISH[k][3]===G.taste);if(t.length)L=t;}
 return L[Math.floor(jmgR(G)*L.length)];}
function jmgPickDrink(G,c){let L=G.drinks.filter(d=>d.cups+d.bottles*4>0&&JM_BRW[d.k][1]>=G.barCap);if(c.type==='drinker'||c.type==='vip'){const s=L.filter(d=>JM_BRW[d.k][3]==='s'&&(c.type!=='vip'||JM_BRW[d.k][1]<=2));if(s.length)L=s;}if(!L.length)return null;const d=L[Math.floor(jmgR(G)*L.length)];return d.k+':'+d.a;}
/* ----- 한 걸음 (dt초) ----- */
function jmgStep(G,dt){if(G.done)return;G.t+=dt;const t=G.t;
 /* 도착 → 줄 → 자리 */
 G.cust.forEach(c=>{if(c.st==='out'&&t>=c.at){c.st='queue';G.queue.push(c.id);}});
 while(G.queue.length){const tb=G.tables.find(x=>!x.c&&!x.dirty);if(!tb)break;const c=jmgC(G,G.queue.shift());c.tb=tb.i;tb.c=c.id;c.st='wait';const n=JM_CUST[c.type].two?2:1;
  for(let j=0;j<n;j++){const d=jmgPickDish(G,c),k=jmgPickDrink(G,c);if(!d){c.st='leave';break;}c.orders.push({d,dk:k,dd:0,kd:!k,fail:0,cupQ:0});}
  if(c.st==='leave'){jmgLeave(G,c,'sold');}}
 /* 인내심 */
 G.cust.forEach(c=>{if(c.st==='queue'||c.st==='wait'){c.pat-=dt*100/c.patS;if(c.pat<=50&&c.fast&&c.st==='wait'&&!c.lateSaid){c.lateSaid=1;jmgSay(G,c,'late');}if(c.pat<=0){c.pat=0;jmgLeave(G,c,'angry');}}
  if(c.st==='eat'&&t>=c.eatE){c.st='pay';}if(c.line&&t>c.lineT)c.line=null;});
 /* 솥 */
 G.pots.forEach(p=>{if(p.st==='cook'&&t>=p.e){p.st='done';}});
 /* 일 진행 */
 G.tasks=G.tasks.filter(k=>{if(t<k.e)return true;jmgFinish(G,k);if(k.w!=null){const W=G.workers[k.w];if(W)W.busy=null;}return false;});
 G.workers.forEach(W=>{if(!W.busy)jmgAuto(G,W);});
 /* 도둑 */
 G.thieves.forEach(T=>{const D=JM_THIEF[T.k];if(T.st==='wait'&&t>=T.at){if(G.gate&&jmgR(G)<.5){T.st='block';T.e=t+1.2;G.ev.push(['block',T.id]);}else{T.st='on';T.e=t+D.stay;T.x=200+jmgR(G)*880;T.y=470+jmgR(G)*40;}}
  else if(T.st==='on'&&t>=T.e){T.st='gone';G.miss++;G.perfectOk=0;jmgSteal(G,T);}else if(T.st==='block'&&t>=T.e)T.st='gone2';});
 G.fx=G.fx.filter(f=>t<f.e);
 if(t>=G.dur)jmgEnd(G);}
const jmgC=(G,id)=>G.cust.find(c=>c.id===id);
function jmgSay(G,c,k){const L=JM_LINES[k][JM_CUST[c.type].say];c.line=L[Math.floor(jmgR(G)*L.length)];c.lineT=G.t+3;}
function jmgLeave(G,c,why){if(c.tb!=null){const tb=G.tables[c.tb];tb.c=null;tb.dirty=c.orders.some(o=>o.dd||o.kd&&o.dk)?1:0;if(why==='angry')tb.dirty=1;}c.st='gone';if(why==='angry'){G.left++;G.perfectOk=0;jmgSay(G,c,'leave');}G.queue=G.queue.filter(x=>x!==c.id);
 /* 주문표·잔 정리 */G.pass=G.pass.filter(x=>x.c!==c.id);}
function jmgSteal(G,T){const D=JM_THIEF[T.k];if(D.take==='dish'){const i=G.pass.findIndex(x=>x.t==='dish');if(i>=0){G.pass.splice(i,1);G.ev.push(['steal','요리']);return;}}
 if(D.take==='mess'){const tb=G.tables.find(x=>!x.c&&!x.dirty);if(tb){tb.dirty=1;G.ev.push(['steal','자리']);return;}}
 const L=G.shelf.filter(s=>s.n>0);if(L.length){const s=L[Math.floor(jmgR(G)*L.length)];s.n--;G.used[s.k]=(G.used[s.k]||0)+1;G.ev.push(['steal',jmInfo(s.k).n]);}}
/* ----- 자동 일 (직원) ----- */
function jmgFree(G,role){return !G.workers.some(W=>W.roles[role]===1);}
function jmgAuto(G,W){const order=['pay','serve','clean','bar'];
 for(const r of order){let f=W.roles[r];if(!f&&W.yy&&jmgFree(G,r))f=.75;if(!f)continue;const job=jmgFind(G,r);if(job){const base={pay:JM_GAME.pay,serve:JM_GAME.serve,clean:JM_GAME.clean,bar:JM_GAME.pour}[r];const k=Object.assign(job,{w:W.i,s:G.t,e:G.t+base/(W.sp*f)});W.busy=k;G.tasks.push(k);return;}}}
function jmgTaken(G,f){return G.tasks.some(f);}
function jmgFind(G,r){
 if(r==='pay'){const c=G.cust.find(c=>c.st==='pay'&&!jmgTaken(G,k=>k.r==='pay'&&k.c===c.id));return c?{r,c:c.id}:null;}
 if(r==='clean'){const tb=G.tables.find(x=>x.dirty&&!jmgTaken(G,k=>k.r==='clean'&&k.tb===x.i));return tb?{r,tb:tb.i}:null;}
 if(r==='bar'){const W=G.cust.filter(c=>c.st==='wait').sort((a,b)=>a.pat-b.pat);for(const c of W)for(let j=0;j<c.orders.length;j++){const o=c.orders[j];if(o.dk&&!o.kd&&!o.cupQ&&!jmgTaken(G,k=>k.r==='bar'&&k.c===c.id&&k.j===j)&&jmgCupHave(G,o.dk))return{r,c:c.id,j};}return null;}
 if(r==='serve'){for(const x of G.pass){if(x.t==='fail'||jmgTaken(G,k=>k.r==='serve'&&k.x===x.id))continue;const to=jmgTarget(G,x);if(to)return{r,x:x.id,c:to.c.id,j:to.j};}return null;}
 return null;}
/* 요리·잔이 갈 손님 (인내심이 가장 적은 손님부터) */
function jmgTarget(G,x){const W=G.cust.filter(c=>c.st==='wait').sort((a,b)=>a.pat-b.pat);for(const c of W){if(x.t==='cup'){if(x.c===c.id)return{c,j:x.j};continue;}for(let j=0;j<c.orders.length;j++){const o=c.orders[j];if(!o.dd&&o.d===x.k&&!G.tasks.some(k=>k.r==='serve'&&k.c===c.id&&k.j===j)&&!G.pass.some(y=>y!==x&&y.for===c.id+':'+j))return{c,j};}}return null;}
function jmgCupHave(G,dk){const [k,a]=dk.split(':'),d=G.drinks.find(d=>d.k===k&&d.a===+a);return d&&(d.cups>0||d.bottles>0);}
function jmgCupTake(G,dk){const [k,a]=dk.split(':'),d=G.drinks.find(d=>d.k===k&&d.a===+a);if(!d)return false;if(d.cups<=0){if(d.bottles<=0)return false;d.bottles--;d.cups+=4;d.opened=(d.opened||0)+1;}d.cups--;return true;}
function jmgFinish(G,k){const t=G.t;
 if(k.r==='pay'){const c=jmgC(G,k.c);if(c&&c.st==='pay'){G.score+=c.score;G.served+=JM_CUST[c.type].two?2:1;c.paid=1;jmgLeave(G,c,'paid');G.fx.push({t:'pts',x:JMG_TB[c.tb!=null?c.tb:0][0],y:250,v:c.score,e:t+1.4});}}
 else if(k.r==='clean'){const tb=G.tables[k.tb];if(tb)tb.dirty=0;}
 else if(k.r==='bar'){const c=jmgC(G,k.c);if(c&&c.st==='wait'){const o=c.orders[k.j];if(o&&!o.kd&&jmgCupTake(G,o.dk)){o.cupQ=1;G.pass.push({id:G.uid++,t:'cup',k:o.dk,c:c.id,j:k.j});}}}
 else if(k.r==='serve'){const x=G.pass.find(y=>y.id===k.x),c=jmgC(G,k.c);if(!x){return;}if(!c||c.st!=='wait'){return;}jmgDeliver(G,x,c,k.j);}}
function jmgDeliver(G,x,c,j){const o=c.orders[j];G.pass=G.pass.filter(y=>y!==x);if(!o)return;
 if(x.t==='cup'){o.kd=1;}else if(x.t==='fail'){o.dd=1;o.fail=1;G.fails++;G.perfectOk=0;}else o.dd=1;
 if(c.orders.every(o=>o.dd&&o.kd)){/* 다 받았으면 먹기 */
  let s=0,fail=c.orders.some(o=>o.fail);c.orders.forEach(o=>{if(o.fail)s-=JM_GAME.failPen;else s+=JM_DPT[JM_DISH[o.d][1]];if(o.dk){const [dk,a]=o.dk.split(':');s+=JM_CUP[JM_BRW[dk][1]][+a-1];}});
  const fast=!fail&&!c.noFast&&c.pat>50;if(fast)s+=JM_GAME.fast*c.orders.length;else G.perfectOk=0;c.score=s;c.st='eat';c.eatE=G.t+JM_GAME.eat;
  const g=Math.min(...c.orders.map(o=>o.fail?9:JM_DISH[o.d][1]));jmgSay(G,c,fail?'fail':g<=2?'top':g<=3||fast?'good':'ok');
  if(c.type==='local'&&!fail&&fast){G.lastLocal.push(c.orders[0].d);}}}
/* ----- 플레이어 ----- */
function jmgPotAdd(G,pi,si){const p=G.pots[pi],s=G.shelf[si];if(!p||!s||p.st!=='idle'||s.n<=0||p.items.length>=4)return false;s.n--;p.items.push(s.k);return true;}
function jmgPotBack(G,pi){const p=G.pots[pi];if(!p||p.st!=='idle')return;p.items.forEach(k=>{const s=G.shelf.find(x=>x.k===k);if(s)s.n++;});p.items=[];}
function jmgMatch(items){const a=items.slice().sort().join('|');return Object.keys(JM_DISH).find(k=>JM_DISH[k][2].slice().sort().join('|')===a)||null;}
function jmgCook(G,pi){const p=G.pots[pi];if(!p||p.st!=='idle'||!p.items.length)return false;let d=jmgMatch(p.items);if(d&&JM_DISH[d][1]<p.cap)d=null;
 p.items.forEach(k=>{G.used[k]=(G.used[k]||0)+1;});const g=d?JM_DISH[d][1]:(G.sel&&jmgSelDish(G))?JM_DISH[jmgSelDish(G)][1]:4;
 const W=G.workers[p.w],sp=W?W.sp*p.f:p.f;p.dish=d||'fail';p.st='cook';p.s=G.t;p.e=G.t+JM_DCT[g]/sp;p.items=[];
 if(d&&!G.dex[d]){G.dex[d]=1;G.newDex.push(d);G.ev.push(['dex',d]);}return true;}
function jmgSelDish(G){const [cid,j]=String(G.sel||'').split(':').map(Number),c=jmgC(G,cid);return c&&c.orders[j]?c.orders[j].d:null;}
function jmgPotTake(G,pi){const p=G.pots[pi];if(!p||p.st!=='done')return;G.pass.push({id:G.uid++,t:p.dish==='fail'?'fail':'dish',k:p.dish});p.st='idle';p.dish=null;}
function jmgTrash(G,xid){G.pass=G.pass.filter(x=>x.id!==xid);}
/* 직접 거들기 (직원 50% 속도) */
function jmgManual(G,r,o){const base={pay:JM_GAME.pay,serve:JM_GAME.serve,clean:JM_GAME.clean,bar:JM_GAME.pour}[r];if(G.tasks.some(k=>k.man)){G.ev.push(['busy']);return false;}if(jmgTaken(G,k=>k.r===r&&(r==='clean'?k.tb===o.tb:r==='serve'?k.x===o.x:k.c===o.c&&k.j===o.j)))return false;G.tasks.push(Object.assign({r,w:null,s:G.t,e:G.t+base/.5,man:1},o));return true;}
function jmgSnack(G,si,cid){const c=jmgC(G,cid),k=G.snack[si];if(!c||!k||(c.st!=='wait'&&c.st!=='queue')||G.snackUsed>=JM_GAME.snk)return false;G.snack[si]=null;G.snackUsed++;G.used[k]=(G.used[k]||0)+1;c.pat=Math.min(100,c.pat+JM_SNK_PAT[JM_SNK[k][1]]);return true;}
function jmgHit(G,id){const T=G.thieves.find(x=>x.id===id);if(!T||T.st!=='on')return;T.hp--;if(T.hp<=0){T.st='chased';T.e=G.t+.8;G.ev.push(['chase',T.id]);}}
/* ----- 끝 ----- */
function jmgEnd(G){if(G.done)return;G.done=1;G.t=Math.min(G.t,G.dur);
 /* 다 받고 먹는 중·계산 대기 손님도 점수에 넣어요 */
 G.cust.forEach(c=>{if((c.st==='eat'||c.st==='pay')&&!c.paid){G.score+=c.score;G.served+=JM_CUST[c.type].two?2:1;c.paid=1;}});
 if(G.perfectOk&&G.served>=G.nCust&&!G.left&&!G.fails&&!G.miss)G.score+=JM_GAME.perfect,G.perfect=1;
 G.score=Math.max(0,Math.min(JM_GAME.maxScore,Math.round(G.score)));}
/* ================= 화면 ================= */
function vJm(){if(JM_MOBILE())return '<section class="card"><h2>선계주막</h2><p class="warn">경영은 PC 웹에서만 할 수 있어요. 장부·창고·생산 건물·낚시는 모바일에서도 돼요.</p><button class="btn" data-view="village">마을로</button></section>';
 if(!JMG.G&&!S.jmStarting)return '<section class="card"><h2>선계주막</h2><p class="muted">진행 중인 경영이 없어요. 마을의 주막에서 「주막 경영하기」를 눌러 주세요.</p><button class="btn" data-view="village">마을로</button></section>';
 return '<section class="jmgwrap"><div id="jmg" class="jmg" tabindex="0"><div class="jmgin" id="jmgIn"></div></div></section>';}
function jmGameStart(practice){const J=jmSt(),st=jmStaff();if(!practice&&jmPlayed())return;
 /* 선반·간식·병을 창고에서 꺼내요 (끝나면 남은 것은 돌려줘요) */
 const shelf={};J.shelf.forEach(k=>{const n=whN(k);if(n>0){shelf[k]=n;whTake(k,n);}});const snack=[];J.snack.forEach(k=>{if(whTake(k,1))snack.push(k);});
 const drinks=[];J.drinks.forEach(d=>{const n=btN(d.k,d.a);if(n<=0&&!(J.cup[d.k+':'+d.a]>0))return;btAdd(d.k,d.a,-n);drinks.push({k:d.k,a:d.a,bottles:n,cups:J.cup[d.k+':'+d.a]||0});delete J.cup[d.k+':'+d.a];});
 const G=jmgNew({staff:st.map(p=>({st:p.st||1,cp:cp(p),el:jmEl(p),el2:jmEl2(p),n:NAMES[p.no],no:p.no})),menu:J.menu,drinks,shelf,snack,dex:J.dex,rank:jmRank(),taste:jmTaste(),regular:J.regulars,regNext:J.regNext,practice,seed:(Date.now()^0x9e3779b9)>>>0,nCust:practice?3:0});
 G.t0=Date.now();if(!practice){J.play=dayKey(now());J.regNext=0;}JMG.G=G;JMG.sel=null;commit();setTimeout(jmgMount,0);}
function jmgMount(){const root=document.getElementById('jmg');if(!root)return;jmgFit();root.onpointerdown=jmgDown;addEventListener('pointermove',jmgMove);addEventListener('pointerup',jmgUp);addEventListener('resize',jmgFit);
 document.addEventListener('visibilitychange',jmgVis);addEventListener('beforeunload',jmgUnload);JMG.last=performance.now();cancelAnimationFrame(JMG.raf);JMG.raf=requestAnimationFrame(jmgLoop);}
function jmgFit(){const r=document.getElementById('jmg');if(!r)return;const s=Math.min(innerWidth/1280,innerHeight/720);r.style.setProperty('--s',s);r.style.width=(1280*s)+'px';r.style.height=(720*s)+'px';}
function jmgVis(){if(document.hidden&&JMG.G&&!JMG.G.done){jmgEnd(JMG.G);jmgSettle(true);}}
function jmgUnload(){if(JMG.G&&!JMG.G.done){jmgEnd(JMG.G);jmgSettle(true);}}
function jmgLoop(ts){const G=JMG.G;if(!G)return;if(view!=='jm'||!document.getElementById('jmg')){if(!G.done){jmgEnd(G);jmgSettle(true);}return jmgUnmount();}
 const dt=Math.min(.25,(ts-JMG.last)/1000);JMG.last=ts;if(!G.done)jmgStep(G,dt);if(G.done&&!G.settled){jmgSettle(false);jmgDraw();return;}jmgDraw();if(!G.done)JMG.raf=requestAnimationFrame(jmgLoop);}
function jmgUnmount(){cancelAnimationFrame(JMG.raf);removeEventListener('pointermove',jmgMove);removeEventListener('pointerup',jmgUp);removeEventListener('resize',jmgFit);document.removeEventListener('visibilitychange',jmgVis);removeEventListener('beforeunload',jmgUnload);}
const jx=(x,y,w,h)=>'left:'+x+'px;top:'+y+'px'+(w?';width:'+w+'px':'')+(h?';height:'+h+'px':'');
function jmgDraw(){const G=JMG.G,el=document.getElementById('jmgIn');if(!G||!el)return;const J=acc.jm||{},t=G.t,left=Math.max(0,G.dur-t);
 let h=ogImg('jm_bg','🏮','jmgbg');
 /* 위 */
 h+='<div class="jmgtop"><b class="serif">'+esc(J.name||'선계주막')+(G.practice?' · 연습':'')+'</b><span class="jmgtime'+(left<=JM_GAME.rush&&!G.practice?' rush':'')+'">'+Math.floor(left/60)+':'+String(Math.floor(left%60)).padStart(2,'0')+(left<=JM_GAME.rush&&!G.practice?' 마감 러시!':'')+'</span><span>점수 <b>'+fmt(Math.round(G.score))+'</b></span><span>손님 '+G.served+' / '+G.nCust+'</span>'+(G.taste?'<span class="jmgtaste">'+ogImg('jm_taste_'+G.taste,'🍚','')+JM_TASTE[G.taste]+'</span>':'')+'<button class="jmgx" data-g="quit">그만하기</button></div>';
 /* 직원 */
 h+='<div class="jmgstaff">'+G.workers.map(W=>'<span class="jmgw'+(W.busy?' busy':'')+'"><img class="px" src="'+img(W.no)+'" alt=""><i>'+(JM_ROLE[W.el]||'-')+'</i>'+(W.busy?'<em style="width:'+Math.min(100,(t-W.busy.s)/(W.busy.e-W.busy.s)*100)+'%"></em>':'')+'</span>').join('')+'</div>';
 /* 주문표 */
 const tk=[];G.cust.filter(c=>c.st==='wait').forEach(c=>c.orders.forEach((o,j)=>{if(!o.dd)tk.push([c,o,j]);}));
 if(G.tkOrder)tk.sort((a,b)=>(G.tkOrder.indexOf(a[0].id+':'+a[2])+1||999)-(G.tkOrder.indexOf(b[0].id+':'+b[2])+1||999));
 h+='<div class="jmgtk">'+tk.slice(0,8).map(([c,o,j])=>{const D=JM_DISH[o.d],kn=G.dex[o.d],key=c.id+':'+j;return '<div class="jmgord'+(G.sel===key?' on':'')+'" data-g="sel" data-k="'+key+'">'+ogImg('jm_order','📜','jmgordbg')+'<b>'+esc(D[0])+'</b><i>'+D[1]+'등급 · '+(c.tb+1)+'번</i><span class="jmging">'+D[2].map(x=>kn?jmIco(x,'jmgic'):ogImg('q_32','❔','jmgic')).join('')+'</span><em class="jmgpat" style="width:'+c.pat+'%"></em></div>';}).join('')+'</div>';
 /* 손님 · 테이블 */
 G.tables.forEach(tb=>{const [x,y]=JMG_TB[tb.i];if(tb.dirty)h+='<button class="jmgdirty" style="'+jx(x-40,y-30,80,30)+'" data-g="clean" data-k="'+tb.i+'">🍂 치우기'+(G.tasks.some(k=>k.r==='clean'&&k.tb===tb.i)?'…':'')+'</button>';
  const c=tb.c!=null?jmgC(G,tb.c):null;if(!c)return;
  h+='<div class="jmgc" style="'+jx(x-40,y-104,80,104)+'" data-g="cust" data-k="'+c.id+'">'+ogImg('jm_c_'+c.type+'_'+c.look,'🧑','jmgcimg')+(c.st==='wait'||c.st==='queue'?'<span class="jmgcp"><i style="width:'+c.pat+'%;background:'+(c.pat>50?'#5fd08a':c.pat>25?'#f0c75e':'#e5484d')+'"></i></span>':'')+
   '<span class="jmgreq">'+c.orders.map((o,j)=>(o.dd?'':'<i>'+jmIco(o.d,'jmgic')+'</i>')+(o.dk&&!o.kd?'<i class="cup'+(o.cupQ?' q':'')+'" data-g="pour" data-k="'+c.id+':'+j+'">'+jmIco(o.dk.split(':')[0],'jmgic')+'</i>':'')).join('')+(c.st==='eat'?'<i>😋</i>':c.st==='pay'?'<i class="pay" data-g="pay" data-k="'+c.id+'">💰</i>':'')+'</span>'+
   (c.line?'<span class="jmgline">'+ogImg('jm_bubble','','jmgbub')+'<b>'+esc(c.line)+'</b></span>':'')+'</div>';});
 const q=G.queue.length;if(q)h+='<div class="jmgq">대기 '+q+'명</div>';
 /* 솥 */
 h+='<div class="jmgpots">'+G.pots.map((p,i)=>{const W=G.workers[p.w];return '<div class="jmgpot" data-g="pot" data-k="'+i+'">'+ogImg(p.st==='cook'?'jm_pot_1':p.st==='done'?(p.dish==='fail'?'jm_pot_fail':'jm_pot_2'):'jm_pot_0','🍲','jmgpotimg')+'<small>'+(W?esc(JM_ROLE[W.el]||'')+' '+(p.f<1?Math.round(p.f*100)+'%':''):'직접 50%')+' · '+p.cap+'등급까지</small>'+
  (p.st==='idle'?'<span class="jmgin">'+[0,1,2,3].map(j=>p.items[j]?jmIco(p.items[j],'jmgic'):'<i></i>').join('')+'</span><span class="jmgpb"><button data-g="cook" data-k="'+i+'" '+(p.items.length?'':'disabled')+'>조리</button><button data-g="back" data-k="'+i+'" '+(p.items.length?'':'disabled')+'>빼기</button></span>':p.st==='cook'?'<span class="jmgprog"><i style="width:'+Math.min(100,(t-p.s)/(p.e-p.s)*100)+'%"></i></span>':'<button class="jmgdone" data-g="take" data-k="'+i+'">'+jmIco(p.dish,'jmgic')+(p.dish==='fail'?' 실패…':' 꺼내기')+'</button>')+'</div>';}).join('')+'</div>';
 /* 나갈 상 */
 h+='<div class="jmgpass">'+G.pass.map(x=>'<span class="jmgx2'+(x.t==='fail'?' fail':'')+(JMG.pick===x.id?' on':'')+(G.tasks.some(k=>k.r==='serve'&&k.x===x.id)?' go':'')+'" data-g="pass" data-k="'+x.id+'">'+jmIco(x.t==='cup'?x.k.split(':')[0]:x.k,'jmgic')+'</span>').join('')+'<span class="jmgtrash" data-g="trash">'+ogImg('jm_trash','🗑️','jmgic')+'</span></div>';
 /* 음료 */
 h+='<div class="jmgdr">'+G.drinks.map(d=>'<span>'+jmIco(d.k,'jmgic')+ogImg('jm_age_'+d.a,'🏺','jmgage')+'<b>'+(d.cups+d.bottles*4)+'잔</b></span>').join('')+'</div>';
 /* 간식 */
 h+='<div class="jmgsnk">'+ogImg('jm_snack_tray','','jmgtray')+G.snack.map((k,i)=>k?'<span class="jmgsn'+(JMG.snk===i?' on':'')+'" style="left:'+(8.4+28.6*i).toFixed(1)+'px" data-g="snk" data-k="'+i+'">'+jmIco(k,'jmgic')+'</span>':'').join('')+'<small>'+(JM_GAME.snk-G.snackUsed)+'</small></div>';
 /* 선반 */
 h+='<div class="jmgshelf">'+ogImg('jm_shelf','','jmgshimg')+G.shelf.map((s,i)=>{const [x,y]=JMG_SH(i);return '<span class="jmgsl'+(s.n<=0?' empty':'')+'" style="'+jx(x-28,y-570-28,56,56)+'" data-g="sh" data-k="'+i+'" title="'+esc(jmInfo(s.k).n)+'">'+jmIco(s.k,'jmgsic')+'<b>'+s.n+'</b></span>';}).join('')+'</div>';
 /* 도둑 */
 G.thieves.forEach(T=>{if(T.st==='on'||T.st==='chased'||T.st==='block'){const D=JM_THIEF[T.k],x=T.x||600,y=T.y||480;h+='<button class="jmgth '+T.st+'" style="'+jx(x-36,y-72,72,72)+'" data-g="hit" data-k="'+T.id+'"><img class="px" src="i/dg/'+(T.k==='broom'?'dg_k5o_broom':T.k==='fat'?'dg_m9':T.k==='fast'?'dg_m4':'dg_m1')+'.png?'+IMG_V+'" alt="" onerror="this.outerHTML=\'👹\'"><b>'+(T.st==='block'?'문지기가 막았다!':T.st==='chased'?'쫓아냈다!':esc(D.n)+(T.hp>1?' ×'+T.hp:''))+'</b></button>';}});
 G.fx.forEach(f=>{if(f.t==='pts')h+='<span class="jmgpts" style="'+jx(f.x-30,f.y)+'">+'+f.v+'</span>';});
 if(G.done)h+=jmgResultH(G);
 el.innerHTML=h;}
/* ----- 입력 ----- */
function jmgXY(e){const r=document.getElementById('jmgIn').getBoundingClientRect(),s=r.width/1280;return[(e.clientX-r.left)/s,(e.clientY-r.top)/s];}
function jmgDown(e){const G=JMG.G;if(!G)return;const t=e.target.closest('[data-g]');if(!t)return;const g=t.dataset.g,k=t.dataset.k;
 if(g==='quit'){if(G.done)return jmgClose();confirmBox('경영 그만하기','지금까지의 점수로 정산하고 오늘 경영을 끝낼까요?',()=>{jmgEnd(G);jmgSettle(false);});return;}
 if(g==='close')return jmgClose();if(G.done)return;
 if(g==='sh'){JMG.drag={si:+k,x0:e.clientX,y0:e.clientY,moved:0};return;}
 if(g==='sel'){G.sel=G.sel===k?null:k;JMG.drag={tk:k,x0:e.clientX,y0:e.clientY,moved:0};return;}
 if(g==='cook'){jmgCook(G,+k)&&SFX.play('build');return;}
 if(g==='back'){jmgPotBack(G,+k);return;}
 if(g==='take'){jmgPotTake(G,+k);SFX.play('tap');return;}
 if(g==='pass'){JMG.pick=JMG.pick===+k?null:+k;return;}
 if(g==='trash'){if(JMG.pick!=null){jmgTrash(G,JMG.pick);JMG.pick=null;SFX.play('clank');}return;}
 if(g==='snk'){JMG.snk=JMG.snk===+k?null:+k;return;}
 if(g==='clean'){jmgManual(G,'clean',{tb:+k});return;}
 if(g==='pour'){const [c,j]=k.split(':').map(Number),C=jmgC(G,c),o=C&&C.orders[j];if(o&&!o.cupQ&&jmgCupHave(G,o.dk))jmgManual(G,'bar',{c,j});return;}
 if(g==='pay'){jmgManual(G,'pay',{c:+k});return;}
 if(g==='hit'){jmgHit(G,+k);SFX.play('tap');return;}
 if(g==='cust'){const c=jmgC(G,+k);if(JMG.snk!=null){if(jmgSnack(G,JMG.snk,+k))SFX.play('equip');JMG.snk=null;return;}
  if(JMG.pick!=null&&c){const x=G.pass.find(y=>y.id===JMG.pick);if(x){let j=c.orders.findIndex(o=>x.t==='cup'?false:!o.dd&&(x.t==='fail'||o.d===x.k));if(x.t==='cup'&&x.c===c.id)j=x.j;if(j>=0&&jmgManual(G,'serve',{x:x.id,c:c.id,j}))JMG.pick=null;}}
  if(c&&c.st==='pay')jmgManual(G,'pay',{c:c.id});return;}
 if(g==='pot'){if(JMG.add!=null){jmgPotAdd(G,+k,JMG.add);JMG.add=null;}}}
function jmgMove(e){const D=JMG.drag;if(!D)return;if(Math.abs(e.clientX-D.x0)+Math.abs(e.clientY-D.y0)>6)D.moved=1;if(!D.moved)return;let gh=document.getElementById('jmgGhost');if(!gh){gh=document.createElement('div');gh.id='jmgGhost';gh.className='jmgghost';document.body.appendChild(gh);const G=JMG.G;gh.innerHTML=D.si!=null?jmIco(G.shelf[D.si].k,'jmgic'):'📜';}gh.style.left=e.clientX+'px';gh.style.top=e.clientY+'px';}
function jmgUp(e){const D=JMG.drag;JMG.drag=null;const gh=document.getElementById('jmgGhost');if(gh)gh.remove();const G=JMG.G;if(!D||!G||G.done)return;
 if(!D.moved){if(D.si!=null){/* 누르기: 비어 있는 첫 솥에 넣기 */const pi=G.pots.findIndex(p=>p.st==='idle'&&p.items.length<4);if(pi>=0&&jmgPotAdd(G,pi,D.si))SFX.play('tap');}return;}
 const el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest('[data-g]');if(!t)return;
 if(D.si!=null&&t.dataset.g==='pot'||D.si!=null&&t.closest('.jmgpot')){const pe=t.closest('.jmgpot');if(pe&&jmgPotAdd(G,+pe.dataset.k,D.si))SFX.play('tap');}
 if(D.tk&&t.dataset.g==='sel'&&t.dataset.k!==D.tk){/* 주문표 끌어서 순서 바꾸기 */const cur=[];document.querySelectorAll('.jmgord').forEach(x=>cur.push(x.dataset.k));const a=cur.indexOf(D.tk),b=cur.indexOf(t.dataset.k);cur.splice(a,1);cur.splice(b,0,D.tk);G.tkOrder=cur;}}
/* ----- 정산 ----- */
function jmgCoins(G){return G.practice?0:Math.max(10,Math.min(300,Math.floor(G.score/10)));}
function jmgSettle(quiet){const G=JMG.G;if(!G||G.settled)return;G.settled=1;const J=jmSt();
 /* 남은 재료·간식·잔 돌려주기 */
 G.shelf.forEach(s=>{if(s.n>0)whAdd(s.k,s.n);});G.snack.forEach(k=>{if(k)whAdd(k,1);});G.drinks.forEach(d=>{if(d.bottles>0)btAdd(d.k,d.a,d.bottles);if(d.cups>0)J.cup[d.k+':'+d.a]=(J.cup[d.k+':'+d.a]||0)+d.cups;});
 G.newDex.forEach(k=>{J.dex[k]=1;});
 if(G.practice){G.res={coins:0};J.tut=Math.max(J.tut||0,12);save();return;}
 const real=(Date.now()-(G.t0||Date.now()))/1000,coins=jmgCoins(G),valid=G.score<=JM_GAME.maxScore&&G.served<=JM_GAME.cust&&(G.t<JM_GAME.dur-1||real>=JM_GAME.dur*.9);
 const R={coins:valid?coins:0,rep:0,bonus:{},valid};
 if(valid){acc.coins+=coins;R.rep=Math.round(10+G.score/150);J.rep=(J.rep||0)+R.rep;
  const B=JM_RB[jmRank()],half=coins<30?.5:1,roll=([p,a,b])=>rnd()*100<p*half?a+Math.floor(rnd()*(b-a+1)):0;
  const ki=Math.min(JM_RB_CAP.ki,roll(B.ki));if(ki){const e=GAUGES[Math.floor(rnd()*6)];acc.inv[KI[e]]=(acc.inv[KI[e]]||0)+ki;R.bonus[KI[e]]=ki;}
  ['sh','lg','en'].forEach(x=>{const n=Math.min(JM_RB_CAP[x],roll(B[x]));if(n){acc.inv[JM_RB_ITEM[x]]=(acc.inv[JM_RB_ITEM[x]]||0)+n;R.bonus[JM_RB_ITEM[x]]=n;}});
  if(G.lastLocal.length){J.regulars=G.lastLocal.slice(-6);J.regNext=1;}}
 else{try{db.collection('adminlogs').add({t:Date.now(),by:acc.id,uid:acc.uid,kind:'jm_invalid',score:G.score,served:G.served,real:Math.round(real)});}catch(e){}}
 J.last={d:dayKey(now()),score:G.score,coins:R.coins,served:G.served,left:G.left,perfect:!!G.perfect};G.res=R;try{titleCheck();}catch(e){}save();if(!quiet)SFX.play('fanfare');}
function jmgResultH(G){const R=G.res||{coins:jmgCoins(G),rep:0,bonus:{}};
 return '<div class="jmgres"><div class="jmgrp">'+ogImg('jm_result','📜','jmgrimg')+'<b class="serif jmgrt">'+(G.practice?'연습 결과':'경영 결과')+'</b><div class="jmgrin"><div class="jmgrs"><span>점수 <b>'+fmt(G.score)+'</b></span><span>환수코인 <b>+'+fmt(R.coins)+'</b></span>'+(G.practice?'':'<span>명성 <b>+'+(R.rep||0)+'</b></span>')+'</div><small>대접한 손님 '+G.served+' / '+G.nCust+' · 떠난 손님 '+G.left+' · 실패한 요리 '+G.fails+' · 놓친 도둑 '+G.miss+(G.perfect?' · <b>완벽 보너스 +200!</b>':'')+'</small>'+
  (Object.keys(R.bonus||{}).length?'<div class="jmgrb">명성 보너스: '+Object.keys(R.bonus).map(k=>ITEMS[k].n+' ×'+R.bonus[k]).join(' · ')+'</div>':'')+(G.newDex.length?'<div class="jmgrb">새 레시피: '+G.newDex.map(k=>esc(JM_DISH[k][0])).join(' · ')+'</div>':'')+(R.valid===false?'<div class="warn">기록이 맞지 않아 보상을 주지 않았어요.</div>':'')+'<button class="btn teal" data-g="close">'+(G.practice?'다음':'주막으로')+'</button></div></div></div>';}
function jmgClose(){const G=JMG.G;JMG.G=null;jmgUnmount();view='village';render();if(G&&G.practice&&typeof jmTutGo==='function')return jmTutGo();setTimeout(()=>{const b=jmB('jm_house');if(b)jmHouseModal(b.u);},50);}
if(/[?&](test|mock)/.test(location.search))window.__JMG={JMG,jmgNew,jmgStep,jmgCook,jmgPotAdd,jmgPotTake,jmgManual,jmgSnack,jmgHit,jmgEnd,jmgMatch,jmgC,jmgDeliver,jmgCoins,jmGameStart,jmgDraw,jmgSettle};
