/* ----- 섬살이 놀이 규칙: 도구·채집·낚시·농사·주민·꾸미기 -----
   - 도구 칸: 1 손 · 2 도끼 · 3 곡괭이 · 4 삽 · 5 낚싯대 · 6 물뿌리개 · 7 씨앗(Q로 바꾸기)
   - Space/E 쓰기 · F 꾸미기 · X 가구 집어넣기 · R 돌리기 · I 가방 · G 선물(대화 중) · B 미끼 던지기 · Esc 닫기 */
/* 아침 소식: 하루가 바뀌며 생긴 일을 모아 그날 처음 들어올 때 보여 줘요 */
function isNews(m){(ISLE.news=ISLE.news||[]).push(m);}
const IS_WXN={clear:'맑음',cloud:'흐림',rain:'비',snow:'눈'};
function isBday(id){const h=isHash('bd'+id);return{m:1+h%12,d:1+(h>>>5)%28};}
const isBdayToday=id=>{const b=isBday(id),t=new Date(now()+9*H-6*H);return t.getUTCMonth()+1===b.m&&t.getUTCDate()===b.d;};
/* 주민 부탁: 하루 한 명 · 물건 몇 개 · 들어주면 호감 +3 · 엽전 10냥 · 공덕 30 */
function isReq(){const d=ISLE.doc,dd=isDD();if(dd.req!==undefined)return dd.req;if(!d.res.length)return dd.req=null;const r=isRng(isHash('req'+dd.day+d.seed)),P=[['wood',3],['soft',3],['hard',3],['stone',3],['clay',2],['iron',1],[(IS3.G&&IS3.G.fruit)||'apple',2],['clam',2],['conch',1]],q=P[Math.floor(r()*P.length)];
 return dd.req={id:d.res[Math.floor(r()*d.res.length)],k:q[0],n:q[1],done:0};}
function isNewsShow(){const d=ISLE.doc,dd=isDD();if(d.newsDay===dd.day||!(d.tut>=99))return;d.newsDay=dd.day;ISLE.dirty=1;const L=(ISLE.news||[]).slice();{const j=L.join(' ');isSfx(/이사 왔/.test(j)?'jingle_movein':/공사가 끝|문을 열/.test(j)?'jingle_build':'jingle_newday',.5);}ISLE.news=[];
 if(d.cv)L.push('캠핑장에 '+isRes(d.cv.id).nm+'('+isRes(d.cv.id).sp+')이(가) 머물고 있어요.');if(d.mo&&d.mo.day===dd.day&&!d.mo.go)L.push('누군가 이사를 고민하는 것 같아요… 주민들과 이야기해 보세요.');
 d.res.filter(isBdayToday).forEach(id=>L.push('오늘은 '+isRes(id).nm+'의 생일이에요! 선물을 주면 크게 기뻐해요.'));const rq=isReq();if(rq)L.push(isRes(rq.id).nm+'이(가) 부탁할 게 있대요.');
 if(d.build)L.push('공사 중: '+({house:'집 증축',museum:'박물관',shop:'상점 넓히기',tailor:'선녀 옷가게',ex:'섬 확장',camp:'캠핑장'}[d.build.k]||'공사'));
 isPanel('오늘의 섬 소식',isNpcLine('is_npc_sansin_face','산신령','좋은 아침일세! 오늘 날씨는 「'+(IS_WXN[isWeather()]||'맑음')+'」이라네.')+'<div class="rows">'+(L.length?L.map(m=>'<div class="rw"><span>'+esc(m)+'</span></div>').join(''):'<div class="rw"><span>특별한 소식은 없어요. 느긋한 하루 보내게나.</span></div>')+'<div class="rw"><span>오늘의 할 일: '+isTasks().map(t=>t[1]).join(' · ')+'</span></div></div>');}
/* 첫날 안내 */
const IS_TUT=[['weed','손(1번)으로 잡초 하나 뽑기'],['wood','도끼(2번)로 나무에서 목재 얻기'],['rock','곡괭이(3번)로 바위 치기'],['fish','낚싯대(5번)로 물고기 한 마리 낚기'],['office','광장 관청에 들러 산신령과 이야기하기'],['shop','광장 왼쪽 「오누이 상점 자리」에 가 보기']];
function isTut(ev){const d=ISLE.doc;if(!d||d.tut>=99)return;const i=d.tut|0,T=IS_TUT[i];if(!T||T[0]!==ev)return;d.tut=i+1;ISLE.dirty=1;
 if(d.tut>=IS_TUT.length){d.tut=99;d.merit=(d.merit||0)+300;isleToast('첫날 안내를 마쳤어요! 공덕 +300');}else isleToast('잘했어요! 다음: '+IS_TUT[d.tut][1]);isTutBar();}
function isTutBar(){const ov=document.getElementById('isleOv');if(!ov)return;let e=ov.querySelector('.tut');const d=ISLE.doc;if(!(d.tut<99)){if(e)e.remove();return;}if(!e){e=document.createElement('div');e.className='ui tut';ov.appendChild(e);}e.textContent='첫날 안내 '+((d.tut|0)+1)+'/'+IS_TUT.length+' · '+IS_TUT[d.tut|0][1];}
function isTutStart(){const d=ISLE.doc;if(d.tut!=null)return;d.tut=0;ISLE.dirty=1;isPanel('산신령의 첫 인사',isNpcLine('is_npc_sansin_face','산신령','허허, 어서 오게! 이 섬은 이제 자네 것이라네. 볏짚 움막은 내가 공덕 5,000에 빌려주지. 오늘의 할 일을 하며 천천히 갚게나.')+'<div class="rows">'+IS_TUT.map((t,i)=>'<div class="rw"><span>'+(i+1)+'. '+t[1]+'</span></div>').join('')+'<div class="rw"><span>다 하면 공덕 300을 주겠네. 화면 위에 지금 할 일이 보일 걸세.</span></div></div>');isTutBar();}
const IS_PATHS=[['dirt','흙길'],['stone','돌길'],['gravel','자갈길'],['brick','벽돌길'],['wood','나무마루'],['erase','길 지우기']];
const IS_TOOL=[['손',null],['도끼',['is_icon_tools',0]],['곡괭이',['is_icon_tools',2]],['삽',['is_icon_tools',1]],['낚싯대',['is_icon_tools',3]],['물뿌리개',['is_icon_tools',4]],['씨앗',['is_icon_tools',5]],['섬 다듬기',['is_icon_tools',6]]];
const ISP={tool:0,seed:null,ents:[],drops:[],vil:[],sh:[],F:null,ghost:null,talk:null};
const isDay=()=>dayKey(now());
const isDD=()=>{const d=ISLE.doc;if(!d.dd||d.dd.day!==isDay())d.dd={day:isDay(),cnt:{},done:[],ch:{},sh:{},rk:{},pk:0,gl:0,coin:0,fur:0,talk:[]};return d.dd;};
const isDaysBetween=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
function isBag(k,n){const d=ISLE.doc,c=(d.pk[k]||0)+n;if(c<=0)delete d.pk[k];else d.pk[k]=Math.min(999,c);ISLE.dirty=1;isleHud();if(n>0&&typeof isSsCheck==='function')setTimeout(isSsCheck,0);}
function isCoin(n,why){if(!(n>0))return;isSfx('sfx_coins');acc.coins=(acc.coins||0)+n;const dd=isDD();dd.cg=(dd.cg||0)+n;ISLE.dirty=1;isleSave(true);try{save();}catch(e){}isleToast(why+' 환수코인 +'+n);if(typeof SFX!=='undefined')SFX.play('ok');}
/* 오늘의 할 일 */
function isTasks(){const dd=isDD();if(!dd.tasks){const r=isRng(isHash('task'+dd.day+(acc.uid||''))),P=IS_TASK.slice(),T=[];while(T.length<5&&P.length)T.push(P.splice(Math.floor(r()*P.length),1)[0][0]);dd.tasks=T;}return dd.tasks.map(k=>IS_TASK.find(t=>t[0]===k));}
function isTask(k,n){if(typeof isSfxTask==='function')isSfxTask(k);if(typeof isSsCnt==='function')isSsCnt(k);const dd=isDD(),T=isTasks().find(t=>t[0]===k);dd.cnt[k]=(dd.cnt[k]||0)+(n||1);ISLE.dirty=1;if(T&&!dd.done.includes(k)&&dd.cnt[k]>=T[2]){dd.done.push(k);if(typeof isSsCnt==='function')isSsCnt('daily');ISLE.doc.merit=(ISLE.doc.merit||0)+T[3];isleToast('오늘의 할 일 「'+T[1]+'」 완료! 공덕 +'+T[3]);}isleHud();}
/* 아이템 아이콘 (CSS 배경) */
function isIcon(k,px){const it=isItem(k);if(!it)return '';const [f,i,n]=it.ic;px=px||40;return '<i class="ico" style="width:'+px+'px;height:'+px+'px;background-image:url('+isImg(f)+');'+(n===1?'background-size:contain;background-position:center;background-repeat:no-repeat':'background-size:'+(n*px)+'px '+px+'px;background-position:-'+(i*px)+'px 0')+'"></i>';}
/* ----- 땅에 떨어진 것 (가까이 가면 저절로 주워요) ----- */
async function isDrop(k,x,z,extra){const W=IS3.W,S=W.out,it=k==='pun'?null:isItem(k),f=k==='peach'?'is_icon_fruit':k==='pun'?'is_icon_misc':it&&it.ic[0];if(!f)return;const t=await isTex(f);if(!t)return;
 const n=t.image.width/(t.image.height===64&&t.image.width>=320?64:t.image.width);const fi=k==='peach'?5:k==='pun'?1:it.ic[1];
 const m=isSpr(S,t,x,z,{n:Math.max(1,Math.round(n)),f:fi,s:k.startsWith('f_')||k.startsWith('u_')?.55:.7,shadow:false,dy:.02});if(m)ISP.drops.push(Object.assign({k,x,z,m,t:0},extra||{}));}
