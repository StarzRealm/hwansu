/* ===== 삼재여의주 (합치기 퍼즐) · 그림: i/sj/ · 물리: lib/matter.min.js (처음 들어갈 때만 불러와요) ===== */
/* global Matter */
const SJ_N=['이슬옥','화산옥','번개옥','산맥옥','달빛옥','햇살옥','연화옥','성운옥','팔괘옥','태극보주','삼재여의주'];
const SJ_K=[.083,.111,.144,.167,.205,.25,.29,.345,.40,.465,.555]; // 그림 한 변 ÷ 그릇 안쪽 너비
const SJ_SC=[1,3,6,10,15,21,28,36,45,55,66]; // 그 단계를 만들면 얻는 점수
const SJ_W=[28,26,22,14,10]; // 떨어뜨리는 구슬 (1~5단계) 비율
const SJ_B={W:1024,H:1536,x0:63,x1:962,y1:1459,top:-360,line:230,cloud:-250}; // 그릇 그림 좌표 = 게임 좌표
const SJ_IW=SJ_B.x1-SJ_B.x0;
const SJ_H=[[[[-0.4381,0.0535],[-0.4159,-0.0207],[-0.3769,-0.0976],[-0.3287,-0.1653],[-0.1047,-0.4504],[-0.0995,-0.4517],[0.3705,-0.272],[0.4473,-0.2108],[0.4747,-0.1314],[0.4734,-0.0793],[0.4552,0.073],[0.4486,0.0847],[0.1036,0.3438],[0.0489,0.379],[-0.0383,0.4089],[-0.0826,0.4155],[-0.1985,0.405],[-0.274,0.379],[-0.3287,0.3438],[-0.3704,0.3048],[-0.4055,0.2566],[-0.4394,0.1563]],[0.019,-0.0181]],[[[-0.4417,-0.0748],[-0.417,-0.1516],[-0.3376,-0.2532],[-0.262,-0.3183],[-0.0954,-0.4211],[0.0062,-0.4459],[0.1025,-0.4329],[0.1781,-0.399],[0.3994,-0.2271],[0.4307,-0.192],[0.4684,-0.0696],[0.4671,-0.0032],[0.3968,0.1882],[0.3564,0.2573],[0.3135,0.2963],[0.1833,0.3744],[0.1247,0.3966],[-0.1514,0.4148],[-0.2438,0.377],[-0.3896,0.269],[-0.4209,0.2351],[-0.4456,0.17]],[0.0127,-0.0149]],[[[-0.4577,-0.0012],[-0.2611,-0.216],[-0.2389,-0.2394],[-0.2363,-0.242],[0.0007,-0.4543],[0.0033,-0.4543],[0.2207,-0.2551],[0.2624,-0.2134],[0.459,-0.0116],[0.459,-0.009],[0.2598,0.2176],[0.2181,0.2593],[0.002,0.4533],[-0.002,0.4533],[-0.2194,0.2593],[-0.2559,0.2215],[-0.4577,0.0028]],[0.0033,0.0015]],[[[-0.4597,0.1941],[-0.4584,0.1863],[-0.297,-0.1158],[-0.2214,-0.2369],[-0.2071,-0.2577],[-0.0248,-0.401],[-0.0105,-0.4101],[-0.0066,-0.4114],[0.0077,-0.4114],[0.0103,-0.4101],[0.0507,-0.3788],[0.1874,-0.2551],[0.2616,-0.1666],[0.3241,-0.0898],[0.3319,-0.0768],[0.453,0.185],[0.4569,0.211],[0.4569,0.2331],[0.453,0.2383],[0.4426,0.2488],[-0.4441,0.2488],[-0.4597,0.2331]],[-0.0001,-0.0807]],[[[-0.4486,-0.121],[-0.4122,-0.2082],[-0.3393,-0.3072],[-0.2442,-0.3879],[-0.1791,-0.4243],[-0.0632,-0.4608],[0.0631,-0.4647],[0.1399,-0.4387],[0.3456,-0.2785],[0.4068,-0.1952],[0.4524,-0.0585],[0.4329,0.2059],[0.4003,0.2632],[0.3014,0.3621],[0.2128,0.4129],[0.0943,0.4441],[-0.0697,0.4441],[-0.1765,0.4129],[-0.3067,0.3231],[-0.3796,0.2449],[-0.4486,0.1108],[-0.4617,0.0444]],[-0.0033,-0.0103]],[[[-0.458,-0.0112],[-0.4541,-0.0242],[-0.333,-0.282],[-0.3213,-0.3015],[-0.3109,-0.312],[-0.2953,-0.3211],[-0.0153,-0.4409],[0.0146,-0.4409],[0.3076,-0.325],[0.3297,-0.3107],[0.3428,-0.2885],[0.46,-0.0255],[0.46,-0.0008],[0.3649,0.2662],[0.3389,0.2961],[0.3245,0.3026],[0.0094,0.4302],[-0.0218,0.4302],[-0.32,0.3313],[-0.3473,0.3052],[-0.3552,0.2883],[-0.458,0.0201]],[0.0016,-0.0034]],[[[-0.4599,-0.0063],[-0.3349,-0.1456],[-0.2099,-0.2784],[-0.1604,-0.3214],[-0.0888,-0.3579],[-0.0328,-0.3709],[0.0375,-0.3709],[0.0805,-0.3618],[0.1456,-0.3344],[0.1885,-0.3032],[0.2146,-0.2784],[0.3474,-0.1417],[0.4568,-0.0076],[0.4581,-0.0037],[0.4568,0.1994],[0.3864,0.2346],[0.225,0.271],[0.0336,0.2893],[-0.0328,0.2893],[-0.2281,0.2736],[-0.3766,0.2411],[-0.4599,0.1994]],[-0.0003,-0.0402]],[[[-0.4584,-0.1286],[-0.4467,-0.1585],[-0.4298,-0.178],[-0.4102,-0.1924],[-0.0391,-0.4476],[-0.0144,-0.458],[0.0129,-0.4593],[0.0494,-0.4424],[0.4283,-0.1807],[0.44,-0.1689],[0.4557,-0.1429],[0.4596,-0.1299],[0.4596,-0.1025],[0.3385,0.3193],[0.332,0.335],[0.3098,0.361],[0.2838,0.3727],[-0.2891,0.3727],[-0.3139,0.361],[-0.336,0.335],[-0.3412,0.3193],[-0.4584,-0.1038]],[0.0025,-0.0426]],[[[-0.459,-0.0125],[-0.4382,-0.1623],[-0.4369,-0.1662],[-0.1986,-0.4123],[-0.1934,-0.4162],[-0.0085,-0.4422],[0.0085,-0.4422],[0.1933,-0.4162],[0.2272,-0.3823],[0.4381,-0.1662],[0.4577,-0.0151],[0.4577,0.0122],[0.4381,0.1659],[0.3926,0.2127],[0.1946,0.4146],[0.0111,0.4432],[-0.0098,0.4432],[-0.1934,0.4159],[-0.2494,0.3599],[-0.3926,0.2127],[-0.4369,0.1659],[-0.459,0.0057]],[0.0019,0.0018]],[[[-0.449,0.0063],[-0.4164,-0.0718],[-0.337,-0.2242],[-0.3057,-0.2684],[-0.2289,-0.3518],[-0.1456,-0.4012],[0.0341,-0.4377],[0.1174,-0.4234],[0.3062,-0.3322],[0.357,-0.2867],[0.4534,-0.1643],[0.4677,-0.0822],[0.4534,0.0024],[0.3115,0.2472],[0.2411,0.3305],[0.1682,0.3813],[0.025,0.4412],[-0.143,0.4269],[-0.1872,0.4074],[-0.324,0.3175],[-0.4216,0.2055],[-0.4451,0.1613]],[0.0107,0.0024]],[[[-0.3384,0.0737],[-0.3332,0.0542],[-0.1939,-0.3156],[-0.1861,-0.3313],[-0.1379,-0.3833],[0.0079,-0.481],[0.1069,-0.4107],[0.1967,-0.3313],[0.2046,-0.3156],[0.3322,0.0633],[0.3361,0.0776],[0.3335,0.1258],[0.271,0.2338],[0.1264,0.3745],[0.0822,0.4018],[0.0106,0.4383],[-0.0077,0.4383],[-0.0962,0.3966],[-0.1275,0.3745],[-0.2186,0.2924],[-0.2785,0.2286],[-0.3358,0.1336]],[0.0001,-0.0201]]];
const SJ_E=SJ_H.map(h=>{let a=1,b=-1,c=1,d=-1;h[0].forEach(([x,y])=>{a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y);});return{x0:a,x1:b,y0:c,y1:d};});
const SJV={G:null,raf:0,ov:'',done:0,pause:0,lib:0,ims:{}};
function sjDef(){return{open:0,dKi:10};}
function sjCfg(){const c=Object.assign(sjDef(),(cfg&&cfg.sj)||{});c.dKi=Math.max(0,Math.floor(+c.dKi||0));return c;}
const SJ_KI=['ki_fire','ki_water','ki_wood','ki_earth','ki_metal','ki_yy'];
function sjDailyLeft(){return sjCfg().dKi>0&&!accDaily().sjD;}
function sjDaily(G){const n=sjCfg().dKi;if(!n||accDaily().sjD||G.merges<1)return null;const got={};for(let i=0;i<n;i++){const k=SJ_KI[Math.floor(Math.random()*SJ_KI.length)];got[k]=(got[k]||0)+1;}
 for(const k in got)acc.inv[k]=(acc.inv[k]||0)+got[k];accDaily().sjD=1;return got;}
