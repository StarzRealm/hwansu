/* ================= 선계주막 · 낚시 · 교환소 · 튜토리얼 (v296) =================
   - 낚시: 하루 15번 줄 던지기 · 찌가 크게 잠길 때 누르기 · 릴 감기(누르고 있으면 초록 칸이 올라가요) · 순수 운 · 모바일도 돼요
   - 교환소: 남는 물고기를 환수코인이나 무작위 기운으로
   - 튜토리얼: 중심부 5단계 · 채집터 → 쌀 → 주먹밥 → 양조장 → 막걸리 → 주막 → 장부·선반 → 연습 경영(손님 3명) · 계정당 한 번 */
const JM_CAST=15;
function jmFishSt(){const J=jmSt(),d=dayKey(now());if(!J.fish||J.fish.d!==d)J.fish={d,n:0};return J.fish;}
function jmFishLeft(){if(!acc||!jmB('jm_fish'))return 0;return Math.max(0,JM_CAST-jmFishSt().n);}
function jmFishModal(u){const L=document.getElementById('layer'),J=jmSt(),fs=Object.keys(J.wh).filter(k=>JM_FISH[k]);
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="낚시터"><div class="bmh">'+ogImg('jm_b_fish','🎣','')+'<div><b class="serif" style="font-size:22px;color:#ffd36e">선계 연못 낚시터</b><div class="muted" style="color:#c9d8d5">어떤 물고기가 물지는 순수 운이에요 · 하루 '+JM_CAST+'번</div></div></div>'+
  '<button class="btn teal" data-jmfish="1" '+(jmFishLeft()?'':'disabled')+'>낚시하기 (오늘 '+jmFishLeft()+'번 남음)</button>'+
  '<div class="bmsec"><b>물고기 교환소</b> <small class="muted" style="color:#c9d8d5">하급 1코인 · 중급 2 · 상급 4 · 특급 10 · 진귀 30 / 기운: 하급 3마리→1 · 중급 1 · 상급 3 · 특급 8 · 진귀 25</small>'+
  (fs.length?fs.sort((a,b)=>JM_FISH[b][2]-JM_FISH[a][2]).map(k=>{const T=JM_FISH[k][2],X=JM_FX[T],n=J.wh[k];return '<div class="bmrow"><span class="jmchip">'+jmIco(k)+'<b>'+esc(JM_FISH[k][0])+'</b><i>'+JM_TIERN[T]+'</i>×'+n+'</span><span class="jmbtns"><button class="btn sm" data-jmfx="'+k+':c:1">코인 +'+X[0]+'</button><button class="btn sm soft" data-jmfx="'+k+':c:all">전부 +'+X[0]*n+'</button><button class="btn sm soft" data-jmfx="'+k+':k:'+(T===0?3:1)+'" '+(T===0&&n<3?'disabled':'')+'>기운 +'+(T===0?1:X[1])+(T===0?' (3마리)':'')+'</button></span></div>';}).join(''):'<p class="muted">창고에 물고기가 없어요.</p>')+'</div>'+
  '<button class="btn soft" data-jmdex="1">낚시 도감</button><button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function jmFx(k,how,cnt){const T=JM_FISH[k]&&JM_FISH[k][2];if(T==null)return;const n=whN(k),c=cnt==='all'?n:+cnt;if(c<1||n<c)return toast('물고기가 부족해요.');
 if(how==='c'){whTake(k,c);acc.coins+=JM_FX[T][0]*c;toast(JM_FISH[k][0]+' '+c+'마리 → 환수코인 +'+JM_FX[T][0]*c);}
 else{const ki=T===0?Math.floor(c/3):JM_FX[T][1]*c;if(ki<1)return;whTake(k,T===0?ki*3:c);const e=GAUGES[Math.floor(rnd()*6)];acc.inv[KI[e]]=(acc.inv[KI[e]]||0)+ki;toast(JM_FISH[k][0]+' → '+ITEMS[KI[e]].n+' +'+ki);}
 SFX.play('coins');commit();jmFishModal();}