function isNear(L,r,front){const P=IS3.W.PL,fr=IS3.W.front();let b=null,bd=r;for(const e of L){if(e.gone)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d>bd)continue;if(front&&d>.6&&((e.x-P.x)*fr.dx+(e.z-P.z)*fr.dz)<-.1)continue;bd=d;b=e;}return b;}
/* ----- 섬 무대에 올리기 ----- */
/* 하루가 바뀌었으면: 공사 완성 · 주민 이사 · 잡초 조금 다시 남 · 비 오면 밭에 물 (섬을 그리기 전에) */
function isDayRoll(doc){const dd=isDD();if(typeof isSsDayRoll==='function')isSsDayRoll(doc);
 if(doc.build&&doc.build.day<dd.day){const b=doc.build;if(b.k==='house')doc.hs=Math.min(7,(doc.hs|0)+1);if(b.k==='museum')doc.mus=2;if(b.k==='shop')doc.shop2=1;if(b.k==='tailor')doc.tl=2;if(b.k==='ex')doc.ex=Math.min(2,(doc.ex|0)+1);if(b.k==='camp')doc.camp=1;doc.build=null;ISLE.dirty=1;isNews('공사가 끝났어요!');}
 if(doc.shopSt===1&&doc.shopDay<dd.day){doc.shopSt=2;doc.since=dd.day;ISLE.dirty=1;isNews('오누이 상점이 문을 열었어요!');}
 if(doc.musT&&doc.musT<dd.day){doc.mus=1;doc.musT=null;ISLE.dirty=1;isNews('거북 할아버지가 섬에 왔어요! 광장 옆 천막에 가 보세요.');}
 if(doc.shopSt===2&&!doc.tl&&doc.since&&doc.since<dd.day){doc.tl=1;ISLE.dirty=1;}
 if(doc.mv&&doc.mv<dd.day){isMoveIn(doc,doc.mvId);doc.mv=null;doc.mvId=null;}
 if(doc.mo&&doc.mo.go&&doc.mo.day<dd.day){isMoveOut(doc,doc.mo.id);doc.mo=null;}
 isCampRoll(doc,dd);isNpcDecay(doc,dd);isMoveOutRoll(doc,dd);
 if(doc.wday!==dd.day){doc.wday=dd.day;doc.wgot=(doc.wgot||[]).slice(5);ISLE.dirty=1;}
 if(isWeather()==='rain')(doc.farm||[]).forEach((s,i)=>{const f=s.split(',');if(f[2]&&f[4]!==dd.day){f[3]=String(Math.min(+f[3]+1,99));f[4]=dd.day;doc.farm[i]=f.join(',');}});
}
ISP.init=async function(doc){const W=IS3.W,S=W.out,G=S.G,dd=isDD(),sea=isSeason(),TX=IS3.TX;ISP.mark=null;ISP.pmode=null;ISP.bmode=null;ISP.ents=[];ISP.drops=[];ISP.vil=[];ISP.sh=[];ISP.F=null;ISP.ghost=null;ISP.talk=null;ISP.tool=0;
 const need=['is_b_office','is_b_office_tent','is_b_shop1','is_b_shop2','is_b_museum','is_b_museum_tent','is_b_tailor','is_b_tailor_stall','is_fur_jwapan','is_obj_sign','is_b_camp',...(doc.cv?['is_vil_'+doc.cv.id+'_walk']:[]),...(doc.bb||[]).map(s=>{const f=s.split(',');return 'is_'+(f[0]==='b'?'bridge_'+f[1]+'_'+(f[4]!=='0'?'h':'v'):'t_path_'+({natural:'dirt',log:'wood',stone:'stone',terrace:'brick'}[f[1]]))}),'is_obj_stump','is_tree_sapling',IS_HOUSE[doc.hs|0][2],'is_icon_mat1','is_icon_mat2','is_icon_fruit','is_icon_misc','is_icon_tools','is_icon_seeds','is_ui_bubble','is_fx_sparkle','is_fx_splash','is_fx_dust','is_fx_glowbeam','is_obj_hole',
  ...IS_CROP.map(c=>'is_crop_'+c.k),...doc.res.map(id=>'is_vil_'+id+'_walk'),...doc.res.map(id=>'is_vil_'+id+'_emote'),...doc.res.map(id=>'is_b_villager'+(1+isHash(id)%8)),...(doc.obj||[]).map(s=>'is_fur_'+s.split(',')[0])];
 await isNeed(need);
 /* 시설 */
 for(const b of G.blds){const img=b.k==='office'?(doc.hs>=1?'is_b_office':'is_b_office_tent'):b.k==='shop'?(doc.shopSt>=2?(doc.shop2?'is_b_shop2':'is_b_shop1'):'is_fur_jwapan'):b.k==='museum'?(doc.mus>=2?'is_b_museum':doc.mus?'is_b_museum_tent':null):b.k==='tailor'?(doc.tl>=2?'is_b_tailor':doc.tl?'is_b_tailor_stall':null):b.k==='camp'?(doc.camp?'is_b_camp':null):IS_HOUSE[doc.hs|0][2];if(!img)continue;
  if(b.k==='shop'&&doc.shopSt<2&&TX.is_obj_sign)isSpr(S,TX.is_obj_sign,b.x+2,b.z+.5,{s:1.1});
  const sc=b.k==='house'&&doc.hs>0?.95:b.k==='shop'&&doc.shopSt<2?1.3:b.s,m=isSpr(S,TX[img],b.x,b.z+.45,{s:sc});ISP.ents.push({t:'bld',k:b.k,x:b.x,z:b.z+1,m,b});
  if(TX[img]){const w=TX[img].image.width*sc/64,x0=Math.round(b.x-w/2+.3),x1=Math.round(b.x+w/2-.3)-1;for(let zz=b.z-2;zz<=b.z;zz++)for(let xx=x0;xx<=x1;xx++){const j=zz*G.W+xx;if(G.lv[j]&&G.ty[j]!==IST.RIVER&&G.ty[j]!==IST.BRIDGE&&!(zz===b.z&&xx===Math.round(b.x)&&false))G.blk[j]=1;}}}
 if(G.pier)ISP.ents.push({t:'bld',k:'pier',x:G.pier.x,z:G.pier.z1-.4});
 /* 캠핑장 손님 */ISP.cvM=null;if(doc.camp&&doc.cv&&G.camp&&TX['is_vil_'+doc.cv.id+'_walk']){const t=TX['is_vil_'+doc.cv.id+'_walk'],x=G.camp.x+2.2,z=G.camp.z+1.4;ISP.cvM={x,z,m:isSpr(S,t,x,z,{n:12,f:0,blob:true})};}
 /* 다리·비탈 (지은 다음 날부터) */isBridgesInit(S,doc,dd);
 /* NPC가 가게 앞에 서 있어요 (서기 2칸을 번갈아) */
 const NPC={office:'sansin',shop:doc.shopSt>=2||doc.shopSt===undefined?null:null,museum:doc.mus>=1?'turtle':null,tailor:doc.tl>=1?'seonnyeo':null};if(doc.shopSt>=2)NPC.shop='sun';
 await isNeed(Object.values(NPC).filter(Boolean).map(k=>'is_npc_'+k+'_idle').concat(doc.shopSt>=2?['is_npc_moon_idle']:[]));ISP.npcs=[];
 for(const b of G.blds){const k=NPC[b.k];if(!k)continue;const put=(kk,dx)=>{const t=TX['is_npc_'+kk+'_idle'];if(!t)return;const x=b.x+dx,z=b.z+1.2;const m=isSpr(S,t,x,z,{n:6,f:0,blob:true});if(m)ISP.npcs.push({m,fr:[0,1].map(i=>isFrame(t,6,i)),t:Math.random()*2});};
  put(k,b.k==='office'?2.4:b.k==='shop'?-2.2:2);if(b.k==='shop')put('moon',2.6);}
 /* 주민 집 */
 doc.res.forEach((id,i)=>{const h=G.homes[i];if(!h)return;const k='is_b_villager'+(1+isHash(id)%8);if(!TX[k])return;const w=TX[k].image.width*1.15/64,x0=Math.round(h[0]-w/2),x1=Math.round(h[0]+w/2)-1;
  for(let zz=h[1]-2;zz<=h[1];zz++)for(let xx=x0;xx<=x1;xx++){const j=zz*G.W+xx;if(G.lv[j]&&G.ty[j]!==IST.RIVER)G.blk[j]=1;}isSpr(S,TX[k],h[0],h[1]+.45,{s:1.15});ISP.ents.push({t:'vh',id,x:h[0],z:h[1]+1});});
 /* 나무 · 바위 · 천도복숭아 · 빛나는 땅 */
 const SEAI=[0,1,2,3][sea],winter=sea===3;
 /* 나무: 베어 낸 건 빼고 · 심은 나무(묘목 → 4일 뒤 다 자람) · 그루터기 */
 const cut=String(doc.cut||'').split(',');G.trees.forEach(o=>{if(cut.includes(o.id))G.blk[o.z*G.W+o.x]=0;});const T0=G.trees.filter(o=>!cut.includes(o.id));G.trees=T0.slice();
 (doc.trees||[]).forEach(s=>{const f=s.split(',');T0.push({id:f[0],k:f[1],x:+f[2],z:+f[3],fruit:IS_TREEN[f[1]]&&IS_TREEN[f[1]][1]?1:0,pd:f[4],planted:1});});
 await isNeed([...new Set(T0.map(o=>'is_tree_'+o.k))]);
 for(const o of T0)isTreeEnt(S,o);
 for(const s of doc.stumps||[]){const [x,z]=s.split(',').map(Number);isStumpEnt(S,x,z);}
 /* 바위: 오늘 후보 중 가구·밭·나무와 겹치지 않는 3곳 · 다 캐면 사라져요 */
 const busy=(x,z)=>G.blk[z*G.W+x]||(doc.farm||[]).some(q=>{const f=q.split(',');return Math.abs(+f[0]-x)<=1&&Math.abs(+f[1]-z)<=1;})||(doc.obj||[]).some(q=>{const f=q.split(',');return Math.abs(+f[1]-x)<=2&&Math.abs(+f[2]-z)<=2;});
 let ri=0;for(const o of G.rockC){if(ri>=3)break;if(busy(o.x,o.z))continue;const i=ri++;if((dd.rk[i]||0)>=5)continue;const e={t:'rock',i,x:o.x,z:o.z};G.blk[o.z*G.W+o.x]=1;e.m=isSpr(S,TX.is_obj_rock,o.x,o.z+.2,{n:3,f:o.k,s:1.25});ISP.ents.push(e);}
 if(G.glow){const e={t:'glow',x:G.glow.x,z:G.glow.z};e.m=dd.gl?isSpr(S,TX.is_obj_hole,e.x,e.z,{shadow:false,s:.8}):isSpr(S,TX.is_obj_glow,e.x,e.z,{n:4,f:0,shadow:false,s:.9});e.dug=!!dd.gl;ISP.ents.push(e);}
 /* 주울 것: 잡초(뽑으면 며칠에 걸쳐 다시 남) · 나뭇가지·조개(매일) */
 for(const p of G.picks){if((p.k==='weed'?(doc.wgot||[]):doc.got).includes(p.id))continue;const t=p.k==='weed'?TX.is_obj_weed:p.k==='branch'?TX.is_obj_branch:TX.is_obj_shell;
  const m=isSpr(S,t,p.x,p.z,p.k==='branch'?{s:.8,shadow:false}:{n:3,f:p.f,s:p.k==='weed'?.65:.7,shadow:false});ISP.ents.push({t:'pick',p,x:p.x,z:p.z,m});}
 /* 밭 · 바깥 가구 */
 await isNeed(['is_t_path_dirt','is_t_path_stone','is_t_path_gravel','is_t_path_brick','is_t_path_wood']);(doc.path||[]).forEach(s=>isPathMesh(S,s));
 (doc.farm||[]).forEach(s=>isFieldMesh(s));
 (doc.obj||[]).forEach(s=>isFurPlace(S,s,false));
 /* 주민 */
 for(let i=0;i<doc.res.length;i++){const id=doc.res[i],h=G.homes[i]||[G.plaza.cx,G.plaza.cz];let x=h[0],z=h[1]+1.6;if(!isWalk(G,x,z,isGroundY(G,x,z))){x=G.plaza.cx+i*1.5;z=G.plaza.cz+1;}
  const tex=TX['is_vil_'+id+'_walk'];if(!tex)continue;const v={id,r:isRes(id),x,z,y:isGroundY(G,x,z),dir:0,fl:0,ft:0,fi:0,home:[x,z],wait:1+i,emoT:6+i*4,frames:[...Array(12)].map((_,j)=>isFrame(tex,12,j))};
  const et=TX['is_vil_'+id+'_emote'];v.emo=et?[...Array(10)].map((_,j)=>isFrame(et,10,j)):[];v.m=isSpr(S,tex,x,z,{n:12,blob:true});if(v.m)v.m.material.map=v.frames[0];ISP.vil.push(v);}
 ISP.bub=TX.is_ui_bubble?[...Array(10)].map((_,i)=>isFrame(TX.is_ui_bubble,10,i)):[];
 isMiniInit(G);isleHud();isTasks();
 W.setLight();};