function sjOpen(){return !!(sjCfg().open||(typeof TEST!=='undefined'&&TEST));}
function sjAcc(){acc.sj=acc.sj||{};const k=acc.sj;k.best=k.best||0;k.maxT=k.maxT||0;const wk=weekKey(now());if(k.wk!==wk){k.wk=wk;k.wbest=0;}return k;}
const SJR={tab:'cur',rank:{},t:{}};
async function sjRankLoad(wk,force){if(!force&&SJR.t[wk]&&Date.now()-SJR.t[wk]<60000)return;SJR.t[wk]=Date.now();
 try{const r=await db.collection('sjweek/'+wk+'/s').orderBy('score','desc').limit(50).get();SJR.rank[wk]={list:r.docs.map(d=>d.data())};}catch(e){SJR.rank[wk]={list:[],err:1};}
 if(MODE==='player'&&view==='sj'&&!SJV.G)render();if(MODE==='admin'&&AS.tab==='sjcfg')render();}
function sjScoreOk(sc,t){return t>=1&&t<=7200&&sc<=t*80+1000;}
function sjSrc(k){return 'i/sj/'+k+'.'+(k.startsWith('bg')?'jpg':'png')+'?'+IMG_V;}
function sjI(k){let o=SJV.ims[k];if(!o){o=SJV.ims[k]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1;};o.im.onerror=()=>{o.ok=-1;};o.im.src=sjSrc(k);}return o.ok===1?o.im:null;}
function sjOrb(t){return 's'+String(t+1).padStart(2,'0');}
function sjImg(k,cls){return '<img class="px '+(cls||'')+'" src="'+sjSrc(k)+'" alt="" draggable="false">';}
function sjLib(){if(window.Matter)return Promise.resolve();if(SJV.lib)return SJV.lib;SJV.lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src='lib/matter.min.js?v=0.20';s.onload=ok;s.onerror=()=>{SJV.lib=0;no();};document.head.appendChild(s);});return SJV.lib;}