/* ----- 낚시 미니게임 ----- */
const JF={st:null};
function jmFishOpen(){if(!jmFishLeft())return toast('오늘은 다 던졌어요. 내일 오전 6시에 다시 15번!');const L=document.getElementById('layer');
 L.innerHTML='<div class="overlay"><div class="modal ogmod jmfmod" role="dialog" aria-label="낚시"><div class="ogtitle">'+ogImg('jm_garden_title','🎣','ogtitimg')+'<b class="serif">선계 연못</b></div><div class="ogstage jmfst" id="jmfSt">'+ogImg('jm_fish_bg','🎣','ogbg')+'<div id="jmfIn" class="jmfin"></div></div><div class="ogbar"><span id="jmfLeft"></span><button class="btn ghost" data-jmfclose="1">그만하기</button></div><p class="muted ogtip">화면을 눌러 찌를 던지고, 찌가 <b>크게</b> 잠길 때 누르세요. 릴을 감을 땐 누르고 있으면 초록 칸이 올라가고, 떼면 내려가요. 물고기를 초록 칸 안에 붙잡아 두면 게이지가 차요. (스페이스바도 돼요)</p></div></div>';
 JF.st={ph:'ready',t:0,hold:0};const st=document.getElementById('jmfSt');st.onpointerdown=e=>{e.preventDefault();jmfPress(1);};st.onpointerup=()=>jmfPress(0);st.onpointerleave=()=>jmfPress(0);
 addEventListener('keydown',jmfKey);addEventListener('keyup',jmfKey);JF.last=performance.now();cancelAnimationFrame(JF.raf);JF.raf=requestAnimationFrame(jmfLoop);jmfDraw();}
function jmfKey(e){if(e.code!=='Space'||!JF.st)return;e.preventDefault();if(e.type==='keydown'&&!e.repeat)jmfPress(1);if(e.type==='keyup')jmfPress(0);}
function jmfClose(){cancelAnimationFrame(JF.raf);removeEventListener('keydown',jmfKey);removeEventListener('keyup',jmfKey);JF.st=null;commit();jmFishModal();}
function jmfPick(){let r=rnd()*100,T=0;for(let i=0;i<5;i++){r-=JM_FISHP[i];if(r<0){T=i;break;}}const L=Object.keys(JM_FISH).filter(k=>JM_FISH[k][1]==='pond'&&JM_FISH[k][2]===T);return L[Math.floor(rnd()*L.length)];}
function jmfPress(down){const F=JF.st;if(!F)return;F.hold=down;if(!down)return;
 if(F.ph==='ready'||F.ph==='result'){if(F.ph==='result'&&!jmFishLeft())return;jmFishSt().n++;F.ph='wait';F.t=0;F.x=30+rnd()*40;F.bite=2+rnd()*5;F.tw=[];for(let a=.8;a<F.bite-.4;a+=.6+rnd()*1.2)F.tw.push(a);F.msg='';SFX.play('tap');save();}
 else if(F.ph==='wait'){F.ph='result';F.ok=0;F.msg='너무 일찍 당겼어요… 놓쳤어요.';}
 else if(F.ph==='bite'){F.ph='reel';F.fish=jmfPick();const T=JM_FISH[F.fish][2];F.t=0;F.zone=.35;F.zv=0;F.fy=.5;F.fv=0;F.fx=.5;F.g=.3;F.spd=.25+T*.16;F.jit=.6+T*.35;F.msg='';SFX.play('equip');}}