/* ----- 다리·비탈: "b|s,종류,x,z,dx,dz,길이,신청한날[,철거한날]" ----- */
const IS_BRIDGE={log:['통나무 다리',98000],wood:['나무다리',168000],stone:['돌다리',168000],arch:['홍예다리',228000]},IS_SLOPE={natural:['자연 경사로',98000],log:['통나무 계단',168000],stone:['돌계단',168000],terrace:['축대 계단',228000]};
function isBridgesInit(S,doc,dd){const X=IS3.T,G=S.G,TX=IS3.TX;doc.bb=(doc.bb||[]).filter(s=>{const f=s.split(',');return !(f[8]&&f[8]<dd.day);});
 for(const s of doc.bb){const f=s.split(','),[kind,type]=f,x=+f[2],z=+f[3],dx=+f[4],dz=+f[5],n=+f[6],ready=f[7]<dd.day;
  if(!ready){isSpr(S,TX.is_obj_sign,x+.5,z+.4,{s:1});continue;}
  if(kind==='b'){const L=[];for(let k=0;k<n;k++)for(const w of [0,1]){const xx=x+dx*k+(dz?w:0),zz=z+dz*k+(dx?w:0),i=zz*G.W+xx;if(G.ty[i]===IST.RIVER){G.ty[i]=IST.BRIDGE;L.push([xx,zz]);}}
   const lv=G.lv[z*G.W+x]||1;if(dx){const cx=x+dx*(n-1)/2;isSpr(S,TX['is_bridge_'+type+'_h'],cx,z+1.45,{y:lv-.45,s:(n+2)*64/320,shadow:false});}
   else{const zn=dz>0?z:z+dz*(n-1),zf=dz>0?z+n-1:z;isSpr(S,TX['is_bridge_'+type+'_v'],x+.5,Math.max(zn,zf)+1.2,{y:lv-.45,s:(n+2)/3.1,shadow:false});}}
  else{const tex=TX['is_t_path_'+({natural:'dirt',log:'wood',stone:'stone',terrace:'brick'}[type])],m=new X.Mesh(new X.PlaneGeometry(2,Math.SQRT2),new X.MeshLambertMaterial({map:tex||null,color:tex?0xffffff:0x9a7a5a}));m.rotation.x=-Math.PI/4;m.position.set(x+.5,1.5,z);m.receiveShadow=true;S.scene.add(m);
   for(const w of [0,1])G.ty[z*G.W+x+w]=IST.RAMP;}}}
/* 지을 곳 고르기: 다리는 강가에서 강 쪽을 보고 · 비탈은 절벽 아래에서 위(북쪽)를 보고 */
function isBuildStart(kind,type){ISP.bmode={kind,type};isPanelClose();isleToast(kind==='b'?'강가에서 강 쪽을 보고 Space를 누르세요. (Esc 그만두기)':'절벽 바로 아래에서 위쪽을 보고 Space를 누르세요. (Esc 그만두기)');}
function isBuildPlace(){const W=IS3.W,G=W.out.G,d=ISLE.doc,B=ISP.bmode,fr=W.front(),PL=W.PL,I=(x,z)=>z*G.W+x;if(W.S!==W.out)return;
 const T=B.kind==='b'?IS_BRIDGE[B.type]:IS_SLOPE[B.type],cnt=(d.bb||[]).filter(s=>s[0]===B.kind).length;if(cnt>=8)return isleToast((B.kind==='b'?'다리':'비탈')+'는 8개까지 지을 수 있어요.');if((d.pun||0)<T[1])return isleToast('엽전이 모자라요. '+isPun(T[1])+' 필요해요.');
 let rec=null;
 if(B.kind==='b'){if(G.ty[I(fr.x,fr.z)]!==IST.RIVER)return isleToast('강 바로 앞에서 강 쪽을 봐 주세요.');let n=0;while(n<7&&G.ty[I(fr.x+fr.dx*n,fr.z+fr.dz*n)]===IST.RIVER)n++;const ex=fr.x+fr.dx*n,ez=fr.z+fr.dz*n,e=I(ex,ez),lv0=G.lv[I(Math.round(PL.x),Math.round(PL.z))];
  if(n<1||n>5||!G.lv[e]||G.lv[e]!==lv0||G.blk[e])return isleToast('건너편이 같은 높이의 땅이어야 하고, 강 폭은 1~5칸이어야 해요.');rec=['b',B.type,fr.x,fr.z,fr.dx,fr.dz,n];}
 else{if(fr.dz!==-1)return isleToast('비탈은 절벽 아래에서 위쪽(북쪽)을 보고 지어요.');const lo=[I(fr.x,fr.z+1),I(fr.x+1,fr.z+1)],hi=[I(fr.x,fr.z),I(fr.x+1,fr.z)];
  if(!lo.every(i=>G.lv[i]===1&&[IST.GRASS,IST.PATH,IST.SAND].includes(G.ty[i])&&!G.blk[i])||!hi.every(i=>G.lv[i]===2&&!G.blk[i]&&G.ty[i]!==IST.RIVER))return isleToast('한 칸 높은 절벽 바로 아래, 두 칸 폭의 빈 땅이 필요해요.');rec=['s',B.type,fr.x,fr.z+1,0,-1,1];}
 d.pun-=T[1];d.bb=(d.bb||[]).concat([rec.concat([isDay()]).join(',')]);ISP.bmode=null;ISLE.dirty=1;isleSave(true);isleHud();isSpr(W.out,IS3.TX.is_obj_sign,rec[2]+.5,rec[3]+.4,{s:1});isleToast(T[0]+' 공사를 시작했어요. 내일 완성돼요!');}
/* ----- 섬 다듬기 (★3): 풀밭에 길 깔기 · "x,z,종류" ----- */
const isPathOk=()=>TEST||(ISLE.doc.star|0)>=3;
function isPathMesh(S,s){const X=IS3.T,f=s.split(','),x=+f[0],z=+f[1],t=IS3.TX['is_t_path_'+f[2]],G=S.G,m=new X.Mesh(new X.PlaneGeometry(1,1),new X.MeshLambertMaterial({map:t||null,color:t?0xffffff:0xb8a07a}));m.rotation.x=-Math.PI/2;m.position.set(x,G.lv[z*G.W+x]+.008,z);m.receiveShadow=true;S.scene.add(m);const e={t:'path',x,z,s,m};ISP.ents.push(e);return e;}
function isPathLay(fr){const W=IS3.W,S=W.out,G=S.G,d=ISLE.doc;if(W.S!==W.out)return;if(fr.x<0||fr.z<0||fr.x>=G.W||fr.z>=G.D)return;const i=fr.z*G.W+fr.x,P=IS_PATHS[ISP.path|0][0],old=ISP.ents.find(e=>e.t==='path'&&e.x===fr.x&&e.z===fr.z);
 if(old){S.scene.remove(old.m);ISP.ents.splice(ISP.ents.indexOf(old),1);d.path=(d.path||[]).filter(q=>q!==old.s);if(P==='erase'||old.s.split(',')[2]===P){ISLE.dirty=1;return isleToast('길을 지웠어요.');}}
 if(P==='erase')return;if(G.ty[i]!==IST.GRASS||G.blk[i]||ISP.ents.some(e=>(e.t==='field'||e.t==='pick'||e.t==='glow')&&Math.round(e.x)===fr.x&&Math.round(e.z)===fr.z))return isleToast('빈 풀밭에만 길을 깔 수 있어요.');
 if((d.path||[]).length>=2000)return isleToast('길은 2,000칸까지 깔 수 있어요.');const s=fr.x+','+fr.z+','+P;d.path=(d.path||[]).concat([s]);isNeed(['is_t_path_'+P]).then(()=>isPathMesh(S,s));ISLE.dirty=1;}
/* 나무 하나 올리기 (심은 나무는 심은 날로부터 0일 묘목 · 1일 어린나무 · 2~3일 반쯤 · 4일부터 다 자람) */
function isTreeEnt(S,o){const doc=ISLE.doc,sea=isSeason(),winter=sea===3,TX=IS3.TX,G=S.G,age=o.planted?isDaysBetween(o.pd,isDD().day):9,grown=age>=4;
 const t=grown?TX['is_tree_'+o.k]:TX.is_tree_sapling;if(!t)return null;const n=Math.round(t.image.width/128),e={t:'tree',id:o.id,k:o.k,x:o.x,z:o.z,fruit:grown?o.fruit:0,n,grown,planted:o.planted,sap:!grown};
 G.blk[o.z*G.W+o.x]=1;
 e.has=()=>e.fruit===2?isDD().pk<4:e.fruit===1&&!winter&&(!doc.fr||!doc.fr[o.id]||isDaysBetween(doc.fr[o.id],isDD().day)>=3);
 e.frame=()=>!grown?Math.min(2,age<1?0:age<2?1:2):n===5?(e.has()?2:[0,1,3,4][sea]):Math.min(n-1,sea);
 e.m=isSpr(S,t,o.x,o.z+.3,{n,f:e.frame(),s:grown?1.4:1.1,flip:isHash(o.x+','+o.z)%2===1});ISP.ents.push(e);return e;}
function isStumpEnt(S,x,z){const e={t:'stump',x,z};S.G.blk[z*S.G.W+x]=1;e.m=isSpr(S,IS3.TX.is_obj_stump,x,z+.2,{s:.9,shadow:false});ISP.ents.push(e);return e;}
/* 밭: "x,z,작물,자란날,마지막물준날" · 빈 밭은 작물 칸이 비어 있어요 */
function isFieldMesh(s){const W=IS3.W,S=W.out,X=IS3.T,f=s.split(','),x=+f[0],z=+f[1],c=f[2]?IS_CROP.find(q=>q.k===f[2]):null,y=isGroundY(S.G,x,z),wet=f[4]===isDD().day;
 let e=ISP.ents.find(q=>q.t==='field'&&q.x===x&&q.z===z);if(e){S.scene.remove(e.pl);isUnspr(S,e.cm);ISP.ents.splice(ISP.ents.indexOf(e),1);}
 const tx=IS3.TX[wet?'is_t_field_wet':'is_t_field_dry'],pl=new X.Mesh(new X.PlaneGeometry(1,1),new X.MeshLambertMaterial({map:tx||null,color:tx?0xffffff:0x6b4a2b}));pl.rotation.x=-Math.PI/2;pl.position.set(x,y+.012,z);pl.receiveShadow=true;S.scene.add(pl);
 e={t:'field',x,z,s,pl,c,st:+f[3]||0,wd:f[4]||''};if(c){const fr=e.st>=c.days?4:Math.min(3,Math.floor(e.st/c.days*4));e.cm=isSpr(S,IS3.TX['is_crop_'+c.k],x,z+.15,{n:6,f:fr,s:.62,shadow:false});}ISP.ents.push(e);return e;}