/* --- 대기 화면 --- */
function vSj(){if(!sjOpen())return krClosed('삼재여의주');const K=sjAcc(),C=sjCfg();
 const wk=SJR.tab==='prev'?wkPrev(weekKey(now())):weekKey(now());sjRankLoad(wk);const RK=SJR.rank[wk];
 const rows=!RK?'<p class="muted sjrk0">불러오는 중…</p>':RK.err?'<p class="muted sjrk0">순위를 불러오지 못했어요.</p>':!RK.list.length?'<p class="muted sjrk0">아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!</p>':RK.list.map((r,i)=>'<div class="sjrow'+(r.uid===acc.uid?' me':'')+(i<3?' top':'')+'"><span class="sjno">'+(i+1)+'</span><span class="sjnm">'+esc(r.nick||'?')+'</span>'+(r.mt!=null?sjImg(sjOrb(Math.min(10,Math.max(0,r.mt))),'sjrko'):'')+'<b>'+fmt(r.score)+'</b></div>').join('');
 const ladder=SJ_N.map((n,t)=>'<span class="'+(K.maxT>=t?'on':'')+'">'+sjImg(sjOrb(t))+'</span>').join('<i>›</i>');
 return '<section class="card sjcard"><div class="sjhero"><div class="sjembw">'+sjImg('emblem','sjemb')+'<h2 class="serif">삼재여의주</h2></div></div><div class="sjbody">'+
  '<p class="sjlead">구름 위에서 구슬을 떨어뜨려 <b>같은 구슬끼리 붙이면</b> 한 단계 위 구슬이 돼요.<br>땅의 이슬에서 시작해 하늘의 <b>삼재여의주</b>까지 키워 보세요.</p>'+
  '<div class="sjlad">'+ladder+'</div>'+
  '<div class="sjstat"><span>이번 주 최고<b>'+fmt(K.wbest)+'</b></span><span>가장 높은 구슬<b>'+(K.maxT?SJ_N[K.maxT]:'—')+'</b></span></div>'+
  (sjCfg().dKi?'<p class="sjday'+(sjDailyLeft()?'':' done')+'"><img class="px" src="i/ui/icon_ki_fire.png" alt="">오늘의 보상 · 무작위 기운 '+sjCfg().dKi+'개 <b>'+(sjDailyLeft()?'한 판 하면 받아요':'오늘 받았어요')+'</b></p>':'')+'<button class="btn sjgo" data-sj="start">'+sjImg('btn','sjgob')+'<span>시작하기</span></button>'+
  '<h3 class="krh3 serif">주간 순위</h3>'+(typeof spNote==='function'?spNote('s'):'')+'<div class="krtabs sjtabs">'+[['cur','이번 주'],['prev','지난 주']].map(([k,n])=>'<button class="krtab'+(SJR.tab===k?' on':'')+'" data-sj="tab" data-t="'+k+'">'+n+'</button>').join('')+'</div><p class="muted sjwk">'+(SJR.tab==='cur'?'내 이번 주 최고 <b>'+fmt(K.wbest||0)+'</b> · 매주 일요일 오전 6시에 새 주가 시작돼요.':'지난주 순위예요. 보상은 우편으로 보내져요.')+'</p><div class="sjrank">'+rows+'</div>'+
  '<details class="krrules"><summary>규칙</summary><p>· 하루 첫 판을 마치면 <b>무작위 기운</b>을 받아요. (한 번 이상 합쳐야 해요)<br>· 화면을 누른 채 좌우로 움직여 자리를 잡고, 손을 떼면 떨어져요. (PC: 마우스 이동 + 클릭, ←→ + 스페이스)<br>· 구슬마다 장식 모양이 달라서 구르고 쌓이는 모양도 달라요.<br>· 구슬이 <b>붉은 금줄</b> 위로 2초 넘게 쌓여 있으면 끝나요.<br>· 몇 번이든 할 수 있어요. 한 주 동안의 <b>최고 점수</b>로 순위가 정해지고, 순위 보상은 주가 끝나면 우편으로 와요.</p></details>'+
 '</div></section>';}

