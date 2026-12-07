/* ================= 유물 도감 (v274 · 운영자 '신규 콘텐츠 공개 → 유물'을 켜야 보여요) =================
   - 90종 · 장비와 같은 6등급 · 등급마다 15종 · 가진 유물 효과는 전부 상시 적용 (순위 기록 포함)
   - 뽑기 1회 50코인 · 주 1회 10회 450코인 · 중복은 유물 가루 · 가루로 영웅/전설/신화 등급 골라 뽑기
   - 이미지: i/relic/r01~r90.png · i/ui/relic_frame_0~5.png · i/ui/relic_unknown.png · i/ui/relic_tooltip.png · i/ui/nav_relic.png · i/relic_dust.png
     (그림이 없으면 글자·색 테두리로 대신 보여요 → 올리기만 하면 바로 바뀌어요) */
const RL_P=[.499,.30,.14,.05,.01,.001],RL_DUST=[1,2,5,20,100,500],RL_DRAW={3:300,4:1500,5:8000},RL_PRICE=50,RL_P10=450,RL_GN=['일반','고급','희귀','영웅','전설','신화'];
const RL_TOUR_P=[.01,.03,.05,.07,.10,.15],RL_TOUR_G=[.505,.303,.142,.05];
/* [id, 이름, 등급, 효과, 값] */
const RL_DEF=[
 ['r01','빗살무늬토기',0,'xp',5],['r02','가락바퀴',0,'xp',5],['r03','반달돌칼',0,'xp',5],['r04','주먹도끼',0,'great',.5],['r05','돌화살촉',0,'great',.5],
 ['r06','붉은간토기',0,'ks_fire',1],['r07','조개껍데기 가면',0,'ks_water',1],['r08','갈돌과 갈판',0,'att_wood',1],['r09','흙으로 빚은 얼굴',0,'dghp',2],['r10','천도 복숭아씨',0,'krpeach',1],
 ['r11','다호리 붓',1,'xp',10],['r12','나무 목간',1,'xp',10],['r13','백제 벼루',1,'xp',10],['r14','잔무늬 청동거울',1,'great',1],['r15','비파형 동검',1,'great',1],
 ['r16','옻칠 나무 굽다리그릇',1,'ks_wood',1],['r17','가야 덩이쇠',1,'ks_metal',1],['r18','흙 등잔',1,'att_fire',2],['r19','마한 유리구슬 목걸이',1,'sjsc',2],['r20','말 탄 사람 토기',1,'krhp',1],
 ['r21','연꽃무늬 수막새',2,'xp',20],['r22','산수무늬 벽돌',2,'xp',20],['r23','토우 장식 항아리',2,'xp',20],['r24','금동 신발',2,'great',1.5],['r25','계림로 보검',2,'great',1.5],
 ['r26','호우명 청동그릇',2,'fail',2],['r27','가야 굽다리접시',2,'ks_earth',1],['r28','농경무늬 청동기',2,'att_earth',3],['r29','도깨비 기와',2,'dgspd',3],['r30','개마무사 투구',2,'gmatk',3],
 ['r31','직지심체요절',3,'xp',45],['r32','팔만대장경 경판',3,'xp',45],['r33','훈민정음 해례본',3,'xp',45],['r34','청자 상감운학문 매병',3,'great',2],['r35','혼천의',3,'great',2],
 ['r36','측우기',3,'fail',3],['r37','백자 달항아리',3,'ks_yy',1],['r38','상원사 동종',3,'att_metal',4],['r39','상평통보 꾸러미',3,'krcoin',5],['r40','편경',3,'rjjd',3],
 ['r41','백제 금동대향로',4,'ks_fire',4],['r42','거북선',4,'ks_water',4],['r43','신라 금관',4,'ks_wood',4],['r44','칠지도',4,'ks_metal',4],['r45','다보탑',4,'ks_earth',4],
 ['r46','천상열차분야지도',4,'ks_yy',4],['r47','금동 반가사유상',4,'kdbl',2],['r48','포석정 물길',4,'att_water',5],['r49','용봉무늬 고리자루칼',4,'boss',4],['r50','황룡사 구층목탑',4,'tower',4],
 ['r51','여의주',5,'kdbl',2],['r52','만파식적',5,'kdbl',3],['r53','천부인',5,'kdbl',3],['r54','화수분',5,'vil',2],['r55','도깨비 방망이',5,'vil',3],
 ['r56','요술 맷돌',5,'ecoin',1],['r57','해와 달의 동아줄',5,'att_yy',10],['r58','사인검',5,'ue_v',5],['r59','방상씨 탈',5,'ue_x',5],['r60','삼재 부적',5,'ue_n',5],
 ['r61','부싯돌',0,'att_fire',1],['r62','그물추',0,'att_water',1],['r63','청동 손칼',0,'att_metal',1],['r64','덧무늬토기',0,'att_earth',1],['r65','별자리 새긴 고인돌 돌판',0,'att_yy',1],
 ['r66','나무 빗',1,'att_wood',2],['r67','배 모양 토기',1,'att_water',2],['r68','쇠 낫',1,'att_metal',2],['r69','시루',1,'att_earth',2],['r70','곱은옥 한 쌍',1,'att_yy',2],
 ['r71','부뚜막 모형',2,'att_fire',3],['r72','오리 모양 토기',2,'att_water',3],['r73','천마도 말다래',2,'att_wood',3],['r74','신라 금허리띠',2,'att_metal',3],['r75','해와 달 신 벽화 조각',2,'att_yy',3],
 ['r76','신기전 화차',3,'att_fire',4],['r77','자격루',3,'att_water',4],['r78','나전칠기 함',3,'att_wood',4],['r79','대동여지도 목판',3,'att_earth',4],['r80','앙부일구',3,'att_yy',4],
 ['r81','금제 불꽃 관모 장식',4,'att_fire',5],['r82','천년 은행나무 가지',4,'att_wood',5],['r83','성덕대왕신종',4,'att_metal',5],['r84','석굴암 본존불',4,'att_earth',5],['r85','일월오봉도 병풍',4,'att_yy',5],
 ['r86','주작의 깃털',5,'att_fire',10],['r87','현무의 등딱지',5,'att_water',10],['r88','신단수 가지',5,'att_wood',10],['r89','백호의 송곳니',5,'att_metal',10],['r90','황룡의 비늘',5,'att_earth',10]];
