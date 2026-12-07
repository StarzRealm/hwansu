/* ================= 원카드 — 규칙 엔진 (화면 없이 돌아감) ================= */
// 카드: 'cr-A' 'jj-10' … · 조커 'jb'(흑백·혼돈) 'jc'(컬러·도철)
// 무늬: cr 청룡(♠·흑) · hm 현무(♣·흑) · jj 주작(♥·적) · bh 백호(♦·적)
const OC_S=['cr','jj','bh','hm'],OC_R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const OC_SN={cr:'청룡',jj:'주작',bh:'백호',hm:'현무'},OC_BLACK={cr:1,hm:1};
const OC_K={turn:15,one:3,bust:20,hand:7,hand4:5};
function ocDeck(){const d=[];for(const s of OC_S)for(const r of OC_R)d.push(s+'-'+r);d.push('jb','jc');return d;}
function ocShuf(a,rnd){rnd=rnd||Math.random;for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const ocSuit=c=>c==='jb'||c==='jc'?null:c.split('-')[0];
const ocRank=c=>c==='jb'||c==='jc'?c:c.split('-')[1];
const ocJoker=c=>c==='jb'||c==='jc';
function ocAtk(c){if(c==='jc')return 10;if(c==='jb'||c==='cr-A')return 5;const r=ocRank(c);return r==='A'?3:r==='2'?2:0;}
function ocName(c){if(c==='jb')return '흑백 조커(혼돈)';if(c==='jc')return '컬러 조커(도철)';return OC_SN[ocSuit(c)]+' '+ocRank(c);}
// 지금 바닥에 맞춰 낼 수 있나
function ocCan(g,c){const top=g.pile[g.pile.length-1],es=g.suit||ocSuit(top),free=ocJoker(top);
 const colorOk=x=>x==='jb'?(free||OC_BLACK[es]):x==='jc'?(free||!OC_BLACK[es]):false;
 if(g.atk>0){const a=ocAtk(c);if(!a||a<ocAtk(top))return false;if(ocJoker(c))return colorOk(c)||ocJoker(top);return free||ocRank(c)===ocRank(top)||ocSuit(c)===es;}
 if(free)return true;if(ocJoker(c))return colorOk(c);return ocSuit(c)===es||ocRank(c)===ocRank(top);}
function ocPlayable(g,u){return (g.hands[u]||[]).filter(c=>ocCan(g,c));}
// 새 판
function ocNew(order,rnd){const d=ocShuf(ocDeck(),rnd),n=order.length===4?OC_K.hand4:OC_K.hand,hands={};
 for(const u of order)hands[u]=d.splice(0,n);
 let i=d.findIndex(c=>!ocJoker(c)&&['3','4','5','6','8','9','10'].includes(ocRank(c)));const top=d.splice(i,1)[0];
 return {order:order.slice(),alive:order.slice(),hands,deck:d,pile:[top],turn:order[0],dir:1,atk:0,suit:null,again:0,one:null,out:[],bust:[],seq:0,last:null,done:0,t0:Date.now()};}
function ocNext(g,u,step){const A=g.alive,i=A.indexOf(u);if(i<0)return A[0];let k=i;for(let s=0;s<(step||1);s++)k=(k+g.dir+A.length)%A.length;return A[k];}
function ocDraw1(g){if(!g.deck.length){const top=g.pile.pop();g.deck=ocShuf(g.pile);g.pile=[top];}return g.deck.length?g.deck.pop():null;}
function ocGive(g,u,n){let k=0;for(let i=0;i<n;i++){const c=ocDraw1(g);if(!c)break;g.hands[u].push(c);k++;}return k;}
function ocBustChk(g,u){if(g.hands[u].length<OC_K.bust)return false;g.bust.push(u);g.alive=g.alive.filter(x=>x!==u);g.deck=ocShuf(g.deck.concat(g.hands[u]));g.hands[u]=[];if(g.alive.length<=1)ocEnd(g);return true;}
function ocEnd(g){if(g.done)return;g.done=1;const rest=g.alive.filter(u=>!g.out.includes(u)).sort((a,b)=>g.hands[a].length-g.hands[b].length||g.order.indexOf(a)-g.order.indexOf(b));
 g.rank=g.out.concat(rest,g.bust.slice().reverse());g.one=null;}
// 행동: {k:'play',c,s(7일 때 무늬)} {k:'draw'} — 차례인 사람만
function ocAct(g,u,a,now){if(g.done||g.turn!==u)return 'notturn';now=now||Date.now();const H=g.hands[u];
 if(a.k==='draw'){const n=g.atk>0?g.atk:1;const got=ocGive(g,u,n);g.last={u,k:'draw',n:got,atk:g.atk>0?1:0};g.atk=0;g.again=0;g.seq++;
  if(g.one&&g.one.u===u)g.one=null;if(ocBustChk(g,u)){g.turn=g.done?null:ocAfterBust(g,u);return 'bust';}
  g.turn=ocNext(g,u,1);return 'ok';}
 if(a.k!=='play')return 'bad';const i=H.indexOf(a.c);if(i<0)return 'nocard';if(!ocCan(g,a.c))return 'cant';
 H.splice(i,1);g.pile.push(a.c);g.seq++;const r=ocRank(a.c),at=ocAtk(a.c);g.suit=null;g.again=0;
 if(at)g.atk+=at;
 if(r==='7'&&!ocJoker(a.c))g.suit=OC_S.includes(a.s)?a.s:ocSuit(a.c);
 g.last={u,k:'play',c:a.c,s:g.suit};
 if(!H.length){g.out.push(u);ocEnd(g);g.turn=null;return 'win';}
 if(H.length===1)g.one={u,at:now};else if(g.one&&g.one.u===u)g.one=null;
 const n=g.alive.length;
 if(r==='J')g.turn=ocNext(g,u,2);
 else if(r==='Q'){g.dir*=-1;g.turn=n===2?u:ocNext(g,u,1);if(n===2)g.again=1;}
 else if(r==='K'){g.turn=u;g.again=1;}
 else g.turn=ocNext(g,u,1);
 return 'ok';}
function ocAfterBust(g,u){// 터진 사람 다음 차례: 원래 순서에서 다음 살아 있는 사람
 const O=g.order,i=O.indexOf(u);for(let s=1;s<=O.length;s++){const v=O[(i+s*g.dir+O.length*4)%O.length];if(g.alive.includes(v))return v;}return g.alive[0];}
// 원카드 외치기: 주인이 먼저면 안전 · 남이 먼저면 주인이 1장
function ocOne(g,by,now){if(!g.one||g.done)return 0;now=now||Date.now();if(now-g.one.at>OC_K.one*1000+400){g.one=null;return 0;}
 const o=g.one.u;g.one=null;g.seq++;if(by===o){g.last={u:o,k:'safe'};return 'safe';}
 const got=ocGive(g,o,1);g.last={u:o,k:'caught',by,n:got};if(ocBustChk(g,o)&&!g.done&&g.turn===o)g.turn=ocAfterBust(g,o);return 'caught';}
// 봇: 공격받으면 가장 약한 받아치기 · 아니면 공격 카드는 아껴 두고 맞는 카드
function ocBot(g,u){const P=ocPlayable(g,u);if(!P.length)return {k:'draw'};const H=g.hands[u];
 const sc=c=>(ocAtk(c)?ocAtk(c)*3:0)+(ocJoker(c)?20:0)+(ocRank(c)==='7'?6:0)-(['J','Q','K'].includes(ocRank(c))?2:0);
 const nx=ocNext(g,u,1),nxN=(g.hands[nx]||[]).length;
 let c=P.slice().sort((a,b)=>g.atk>0?ocAtk(a)-ocAtk(b):(nxN<=2?ocAtk(b)-ocAtk(a):sc(a)-sc(b)))[0];
 const a={k:'play',c};if(ocRank(c)==='7'&&!ocJoker(c)){const cnt={};H.forEach(x=>{const s=ocSuit(x);if(s&&x!==c)cnt[s]=(cnt[s]||0)+1;});a.s=Object.keys(cnt).sort((p,q)=>cnt[q]-cnt[p])[0]||ocSuit(c);}
 return a;}
// 판돈 나누기: 2·3인 1등 전부 · 4인 1등 70% 2등 30%
function ocPay(n,bet,rank){const pot=n*bet;if(!bet)return {};const o={};if(n>=4){o[rank[0]]=Math.round(pot*.7);o[rank[1]]=pot-o[rank[0]];}else o[rank[0]]=pot;return o;}