/* --- 게임 --- */
function sjPick(){const s=SJ_W.reduce((a,b)=>a+b,0);let r=Math.random()*s;for(let i=0;i<SJ_W.length;i++){r-=SJ_W[i];if(r<0)return i;}return 0;}
function sjSize(t){return SJ_K[t]*SJ_IW;}
async function sjStart(){if(!sjOpen())return;try{await sjLib();}catch(e){return toast('게임을 불러오지 못했어요. 잠시 뒤 다시 해 주세요.');}
 ['bg_p','bg_l','box','cloud','rope','fx','score','next','strip','btn','btn_r','panel'].concat(SJ_N.map((n,t)=>sjOrb(t))).forEach(sjI);
 const M=Matter,eng=M.Engine.create({enableSleeping:false});eng.gravity.y=1;eng.gravity.scale=.0021;eng.positionIterations=10;eng.velocityIterations=8;
 const B=SJ_B,o={isStatic:true,friction:.4,restitution:.05};
 M.Composite.add(eng.world,[M.Bodies.rectangle(B.x0-100,B.y1/2-400,200,B.y1+1600,o),M.Bodies.rectangle(B.x1+100,B.y1/2-400,200,B.y1+1600,o),M.Bodies.rectangle(B.W/2,B.y1+100,B.W+400,200,o)]);
 const G={rlM:1+relicV('sjsc')/100,eng,t:0,acc:0,score:0,cur:sjPick(),next:sjPick(),x:B.W/2,cd:0,dz:0,maxT:0,merges:0,fx:[],pop:[],q:[],n:0,over:0,keys:{}};
 G.next=sjPick();M.Events.on(eng,'collisionStart',e=>sjPairs(G,e.pairs));M.Events.on(eng,'collisionActive',e=>sjPairs(G,e.pairs));
 SJV.G=G;SJV.ov='';SJV.done=0;SJV.pause=0;
 const L=document.getElementById('layer');
 L.innerHTML='<div class="dgw sjw" id="sjw"><canvas id="sjc"></canvas><div class="sjhud"><div class="sjtop" id="sjTop"><div class="sjsc">'+sjImg('score','sjscb')+'<div><small>점수</small><b id="sjS">0</b><em>최고 <i id="sjBest">'+fmt(sjAcc().best)+'</i></em></div></div>'+
  '<div class="sjnx">'+sjImg('next','sjnxb')+'<small>다음</small><img class="px sjnxi" id="sjN" src="'+sjSrc(sjOrb(G.next))+'" alt=""></div>'+
  '<button class="sjpb" data-sjb="pause" aria-label="일시정지">'+sjImg('btn_r')+'<span>Ⅱ</span></button></div>'+
  '<div class="sjwarn" id="sjWarn" hidden>금줄을 넘었어요!</div><div class="sjban" id="sjBan" hidden></div>'+
  '<div class="sjbot" id="sjBot"><div class="sjstrip">'+sjImg('strip','sjstb')+SJ_N.map((n,t)=>'<span class="sjso" id="sjO'+t+'" style="--x:'+SJ_SOX[t]+'%;--d:'+SJ_SOD[t]+'%">'+sjImg(sjOrb(t))+'</span>').join('')+'</div></div></div><div id="sjov"></div></div>';
 const w=document.getElementById('sjw'),c=document.getElementById('sjc');w.addEventListener('click',sjClick);
 c.addEventListener('pointerdown',sjPD);c.addEventListener('pointermove',sjPM);addEventListener('pointerup',sjPU);addEventListener('pointercancel',sjPC);
 addEventListener('keydown',sjKD);addEventListener('keyup',sjKU);document.addEventListener('visibilitychange',sjVis);addEventListener('blur',sjBlur);addEventListener('resize',sjLayout);
 document.documentElement.classList.add('dgon');sjStrip();SFX.play('whoosh');sjLayout();SJV.last=performance.now();SJV.raf=requestAnimationFrame(sjLoop);}
// 진화 띠 구멍 위치 (strip.png 기준 %)
const SJ_SOX=[390,492,602,717,837,961,1088,1216,1348,1484,1630].map(x=>+(x/2048*100).toFixed(2));
const SJ_SOD=[63,71,77,82,88,92,93,99,102,109,118].map(d=>+(d/2048*100).toFixed(2));
function sjUnbind(){document.documentElement.classList.remove('dgon');removeEventListener('pointerup',sjPU);removeEventListener('pointercancel',sjPC);removeEventListener('keydown',sjKD);removeEventListener('keyup',sjKU);
 document.removeEventListener('visibilitychange',sjVis);removeEventListener('blur',sjBlur);removeEventListener('resize',sjLayout);cancelAnimationFrame(SJV.raf);}