const RL={};RL_DEF.forEach(([id,n,g,e,v])=>{RL[id]={id,n,g,e,v};});
const RL_BYG=[0,1,2,3,4,5].map(g=>RL_DEF.filter(r=>r[2]===g).map(r=>r[0]));
const RL_ELN={fire:'불',water:'물',wood:'나무',metal:'쇠',earth:'땅',yy:'음양'};
function rlEffTxt(e,v){if(e.startsWith('ks_'))return RL_ELN[e.slice(3)]+'의 기운 생산 속도 +'+v+'%';if(e.startsWith('att_'))return '매일 출석 '+RL_ELN[e.slice(4)]+'의 기운 +'+v;
 return ({xp:'수련 경험치 1시간당 +'+v+' (9단계 이하)',great:'수련 대성공 +'+v+'%p (9단계 이하)',fail:'수련 실패 -'+v+'%p (9단계 이하)',kdbl:'기운 생산 2배 확률 +'+v+'%',vil:'마을 생산·제작·변환 시간 -'+v+'%',
  ecoin:'심부름 1시간당 환수코인 +'+v,boss:'월드보스 토벌 전투력 +'+v+'%',tower:'구천탑·시련의탑 전투력 +'+v+'%',dghp:'도깨비 야행 기본 체력 +'+v+'%',dgspd:'도깨비 야행 기본 이동속도 +'+v+'%',
  krhp:'근두운 질주 기본 체력 +'+v+'칸',krcoin:'근두운 질주 코인 획득 +'+v+'%',krpeach:'근두운 질주 복숭아 점수 +'+v+'%',sjsc:'삼재여의주 점수 +'+v+'%',gmatk:'귀문방어전 단계 도전 타워 공격력 +'+v+'%',
  ue_v:'귀문 무한모드 진동형 타워 데미지 +'+v+'%',ue_x:'귀문 무한모드 폭발형 타워 데미지 +'+v+'%',ue_n:'귀문 무한모드 일반형 타워 데미지 +'+v+'%',rjjd:'환수장단 판정 범위 +'+v+'%'})[e]||e;}