function jmfLoop(ts){const F=JF.st;if(!F)return;const dt=Math.min(.05,(ts-JF.last)/1000);JF.last=ts;F.t+=dt;
 if(F.ph==='wait'&&F.t>=F.bite){F.ph='bite';F.t=0;}
 else if(F.ph==='bite'&&F.t>.9){F.ph='result';F.ok=0;F.msg='입질을 놓쳤어요…';}
 else if(F.ph==='reel'){/* 초록 칸 (30%): 누르면 위로, 떼면 아래로 */F.zv+=(F.hold?1.6:-1.3)*dt;F.zv*=.92;F.zone=Math.max(0,Math.min(.7,F.zone+F.zv*dt*2.2));if(F.zone<=0||F.zone>=.7)F.zv=0;
  /* 물고기: 귀한 물고기일수록 빠르고 불규칙 */if(rnd()<dt*F.jit)F.tgt=rnd();if(F.tgt==null)F.tgt=.5;F.fv+=(F.tgt-F.fy)*F.spd*6*dt;F.fv*=.9;F.fy=Math.max(0,Math.min(1,F.fy+F.fv*dt*3));
  const inZ=F.fy>=F.zone&&F.fy<=F.zone+.3;F.g=Math.max(0,Math.min(1,F.g+(inZ?.32:-.22)*dt));
  if(F.g>=1){F.ph='result';F.ok=1;const k=F.fish,T=JM_FISH[k][2],cm=Math.round((8+T*9)*(1+rnd()*.8)),J=jmSt();const a=whAdd(k,1);const d=J.fdex[k]||(J.fdex[k]={n:0,max:0});const nw=!d.n;d.n++;d.max=Math.max(d.max,cm);F.cm=cm;F.msg=(nw?'처음 낚았어요! ':'')+JM_FISH[k][0]+' '+cm+'cm'+(a?'':' (창고가 가득 차 놓아줬어요)');SFX.play(T>=3?'fanfare':'coins');save();}
  else if(F.g<=0||F.t>25){F.ph='result';F.ok=0;F.msg='놓쳤어요…';}}
 jmfDraw();JF.raf=requestAnimationFrame(jmfLoop);}
function jmfDraw(){const F=JF.st,el=document.getElementById('jmfIn');if(!F||!el)return;const L=document.getElementById('jmfLeft');if(L)L.textContent='오늘 남은 줄 '+jmFishLeft()+' / '+JM_CAST;let h='';
 if(F.ph==='ready')h='<div class="jmfmsg">화면을 눌러 찌를 던져요</div>';
 if(F.ph==='wait'||F.ph==='bite'){const tw=F.ph==='wait'&&F.tw.some(a=>F.t>a&&F.t<a+.25);h='<div class="jmffl'+(tw?' tw':'')+'" style="left:'+F.x+'%">'+ogImg(F.ph==='bite'?'jm_float_bite':'jm_float','🎈','')+'</div>'+(F.ph==='bite'?'<div class="jmfmsg big">지금!</div>':'');}
 if(F.ph==='reel'){h='<div class="jmfbar">'+ogImg('jm_reel_bar','','jmfbarimg')+'<div class="jmfzone" style="bottom:'+(F.zone*100)+'%"></div><div class="jmffish" style="bottom:'+(F.fy*100)+'%">'+ogImg('jm_reel_fish','🐟','')+'</div></div><div class="jmfg"><i style="height:'+(F.g*100)+'%"></i></div><div class="jmfmsg">누르고 있으면 올라가요!</div>';}
 if(F.ph==='result')h=(F.ok?'<div class="jmfcatch">'+ogImg('jm_catch_glow','✨','jmfglow')+jmIco(F.fish,'jmfbig')+'</div>':'')+'<div class="jmfmsg">'+esc(F.msg)+'<br><small>'+(jmFishLeft()?'눌러서 다시 던지기':'오늘 낚시 끝!')+'</small></div>';
 el.innerHTML=h;}