function sjVis(){if(document.hidden)sjPauseMenu();}
function sjBlur(){sjPauseMenu();}
function sjBody(G,t,x,y){const M=Matter,S=sjSize(t),V=SJ_H[t][0].map(([a,b])=>({x:a*S,y:b*S}));
 const b=M.Bodies.fromVertices(x,y,[V],{restitution:.12,friction:.32,frictionStatic:.55,frictionAir:.006,density:.0011,slop:.04});
 M.Body.setPosition(b,{x,y});b.sj={t,S,born:G.t,id:++G.n};M.Composite.add(G.eng.world,b);return b;}
function sjPairs(G,P){for(const p of P){const a=p.bodyA.parent||p.bodyA,b=p.bodyB.parent||p.bodyB;if(!a.sj||!b.sj||a.sj.t!==b.sj.t||a.sj.dead||b.sj.dead)continue;a.sj.dead=b.sj.dead=1;G.q.push([a,b]);}}
function sjHoldY(G){return SJ_B.cloud+95-SJ_E[G.cur].y0*sjSize(G.cur);}
function sjClampX(G,x){const S=sjSize(G.cur),e=SJ_E[G.cur];return Math.max(SJ_B.x0-e.x0*S+2,Math.min(SJ_B.x1-e.x1*S-2,x));}
function sjDrop(G){if(G.over||G.cd>0||SJV.pause)return;const x=sjClampX(G,G.x);sjBody(G,G.cur,x,sjHoldY(G));G.cur=G.next;G.next=sjPick();G.cd=.55;G.drops=(G.drops||0)+1;
 const n=document.getElementById('sjN');if(n)n.src=sjSrc(sjOrb(G.next));SFX.play('tap');}
function sjStep(G,dt){const M=Matter;G.t+=dt;if(G.cd>0)G.cd-=dt;
 if(G.keys.l)G.x-=dt*700;if(G.keys.r)G.x+=dt*700;G.x=sjClampX(G,G.x);
 M.Engine.update(G.eng,dt*1000);
 for(const [a,b] of G.q.splice(0)){const t=a.sj.t,x=(a.position.x+b.position.x)/2,y=(a.position.y+b.position.y)/2;M.Composite.remove(G.eng.world,[a,b]);G.merges++;
  if(t>=10){G.score+=Math.round(SJ_SC[10]*3*(G.rlM||1));G.fx.push({x,y,t:0,d:1.4,s:sjSize(10)*2.2});G.pop.push({x,y,v:'+'+SJ_SC[10]*3,t:0});G.ev=(G.ev||[]).concat([['yy',x,y]]);continue;}
  const nt=t+1,nb=sjBody(G,nt,x,y);M.Body.setVelocity(nb,{x:(a.velocity.x+b.velocity.x)/4,y:Math.min(0,(a.velocity.y+b.velocity.y)/4)-1.5});
  G.score+=Math.round(SJ_SC[nt]*(G.rlM||1));G.fx.push({x,y,t:0,d:.5,s:sjSize(nt)*1.6});G.pop.push({x,y:y-sjSize(nt)*.4,v:'+'+SJ_SC[nt],t:0});
  if(nt>G.maxT){G.maxT=nt;G.ev=(G.ev||[]).concat([['up',nt]]);}else G.ev=(G.ev||[]).concat([['m',nt]]);}
 let danger=0;for(const b of G.eng.world.bodies){if(!b.sj)continue;if(b.position.y>SJ_B.H+800){M.Composite.remove(G.eng.world,b);continue;}
  if(G.t-b.sj.born>1.1&&b.bounds.min.y<SJ_B.line&&Math.abs(b.velocity.y)<3)danger=1;}
 G.dz=danger?G.dz+dt:Math.max(0,G.dz-dt*2);if(G.dz>2.2)G.over=1;
 G.fx=G.fx.filter(f=>(f.t+=dt)<f.d);G.pop=G.pop.filter(p=>(p.t+=dt)<.9);}
function sjLoop(now){const G=SJV.G;if(!G||!document.getElementById('sjc'))return sjUnbind();SJV.raf=requestAnimationFrame(sjLoop);
 let dt=Math.min(.1,(now-SJV.last)/1000);SJV.last=now;
 if(!SJV.pause&&!SJV.done){G.acc+=dt;let n=0;while(G.acc>=1/60&&n<6){sjStep(G,1/60);G.acc-=1/60;n++;}if(n>=6)G.acc=0;sjEvents(G);if(G.over)sjFinish();}
 sjDraw(G);sjHud(G);}