/* ----- 상태 ----- */
function rlAcc(){if(!acc.relic||typeof acc.relic!=='object')acc.relic={o:{},d:0,w:'',n:0};const R=acc.relic;R.o=R.o||{};R.d=R.d|0;return R;}
const rlOn=()=>typeof relOn==='function'&&relOn('relic');
let RLC=null;
function rlSum(){const o=(acc&&acc.relic&&acc.relic.o)||{},nk=Object.keys(o).length;if(RLC&&RLC.a===acc&&RLC.n===nk)return RLC.s;const s={};for(const id in o){const r=RL[id];if(r)s[r.e]=(s[r.e]||0)+r.v;}if(s.kdbl)s.kdbl=Math.min(10,s.kdbl);RLC={a:acc,n:nk,s};return s;}
function relicV(k){if(!acc||!rlOn())return 0;return rlSum()[k]||0;}
function rlGain(id){const R=rlAcc(),r=RL[id];if(!r)return null;if(R.o[id]){R.d+=RL_DUST[r.g];return{id,dup:RL_DUST[r.g]};}R.o[id]=1;RLC=null;return{id,nw:1};}
function rlPickG(R){R=R||rnd;let x=R(),g=0;while(g<5&&x>=RL_P[g]){x-=RL_P[g];g++;}return g;}
const rlPickIn=(g,R)=>{const L=RL_BYG[g];return L[Math.floor((R||rnd)()*L.length)];};
const rlWk10=()=>rlAcc().w===weekKey(now());
/* 선계유람 보상: 최대 영웅 */
function rlTourRoll(band,R){R=R||rnd;if(!rlOn()||!(R()<(RL_TOUR_P[band]||0)))return null;let x=R(),g=0;while(g<3&&x>=RL_TOUR_G[g]){x-=RL_TOUR_G[g];g++;}return rlPickIn(g,R);}
/* 출석: 출석 기운 유물마다 기운 */
function relicAtt(){if(!rlOn())return null;const o=rlAcc().o,ki={};for(const id in o){const r=RL[id];if(r&&r.e.startsWith('att_')){const e=r.e.slice(4);ki[e]=(ki[e]||0)+r.v;}}
 if(!Object.keys(ki).length)return null;Object.entries(ki).forEach(([e,n])=>{acc.inv[KI[e]]=(acc.inv[KI[e]]||0)+n;});return ki;}
const rlAttTxt=ki=>Object.entries(ki).map(([e,n])=>ITEMS[KI[e]].n+' ×'+n).join(', ');
/* 기운 2배 (해태와 같이 판정하지 않음 · 2배가 터지면 해태 없음) */
function relicDbl(k,n){if(!(n>0)||!String(k).startsWith('ki_'))return 0;const p=relicV('kdbl');return p&&rnd()*100<p?n:0;}
/* 전투력 % (월드보스 'boss' · 구천탑·시련의탑 'tower') */
function rlSnap(p,k){const s=petSnap(p),v=relicV(k);if(!v)return s;const m=1+v/100,bs={};for(const q in s.bs)bs[q]=Math.round(s.bs[q]*m);return Object.assign({},s,{bs,cp:powerOf(bs)});}
/* ----- 화면 ----- */
const rlImg=id=>'i/relic/'+id+'.png';
function rlIcon(id,own){const r=RL[id];if(!own)return '<span class="rlic unk"><img class="px" src="i/ui/relic_unknown.png" alt="" onerror="this.remove()"><b>?</b></span>';
 return '<span class="rlic"><img class="px" src="'+rlImg(id)+'" alt="" onerror="this.remove()"><b>'+esc(r.n.slice(0,2))+'</b></span>';}
function rlCell(id){const r=RL[id],own=!!rlAcc().o[id];return '<button class="rlc rg'+r.g+(own?' own':'')+'" data-tip="rl:'+id+'" data-rltip="'+id+'">'+rlIcon(id,own)+'<small>'+(own?esc(r.n):'???')+'</small></button>';}
function relicTip(id){const r=RL[id];if(!r)return{k:'hwansu',h:''};const own=!!rlAcc().o[id],col=['#d6d0c4','#f0cf6a','#9fe07a','#c9a6ff','#ffb36b','#7fdcff'][r.g];
 return{k:'relic rg'+r.g,h:'<div class="gt-h"><b style="color:'+col+'">'+(own?esc(r.n):'???')+'</b><small>'+RL_GN[r.g]+' 유물</small></div><div class="gt-b"><div class="gt-img">'+rlIcon(id,own)+'</div><div class="gt-i"><span>효과 <b>'+esc(rlEffTxt(r.e,r.v))+'</b></span><span>'+(own?'<b style="color:#9fe3b0">보유 · 효과 적용 중</b>':'아직 못 모았어요')+'</span><span class="muted">중복이면 유물 가루 '+RL_DUST[r.g]+'개</span></div></div>'};}