function isFarmSet(x,z,s){const d=ISLE.doc;d.farm=(d.farm||[]).filter(q=>{const f=q.split(',');return !(+f[0]===x&&+f[1]===z);});if(s)d.farm.push(s);ISLE.dirty=1;if(s)isFieldMesh(s);else{const e=ISP.ents.find(q=>q.t==='field'&&q.x===x&&q.z===z);if(e){IS3.W.out.scene.remove(e.pl);isUnspr(IS3.W.out,e.cm);ISP.ents.splice(ISP.ents.indexOf(e),1);}}}
/* 가구: "키,x,z,좌우" · 바닥 칸을 막아요 */
function isFurTiles(u,x,z){const T=[];const x0=x-Math.floor((u.w-1)/2);for(let dz=0;dz<u.d;dz++)for(let dx=0;dx<u.w;dx++)T.push([x0+dx,z-dz]);return T;}
function isFurPlace(S,s,block){const f=s.split(','),u=IS_FUR.find(q=>q.k===f[0]);if(!u)return null;const x=+f[1],z=+f[2],G=S.G,T=isFurTiles(u,x,z);T.forEach(([a,b])=>{const i=b*G.W+a;if(i>=0&&i<G.W*G.D)G.blk[i]=1;});
 const cx=x-Math.floor((u.w-1)/2)+(u.w-1)/2;const m=isSpr(S,IS3.TX['is_fur_'+u.k],cx,z+.45,{flip:f[3]==='1',y:u.wall&&G.room?1.1:undefined,dy:0});const e={t:'fur',k:u.k,x,z,s,m,T,S,u};(S.furs=S.furs||[]).push(e);return e;}
/* ----- 입력 ----- */
ISP.lock=()=>!!(ISP.F&&ISP.F.ph!=='done');
ISP.key=function(k,e){const W=IS3.W;if(!W||!W.S)return;const low=k.length===1?k.toLowerCase():k;
 if(k==='Escape'){if(document.querySelector('#isleOv .ward')){document.querySelector('#isleOv .ward').remove();ISLE.ward=0;return;}if(ISLE.panel){isPanelClose();return;}if(ISP.ghost){isGhostEnd();return;}if(ISP.bmode){ISP.bmode=null;isleToast('공사 자리 고르기를 그만뒀어요.');return;}if(ISP.pmode){ISP.pmode=null;return;}if(ISP.talk){isTalkEnd();return;}if(ISP.F){isFishEnd('');return;}view='village';isleExit();render();return;}
 if(ISLE.panel||ISLE.ward)return;
 if(k==='8'&&!isPathOk())return isleToast('「섬 다듬기」는 섬 평가 ★3이 되면 산신령이 줘요.');if(/^[1-8]$/.test(k)){ISP.tool=+k-1;if(ISP.tool===7&&ISP.path==null)ISP.path=0;if(ISP.tool===6&&!ISP.seed)isSeedNext();isleHud();return;}
 if(low==='q'){if(ISP.tool===7){ISP.path=((ISP.path|0)+1)%IS_PATHS.length;isleToast('섬 다듬기: '+IS_PATHS[ISP.path][1]);isleHud();return;}isSeedNext();ISP.tool=6;isleHud();return;}
 if(low==='i'){isBagPanel();return;}
 if(low==='f'){isDecorPanel();return;}
 if(low==='x'){isFurPick();return;}
 if(low==='r'&&ISP.ghost){ISP.ghost.fl=ISP.ghost.fl?0:1;ISP.ghost.m.scale.x=ISP.ghost.fl?-1:1;return;}
 if(low==='g'&&ISP.talk){isGiftPanel(ISP.talk);return;}
 if(low==='b'){isBaitThrow();return;}
 if(k===' '||low==='e'||k==='Enter')ISP.act();};
function isSeedNext(){const L=IS_CROP.filter(c=>ISLE.doc.pk['s_'+c.k]>0);if(!L.length){ISP.seed=null;isleToast('씨앗이 없어요. 오누이 상점에서 사 주세요.');return;}const i=L.findIndex(c=>c.k===ISP.seed);ISP.seed=L[(i+1)%L.length].k;}
/* ----- Space: 지금 든 도구로 할 수 있는 걸 해요 ----- */
ISP.act=function(){const W=IS3.W,S=W.S,PL=W.PL;if(ISP.F)return isFishHook();if(PL.anim)return;
 if(ISP.ghost)return isGhostPut();if(ISP.bmode)return isBuildPlace();if(ISP.pmode){const k=ISP.pmode.k;isPlantTree(k);if(!(ISLE.doc.pk['sap_'+k]>0))ISP.pmode=null;return;}
 if(ISP.talk)return isTalkEnd();
 const fr=W.front();
 if(S===W.in){/* 옷장 */if(Math.hypot(PL.x-1.5,PL.z-2)<1.3)return isleWardrobe();return isleToast('집 안에서는 F로 가구를 놓고 I로 가방을 열어요.');}
 if(ISP.tool===0&&ISP.cvM&&Math.hypot(ISP.cvM.x-PL.x,ISP.cvM.z-PL.z)<1.7)return isCampTalk();
 const v=ISP.tool===0&&isNear(ISP.vil.filter(q=>!q.sleep),1.7);if(v)return isTalk(v);
 const T=ISP.tool;
 if(T===0){/* 손: 줍기 · 흔들기 · 따기 · 수확 · 건물 */
  const p=isNear(ISP.ents.filter(e=>e.t==='pick'),1.1);if(p)return W.act('farm',1,.45,()=>isPickUp(p));
  const fe=ISP.ents.find(e=>e.t==='field'&&e.x===fr.x&&e.z===fr.z&&e.c&&e.st>=e.c.days);if(fe)return W.act('farm',3,.6,()=>isHarvest(fe));
  const b=isNear(ISP.ents.filter(e=>e.t==='bld'),1.4);if(b)return isBuilding(b.k);
  const h=isNear(ISP.ents.filter(e=>e.t==='vh'),1.4);if(h){const r=isRes(h.id);return isleToast(r.nm+'의 집이에요. '+(isSleepTime()?'지금은 자고 있어요. 쉿!':'지금은 밖에 나가 있어요.'));}
  const t=isNear(ISP.ents.filter(e=>e.t==='tree'),1.5,true);if(t)return isShake(t);
  return isleToast('여기서는 할 게 없어요. 1~7로 도구를 바꿔 보세요.');}
 if(T===1){const t=isNear(ISP.ents.filter(e=>e.t==='tree'),1.5,true);if(!t)return isleToast('나무 앞에서 써 주세요.');return W.act('tool',2,.5,()=>isChop(t));}
 if(T===2){const r=isNear(ISP.ents.filter(e=>e.t==='rock'),1.6,true);if(!r)return isleToast('바위 앞에서 써 주세요.');return W.act('tool',3,.5,()=>isRock(r));}
 if(T===3){const g=ISP.ents.find(e=>e.t==='glow'&&!e.dug&&Math.hypot(e.x-PL.x,e.z-PL.z)<1.3);if(g)return W.act('tool',1,.6,()=>isGlowDig(g));return W.act('tool',1,.5,()=>isDig(fr));}
 if(T===4)return isFishCast();
 if(T===5){const fe=ISP.ents.find(e=>e.t==='field'&&e.x===fr.x&&e.z===fr.z);if(!fe)return isleToast('밭 앞에서 물을 주세요.');return W.act('farm',0,.6,()=>isWater(fe));}
 if(T===7)return isPathLay(fr);
 if(T===6){const fe=ISP.ents.find(e=>e.t==='field'&&e.x===fr.x&&e.z===fr.z);if(!fe)return isleToast('삽으로 갈아 둔 밭 앞에서 심어 주세요.');if(fe.c)return isleToast('이미 심어 둔 밭이에요.');return W.act('farm',2,.6,()=>isPlant(fe));}};
/* 줍기 */
function isPickUp(e){const d=ISLE.doc,p=e.p,k=p.k==='weed'?'weed':p.k;if((d.pk[k]||0)>=999)return isleToast('가방이 가득 찼어요.');
 if(p.k==='weed'){d.wgot=(d.wgot||[]).concat([p.id]);isTask('weed');isTut('weed');}else{d.got.push(p.id);if(['clam','conch','scallop'].includes(p.k))isTask('shell');}
 isBag(k,1);isUnspr(IS3.W.out,e.m);e.gone=1;ISP.ents.splice(ISP.ents.indexOf(e),1);isleToast(isItem(k).n+'을(를) 주웠어요.');isFx('is_fx_sparkle',p.x,p.z);}
async function isFx(f,x,z,s){const W=IS3.W,t=await isTex(f);if(!t||!W)return;const m=isSpr(W.S,t,x,z,{n:8,f:0,s:s||.8,shadow:false});if(m)W.fx.push({m,S:W.S,t:0,fr:[...Array(8)].map((_,i)=>isFrame(t,8,i))});}
/* 나무 흔들기: 과일 3개 · 천도복숭아 1개씩(하루 4) · 나뭇가지 · 하루 2그루에서 가구 */
function isShake(t){const W=IS3.W,dd=isDD(),d=ISLE.doc;W.act('farm',1,.35);isFx('is_fx_leaves',t.x,t.z+.3,1.2);if(!dd.sh[t.id])isTask('shake');dd.sh[t.id]=(dd.sh[t.id]||0)+1;ISLE.dirty=1;
 const spot=()=>{for(let n=0;n<12;n++){const a=Math.random()*6.28,x=t.x+Math.cos(a)*1.1,z=t.z+.9+Math.abs(Math.sin(a))*.5;if(isWalk(W.out.G,x,z,isGroundY(W.out.G,t.x,t.z+1)))return[x,z];}return[t.x,t.z+1];};
 if(t.fruit===2){if(dd.pk>=4)return isleToast('오늘 천도복숭아는 다 땄어요. 내일 다시 열려요.');dd.pk++;const [x,z]=spot();isDrop('peach',x,z);W.setMap({m:t.m},isFrame(IS3.TX['is_tree_'+t.k],t.n,t.frame()));return;}
 if(t.fruit===1&&t.has()){d.fr=d.fr||{};d.fr[t.id]=dd.day;for(let i=0;i<3;i++){const [x,z]=spot();isDrop(t.k,x,z);}W.setMap({m:t.m},isFrame(IS3.TX['is_tree_'+t.k],t.n,t.frame()));return;}
 if(t.sap)return isleToast('아직 어린 나무예요. 며칠 더 자라야 해요.');
}
/* 도끼: 그루당 하루 3개 · 목재 3종 1/3씩 */
function isChop(t){const dd=isDD(),d=ISLE.doc,n=dd.ch[t.id]||0,W=IS3.W;isFx('is_fx_dust',t.x,t.z+.4);
 if(t.sap)return isleToast('어린 나무는 벨 수 없어요. 삽으로 파서 옮길 수 있어요.');if(t.fruit===2)return isleToast('천도복숭아나무는 신령한 나무라 벨 수 없어요.');
 if(n<3){dd.ch[t.id]=n+1;ISLE.dirty=1;isTask('chop');isTut('wood');const k=['wood','soft','hard'][Math.floor(Math.random()*3)];isDrop(k,t.x+(Math.random()-.5)*1.4,t.z+.9);if(d.gold&&Math.random()<.25)isDrop(k,t.x+(Math.random()-.5)*1.4,t.z+1);return;}
 /* 하루 3번 목재를 받은 뒤 한 번 더 치면 나무가 넘어가요 → 그루터기 */
 isUnspr(W.out,t.m);ISP.ents.splice(ISP.ents.indexOf(t),1);if(t.planted)d.trees=(d.trees||[]).filter(q=>q.split(',')[0]!==t.id);else d.cut=(d.cut?d.cut+',':'')+t.id;
 d.stumps=(d.stumps||[]).concat([t.x+','+t.z]);isStumpEnt(W.out,t.x,t.z);isDrop('wood',t.x+.6,t.z+.9);ISLE.dirty=1;isleToast('나무가 넘어갔어요! 그루터기는 삽으로 파낼 수 있어요.');}