function sjEvents(G){for(const e of (G.ev||[]).splice(0)){
 if(e[0]==='m')SFX.play(e[1]>=7?'magic':'bubble');
 if(e[0]==='up'){const t=e[1];SFX.play(t>=8?'fanfare':t>=5?'magic':'bubble');sjStrip();if(t>=5)sjBanner(SJ_N[t]+' 탄생!',t>=10?'하늘과 땅과 사람이 하나로!':'');sjFirst(G,t);}
 if(e[0]==='yy'){SFX.play('fanfare');sjBanner('삼재여의주 합일!','두 여의주가 하늘로 올라갔어요 · +'+SJ_SC[10]*3);}}
 G.ev=[];}
function sjFirst(G,t){const K=sjAcc();if(t>K.maxT){K.maxT=t;save();}}
function sjBanner(t,s){const b=document.getElementById('sjBan');if(!b)return;b.hidden=false;b.innerHTML='<b>'+t+'</b>'+(s?'<small>'+s+'</small>':'');clearTimeout(SJV.banT);SJV.banT=setTimeout(()=>{b.hidden=true;},2200);}
function sjStrip(){const G=SJV.G,K=sjAcc();if(!G)return;SJ_N.forEach((n,t)=>{const e=document.getElementById('sjO'+t);if(e)e.className='sjso'+(G.maxT>=t||t<5?' on':K.maxT>=t?' seen':'');});}
function sjHud(G){const $=id=>document.getElementById(id),s=$('sjS');if(!s)return;const v=fmt(G.score);if(s.textContent!==v)s.textContent=v;const w=$('sjWarn');if(w){const on=G.dz>.25&&!G.over;if(w.hidden===on)w.hidden=!on;}}
function sjLayout(){const G=SJV.G,c=document.getElementById('sjc');if(!G||!c)return;const W=c.clientWidth,H=c.clientHeight,tp=document.getElementById('sjTop'),bt=document.getElementById('sjBot');
 const land=W>H*1.25,ww=document.getElementById('sjw');if(ww&&ww.classList.contains('land')!==land)ww.classList.toggle('land',land);
 const th=land?8:tp?tp.getBoundingClientRect().bottom+4:70,bh=land?8:bt?H-bt.getBoundingClientRect().top+4:60,ah=Math.max(100,H-th-bh),wh=SJ_B.H-SJ_B.top;
 const s=Math.min(W*.97/SJ_B.W,ah/wh);G.L={s,ox:(W-SJ_B.W*s)/2,oy:th+(ah-wh*s)/2-SJ_B.top*s,W,H};}
function sjWX(e){const G=SJV.G,c=document.getElementById('sjc');if(!G||!G.L||!c)return null;const r=c.getBoundingClientRect();return (e.clientX-r.left-G.L.ox)/G.L.s;}
function sjPD(e){if(SJV.pause)return;const G=SJV.G,x=sjWX(e);if(x==null)return;SJV.hold=1;G.x=x;e.preventDefault();}
function sjPM(e){if(SJV.pause)return;const G=SJV.G;if(e.pointerType!=='mouse'&&!SJV.hold)return;const x=sjWX(e);if(x!=null)G.x=x;}
function sjPU(e){if(!SJV.hold)return;SJV.hold=0;const G=SJV.G;if(!G||SJV.pause)return;const x=sjWX(e);if(x!=null)G.x=x;sjDrop(G);}
function sjPC(){SJV.hold=0;}
function sjKD(e){const G=SJV.G;if(!G)return;const k=e.key;if(k==='ArrowLeft'||k==='a'){G.keys.l=1;e.preventDefault();}if(k==='ArrowRight'||k==='d'){G.keys.r=1;e.preventDefault();}
 if((k===' '||k==='ArrowDown'||k==='Enter')&&!SJV.ov){sjDrop(G);e.preventDefault();}if(k==='Escape'||k==='p'){if(SJV.ov==='pause')sjResume();else sjPauseMenu();}}