function jmFishClick(ds){if(ds.jmfish){jmFishOpen();return true;}if(ds.jmfclose){jmfClose();return true;}if(ds.jmfx){const [k,h,c]=ds.jmfx.split(':');jmFx(k,h,c);return true;}return false;}
/* ================= 튜토리얼: 주막의 시작 ================= */
const JT_SCN=(img,txt,btn,data)=>'<div class="overlay"><div class="modal ogmod jmtut" role="dialog" aria-label="주막의 시작">'+(img?'<div class="jmtscn">'+ogImg(img,'🌄','')+'</div>':'')+'<div class="jmtline">'+txt+'</div><div class="jmbtns">'+btn+'</div></div></div>';
function jmTutReady(){return acc&&acc.vil&&centerLv()>=5&&(!acc.jm||(acc.jm.tut||0)<99);}
function jmFreeBuild(k){if(acc.vil.b.some(b=>b.k===k))return acc.vil.b.find(b=>b.k===k);const o={u:uid36('b'),k,lv:1,x:24,y:24,pets:[],pt:now()};const k0=VS.isl;VS.isl='main';GEO=null;try{vFreeFor(o);}catch(e){}VS.isl=k0;GEO=null;acc.vil.b.push(o);try{petsOff(o);}catch(e){}return o;}
function jmTutGo(){const J=jmSt(),L=document.getElementById('layer'),s=J.tut||0,nx=(n,lab)=>'<button class="btn teal" data-jmt="'+n+'">'+lab+'</button>',skip='<button class="btn ghost" data-jmt="skip">나중에</button>';
 if(s<=1)L.innerHTML=JT_SCN('jm_tut_1','<b>주막의 시작</b><br>중심부 5단계가 됐어요! 선계에서 재료를 모아 나만의 주막을 열어 볼까요?<br>먼저 산자락에 <b>채집터</b>를 지어요. (튜토리얼 건물은 건설비 없이 바로 지어져요)',nx(2,'채집터 짓기')+skip);
 else if(s===2){const b=jmB('jm_gather');L.innerHTML=JT_SCN('','<b>채집터</b>에 환수를 배치해요. 채집터의 담당 속성은 <b>토</b>예요. 토 환수가 없으면 아무 환수나 괜찮아요.',vilPets().some(p=>!p.vb)?'<button class="btn teal" data-jmpick="'+b.u+':0">환수 배치하기</button>':nx(3,'마을 환수가 없어요 · 넘어가기'));}
 else if(s===3)L.innerHTML=JT_SCN('','첫 수확은 바로 끝나요! <b>쌀 8개</b>가 주막 창고로 들어왔어요. 🌾',nx(4,'다음'));
 else if(s===4)L.innerHTML=JT_SCN('jm_tut_1','갓 수확한 쌀로 주먹밥을 빚어 한 입…<br><b>"맛있다! 나도 장사나 해 볼까?"</b>',nx(5,'다음'));
 else if(s===5)L.innerHTML=JT_SCN('','"밥에는 술이 빠질 수 없지."<br><b>양조장</b>을 지어요. 담당 속성은 <b>음</b>이에요.',nx(6,'양조장 짓기'));
 else if(s===6){const b=jmB('jm_brew');L.innerHTML=JT_SCN('','<b>양조장</b>에 환수를 배치해요.',vilPets().some(p=>!p.vb)?'<button class="btn teal" data-jmpick="'+b.u+':0">환수 배치하기</button>':nx(7,'넘어가기'));}
 else if(s===7)L.innerHTML=JT_SCN('','<b>누룩</b>을 선물로 받았어요! 쌀 4개 + 누룩 1개로 <b>막걸리 6병</b>을 담갔어요. 🍶<br>막걸리 1병은 경영에서 4잔으로 나눠 팔아요. 꺼내지 않고 두면 12시간마다 한 단계씩 익어 <b>숙성 3단계</b>까지 올라가고, 잔당 점수가 커져요. (튜토리얼은 1단계로 바로 꺼냈어요)',nx(8,'다음'));
 else if(s===8)L.innerHTML=JT_SCN('jm_tut_2','"이제 팔 곳만 있으면 돼!"<br>초가 <b>주막</b>을 지어요.',nx(9,'주막 짓기'));
 else if(s===9){const b=jmB('jm_house');if(!J.name)return jmNameModal(true);L.innerHTML=JT_SCN('jm_tut_2','「'+esc(J.name)+'」 간판을 달았어요! 주막에서 일할 <b>직원</b>을 배치해요. 주 속성이 역할을 정해요 (화 요리 · 수 음료 · 목 서빙 · 금 치우기 · 토 계산 · 음양 만능).',vilPets().some(p=>!p.vb)?'<button class="btn teal" data-jmpick="'+b.u+':0">직원 배치하기</button>':nx(10,'넘어가기'));}
 else if(s===10)L.innerHTML=JT_SCN('','<b>장부</b>에 주먹밥과 막걸리를 올리고, <b>선반</b>에 쌀을 올렸어요.<br>이제 손님 3명만 오는 <b>연습 경영</b>을 해 봐요. 쌀을 솥에 끌어 넣고(눌러도 돼요) 「조리」를 누르면 주먹밥이 돼요. 코인은 안 주고, 하루 횟수도 안 써요.',(JM_MOBILE()?nx(12,'경영은 PC에서 · 넘어가기'):nx(11,'연습 경영 시작')));
 else if(s===12){L.innerHTML=JT_SCN('jm_tut_2','<b>"어떤 요리가 나올지는 직접 만들어 봐야 알 수 있어."</b><br>처음엔 모든 요리가 「? ? ?」예요. 손님 앞에서 직접 부딪혀 보며 레시피를 알아가요. 나머지 생산 건물(수렵터·과수원·가공소·훈연간·낚시터)은 건설 메뉴에서 직접 지어요.',nx(99,'주막 열기!'));}
 else closeLayer();}