/* 묘목 심기 (가방에서) */
function isTreeOk(fr){const W=IS3.W,G=W.out.G,i=fr.z*G.W+fr.x;if(fr.x<0||fr.z<0||fr.x>=G.W||fr.z>=G.D)return false;return G.ty[i]===IST.GRASS&&!G.blk[i]&&!ISP.ents.some(e=>Math.round(e.x)===fr.x&&Math.round(e.z)===fr.z&&e.t!=='tree')&&!ISP.ents.some(e=>(e.t==='tree'||e.t==='stump')&&Math.abs(e.x-fr.x)<=1&&Math.abs(e.z-fr.z)<=1);}
function isPlantTree(k){const W=IS3.W,G=W.out.G,d=ISLE.doc,fr=W.front();if(W.S!==W.out)return isleToast('묘목은 섬 밖에 심어요.');
 if(!isTreeOk(fr))return isleToast('풀밭에, 다른 나무와 한 칸 넘게 떨어진 곳에 심어 주세요.');
 if(!(d.pk['sap_'+k]>0))return;isBag('sap_'+k,-1);d.tn=(d.tn||0)+1;const s=['p'+d.tn,k,fr.x,fr.z,isDay()].join(',');d.trees=(d.trees||[]).concat([s]);const f=s.split(',');
 isNeed(['is_tree_'+k]).then(()=>isTreeEnt(W.out,{id:f[0],k,x:fr.x,z:fr.z,fruit:IS_TREEN[k][1]?1:0,pd:f[4],planted:1}));ISLE.dirty=1;isleToast(IS_TREEN[k][0]+' 묘목을 심었어요. 4일 뒤 다 자라요.');}
/* 곡괭이: 바위 3개 · 하루 5번 · 돌45 점토25 철27 금3 · 돈 바위는 1·1·2·4·7냥 (합 15냥) */
function isRock(r){const dd=isDD(),d=ISLE.doc,n=dd.rk[r.i]||0,W=IS3.W;isFx('is_fx_rockdust',r.x,r.z+.4);dd.rk[r.i]=n+1;ISLE.dirty=1;isTask('rock');isTut('rock');
 const money=isHash('mrock'+dd.day+d.seed)%3===r.i,x=r.x+(Math.random()-.5)*1.6,z=r.z+1;
 if(money)isDrop('pun',x,z,{pun:[100,100,200,400,700][n]});else{const q=Math.random()*100,g=d.gold;isDrop(q<(g?40:45)?'stone':q<(g?62:70)?'clay':q<(g?94:97)?'iron':'gold',x,z);}
 if(n+1>=5){isSfx('sfx_rock_break');isUnspr(W.out,r.m);W.out.G.blk[r.z*W.out.G.W+r.x]=0;ISP.ents.splice(ISP.ents.indexOf(r),1);isleToast('바위가 부서졌어요. 내일 다른 곳에 새 바위가 생겨요.');}}
/* 빛나는 땅: 환수코인 5~15 (운영자 설정) */
function isGlowDig(g){const dd=isDD(),c=isCfg();if(dd.gl)return;isSfx('sfx_glow_dig');dd.gl=1;g.dug=1;isUnspr(IS3.W.out,g.m);g.m=isSpr(IS3.W.out,IS3.TX.is_obj_hole,g.x,g.z,{shadow:false,s:.8});isFx('is_fx_glowbeam',g.x,g.z,1.2);
 const n=c.gl[0]+Math.floor(Math.random()*(c.gl[1]-c.gl[0]+1));isCoin(n,'빛나는 땅에서');}
/* 삽: 모래 → 갯지렁이(30%) · 풀밭 → 밭 갈기 · 빈 밭 → 메우기 */
function isDig(fr){isSfx('sfx_shovel');const W=IS3.W,G=W.out.G,i=fr.z*G.W+fr.x;if(fr.x<0||fr.z<0||fr.x>=G.W||fr.z>=G.D)return;const t=G.ty[i];
 const st=ISP.ents.find(e=>e.t==='stump'&&e.x===fr.x&&e.z===fr.z);if(st){const d=ISLE.doc;isUnspr(W.out,st.m);ISP.ents.splice(ISP.ents.indexOf(st),1);G.blk[i]=0;d.stumps=(d.stumps||[]).filter(q=>q!==fr.x+','+fr.z);ISLE.dirty=1;isFx('is_fx_dust',fr.x,fr.z);return isleToast('그루터기를 파냈어요.');}
 const sp=ISP.ents.find(e=>e.t==='tree'&&e.sap&&e.x===fr.x&&e.z===fr.z);if(sp){const d=ISLE.doc;isUnspr(W.out,sp.m);ISP.ents.splice(ISP.ents.indexOf(sp),1);G.blk[i]=0;d.trees=(d.trees||[]).filter(q=>q.split(',')[0]!==sp.id);isBag('sap_'+sp.k,1);ISLE.dirty=1;return isleToast('묘목을 파서 가방에 넣었어요.');}
 const fe=ISP.ents.find(e=>e.t==='field'&&e.x===fr.x&&e.z===fr.z);if(fe){if(fe.c)return isleToast('작물이 자라는 밭이에요.');isFarmSet(fr.x,fr.z,null);return isleToast('밭을 메웠어요.');}
 if(t===IST.SAND){isFx('is_fx_dust',fr.x,fr.z);if(Math.random()<(ISLE.doc.gold?.6:.3)){isDrop('bait',fr.x,fr.z+.1);return isleToast('모래에서 갯지렁이가 나왔어요!');}return isleToast('아무것도 안 나왔어요.');}
 if(t===IST.GRASS&&!G.blk[i]&&!ISP.ents.some(e=>(e.t==='pick'||e.t==='glow'||e.t==='path')&&Math.round(e.x)===fr.x&&Math.round(e.z)===fr.z)){if((ISLE.doc.farm||[]).length>=80)return isleToast('밭은 80칸까지 만들 수 있어요.');isFarmSet(fr.x,fr.z,fr.x+','+fr.z+',,0,');isFx('is_fx_dust',fr.x,fr.z);return isleToast('밭을 갈았어요. 7번(씨앗)으로 심어 보세요.');}
 isleToast('여기는 팔 수 없어요.');}
/* 농사 */
function isPlant(fe){isSfx('sfx_plant',.5);const d=ISLE.doc,c=IS_CROP.find(q=>q.k===ISP.seed);if(!c||!(d.pk['s_'+c.k]>0)){isSeedNext();return;}if(!isMonthIn(c.mo,isMonth()))return isleToast(c.n+'은(는) 지금 계절에 심을 수 없어요 ('+c.mo.replace(/-/g,'~')+'월).');
 isBag('s_'+c.k,-1);isFarmSet(fe.x,fe.z,fe.x+','+fe.z+','+c.k+',0,');isleToast(c.n+' 씨앗을 심었어요. 하루 한 번 물을 주세요.');if(!(d.pk['s_'+c.k]>0))isSeedNext();}
function isWater(fe,sub){const dd=isDD();if(!sub&&ISLE.doc.gold)ISP.ents.filter(e=>e.t==='field'&&e!==fe&&Math.abs(e.x-fe.x)<=1&&Math.abs(e.z-fe.z)<=1&&e.wd!==dd.day).forEach(e=>isWater(e,1));isFx('is_fx_water',fe.x,fe.z);if(fe.wd===dd.day){if(!sub)isleToast('오늘은 이미 물을 줬어요.');return;}const c=fe.c;if(!sub)isTask('water');
 isFarmSet(fe.x,fe.z,fe.x+','+fe.z+','+(c?c.k:'')+','+(c?Math.min(fe.st+1,c.days):0)+','+dd.day);if(c&&!sub)isleToast(fe.st+1>=c.days?c.n+'이(가) 다 자랐어요! 손(1번)으로 거둬요.':c.n+' '+(fe.st+1)+'/'+c.days+'일째');}
function isHarvest(fe){const c=fe.c;isBag('c_'+c.k,c.y);isFx('is_fx_sparkle',fe.x,fe.z);isleToast(c.n+' '+c.y+'개를 거뒀어요.');
 isFarmSet(fe.x,fe.z,fe.x+','+fe.z+','+(c.re?c.k+','+(c.days-c.re):',0')+','+fe.wd);}
/* ----- 낚시 ----- */
const isSlot=h=>h>=4&&h<9?'d':h>=9&&h<16?'D':h>=16&&h<21?'e':'n';
function isWloc(G,x,z){x=Math.round(x);z=Math.round(z);if(x<0||z<0||x>=G.W||z>=G.D)return 'sea';const i=z*G.W+x;if(!G.lv[i]){const p=G.pier;return p&&Math.abs(x-p.x)<=2.5&&z>=p.z0-1&&z<=p.z1+2?'pier':'sea';}if(G.ty[i]!==IST.RIVER)return null;return G.lv[i]===2?'fall':G.ds[i]<=6?'mouth':'river';}
function isFishPick(loc){const m=isMonth(),sl=isSlot(Math.floor(isHour())),wx=isWeather(),mo=isMoon();
 const ok=f=>{if(f.leg){if(f.k==='gold_carp')return loc==='fall'&&wx==='rain'&&sl==='d';if(f.k==='moon_ayu')return loc==='river'&&mo>.45&&mo<.55&&sl==='n';if(f.k==='imugi')return loc==='mouth'&&isMonthIn('6-8',m)&&wx==='rain'&&sl==='n';if(f.k==='king_octopus')return loc==='pier'&&isMonthIn('11-2',m)&&wx==='snow'&&sl==='n';return false;}
  const L=f.loc;const here=L.includes(loc)||(loc==='river'&&L.includes('pond'))||(loc==='pier'&&L.includes('sea'))||(loc==='mouth'&&L.includes('river'))||(loc==='fall'&&L.includes('river'));return here&&isMonthIn(f.mo,m)&&f.tm.includes(sl);};
 const C=IS_FISH.filter(ok);if(!C.length)return IS_FISH[0];const leg=C.filter(f=>f.leg);if(leg.length&&Math.random()<(ISLE.doc.gold?.02:.01))return leg[0];
 const N=C.filter(f=>!f.leg),w=N.map(f=>1/Math.sqrt(f.pr)),s=w.reduce((a,b)=>a+b,0);let r=Math.random()*s;for(let i=0;i<N.length;i++){r-=w[i];if(r<=0)return N[i];}return N[0];}