function sjKU(e){const G=SJV.G;if(!G)return;if(e.key==='ArrowLeft'||e.key==='a')G.keys.l=0;if(e.key==='ArrowRight'||e.key==='d')G.keys.r=0;}
function sjDrawOrb(x,t,px,py,ang,S,al){const im=sjI(sjOrb(t));if(!im)return;const h=SJ_H[t][1];x.save();x.translate(px,py);x.rotate(ang||0);if(al!=null)x.globalAlpha=al;x.drawImage(im,(h[0]-.5)*S,(h[1]-.5)*S,S,S);x.restore();}
function sjDraw(G){const cv=document.getElementById('sjc');if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);sjLayout();}
 if(!G.L||G.L.W!==W||G.L.H!==H)sjLayout();const x=cv.getContext('2d'),L=G.L,B=SJ_B;x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingQuality='high';
 const bg=sjI(W>H*1.1?'bg_l':'bg_p');if(bg){const r=Math.max(W/bg.width,H/bg.height);x.drawImage(bg,(W-bg.width*r)/2,(H-bg.height*r)/2,bg.width*r,bg.height*r);}else{x.fillStyle='#14102e';x.fillRect(0,0,W,H);}
 x.translate(L.ox,L.oy);x.scale(L.s,L.s);
 x.fillStyle='rgba(12,8,34,.42)';x.fillRect(B.x0,0,SJ_IW,B.y1);
 // 겨냥선
 if(!G.over){const cx=sjClampX(G,G.x),hy=sjHoldY(G);x.save();x.strokeStyle='rgba(255,240,200,'+(G.cd>0?.12:.3)+')';x.lineWidth=4;x.setLineDash([14,18]);x.beginPath();x.moveTo(cx,Math.max(0,hy));x.lineTo(cx,B.y1);x.stroke();x.restore();}
 // 금줄
 const rp=sjI('rope');if(rp){const dz=G.dz>0?.55+.45*Math.abs(Math.sin(G.t*9)):.75;x.globalAlpha=dz;x.drawImage(rp,B.x0-20,B.line-50,SJ_IW+40,(SJ_IW+40)/8);x.globalAlpha=1;}
 for(const b of G.eng.world.bodies)if(b.sj)sjDrawOrb(x,b.sj.t,b.position.x,b.position.y,b.angle,b.sj.S);
 const bx=sjI('box');if(bx)x.drawImage(bx,0,0,B.W,B.H);
 // 구름 + 들고 있는 구슬
 const cx=sjClampX(G,G.x),cl=sjI('cloud');
 if(!G.over){const S=sjSize(G.cur);sjDrawOrb(x,G.cur,cx,sjHoldY(G),0,S,G.cd>0?Math.max(.25,1-G.cd*2):1);}
 if(cl){const w=300,h=w*cl.height/cl.width;x.drawImage(cl,cx-w/2,B.cloud-h/2,w,h);}
 const fx=sjI('fx');x.save();x.globalCompositeOperation='lighter';for(const f of G.fx){const k=f.t/f.d,s=f.s*(.55+.6*k);x.globalAlpha=Math.max(0,1-k)*.9;if(fx)x.drawImage(fx,f.x-s/2,f.y-s/2,s,s);}x.restore();
 x.textAlign='center';x.font='bold 44px "Noto Serif KR",serif';for(const p of G.pop){const k=p.t/.9;x.globalAlpha=1-k;x.lineWidth=8;x.strokeStyle='rgba(40,16,60,.85)';x.strokeText(p.v,p.x,p.y-70*k);x.fillStyle='#ffe7a1';x.fillText(p.v,p.x,p.y-70*k);}x.globalAlpha=1;}
function sjOv(h,cls){const o=document.getElementById('sjov');if(o)o.innerHTML=h?'<div class="dgovb sjovb '+(cls||'')+'">'+h+'</div>':'';}
function sjPanel(h){return '<div class="sjpan">'+sjImg('panel','sjpanb')+'<div class="sjpanc">'+h+'</div></div>';}
function sjBtn(a,t,soft){return '<button class="sjbtn'+(soft?' soft':'')+'" data-sjb="'+a+'">'+sjImg('btn')+'<span>'+t+'</span></button>';}
function sjPauseMenu(){const G=SJV.G;if(!G||SJV.done||SJV.ov)return;SJV.pause=1;SJV.ov='pause';SJV.hold=0;
 sjOv(sjPanel('<h3 class="serif">잠시 멈춤</h3><div class="sjres"><span>점수<b>'+fmt(G.score)+'</b></span><span>가장 높은 구슬<b>'+SJ_N[G.maxT]+'</b></span></div>'+'<div class="sjbtns">'+sjBtn('resume','계속하기')+sjBtn('quit','그만하기',1)+'</div>'),'pause');}
function sjResume(){if(SJV.done)return;SJV.ov='';SJV.pause=0;sjOv('');SJV.last=performance.now();}
function sjClick(e){const t=e.target.closest('[data-sjb]');e.stopPropagation();if(!t)return;const a=t.dataset.sjb,G=SJV.G;if(!G)return;SFX.play('tap');
 if(a==='pause')return sjPauseMenu();if(a==='resume')return sjResume();
 if(a==='quit'){SJV.ov='quitc';return sjOv(sjPanel('<h3 class="serif">그만할까요?</h3><p>지금 점수 <b>'+fmt(G.score)+'</b>로 끝나요.</p>'+'<div class="sjbtns">'+sjBtn('resume','계속하기')+sjBtn('quitok','그만하기',1)+'</div>'),'pause');}
 if(a==='quitok'){G.over=2;return sjFinish();}
 if(a==='again'){sjUnbind();SJV.G=null;return sjStart();}
 if(a==='close'){sjUnbind();SJV.G=null;closeLayer();render();}}