function rlSumHtml(){const s=rlSum(),L=[];const add=(k,f)=>{if(s[k])L.push(f(s[k]));};
 add('xp',v=>'수련 경험치 1시간당 +'+v+' (9단계 이하)');add('great',v=>'수련 대성공 +'+v+'%p');add('fail',v=>'수련 실패 -'+v+'%p');
 ['fire','water','wood','metal','earth','yy'].forEach(e=>add('ks_'+e,v=>RL_ELN[e]+' 기운 생산 +'+v+'%'));add('kdbl',v=>'기운 2배 확률 '+v+'%');add('vil',v=>'마을 생산·제작·변환 -'+v+'%');add('ecoin',v=>'심부름 1시간당 코인 +'+v);
 const at=['fire','water','wood','metal','earth','yy'].filter(e=>s['att_'+e]).map(e=>RL_ELN[e]+' '+s['att_'+e]);if(at.length)L.push('매일 출석 기운: '+at.join(' · '));
 ['boss','tower','dghp','dgspd','krhp','krcoin','krpeach','sjsc','gmatk','ue_v','ue_x','ue_n','rjjd'].forEach(k=>add(k,v=>rlEffTxt(k,v)));
 return L.length?'<ul class="rlsum">'+L.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>':'<p class="muted">아직 효과가 없어요. 유물을 모으면 여기에 합계가 보여요.</p>';}
function rlShopHtml(){const R=rlAcc(),own=Object.keys(R.o).filter(id=>RL[id]).length,w10=rlWk10(),c=acc.coins||0;
 const it=(img,t,sub,price,btn,fb)=>'<div class="item"><img class="px" src="'+img+'" alt="" onerror="this.onerror=null;this.src=\''+(fb||'i/ui/nav_relic.png')+'\'"><div class="t"><b>'+t+'</b><small>'+sub+'</small><small>'+price+'</small></div><div style="display:flex;flex-direction:column;gap:4px">'+btn+'</div></div>';
 return '<div class="catbody rlbody"><div class="card catcard rlshop"><h2>유물 뽑기</h2><div class="rlsub">모은 유물 <b>'+own+' / '+RL_DEF.length+'</b> · 가진 유물 효과는 전부 상시 적용돼요 <button class="btn soft sm" data-rldex="1">유물 도감 보기</button></div>'+
  '<div class="items">'+it('i/ui/relic_box_1.png','유물 뽑기','무작위 유물 1개 · 중복이면 유물 가루',RL_PRICE+'환수코인 · 보유 '+fmt(c),'<button class="btn sm" data-rlpull="1" '+(c<RL_PRICE?'disabled':'')+'>1회</button>')+
  it('i/ui/relic_box_10.png','유물 10회 뽑기','주 1회 · 일요일 오전 6시에 다시 열려요',fmt(RL_P10)+'환수코인 (10% 할인)','<button class="btn sm" data-rlpull="10" '+(w10||c<RL_P10?'disabled':'')+'>'+(w10?'완료':'10회')+'</button>')+'</div>'+
  '<h2 class="rlh2">유물 가루 뽑기 <span class="rldi"><img class="px" src="i/relic_dust.png" alt="" onerror="this.remove()"><b>✦</b></span><small>가진 가루 <b>'+fmt(R.d)+'</b></small></h2>'+
  '<div class="items">'+[3,4,5].map(g=>it('i/ui/relic_box_'+g+'.png',RL_GN[g]+' 유물 뽑기',RL_GN[g]+' '+RL_BYG[g].length+'종 중 1개 · 중복이면 가루 '+RL_DUST[g],'유물 가루 '+fmt(RL_DRAW[g]),'<button class="btn sm" data-rldust="'+g+'" '+(R.d<RL_DRAW[g]?'disabled':'')+'>뽑기</button>','i/ui/relic_frame_'+g+'.png')).join('')+'</div>'+
  '<details class="rlinfo"><summary>확률 · 유물 가루 안내</summary><p>일반 49.9% · 고급 30% · 희귀 14% · 영웅 5% · 전설 1% · 신화 0.1%<br>중복 유물 → 유물 가루: 일반 1 · 고급 2 · 희귀 5 · 영웅 20 · 전설 100 · 신화 500<br>선계유람에서도 가끔 영웅 이하 유물이 나와요.</p></details></div></div>';}
function vRelic(){const R=rlAcc(),own=Object.keys(R.o).filter(id=>RL[id]).length;
 let h='<div class="catbody rlbody"><div class="card catcard rlhead"><div class="rlcnt"><b>'+own+' / '+RL_DEF.length+'</b><div class="stat" style="flex:1;margin:0"><div class="tr"><i style="width:'+own/RL_DEF.length*100+'%;background:linear-gradient(90deg,#7fdcff,#ffd36e)"></i></div></div></div>'+
  '<div class="rldust"><span class="rldi"><img class="px" src="i/relic_dust.png" alt="" onerror="this.remove()"><b>✦</b></span><span>유물 가루 <b>'+fmt(R.d)+'</b></span><button class="btn teal sm" data-rlshop="1">상점에서 유물 뽑기</button></div>'+
  '<details class="rlinfo"><summary>지금 받는 효과 합계</summary>'+rlSumHtml()+'</details></div></div>';
 [5,4,3,2,1,0].forEach(g=>{const L=RL_BYG[g],n=L.filter(id=>R.o[id]).length;h+='<div class="rlg"><div class="rlgh rgt'+g+'"><b>'+RL_GN[g]+'</b><small>'+n+' / '+L.length+'</small></div><div class="rlgrid">'+L.map(rlCell).join('')+'</div></div>';});
 return h;}
function rlResult(res,title){const L=document.getElementById('layer');const best=Math.max(...res.map(x=>RL[x.id].g));
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal rlres rgm'+best+'" role="dialog" aria-label="유물 뽑기 결과"><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(title)+'</b><div class="rlresg">'+
  res.map(x=>{const r=RL[x.id];return '<div class="rlri rg'+r.g+(x.nw?' nw':'')+'">'+rlIcon(x.id,1)+'<small>'+esc(r.n)+'</small><i>'+(x.nw?'NEW!':'가루 +'+x.dup)+'</i></div>';}).join('')+'</div><p class="muted" style="margin:6px 0">유물 가루 '+fmt(rlAcc().d)+'개</p><button class="btn teal" data-close="1">확인</button></div></div>';
 SFX.play(best>=4?'fanfare':best>=3?'egg':'coins');}
function rlPull(n){if(!rlOn())return;const R=rlAcc(),ten=n===10,pr=ten?RL_P10:RL_PRICE;if(ten&&rlWk10())return toast('10회 뽑기는 이번 주에 이미 했어요.');if((acc.coins||0)<pr)return toast('환수코인이 부족해요 ('+fmt(pr)+'환수코인).');
 acc.coins-=pr;if(ten)R.w=weekKey(now());const res=[];for(let i=0;i<n;i++)res.push(rlGain(rlPickIn(rlPickG())));R.n=(R.n||0)+n;commit();rlResult(res,ten?'유물 10회 뽑기':'유물 뽑기');}
function rlDustDraw(g){if(!rlOn())return;const R=rlAcc(),c=RL_DRAW[g];if(!c)return;if(R.d<c)return toast('유물 가루가 부족해요 ('+fmt(c)+'개).');
 confirmBox(RL_GN[g]+' 유물 뽑기','유물 가루 '+fmt(c)+'개로 '+RL_GN[g]+' 유물 하나를 뽑을까요?\n이미 가진 유물이 나오면 가루 '+RL_DUST[g]+'개로 돌아와요.',()=>{if(R.d<c)return;R.d-=c;const x=rlGain(rlPickIn(g));commit();rlResult([x],RL_GN[g]+' 유물 뽑기');});}
function rlClick(ds){if(ds.rlshop){S.shop='relic';view='shop';render();return true;}if(ds.rldex){S.dex='relic';view='dex';render();return true;}if(ds.rlpull){rlPull(+ds.rlpull);return true;}if(ds.rldust){rlDustDraw(+ds.rldust);return true;}return false;}
if(/[?&](test|mock)/.test(location.search))window.__RL={RL,RL_DEF,RL_BYG,rlSum:()=>(RLC=null,rlSum()),relicV,rlGain,rlPull,rlDustDraw,rlTourRoll,relicAtt,relicDbl,rlSnap,rlAcc,reset:()=>{RLC=null;}};
/* UI 틀 그림이 올라와 있으면 그림 틀로 바꿔요 (없으면 색 테두리) */
(()=>{if(typeof document==='undefined')return;const t=(src,c)=>{const im=new Image();im.onload=()=>document.documentElement.classList.add(c);im.src=src;};t('i/ui/relic_frame_0.png','rl-fr');t('i/ui/relic_tooltip.png','rl-tt');})();