function jmTutStep(n){const J=jmSt();if(n==='skip'){S.jmTutAsk=1;closeLayer();return;}n=+n;
 if(n===2){jmFreeBuild('jm_gather');SFX.play('build');}
 if(n===3&&J.tut<3){whAdd('rice',8);SFX.play('coins');}
 if(n===6)jmFreeBuild('jm_brew');
 if(n===7&&J.tut<7){whAdd('rice',4);whAdd('nuruk',1);whTake('rice',4);whTake('nuruk',1);btAdd('makgeolli',1,6);}
 if(n===8&&J.tut<8){}
 if(n===9){jmFreeBuild('jm_house');SFX.play('fanfare');}
 if(n===10){J.menu=['jumeokbap'];J.drinks=[{k:'makgeolli',a:1}];if(!J.shelf.includes('rice'))J.shelf.unshift('rice');}
 if(n===11){J.tut=11;commit();view='jm';S.jmStarting=1;closeLayer();render();setTimeout(()=>{S.jmStarting=0;jmGameStart(true);},30);return;}
 if(n===99){J.dex.jumeokbap=1;J.tut=99;commit();closeLayer();SFX.play('fanfare');toast('선계주막이 열렸어요! 주막을 눌러 경영해 보세요.');return;}
 J.tut=Math.max(J.tut||0,n);commit();if(n===9&&!J.name)return jmNameModal(true);jmTutGo();}
/* 배치 단계 다음으로 */
function jmTutAfterAssign(){const J=acc.jm;if(!J||!(J.tut>0&&J.tut<99))return false;if(J.tut===2){J.tut=3;whAdd('rice',8);save();jmTutGo();return true;}if(J.tut===6){J.tut=7;whAdd('nuruk',1);whTake('rice',Math.min(4,whN('rice')));whTake('nuruk',1);btAdd('makgeolli',1,6);save();jmTutGo();return true;}if(J.tut===9){J.tut=10;save();jmTutStep(10);return true;}return false;}
function jmTutClick(ds){if(ds.jmt){jmTutStep(ds.jmt);return true;}return false;}
/* 마을에 들어오면 한 번 안내 (나중에를 누르면 이번 접속 동안 안 떠요) · 연습 경영 뒤에는 마무리 */
setInterval(()=>{if(!acc||MODE!=='player'||view!=='village'||document.querySelector('#layer .overlay'))return;const J=acc.jm;if(J&&J.tut===11){J.tut=12;jmTutGo();return;}if(jmTutReady()&&!S.jmTutAsk&&!(J&&J.tut>=2)){S.jmTutAsk=1;jmTutGo();}},3000);
if(/[?&](test|mock)/.test(location.search))window.__JF={JF,jmFishOpen,jmfPress,jmFishLeft,jmFx,jmFishModal,jmTutGo,jmTutStep,jmTutAfterAssign,jmFreeBuild};