function isShadowMesh(sz){const X=IS3.T,c=document.createElement('canvas');c.width=64;c.height=32;const g=c.getContext('2d');g.fillStyle='rgba(10,20,30,.55)';g.beginPath();if(sz===7)g.ellipse(32,16,30,5,0,0,7);else g.ellipse(32,16,[10,10,14,18,22,26,24,30][sz-1]||14,[5,5,7,9,11,13,12,14][sz-1]||7,0,0,7);g.fill();
 if(sz===6){g.fillStyle='rgba(60,70,80,.9)';g.beginPath();g.moveTo(30,2);g.lineTo(40,14);g.lineTo(26,14);g.fill();}
 const m=new X.Mesh(new X.PlaneGeometry(sz>=5?1.8:sz>=3?1.3:1,sz>=5?.9:.65),new X.MeshBasicMaterial({map:isCanTex(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;return m;}
function isWaterY(G,x,z){const X=Math.round(x),Z=Math.round(z);if(X<0||Z<0||X>=G.W||Z>=G.D)return .56;const i=Z*G.W+X;return G.lv[i]?G.lv[i]-.2:.56;}
function isShadowSpawn(x,z,fish){const W=IS3.W,G=W.out.G,loc=isWloc(G,x,z);if(!loc)return null;const f=fish||isFishPick(loc),m=isShadowMesh(f.sz);m.position.set(x,isWaterY(G,x,z)+.01,z);W.out.scene.add(m);const s={x,z,f,m,loc,vx:0,vz:0,t:0};ISP.sh.push(s);return s;}
function isShadowTick(dt){const W=IS3.W,G=W.out.G,PL=W.PL;
 ISP.shT=(ISP.shT||0)-dt;if(ISP.shT<=0){ISP.shT=1.5;ISP.sh=ISP.sh.filter(s=>{if(Math.hypot(s.x-PL.x,s.z-PL.z)>18&&s!==(ISP.F&&ISP.F.s)){W.out.scene.remove(s.m);return false;}return true;});
  if(ISP.sh.length<8)for(let n=0;n<20;n++){const x=Math.round(PL.x+(Math.random()*2-1)*12),z=Math.round(PL.z+(Math.random()*2-1)*9);if(isWloc(G,x,z)&&Math.hypot(x-PL.x,z-PL.z)>2.5){isShadowSpawn(x,z);break;}}}
 for(const s of ISP.sh){if(ISP.F&&ISP.F.s===s)continue;s.t-=dt;if(s.t<=0){s.t=1+Math.random()*3;const a=Math.random()*6.28;s.vx=Math.cos(a)*.35;s.vz=Math.sin(a)*.35;}const nx=s.x+s.vx*dt,nz=s.z+s.vz*dt;if(isWloc(G,nx,nz)===s.loc){s.x=nx;s.z=nz;}else s.t=0;s.m.position.set(s.x,isWaterY(G,s.x,s.z)+.01,s.z);s.m.rotation.z=Math.atan2(-s.vz,s.vx);}}
function isBobber(){const c=document.createElement('canvas');c.width=16;c.height=16;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(8,9,6,0,7);g.fill();g.fillStyle='#d23a2a';g.beginPath();g.arc(8,9,6,Math.PI,0);g.fill();g.fillStyle='#222';g.fillRect(7,0,2,4);return isCanTex(c);}
function isFishCast(){const W=IS3.W,G=W.out.G,PL=W.PL;if(W.S!==W.out)return;let pt=null;for(const dist of [2,3,1,4]){const f=W.front(dist);if(isWloc(G,f.x,f.z)){pt=f;break;}}if(!pt)return isleToast('물가에서 물 쪽을 보고 던져 주세요.');
 const bx=pt.x+(Math.random()-.5)*.4,bz=pt.z+(Math.random()-.5)*.4;isSfx('sfx_cast',.5);W.act('tool',0,.5,()=>{const m=isSpr(W.out,isBobber(),bx,bz,{y:isWaterY(G,bx,bz)-.05,s:1.4,shadow:false});ISP.F={ph:'wait',bx,bz,m,t:0,s:null,nib:0};W.PL.anim={fr:W.PL.tool,row:0,t:0,dur:.1,hold:2};},0);}
function isFishEnd(msg){const W=IS3.W;if(!ISP.F)return;if(msg)isSfx('sfx_escape',.5);if(ISP.F.m)isUnspr(W.out,ISP.F.m);ISP.F=null;W.PL.anim=null;if(msg)isleToast(msg);}
function isFishTick(dt){const F=ISP.F,W=IS3.W,G=W.out.G;if(!F)return;F.t+=dt;const by=isWaterY(G,F.bx,F.bz)-.05;
 if(F.ph==='wait'){if(!F.s){let b=null,bd=3.2;for(const s of ISP.sh){const d=Math.hypot(s.x-F.bx,s.z-F.bz);if(d<bd){bd=d;b=s;}}if(b){F.s=b;F.ph='come';F.nibs=Math.floor(Math.random()*4);}}if(F.t>14&&!F.s)isFishEnd('물고기가 오지 않았어요.');}
 if(F.ph==='come'){const s=F.s,dx=F.bx-s.x,dz=F.bz-s.z,d=Math.hypot(dx,dz);if(d>.45){s.x+=dx/d*dt*.8;s.z+=dz/d*dt*.8;s.m.position.set(s.x,isWaterY(G,s.x,s.z)+.01,s.z);s.m.rotation.z=Math.atan2(-dz,dx);}else{F.ph='nib';F.t=0;F.next=.8+Math.random()*1.2;}}
 if(F.ph==='nib'&&F.t>=F.next){if(F.nib<F.nibs){F.nib++;F.t=0;F.next=.7+Math.random()*1.3;F.dip=.25;isSfx('sfx_nibble',.5);}else{F.ph='bite';F.t=0;isSfx('sfx_bite',.7);F.win=F.s.f.leg?.4:F.s.f.sz>=4?.6:.8;F.dip=F.win;isFx('is_fx_splash',F.bx,F.bz,1);if(typeof SFX!=='undefined')SFX.play('ok');}}
 if(F.ph==='bite'&&F.t>F.win){const s=F.s;W.out.scene.remove(s.m);ISP.sh.splice(ISP.sh.indexOf(s),1);isFishEnd('놓쳤어요… 물고기가 도망갔어요.');return;}
 F.dip=Math.max(0,(F.dip||0)-dt);if(F.m)F.m.position.y=by-(F.ph==='bite'&&F.dip>0?.16:F.dip>0?.05:0);}
function isFishHook(){const F=ISP.F,W=IS3.W;if(!F)return;
 if(F.ph!=='bite'){if(F.s&&F.ph==='nib'){const s=F.s;W.out.scene.remove(s.m);ISP.sh.splice(ISP.sh.indexOf(s),1);return isFishEnd('너무 빨리 당겼어요. 물고기가 도망갔어요.');}return isFishEnd('');}
 const s=F.s,f=s.f;W.out.scene.remove(s.m);ISP.sh.splice(ISP.sh.indexOf(s),1);isFishEnd('');W.PL.anim={fr:W.PL.tool,row:0,t:.375,dur:.5,cb:null};
 const d=ISLE.doc,first=!String(d.cdex||'').split(',').includes(f.k);if(first){d.cdex=(d.cdex?d.cdex+',':'')+f.k;d.merit=(d.merit||0)+50;}isBag('f_'+f.k,1);isTask('fish');isTut('fish');
 isFishShow(f,first);}
function isFishShow(f,first){const ov=document.getElementById('isleOv');if(!ov)return;const e=document.createElement('div');e.className='ui catch';e.innerHTML='<img src="'+isImg('is_fish_'+f.k)+'"><b>'+esc(f.n)+'을(를) 낚았다!</b><small>'+['','아주 작음','작음','중간','큼','아주 큼','지느러미','가늘고 긴','전설'][f.sz]+' · '+isPun(f.pr)+(first?' · 처음 낚았어요! 공덕 +50':'')+'</small>';ov.appendChild(e);setTimeout(()=>e.remove(),2600);}
function isBaitThrow(){const W=IS3.W,d=ISLE.doc;if(W.S!==W.out)return;if(!(d.pk.bait>0))return isleToast('갯지렁이가 없어요. 모래사장을 삽으로 파 보세요.');let pt=null;for(const dist of [2,1,3]){const f=W.front(dist);if(isWloc(W.out.G,f.x,f.z)){pt=f;break;}}if(!pt)return isleToast('물 쪽을 보고 던져 주세요.');
 isBag('bait',-1);isFx('is_fx_splash',pt.x,pt.z);isShadowSpawn(pt.x,pt.z);isleToast('미끼를 던졌어요. 그림자가 몰려와요!');}
/* ----- 주민 ----- */
const isSleepTime=()=>{const h=isHour();return h>=23||h<6;};
function isTalk(v){const d=ISLE.doc,dd=isDD(),n=(d.npc=d.npc||{})[v.id]||(d.npc[v.id]={f:0,lt:'',gd:''});ISP.talk=v;v.wait=6;
 const first=n.lt!==dd.day;if(first){n.lt=dd.day;n.f=Math.min(200,n.f+1);ISLE.dirty=1;isTask('talk');}v.emoN=0;v.emoT2=2;
 const mo=d.mo;if(mo&&mo.id===v.id&&mo.day===dd.day&&!mo.go){v.emoN=7;return isleTalkSay(v.r,'저기… 요즘 다른 곳에 가서 살아 볼까 고민 중이야. 어떻게 생각해?',n,'<button class="ib" data-mo="stay">가지 마!</button> <button class="ib" data-mo="go">새 곳에서도 잘 지내</button>');}
 if(mo&&mo.id===v.id&&mo.go)return isleTalkSay(v.r,'내일 떠나기로 했어. 그동안 고마웠어!',n);
 if(isBdayToday(v.id)){v.emoN=9;return isleTalkSay(v.r,'오늘 내 생일이야! 기억해 줬으면 좋겠다~ '+(IS_CP[v.r.nm]||'')+'!',n);}
 if(!v.camp&&typeof isSsTalk==='function'&&isSsTalk(v,n))return;
 const rq=isReq();if(rq&&rq.id===v.id&&!rq.done){const it=isItem(rq.k),has=(d.pk[rq.k]||0)>=rq.n;return isleTalkSay(v.r,'부탁이 있는데… '+it.n+' '+rq.n+'개만 구해 줄 수 있어? 꼭 갚을게!',n,has?'<button class="ib" data-rq="give">'+it.n+' '+rq.n+'개 건네기</button>':'');}
 if(first&&!v.camp){const gl=isVilGift(v,n);if(gl){v.emoN=9;isleSave(true);return isleTalkSay(v.r,gl,n);}}
 if(!v.camp&&isTalkQ(v,n))return;
 const ov=document.getElementById('isleOv');if(ov)ov.classList.add('talking');isleTalkSay(v.r,isTalkLine(v,n,first),n);}
/* ----- 캠핑장 방문객: 주민 3명부터 공사 · 마지막 방문 뒤 3일 5% · 4일 10% · 5일 15% · 6일+ 20% · 3일 머물러요 ----- */
function isVisitorPick(doc){const pool=IS_RO.filter(r=>!doc.res.includes(r.id)),sp=new Set(doc.res.map(id=>isRes(id).sp)),rares=doc.res.filter(id=>isRes(id).rare).length,r=isRng(isHash('camp'+isDay()+doc.seed));
 let L=pool.filter(x=>!x.rare);if((doc.star||1)>=4&&rares<2&&r()<.05)L=pool.filter(x=>x.rare);const w=L.map(x=>sp.has(x.sp)?.5:1),t=w.reduce((a,b)=>a+b,0);let q=r()*t;for(let i=0;i<L.length;i++){q-=w[i];if(q<=0)return L[i].id;}return L[0].id;}
function isCampRoll(doc,dd){if(!doc.camp)return;const c=doc.cv;
 if(c&&isDaysBetween(c.day,dd.day)>=3){/* 떠나는 날: 한 번이라도 이야기했으면 환수코인 5~10 */if((c.talk||[]).length&&!c.paid){const n=5+Math.floor(Math.random()*6);setTimeout(()=>isCoin(n,isRes(c.id).nm+'이(가) 떠나며 남긴 선물!'),3000);}doc.campLast=c.day;doc.cv=null;ISLE.dirty=1;}
 if(doc.cv)return;const since=doc.campLast?isDaysBetween(doc.campLast,dd.day):9,p=since<=2?0:since===3?.05:since===4?.1:since===5?.15:.2;
 if(doc.campChk===dd.day)return;doc.campChk=dd.day;ISLE.dirty=1;if(isRng(isHash('cv'+dd.day+doc.seed))()<p){doc.cv={id:isVisitorPick(doc),day:dd.day,talk:[]};isNews('캠핑장에 손님이 왔어요!');}}
function isCampTalk(){isleBgmSet('campsite');const d=ISLE.doc,c=d.cv,dd=isDD(),r=isRes(c.id);if(!c.talk.includes(dd.day)){c.talk.push(dd.day);ISLE.dirty=1;}
 const can=c.talk.length>=2&&d.mv&&!d.mvId,line=c.talk.length>=2?(d.mv?(d.mvId===c.id?'정말 기대돼! 곧 이웃이 되겠네.':'이 섬, 정말 마음에 들어. 여기 살면 어떨까?'):'이 섬이 참 좋네. 빈 집터가 있다면 살아 보고 싶은데…'):'안녕! 나는 '+r.nm+'(이)야. 며칠 여기서 쉬다 갈게.';
 ISP.talk={camp:1,r,x:ISP.cvM.x,z:ISP.cvM.z};isleTalkSay(r,line,{f:0},can&&d.mvId!==c.id?'<button class="ib" data-cv="invite">우리 섬에 살래?</button>':'');}
/* ----- 이사 고민: 주민 4명 이상 · 온 지 15일 · 하트 0~2개 5% / 3~5개 2% · 가장 최근 주민 빼고 · 말리면 5일 쉼 ----- */
function isMoveOutRoll(doc,dd){if(doc.res.length<4||doc.moChk===dd.day)return;doc.moChk=dd.day;ISLE.dirty=1;if(doc.mo&&doc.mo.day===dd.day)return;doc.mo=doc.mo&&doc.mo.go?doc.mo:null;if(doc.mo)return;if(doc.moCool&&doc.moCool>=dd.day)return;
 const npc=doc.npc||{},last=doc.res.slice().sort((a,b)=>String((npc[b]||{}).in||'').localeCompare(String((npc[a]||{}).in||'')))[0],r=isRng(isHash('mo'+dd.day+doc.seed));
 const C=doc.res.filter(id=>id!==last&&(!(npc[id]||{}).in||isDaysBetween(npc[id].in,dd.day)>=15)&&Math.floor(((npc[id]||{}).f||0)/20)<6);if(!C.length)return;const id=C[Math.floor(r()*C.length)],h=Math.floor(((npc[id]||{}).f||0)/20);
 if(r()<(h<=2?.05:.02))doc.mo={id,day:dd.day};}
/* 호감도 줄기: 말을 안 건 날마다 · 1일째 -1 → 2일 -2 → 3일 -4 → 4일 -5 → 5일 -7 → 6일 -8 → 7일째부터 하루 -10 */
const IS_DECAY=[0,1,2,4,5,7,8,10];
function isNpcDecay(doc,dd){const last=doc.decDay||dd.day,gap=Math.max(0,isDaysBetween(last,dd.day));doc.decDay=dd.day;if(!gap)return;const npc=doc.npc=doc.npc||{};
 doc.res.forEach(id=>{const n=npc[id]||(npc[id]={f:0,lt:'',gd:''}),from=n.lt||n.in||last;let dec=0;
  for(let k=gap;k>=1;k--){const D=dayKey(Date.parse(dd.day+'T12:00:00+09:00')-k*864e5+3*3600e3),idle=isDaysBetween(from,D);if(idle>=1)dec+=IS_DECAY[Math.min(7,idle)];}
  if(dec){n.f=Math.max(0,(n.f||0)-dec);}});ISLE.dirty=1;}
function isMoveOut(doc,id){const r=isRes(id);doc.gone=(doc.gone||[]).concat([id+','+isDay()+','+(((doc.npc||{})[id]||{}).f||0)]).slice(-30);doc.res=doc.res.filter(x=>x!==id);if(doc.npc&&doc.npc[id])doc.npc[id]={f:0,lt:'',gd:''};doc.moCool=dayKey(now()+5*864e5);ISLE.dirty=1;isNews(r.nm+'이(가) 섬을 떠났어요. 잘 지내!');}
function isTalkEnd(){if(ISP.talk&&ISP.talk.camp)isleBgmSet(null);ISP.talk=null;isleTalk(null);}
function isMoveIn(doc,want){if(want&&!doc.res.includes(want)){const r=isRes(want);doc.res.push(want);(doc.npc=doc.npc||{})[want]=Object.assign((doc.npc||{})[want]||{f:0,lt:'',gd:''},{in:isDay()});ISLE.dirty=1;isNews(r.nm+'('+r.sp+')이(가) 캠핑장에서 섬으로 이사 왔어요!');return;}
 const pool=IS_RO.filter(r=>!doc.res.includes(r.id)),sp=new Set(doc.res.map(id=>isRes(id).sp)),star=doc.star||1,rares=doc.res.filter(id=>isRes(id).rare).length;
 let L=pool.filter(r=>!r.rare&&!sp.has(r.sp));if(star>=4&&rares<2&&Math.random()<.05)L=pool.filter(r=>r.rare);if(!L.length)L=pool.filter(r=>!r.rare);const r=L[Math.floor(Math.random()*L.length)];
 doc.res.push(r.id);(doc.npc=doc.npc||{})[r.id]={f:0,lt:'',gd:'',in:isDay()};ISLE.dirty=1;isNews(r.nm+'('+r.sp+')이(가) 섬에 이사 왔어요!');}
function isVilTick(dt){const W=IS3.W,PL=W.PL,G=W.out.G,sl=isSleepTime();
 for(const v of ISP.vil){if(!v.m)continue;const slv=(typeof isVilSleep==='function'?isVilSleep(v):sl)||isVilAway(v);v.sleep=slv;v.m.visible=!slv;if(v.m.userData.blob)v.m.userData.blob.visible=!slv;if(slv){if(v.vb)isVbub(v,'');if(v.bm){W.out.scene.remove(v.bm);v.bm=null;}continue;}
  const B=isVilBase(v);
  let w=false;if(ISP.talk===v){W.face(v,PL.x-v.x,PL.z-v.z);v.wait=Math.max(v.wait,1.5);if(Math.hypot(PL.x-v.x,PL.z-v.z)>2.6)isTalkEnd();}
  else if(v.wait>0)v.wait-=dt;else{if(v.tx==null){for(let n=0;n<12;n++){const hm=B===v.home,tx=B[0]+(Math.random()*2-1)*(hm?6:3),tz=B[1]+(Math.random()*2-1)*(hm?5:2.5);if(isWalk(G,tx,tz,isGroundY(G,B[0],B[1]))){v.tx=tx;v.tz=tz;break;}}if(v.tx==null)v.wait=2;}
   if(v.tx!=null){const ex=v.tx-v.x,ez=v.tz-v.z,d=Math.hypot(ex,ez);if(d<.15||Math.hypot(PL.x-v.x,PL.z-v.z)<.8){v.tx=null;v.wait=2+Math.random()*4;}else{W.face(v,ex/d,ez/d);w=W.step(v,ex/d,ez/d,dt,1.3);if(!w){v.tx=null;v.wait=1+Math.random()*2;v.stuck=(v.stuck||0)+1;if(v.stuck>=3&&Math.hypot(v.x-B[0],v.z-B[1])>3){v.stuck=0;v.base=[v.x,v.z];v.bLock=v.bSlot;}}else if(d<.3)v.stuck=0;}}}
  if(v.emoT2>0&&v.emo.length){v.emoT2-=dt;W.setMap(v,v.emo[v.emoN||0]);v.m.position.set(v.x,v.y,v.z);v.m.scale.x=1;}else W.pose(v,w,dt,6);
  v.emoT-=dt;if(v.emoT<=0&&ISP.bub.length){if(v.bm){W.out.scene.remove(v.bm);v.bm=null;v.emoT=8+Math.random()*12;}else{const f=[0,1,8,9,4,3][Math.floor(Math.random()*6)],X=IS3.T;v.bm=new X.Mesh(new X.PlaneGeometry(.9,.9),new X.MeshBasicMaterial({map:ISP.bub[f],alphaTest:.5,side:X.DoubleSide}));v.bm.quaternion.copy(W.tilt);W.out.scene.add(v.bm);v.emoT=2.2;}}
  if(v.bm)v.bm.position.set(v.x+.5,v.y+2.25,v.z);}
 if(W.S===W.out)isVchatTick(dt);else if(ISP.vc)isVbubClear();}
/* ----- 매 프레임 ----- */
ISP.tick=function(dt,S){const W=IS3.W,PL=W.PL;if(ISP.talk&&ISP.talk.camp&&Math.hypot(ISP.talk.x-PL.x,ISP.talk.z-PL.z)>2.6)isTalkEnd();
 if(S===W.out){isVilTick(dt);isShadowTick(dt);isFishTick(dt);
  /* 떨어진 것 저절로 줍기 */
  ISP.drops=ISP.drops.filter(o=>{o.t+=dt;if(o.t<.5||Math.hypot(o.x-PL.x,o.z-PL.z)>.75)return true;isUnspr(W.out,o.m);isSfx(o.k==='pun'?'sfx_coins':o.k==='peach'?'sfx_peach':'sfx_pickup',.55);
   if(o.k==='peach'){const c=isCfg(),r=Math.random();let n=c.pk[0]===3&&c.pk[1]===10?(r<.6?3+Math.floor(Math.random()*3):r<.9?6+Math.floor(Math.random()*3):9+Math.floor(Math.random()*2)):c.pk[0]+Math.floor(Math.random()*(c.pk[1]-c.pk[0]+1));isCoin(n,'천도복숭아!');}
   else if(o.k==='pun'){ISLE.doc.pun=(ISLE.doc.pun||0)+o.pun;ISLE.dirty=1;isleHud();isleToast('엽전 '+isPun(o.pun)+'을 주웠어요!');}
   else{isBag(o.k,1);isleToast(isItem(o.k).n+'을(를) 주웠어요.');if(['persimmon','pear','apple','cherry','plum'].includes(o.k))isTask('fruit');}return false;});
  (ISP.npcs||[]).forEach(n=>{n.t+=dt;W.setMap({m:n.m},n.fr[Math.floor(n.t/.8)%2]);});
  /* 빛나는 땅 반짝임 */
  const g=ISP.ents.find(e=>e.t==='glow'&&!e.dug);if(g&&g.m){g.ft=(g.ft||0)+dt;W.setMap(g,isFrame(IS3.TX.is_obj_glow,4,Math.floor(g.ft*4)%4));}
  ISP.mmT=(ISP.mmT||0)-dt;if(ISP.mmT<=0){ISP.mmT=.25;isMiniDraw();}}
 else{/* 집 안: 문으로 나가기 */const G=S.G;if(PL.z>G.n+.65){const h=ISP.ents.find(e=>e.t==='bld'&&e.k==='house');W.go('out',h.x,h.z+.2);return;}}
 if(ISP.ghost)isGhostMove();
 isGridMark(S);isleHint(isHintText());};
/* 앞 칸 표시: 삽·물뿌리개·씨앗을 들었을 때 · 묘목 심기 · 다리·비탈 자리 고르기 (초록 = 됨, 빨강 = 안 됨) */
function isGridMark(S){const W=IS3.W,X=IS3.T;if(!ISP.mark){const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(2,2,28,28);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(2,2,28,28);
  ISP.mark=new X.Mesh(new X.PlaneGeometry(1,1),new X.MeshBasicMaterial({map:isCanTex(c),transparent:true,depthWrite:false}));ISP.mark.rotation.x=-Math.PI/2;ISP.mark.renderOrder=5;}
 const m=ISP.mark,on=!ISLE.panel&&!ISP.talk&&!ISP.F&&!ISP.ghost&&S===W.out&&(ISP.pmode||ISP.bmode||[3,5,6,7].includes(ISP.tool));if(m.parent!==S.scene){if(m.parent)m.parent.remove(m);S.scene.add(m);}m.visible=!!on;if(!on)return;
 const fr=W.front(),G=S.G;let ok=true;if(ISP.pmode)ok=isTreeOk(fr);else if(ISP.bmode)ok=ISP.bmode.kind==='b'?G.ty[fr.z*G.W+fr.x]===IST.RIVER:fr.dz===-1&&G.lv[fr.z*G.W+fr.x]===2;
 else if(ISP.tool===5||ISP.tool===6)ok=ISP.ents.some(e=>e.t==='field'&&e.x===fr.x&&e.z===fr.z);
 m.material.color.set(ok?0x9cff8a:0xff7a6a);m.position.set(fr.x,Math.max(isGroundY(G,fr.x,fr.z),G.ty[fr.z*G.W+fr.x]===IST.RIVER?G.lv[fr.z*G.W+fr.x]-.2:0)+.04,fr.z);}
ISP.onSpace=async function(S){const W=IS3.W,mm=document.querySelector('#isleOv .mm');if(mm)mm.hidden=S!==W.out;{const lb=document.querySelector('#isleOv [data-is=lamp]');if(lb)lb.hidden=S!==W.in;}if(S===W.in&&!S.loaded){S.loaded=1;const d=ISLE.doc;await isNeed(['is_fur_jagae',...(d.room||[]).map(s=>'is_fur_'+s.split(',')[0])]);
  [[1,1],[2,1]].forEach(([a,b])=>{S.G.blk[b*S.G.W+a]=1;});isSpr(S,IS3.TX.is_fur_jagae,1.5,1.45,{});(d.room||[]).forEach(s=>isFurPlace(S,s));}};
function isHintText(){const W=IS3.W,PL=W.PL;if(ISLE.panel||ISLE.ward)return '';{const sh=(typeof isStarHint==='function'&&isStarHint())||(typeof isSsHint==='function'&&isSsHint());if(sh)return sh;}if(ISP.ghost)return 'Space 놓기 · R 돌리기 · Esc 그만두기';if(ISP.pmode)return IS_TREEN[ISP.pmode.k][0]+' 묘목 심기 [Space] · Esc 그만두기';if(ISP.bmode)return (ISP.bmode.kind==='b'?'강 쪽을 보고':'절벽 위쪽을 보고')+' Space 공사 신청 · Esc 그만두기';if(ISP.F)return ISP.F.ph==='bite'?'지금! [Space]':'찌가 쑥 잠기면 Space · Space 일찍 누르면 도망가요';if(ISP.talk)return 'Space 닫기 · G 선물하기';
 if(W.S===W.in)return Math.hypot(PL.x-1.5,PL.z-2)<1.3?'옷장 열기 [Space]':'F 가구 놓기 · X 가구 넣기 · I 가방 · 앞문으로 나가기';
 const T=ISP.tool;if(T===0&&ISP.cvM&&Math.hypot(ISP.cvM.x-PL.x,ISP.cvM.z-PL.z)<1.7)return '캠핑장 손님에게 말 걸기 [Space]';if(T===0){const v=isNear(ISP.vil.filter(q=>!q.sleep),1.7);if(v)return v.r.nm+'에게 말 걸기 [Space]';const p=isNear(ISP.ents.filter(e=>e.t==='pick'),1.1);if(p)return isItem(p.p.k).n+' 줍기 [Space]';
  const b=isNear(ISP.ents.filter(e=>e.t==='bld'),1.4);if(b)return({office:'관청',shop:ISLE.doc.shopSt>=2?'오누이 상점':'오누이 상점 자리',museum:'거북 박물관',tailor:'선녀 옷가게',house:'집 안으로',pier:'하늘 길'})[b.k]+' [Space]';const t=isNear(ISP.ents.filter(e=>e.t==='tree'),1.5,true);if(t)return (t.fruit===2?'천도복숭아나무 흔들기':t.fruit===1&&t.has()?'과일 따기':'나무 흔들기')+' [Space]';}
 if(T===3){const g=ISP.ents.find(e=>e.t==='glow'&&!e.dug&&Math.hypot(e.x-PL.x,e.z-PL.z)<1.3);if(g)return '빛나는 땅 파기 [Space]';}
 if(T===7)return '섬 다듬기: '+IS_PATHS[ISP.path|0][1]+' · Space 깔기(같은 길이면 지우기) · Q 종류 바꾸기';
 return '1~7 도구 · Space 쓰기 · I 가방 · F 꾸미기 · Shift 달리기 · Esc 나가기';}
ISP.leave=function(){const W=IS3.W,d=ISLE.doc;try{isVbubClear();isSndStop();isSsObjClear();SSO.init=0;}catch(e){}if(!W||!d)return;/* 땅에 남은 건 가방으로 */ISP.drops.forEach(o=>{if(o.k==='pun')d.pun=(d.pun||0)+o.pun;else if(o.k==='peach'){const c=isCfg();acc.coins=(acc.coins||0)+c.pk[0];try{save();}catch(e){}}else d.pk[o.k]=(d.pk[o.k]||0)+1;});ISP.drops=[];
 const PL=W.PL,S=W.S;if(S===W.out&&(d.px==null||Math.hypot(d.px-PL.x,d.pz-PL.z)>3)){d.px=Math.round(PL.x*10)/10;d.pz=Math.round(PL.z*10)/10;}ISLE.dirty=1;ISP.F=null;ISP.ghost=null;ISP.talk=null;};
/* ----- 꾸미기: F로 가구 고르기 → 앞 칸에 미리보기 → Space 놓기 ----- */
function isGhostMove(){const g=ISP.ghost,W=IS3.W,fr=W.front(),u=g.u;/* 앞 칸에서 보는 방향으로 뻗어 나가게 */const x0=fr.dx>0?fr.x:fr.dx<0?fr.x-(u.w-1):fr.x-Math.floor((u.w-1)/2);g.x=x0+Math.floor((u.w-1)/2);g.z=fr.dz>0?fr.z+u.d-1:fr.z;fr.x=g.x;fr.z=g.z;const cx=fr.x-Math.floor((u.w-1)/2)+(u.w-1)/2,y=u.wall&&W.S.G.room?1.1:isGroundY(W.S.G,fr.x,fr.z);g.m.position.set(cx,y,fr.z+.45);g.ok=isFurFree(u,fr.x,fr.z);g.m.material.color.set(g.ok?0xffffff:0xff7a7a);}
function isFurFree(u,x,z){const W=IS3.W,G=W.S.G;if(u.wall){if(!G.room)return false;if(z!==1)return false;}return isFurTiles(u,x,z).every(([a,b])=>{if(a<0||b<0||a>=G.W||b>=G.D)return false;const i=b*G.W+a;if(!G.lv[i]||G.blk[i])return false;if(!G.room&&![IST.GRASS,IST.SAND,IST.PATH,IST.PLAZA].includes(G.ty[i]))return false;if(Math.hypot(a-W.PL.x,b-W.PL.z)<.6)return false;if(!G.room&&ISP.ents.some(e=>(e.t==='field'||e.t==='pick'||e.t==='glow')&&Math.round(e.x)===a&&Math.round(e.z)===b))return false;if(G.room&&b===G.n&&Math.abs(a-G.door)<1)return false;return true;});}
async function isGhostStart(k){const u=IS_FUR.find(q=>q.k===k),W=IS3.W;if(!u)return;if(u.wall&&W.S!==W.in)return isleToast('벽걸이는 집 안 뒷벽에만 걸 수 있어요.');const t=await isTex('is_fur_'+k);if(!t)return;isGhostEnd();ISP.ghost={k,u,fl:0,m:isSpr(W.S,t,W.PL.x,W.PL.z,{ghost:true})};}
function isGhostEnd(){if(ISP.ghost){isUnspr(IS3.W.S,ISP.ghost.m);ISP.ghost=null;}}
function isGhostPut(){const g=ISP.ghost,W=IS3.W,d=ISLE.doc;if(!g.ok)return isleToast('여기에는 놓을 수 없어요.');if(!(d.pk['u_'+g.k]>0)){isGhostEnd();return;}const s=g.k+','+g.x+','+g.z+','+g.fl;
 isBag('u_'+g.k,-1);if(W.S===W.in)(d.room=d.room||[]).push(s);else(d.obj=d.obj||[]).push(s);isFurPlace(W.S,s);isSfx('sfx_place');ISLE.dirty=1;isFx('is_fx_dust',g.x,g.z);if(!(d.pk['u_'+g.k]>0))isGhostEnd();}
function isFurPick(){const W=IS3.W,S=W.S,fr=W.front(),d=ISLE.doc;const e=(S.furs||[]).find(f=>f.T.some(([a,b])=>a===fr.x&&b===fr.z));if(!e)return isleToast('앞에 가구가 없어요.');
 e.T.forEach(([a,b])=>{S.G.blk[b*S.G.W+a]=0;});isUnspr(S,e.m);S.furs.splice(S.furs.indexOf(e),1);const L=S===W.in?'room':'obj';d[L]=(d[L]||[]).filter(q=>q!==e.s);isBag('u_'+e.k,1);isleToast(e.u.n+'을(를) 가방에 넣었어요.');}
/* ----- 미니맵 ----- */
function isMiniInit(G){const mm=document.querySelector('#isleOv .mm canvas');if(!mm)return;mm.width=G.W;mm.height=G.D;const g=mm.getContext('2d');ISP.mm={g,img:g.createImageData(G.W,G.D)};const C={[IST.PIER]:[190,140,90],[IST.SEA]:[47,95,138],[IST.SAND]:[216,200,156],[IST.PATH]:[184,160,122],[IST.PLAZA]:[169,162,148],[IST.RIVER]:[63,143,168],[IST.BRIDGE]:[150,100,60],[IST.RAMP]:[184,160,122]};
 for(let i=0;i<G.W*G.D;i++){let c=C[G.ty[i]]||(G.lv[i]===2?[90,122,48]:[111,143,58]);if(G.blk[i]&&G.ty[i]!==IST.SEA)c=G.trees.some(o=>o.z*G.W+o.x===i)?[54,88,40]:[122,75,42];ISP.mm.img.data.set([c[0],c[1],c[2],255],i*4);}}
function isMiniDraw(){const M=ISP.mm,W=IS3.W;if(!M||!W)return;M.g.putImageData(M.img,0,0);M.g.fillStyle='#ffe08a';ISP.vil.forEach(v=>{if(!v.sleep)M.g.fillRect(Math.round(v.x),Math.round(v.z),2,2);});M.g.fillStyle='#ff4a4a';M.g.fillRect(Math.round(W.PL.x)-1,Math.round(W.PL.z)-1,3,3);}
