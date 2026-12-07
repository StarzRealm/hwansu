// ===== 환수장단 (6키 리듬게임) · 곡: rj/songs.json · 채보: rj/<id>.json · 음원: rj/<id>.mp3 · 그림(선택): i/rj/ =====
const RJ_KEYS=['KeyS','KeyD','KeyF','KeyJ','KeyK','KeyL'],RJ_KL=['S','D','F','J','K','L'];
const RJ_DIF={n:'NORMAL',h:'HARD',m:'MAXIMUM'},RJ_DK=['n','h','m'];
// 판정 창(ms) · 점수 비율
const RJ_J=[['PERFECT',42,1],['GREAT',85,.7],['GOOD',125,.3]],RJ_MISS=160;
let RJ_JM=1;const rjJM=()=>RJ_JM;
const RJ_KI=['ki_fire','ki_water','ki_wood','ki_earth','ki_metal'];
const RJ_LC=['#f4f1e6','#6fb7ff','#ffd36e','#ffd36e','#6fb7ff','#f4f1e6']; // 줄 색 (흰·파랑·금·금·파랑·흰)
function rjDef(){return{open:0,ki:10,day:3,acc:50,wk:[30,20,10,3]};}
function rjCfg(){const c=Object.assign(rjDef(),(cfg&&cfg.rj)||{});c.ki=Math.max(0,Math.floor(+c.ki||0));c.day=Math.max(0,Math.floor(+c.day||0));c.acc=Math.max(0,Math.min(100,+c.acc||0));c.pick=c.pick&&typeof c.pick==='object'?c.pick:{};c.wk=[0,1,2,3].map(i=>Math.max(0,Math.floor(+((c.wk||[])[i])||0)));return c;}
function rjOpen(){return !!(rjCfg().open||(typeof TEST!=='undefined'&&TEST));}
function rjAcc(){if(!acc.rj)acc.rj={x:0,off:0,spd:3,best:{},wk:{}};const R=acc.rj;R.best=R.best||{};R.wk=R.wk||{};if(R.spd==null)R.spd=3;if(R.off==null)R.off=0;R.x=Math.max(0,R.x||0);return R;}
// 오늘 남은 보상 횟수 = (하루 횟수 - 오늘 받은 횟수) + 운영자가 준 추가 횟수
function rjDayLeft(){return Math.max(0,rjCfg().day-(accDaily().rj||0));}
function rjLeft(){return rjDayLeft()+rjAcc().x;}
function rjUse(){if(rjDayLeft()>0){const d=accDaily();d.rj=(d.rj||0)+1;return 'day';}const R=rjAcc();if(R.x>0){R.x--;return 'x';}return null;}
function rjGiveKi(n){const got={};for(let i=0;i<n;i++){const k=RJ_KI[Math.floor(Math.random()*RJ_KI.length)];got[k]=(got[k]||0)+1;}for(const k in got)acc.inv[k]=(acc.inv[k]||0)+got[k];return got;}
function rjKiTxt(got){return Object.entries(got).map(([k,n])=>ITEMS[k].n.replace('의 기운','')+' '+n).join(' · ');}
function rjRank(a){return a>=98?'S+':a>=95?'S':a>=90?'A':a>=80?'B':a>=70?'C':'D';}
// 점수 단위: 노트 1개 + 홀드 끝 1개씩
function rjUnits(notes){return notes.reduce((s,n)=>s+(n[2]?2:1),0);}
// ---- 게임 상태 ----
function rjNew(song,d,chart){const notes=chart.map(([t,l,len],i)=>({i,t,l,len,hit:0,j:-1,hold:0,tail:0,tj:-1,gone:0}));
 const lanes=[[],[],[],[],[],[]];notes.forEach(n=>lanes[n.l].push(n));
 return{song,d,notes,lanes,ptr:[0,0,0,0,0,0],units:rjUnits(chart),sum:0,score:0,combo:0,maxc:0,cnt:[0,0,0,0],judged:0,last:null,fx:[],down:[0,0,0,0,0,0],end:Math.max(song.dur*1000,notes.length?notes[notes.length-1].t+notes[notes.length-1].len+800:0)};}
function rjAccPct(G){return G.judged?G.sum/G.judged*100:100;}
function rjAdd(G,j,lane,tm){const w=j<3?RJ_J[j][2]:0;G.sum+=w;G.judged++;G.cnt[j]++;if(j<3){G.combo++;G.maxc=Math.max(G.maxc,G.combo);}else G.combo=0;
 G.score=Math.round(G.sum/G.units*1000000);G.last={j,t:tm,lane};if(j<3)G.fx.push({l:lane,t:tm,j});}
function rjJudge(dt){const a=Math.abs(dt),m=rjJM();for(let k=0;k<3;k++)if(a<=RJ_J[k][1]*m)return k;return a<=RJ_MISS?3:-1;}
// 키 누름
function rjPress(G,l,tm){G.down[l]=1;const L=G.lanes[l];let p=G.ptr[l];while(p<L.length&&L[p].gone)p++;G.ptr[l]=p;const n=L[p];if(!n)return;
 const j=rjJudge(tm-n.t);if(j<0)return;n.hit=1;n.j=j;rjAdd(G,j,l,tm);
 if(n.len&&j<3){n.hold=1;}else{n.gone=1;if(n.len){n.tail=1;n.tj=3;rjAdd(G,3,l,tm);}}}
// 키 뗌
function rjRelease(G,l,tm){G.down[l]=0;const L=G.lanes[l];for(let p=G.ptr[l];p<L.length;p++){const n=L[p];if(n.hold&&!n.tail){const left=n.t+n.len-tm;n.tail=1;n.gone=1;n.hold=0;const j=left<=RJ_J[2][1]*rjJM()?(left<=RJ_J[0][1]?0:left<=RJ_J[1][1]?1:2):3;n.tj=j;rjAdd(G,j,l,tm);}if(n.t>tm)break;}}
// 시간 진행: 놓친 노트 · 홀드 끝
function rjTick(G,tm){for(let l=0;l<6;l++){const L=G.lanes[l];for(let p=G.ptr[l];p<L.length;p++){const n=L[p];if(n.t>tm+RJ_MISS)break;if(n.gone)continue;
  if(!n.hit&&tm-n.t>RJ_MISS){n.hit=1;n.j=3;rjAdd(G,3,l,n.t+RJ_MISS);if(n.len){n.tail=1;n.tj=3;rjAdd(G,3,l,n.t+RJ_MISS);}n.gone=1;continue;}
  if(n.hold&&!n.tail&&tm>=n.t+n.len){n.tail=1;n.tj=0;n.hold=0;n.gone=1;rjAdd(G,0,l,n.t+n.len);}}
  while(G.ptr[l]<L.length&&L[G.ptr[l]].gone)G.ptr[l]++;}}
function rjDone(G,tm){return tm>=G.end&&G.notes.every(n=>n.gone);}
if(/[?&](test|mock)/.test(location.search))window.__RJ={rjNew,rjPress,rjRelease,rjTick,rjDone,rjAccPct,rjRank,rjJudge,rjCfg,rjLeft,rjUse,rjAcc};