function sjFinish(){const G=SJV.G;if(!G||SJV.done)return;SJV.done=1;SJV.pause=1;SJV.ov='end';SJV.hold=0;const K=sjAcc(),rec=G.score>K.best,wrec=G.score>(K.wbest||0),wk=K.wk;
 if(rec)K.best=G.score;if(G.maxT>K.maxT)K.maxT=G.maxT;if(wrec)K.wbest=G.score;const day=sjDaily(G);if(rec||wrec||day)save();SFX.play(rec||wrec?'fanfare':G.over===2?'ok':'sad');
 const sec=Math.max(1,Math.round(G.t));if(wrec&&G.score>0&&sjScoreOk(G.score,sec))db.doc('sjweek/'+wk+'/s/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,score:G.score,t:sec,mt:G.maxT,at:Date.now()}).then(()=>{SJR.t[wk]=0;}).catch(()=>{});
 setTimeout(()=>{if(SJV.G!==G)return;sjOv(sjPanel('<h3 class="serif">'+(rec?'최고 기록!':wrec?'이번 주 최고 기록!':G.over===2?'수고했어요':'금줄을 넘었어요')+'</h3>'+
  '<div class="sjbig"><small>점수</small><b>'+fmt(G.score)+'</b></div><div class="sjres"><span>최고 점수<b>'+fmt(K.best)+'</b></span><span>합친 횟수<b>'+G.merges+'</b></span><span class="sjtopo">'+sjImg(sjOrb(G.maxT))+'<b>'+SJ_N[G.maxT]+'</b></span></div>'+
  (day?'<ul class="sjgot"><li>오늘의 보상 · 기운 '+sjCfg().dKi+'개</li><li class="sjkis">'+Object.entries(day).map(([k,v])=>'<span><img class="px" src="'+ITEMS[k].img+'" alt="'+ITEMS[k].n+'">×'+v+'</span>').join('')+'</li></ul>':'')+'<div class="sjbtns">'+sjBtn('again','다시 하기')+sjBtn('close','나가기',1)+'</div>'),'end');},G.over===2?0:700);}
function aSjCfg(){const C=sjCfg(),wk=AS.sjwk||weekKey(now());if(!SJR.rank[wk])sjRankLoad(wk,1);const RK=SJR.rank[wk];
 return '<div class="card adm"><h2>삼재여의주</h2>'+admOpenRow('sj',C.open)+'<div class="admrow"><label class="f">하루 1회 보상 · 무작위 기운 개수 (0이면 없음)<input type="number" id="sjKi" min="0" value="'+C.dKi+'" style="width:80px"></label>'+(isMain()?'<button class="btn teal sm" data-x="sjSave">저장</button>':'')+'</div><p class="muted">도전 횟수 제한은 없어요. 하루 첫 판(한 번 이상 합쳤을 때)에 6가지 기운 중 무작위로 위 개수만큼 줘요. 주간 순위 보상(1·2·3위·나머지 참여자)은 <b>콘텐츠 › 시즌 보상</b>에서 정해요. 매주 일요일 오전 6시에 새 주가 시작돼요.</p>'+
 '<h3 class="serif adh3">주간 순위</h3><div class="admrow"><label class="f">주 (시작 날짜)<input type="date" id="sjWk" value="'+wk+'"></label><button class="btn soft sm" data-x="sjWkGo">보기</button></div>'+
 (!RK?'<p class="muted">불러오는 중…</p>':!RK.list.length?'<p class="muted">기록 없음</p>':'<table class="t"><tr><th>순위</th><th>닉네임</th><th>점수</th><th>가장 높은 구슬</th><th>플레이 시간</th><th></th></tr>'+RK.list.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(r.nick||'?')+'</td><td>'+fmt(r.score)+'</td><td>'+(SJ_N[r.mt]||'-')+'</td><td>'+dgClock(r.t||0)+'</td><td>'+(isMain()?'<button class="btn red sm" data-x="sjDel" data-u="'+r.uid+'">삭제</button>':'')+'</td></tr>').join('')+'</table>')+'</div>';}
MAIN_ONLY.add('sjDel');MAIN_ONLY.add('sjSave');
Object.assign(AD,{async sjSave(){cfg.sj=Object.assign({},cfg.sj||{},{dKi:Math.max(0,Math.floor(+document.getElementById('sjKi').value||0))});await saveGlobal('삼재여의주 하루 보상 변경');render();},sjWkGo(){AS.sjwk=document.getElementById('sjWk').value||weekKey(now());render();},
 async sjDel(b){const u=b.dataset.u,wk=AS.sjwk||weekKey(now());if(!confirm('이 기록을 지울까요?'))return;await db.doc('sjweek/'+wk+'/s/'+u).delete();log('삼재여의주 랭킹 기록 삭제 '+wk+' '+u);await sjRankLoad(wk,1);render();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-sj]');if(!t||t.disabled)return;e.stopPropagation();if(t.dataset.sj==='start'){SFX.play('tap');sjStart();}if(t.dataset.sj==='tab'){SJR.tab=t.dataset.t;SFX.play('tap');render();}},true);
if(/[?&](test|mock)/.test(location.search))window.__SJ={SJV,SJR,sjRankLoad,weekKey,wkPrev,sunKey,twMon,twMul,twSeason,twBg,sjStart,sjDrop,sjStep,sjBody,sjFinish,sjCfg,sjAcc,SJ_H,SJ_E,go:v=>{view=v;render();}};
