/* ================= 선계 마을 (아이소메트릭 24×24) ================= */
// 48×48칸 · 한 칸 32×16 (아이소메트릭)
const VG=48,VX0=1024,VY0=362,VMW=2048,VMH=1536,CW=32,CH=16;
// 건물: 이름 · 그림 · 배치 특성 · 생산 · 업그레이드 기운 · 해금 중심부 단계
const BLD={
 center:{n:'중심부',img:'center',tr:'do',size:5,d:'마을의 중심. 단계를 올리면 새 건물이 열리고, 다른 건물은 중심부 단계까지만 올릴 수 있어요. 배치한 환수는 대전 대표 환수가 되고, 같은 특성 건물들의 생산 시간을 줄여 줘요.'},
 fire:{n:'불의 기운',img:'fire',tr:'do',make:'ki_fire',ki:['fire','wood','metal'],un:1},
 water:{n:'물의 기운',img:'water',tr:'jeong',make:'ki_water',ki:['water','metal','wood'],un:1},
 wood:{n:'나무의 기운',img:'wood',tr:'do',make:'ki_wood',ki:['wood','water','earth'],un:1},
 metal:{n:'쇠의 기운',img:'metal',tr:'gong',make:'ki_metal',ki:['metal','earth','fire'],un:1},
 earth:{n:'땅의 기운',img:'earth',tr:'yeong',make:'ki_earth',ki:['earth','fire','metal'],un:1},
 food:{n:'환수 음식',img:'food',tr:'gong',make:'food',ki:['fire','wood','earth'],un:1},
 drink:{n:'마실 물',img:'drink',tr:'jeong',make:'dew',ki:['water','wood'],un:1},
 soap:{n:'비누',img:'soap',tr:'gong',make:'soap',ki:['water','earth','wood'],un:1},
 yinyang:{n:'음양의 기운',img:'yinyang',tr:'yeong',make:'ki_yy',ki:['yy','fire','water'],un:2},
 craft:{n:'제작소',img:'craft',tr:'gong',make:'craft',ki:['metal','fire','earth'],un:2},
 market:{n:'환수코인 장터',img:'market',tr:'seup',make:'coins',ki:['metal','earth'],un:3},
 exp:{n:'수상한 기운',img:'exp',tr:'seup',make:'sus',ki:['water','wood','earth'],un:4},
 conv:{n:'변환소',img:'conv',tr:'jeong',ki:['water','earth','metal'],un:2,d:'남는 비누·설화의 이슬을 오행 기운으로 바꿔요.'},
 wish:{n:'소원을 비는 탑',img:'wish',tr:'yeong',ki:['yy','earth','metal'],un:5,d:'하루에 한 번 소원을 빌면 무작위 보상을 받아요.'}};
const BLD_ORDER=['fire','water','wood','metal','earth','food','drink','soap','yinyang','craft','market','conv','exp','wish'];
const CRAFT_MAX_BY_C=[0,0,1,2,3,5];
// 변환소: 비누·설화의 이슬 → 오행 기운 (단계별 필요 개수 · 기운 1개당 시간 · 한 번에 최대) · 음양은 4단계부터, 2배
const CONV={need:[4,4,3,3,2],min:[6,5,4,3,2],max:[10,15,20,30,40],yyLv:4,yyK:2};
const isJobB=b=>b&&(b.k==='craft'||b.k==='conv'||b.k==='altar');
function convNeed(b,t){const n=CONV.need[Math.max(0,b.lv-1)];return t==='yy'?n*CONV.yyK:n;}
function convHave(src){return src==='soap'?(acc.inv.soap||0):src==='dew'?(acc.inv.dew||0):(acc.inv.soap||0)+(acc.inv.dew||0);}
/* 제작소 제작 시간: 배치 환수 속도 · 방울 장신구 · 중심부(공력) · 생산 단축 모두 적용 (예전엔 배치 환수가 안 들어갔어요) */
function petScore(b,p){const gr=isBd(p.no)?4:isGuest(p.no)?0:grTier(GRADE_N[p.no]||0),st=isGFinal(p.no)?9:p.st;return PET_GB[gr]+st*(TRAIT[p.no]===BLD[b.k].tr?PET_ST_MATCH:2);}
/* v272 밸런스: 특성 일치 단계당 5→4, 속도 합계 상한 100→80% (12단계 1마리로는 상한에 못 닿게) */
const PET_ST_MATCH=4,PET_SP_CAP=80;
function craftMin(b,r){const B=bBonus(b),cc=centerCut(b.k);return r.min*(b.lv>=5?.8:1)/(1+B.sp/100)*(1-B.bell/100)*(1-cc/100)*(1-prodCut())*(1-girinCut())*(1-relicV('vil')/100);}
function convMs(b,n){const B=bBonus(b),cc=centerCut(b.k);return n*CONV.min[Math.max(0,b.lv-1)]*MIN/(1+B.sp/100)*(1-B.bell/100)*(1-cc/100)*(1-prodCut())*(1-girinCut())*(1-relicV('vil')/100);}
function convMaxN(b,t,src){return Math.max(0,Math.min(CONV.max[Math.max(0,b.lv-1)],Math.floor(convHave(src)/convNeed(b,t))));}
function convTake(src,need){let a=acc.inv.soap||0,d=acc.inv.dew||0,ts=0,td=0;if(src==='soap')ts=need;else if(src==='dew')td=need;else{while(ts+td<need){if(a-ts>=d-td)ts++;else td++;}}acc.inv.soap=a-ts;acc.inv.dew=d-td;return{ts,td};}
const B_COIN=[0,30,50,150,500,1200],C_COIN=[0,0,100,300,1000,2400],B_KI=[0,0,30,80,200,500],C_KI=[0,0,5,50,150,400];
const B_TIME=[0,20*MIN,1*H,4*H,12*H,36*H],C_TIME=[0,0,6*H,24*H,72*H,168*H];
const PRD={ki:{iv:[36,30,24,18,12],cap:[8,12,16,24,36]},life:{iv:[40,35,30,25,20],cap:[6,8,12,16,24]},sus:{iv:[720,660,600,570,540],cap:[2,2,3,3,4]},wish:{iv:[720,600,480,360,240],cap:[1,2,2,3,3]}};
const MARKET_DAY=[20,35,50,70,90];/* 하루 최대 코인(단계별). 배치 환수·방울 등 속도 보너스로 늘지 않게 bProd에서 따로 처리 */
const B_SLOTS=[1,1,2,2,3];
const bSlots=b=>b.k==='center'?1:BLD[b.k].fix?(BLD[b.k].st?1:(BLD[b.k].ps||0)):b.k==='wish'?0:Math.min(2,B_SLOTS[Math.max(0,b.lv-1)]||1);
const PET_GB=[0,5,10,15,20],PET_EXTRA=[0,3,6,9,12];
// 제작소 레시피 (제작소 단계로 해금 · 5단계는 제작 시간 -20%)
// 중심부 배치 환수(대표 환수): 같은 배치 특성 건물의 생산 시간 감소 · 등급별 환수 1% · 영물 3% · 영수 5% · 성수 7% · 신수 10% (스타즈렐름 5%)
const CENTER_CUT=[1,3,5,7,10];
function centerPet(){const c=acc.vil&&acc.vil.b.find(b=>b.u==='center'),id=c&&c.pets&&c.pets[0];return id==null?null:vilPets().find(q=>q.born===id)||null;}
function centerCut(k){const p=centerPet();if(!p||!BLD[k]||TRAIT[p.no]!==BLD[k].tr||k==='center')return 0;return isBd(p.no)?CENTER_CUT[4]:isGuest(p.no)?5:CENTER_CUT[grTier(GRADE_N[p.no]||0)];}
// 꾸미기: 길·바닥 타일(1칸)과 소품(2×2)
const TILES=[{n:'풀밭',p:2,s:2},{n:'꽃밭',p:3,s:2},{n:'돌길',p:0,free:1,s:2},{n:'등불 돌길',p:5,s:2},{n:'네거리',p:3,s:2},{n:'연못',p:5,s:5},{n:'구름 바닥',p:5,s:3},{n:'벚꽃 바닥',p:5,s:2}];
const PROPS=[{n:'석등',p:30},{n:'소나무',p:40},{n:'벚나무',p:60},{n:'정자 의자',p:25},{n:'꽃 덤불',p:15},{n:'구름 다리',p:80},{n:'현판 기둥',p:50},{n:'이끼 바위',p:20},
 {n:'불의 기운 화로',p:150,img:'kd_fire',el:'fire'},{n:'물의 기운 샘',p:150,img:'kd_water',el:'water'},{n:'나무의 기운 신목',p:150,img:'kd_wood',el:'wood'},{n:'땅의 기운 돌탑',p:150,img:'kd_earth',el:'earth'},{n:'쇠의 기운 종',p:150,img:'kd_metal',el:'metal'},{n:'음양의 기운 석판',p:150,img:'kd_yy',el:'yy'},
 {n:'은행나무',p:120,img:'tp/earth_1',skin:'earth'},{n:'황토 가마',p:100,img:'tp/earth_2',skin:'earth'},{n:'옹기 장독대',p:80,img:'tp/earth_3',skin:'earth'},{n:'돌탑',p:50,img:'tp/earth_4',skin:'earth'},{n:'호박 원석 바위',p:90,img:'tp/earth_5',skin:'earth'},{n:'곡식 볏단',p:60,img:'tp/earth_6',skin:'earth'},
 {n:'백은 자작나무',p:120,img:'tp/metal_1',skin:'metal'},{n:'청동 범종각',p:100,img:'tp/metal_2',skin:'metal'},{n:'대장간 모루',p:80,img:'tp/metal_3',skin:'metal'},{n:'무쇠 가마솥',p:50,img:'tp/metal_4',skin:'metal'},{n:'은 원석 바위',p:90,img:'tp/metal_5',skin:'metal'},{n:'무기 거치대',p:60,img:'tp/metal_6',skin:'metal'}];
// 기운 장식: 마을(섬 포함)에 배치하면 그 기운 건물 생산 속도 +5% · 종류마다 1개만 가질 수 있음
const KD_BOOST=5;
const kdIdx=el=>PROPS.findIndex(t=>t.el===el);
const kdPlaced=el=>{const i=kdIdx(el);return i>=0&&!!(acc.vil&&acc.vil.o||[]).some(o=>o.k==='deco:'+i);};
const kdOwned=k=>((acc.vil&&acc.vil.store||{})[k]||0)+((acc.vil&&acc.vil.o)||[]).filter(o=>o.k===k).length;
const SKINS={base:{n:'기본 선계 마을',bg:'v/bg.webp'},xm:{n:'동지 설화 마을',bg:'v/xm_bg.webp',tile:'xtile',deco:'xdeco',icon:'v/xm_icon.png'},
 earth:{n:'황토 선계 마을',isl:'earth_main_',path:'earth',cl:'earth',wx:'leaf',sky:'linear-gradient(180deg,#f2b96a 0%,#f6d39a 45%,#fbe6c2 75%,#fdf1dc 100%)',icon:'v/isl/t_earth.webp',shop:{c:50,ki:{earth:50},to:'2026-12-06'}},
 metal:{n:'백은 선계 마을',isl:'metal_main_',path:'metal',cl:'metal',wx:'spark',sky:'linear-gradient(180deg,#9fb3c8 0%,#c9d6e3 45%,#e6edf4 75%,#f5f8fb 100%)',icon:'v/isl/t_metal.webp',shop:{c:50,ki:{metal:50},from:'2026-12-06'}}};
/* 마을 스킨 판매 기간: shop.from(포함)~shop.to(미포함) · 주간 기준(일요일 오전 6시) */
function skinSale(s){if(!s||!s.shop)return false;const wk=weekKey(now());return (!s.shop.from||wk>=s.shop.from)&&(!s.shop.to||wk<s.shop.to);}
const VS={z:null};

function vilInit(){if(!acc.vil||!acc.vil.b){acc.vil={g:2,b:[{u:'center',k:'center',lv:1,x:20,y:17,pets:[]}],o:[],pets:[],store:{},cap:VIL_CAP0,exp:0,skin:'base',skins:['base']};
  [27,29,31,33,35,37].forEach(y=>acc.vil.o.push({u:uid36('o'),k:'tile:2',x:22,y}));}
 if(acc.vil.g!==2){const v=acc.vil;v.b.forEach(b=>{b.x*=2;b.y*=2;});v.o.forEach(o=>{o.x*=2;o.y*=2;});(v.pets||[]).forEach(p=>{p.vx=(p.vx||0)*2;p.vy=(p.vy||0)*2;});v.g=2;}
 const v=acc.vil;v.o=v.o||[];v.pets=v.pets||[];
 (v.b||[]).forEach(b=>{if(b.k!=='center'&&(b.pets||[]).length>2){b.pets.slice(2).forEach(id=>{const p=(v.pets||[]).find(q=>q.born===id);if(p)p.vb=null;});b.pets=b.pets.slice(0,2);}});v.store=v.store||{};v.cap=v.cap||VIL_CAP0;v.skins=v.skins||['base'];v.skin=v.skin||'base';
 if((v.isls||[]).includes('earth')){v.isls=v.isls.filter(x=>x!=='earth');if(!v.skins.includes('earth'))v.skins.push('earth');v.o=v.o.filter(o=>{if(o.i!=='earth')return true;const m=String(o.k).match(/^tp:earth:(\d)$/);if(m){const n=PROPS.findIndex(t=>t.img==='tp/earth_'+m[1]);if(n>=0)v.store['deco:'+n]=(v.store['deco:'+n]||0)+1;}return false;});(v.pets||[]).forEach(p=>{if(p.isl==='earth')delete p.isl;});if(VS.isl==='earth')VS.isl='main';}v.b.forEach(b=>{b.pets=(b.pets||[]).filter(x=>v.pets.some(p=>p.born===x));});return v;}
const vilCap=()=>(acc.vil&&acc.vil.cap)||VIL_CAP0;
const bOf=u=>acc.vil.b.find(b=>b.u===u);
const centerLv=()=>(bOf('center')||{lv:1}).lv;
// 건물 자리(단계별): 1·2단계 3×3 · 3·4단계 4×4 · 5단계 5×5 (중심부도 같음) · 제작소는 1~4단계 3×3, 5단계 5×5 · 앞줄 2칸은 배치 환수 자리
const B_FRONT=2,B_SZ=[3,3,4,4,5],CRAFT_SZ=[3,3,3,3,5];
function bSize(k,lv){if(BLD[k]&&BLD[k].fix){const f=BLD[k].fix;return{w:f,d:f,h:f+B_FRONT};}const L=Math.max(1,Math.min(k==='center'?6:5,lv||1)),s=(k==='craft'?CRAFT_SZ:B_SZ)[L-1];return{w:s,d:s,h:s+B_FRONT};}
const tileSz=o=>(TILES[+String(o.k).slice(5)]||{s:2}).s||2;
// 환수 크기: 1~3단계 2칸 · 4~8단계 3칸 · 9단계 이상·스타즈렐름 완전체 4칸
function petSz(p){const st=isGFinal(p.no)?9:p.st;return st>=9?4:st>=4?3:2;}
function fpOf(o){if(o.k&&BLD[o.k]){const s=bSize(o.k,Math.max(o.lv||1,o.bt?o.bt.to:0));return{x:o.x,y:o.y,w:s.w,h:s.h};}if(String(o.k).startsWith('deco:')||String(o.k).startsWith('tp:'))return{x:o.x,y:o.y,w:2,h:2};const t=tileSz(o);return{x:o.x,y:o.y,w:t,h:t};}
const isTile=o=>String(o.k).startsWith('tile:');
const overlap=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
function bCost(k,to,nth){if(BLD[k].cost)return JSON.parse(JSON.stringify(BLD[k].cost));if(k==='center'){const r={c:C_COIN[to],ki:{}};EL.forEach(e=>{r.ki[e]=C_KI[to];});if(to>=3)r.ki.yy=C_KI[to];return r;}
 if(to===1){if(k==='craft'&&nth===4)return{c:3000,ki:{metal:50,fire:50}};if(k==='craft'&&nth===5)return{c:6000,ki:{metal:100,fire:100}};return{c:B_COIN[1],ki:{}};}
 const r={c:B_COIN[to],ki:{}};BLD[k].ki.forEach(e=>{r.ki[e]=B_KI[to];});return r;}
function bTime(k,to){return BLD[k].bt||(k==='center'?C_TIME[to]:B_TIME[to]);}
function costTxt(c){return [c.c?'환수코인 '+fmt(c.c):''].concat(Object.entries(c.it||{}).map(([k,n])=>ITEMS[k].n+' '+n),Object.entries(c.ki).map(([e,n])=>ITEMS[KI[e]].n.replace('의 기운','')+' '+n)).filter(Boolean).join(' · ');}
function costLack(c){const l=[];if(acc.coins<c.c)l.push('환수코인');Object.entries(c.it||{}).forEach(([k,n])=>{if((acc.inv[k]||0)<n)l.push(ITEMS[k].n);});Object.entries(c.ki).forEach(([e,n])=>{if((acc.inv[KI[e]]||0)<n)l.push(ITEMS[KI[e]].n);});return l;}
function payCost(c){acc.coins-=c.c;Object.entries(c.it||{}).forEach(([k,n])=>{acc.inv[k]-=n;});Object.entries(c.ki).forEach(([e,n])=>{acc.inv[KI[e]]-=n;});}
const building=()=>acc.vil.b.find(b=>b.bt);
function craftCount(){return acc.vil.b.filter(b=>b.k==='craft').length;}
function canBuild(k){const c=centerLv();if(k==='craft')return craftCount()<CRAFT_MAX_BY_C[c];return c>=BLD[k].un&&!acc.vil.b.some(b=>b.k===k);}
/* ----- 생산 ----- */
function pgBar(s,e,cls,top){const p=Math.max(0,Math.min(100,(now()-s)/Math.max(1,e-s)*100));return '<div class="pgb '+(cls||'')+'" data-pgs="'+s+'" data-pge="'+e+'"'+(top!=null?' style="top:'+top+'px"':'')+'><i style="width:'+p.toFixed(1)+'%"></i><b>'+fmtDur(e-now())+'</b></div>';}
setInterval(()=>{document.querySelectorAll('.pgb[data-pge]').forEach(el=>{const s=+el.dataset.pgs,e=+el.dataset.pge,p=Math.max(0,Math.min(100,(now()-s)/Math.max(1,e-s)*100));el.firstChild.style.width=p.toFixed(1)+'%';el.lastChild.textContent=e-now()>0?fmtDur(e-now()):'완료!';});},1000);
function bPetsOf(b){return (b.pets||[]).map(id=>vilPets().find(p=>p.born===id)).filter(Boolean);}
/* 배치 환수 효율: 효과가 큰 환수가 첫째(100%) · 둘째는 50% · 건물마다 최대 2마리 · 속도 합계 최대 +80% */
function bBonus(b){let ex=0,bell=0;const S2=bPetsOf(b).slice(0,2).map(p=>{ex=Math.max(ex,PET_EXTRA[isBd(p.no)?4:isGuest(p.no)?0:grTier(GRADE_N[p.no]||0)]);bell=Math.max(bell,gearSum(p).bell.prod);return petScore(b,p);}).sort((x,y)=>y-x);return{sp:Math.min(PET_SP_CAP,Math.round((S2[0]||0)+(S2[1]||0)*.5)),ex,bell};}
function bProd(b){const k=BLD[b.k].make,L=b.lv-1;if(!k||k==='craft'||b.lv<1)return null;
 let iv,cap;if(k==='coins'){iv=1440/MARKET_DAY[L];cap=MARKET_DAY[L];}else if(k.startsWith('ki_')){iv=PRD.ki.iv[L];cap=PRD.ki.cap[L];}else if(k==='coins'){return{ms:iv*MIN,gc:0,cap,ex:0,sp:0,bell:0,cc:0,capped:0,kd:0,mk:1};}
 if(k==='sus'){iv=PRD.sus.iv[L];cap=PRD.sus.cap[L];}else if(k==='wish_note'){iv=PRD.wish.iv[L];cap=PRD.wish.cap[L];}else{iv=PRD.life.iv[L];cap=PRD.life.cap[L];}
 const B=bBonus(b),cc=centerCut(b.k),kd=k.startsWith('ki_')&&kdPlaced(k.slice(3))?KD_BOOST:0;let ms0=iv*MIN/(1+(B.sp+kd)/100)*(1-B.bell/100)*(1-cc/100),ex=B.ex/100,capped=0;
 // 환수코인 장터: 배치 환수·방울·중심부 효과를 모두 합쳐도 기본 생산의 1.5배까지 (운영자 이벤트는 따로 적용)
 if(k==='coins'){const mn=iv*MIN/MARKET_MAXK;if(ms0<mn){ms0=mn;capped=1;}ex=0;}
 if(k!=='coins'){const ks=k.startsWith('ki_')?relicV('ks_'+k.slice(3)):0;ms0=ms0/(1+ks/100)*(1-relicV('vil')/100);}
 /* 수상한 기운: 대(레벨 +1)가 나와서 따로 느리게. 1단계 12시간 → 5단계 9시간, 습 특성 환수 단계만큼 최대 -1/3 (12단계면 5단계 6시간). 다른 단축은 안 받아요 */
 if(k==='sus'){const st=Math.max(0,...bPetsOf(b).filter(p=>TRAIT[p.no]===BLD[b.k].tr).map(p=>Math.min(12,p.st||0)));const cut=st/12/3;return{ms:iv*MIN*(1-cut),gc:0,cap,ex:0,sp:0,bell:0,cc:0,capped:0,kd:0,sus:Math.round(cut*100)};}
 return{ms:ms0*(1-prodCut())*(1-girinCut()),gc:girinCut(),cap,ex,sp:B.sp,bell:B.bell,cc,capped,kd};}
const MARKET_MAXK=1.5;
function bRoll(b){const k=BLD[b.k].make,L=b.lv;if(k==='food'){const w=[8,5,3,2,1].slice(0,L),t=w.reduce((a,c)=>a+c,0);let r=rnd()*t;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return 'food_'+(i+1);}return 'food_1';}
 if(k==='sus'){const r=rnd();if(L>=5&&r<.1)return 'sus_l';if(L>=3&&r<(L>=5?.4:L>=4?.3:.2))return 'sus_m';return 'sus_s';}return k;}
const stCount=b=>Object.values(b.st||{}).reduce((a,c)=>a+c,0);
function bTick(b,t){if(b.bt){if(t>=b.bt.e){b.lv=b.bt.to;b.bt=null;b.pt=t;SFX.play('fanfare');toast(BLD[b.k].n+' '+(b.lv===1?'건설':b.lv+'단계')+' 완료!');return true;}return false;}
 if(isJobB(b)){if(b.job&&!b.job.done&&t>=b.job.e){b.job.done=1;return true;}return false;}
 const R=bProd(b);if(!R)return false;if(!b.pt){b.pt=t;return false;}b.st=b.st||{};let el=t-b.pt,n=stCount(b),ch=false;
 while(el>=R.ms&&n<R.cap){el-=R.ms;const it=bRoll(b);b.st[it]=(b.st[it]||0)+1;n++;ch=true;if(n<R.cap&&rnd()<R.ex){const i2=bRoll(b);b.st[i2]=(b.st[i2]||0)+1;n++;}}
 b.pt=n>=R.cap?t:t-el;return ch;}
function vilTick(){if(!acc.vil)return false;let ch=false;const t=now();acc.vil.b.forEach(b=>{if(bTick(b,t))ch=true;});return ch;}
function bHarvest(b,quiet){const got=b.st||{},ks=Object.keys(got).filter(k=>got[k]>0);const col=quiet&&typeof quiet==='object'?quiet:null;if(isJobB(b)&&b.job&&b.job.done){const it=b.job.o||b.job.r,n=b.job.n||1;outGive(it,n);if(col)col[it]=(col[it]||0)+n;b.job=null;if(!quiet){SFX.play('coins');toast(outInfo(it).n+' ×'+n+' 완성품을 받았어요!');}return 1;}
 if(!ks.length)return 0;const parts=[];let ht=0,dbl=0;ks.forEach(k=>{const db=relicDbl(k,got[k]);if(db){got[k]+=db;dbl+=db;}else{const hb=haetaeBonus(k,got[k]);if(hb){got[k]+=hb;ht+=hb;}}if(col)col[k]=(col[k]||0)+got[k];if(k==='coins')acc.coins+=got[k];else acc.inv[k]=(acc.inv[k]||0)+got[k];parts.push((k==='coins'?'환수코인':ITEMS[k].n)+' +'+got[k]);});
 const R=bProd(b);if(R&&stCount(b)>=R.cap)b.pt=now();b.st={};if(ht&&col)col._ht=(col._ht||0)+ht;if(!quiet){SFX.play('coins');toast(parts.join(', ')+(dbl?' (유물: 기운 2배!)':'')+(ht?' (해태 조각상 보너스!)':''));}return parts.length;}
function harvestAll(){vilTick();let n=0;const col={};acc.vil.b.forEach(b=>{n+=bHarvest(b,col);});if(!n)return toast('수확할 게 없어요.');SFX.play('coins');commit();harvSum(col);}
function harvSum(col){const ks=Object.keys(col).sort((a,b)=>a==='coins'?-1:b==='coins'?1:0),tot=ks.reduce((a,k)=>a+col[k],0);
 const chip=k=>{const I=k==='coins'?{n:'환수코인',img:'i/ui/icon_coin.png'}:outInfo(k);return '<span class="bsi"><img class="px" src="'+I.img+'" alt=""><span>'+esc(I.n)+'</span><b>×'+fmt(col[k])+'</b></span>';};
 const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal harvsum" role="dialog" aria-label="수확 결과"><img class="px" src="i/ui/ui_collect.png" alt="" style="width:56px;height:56px"><b class="serif" style="font-size:22px">마을 전체 수확!</b><small style="color:#c9d8d5">'+ks.length+'종 · 모두 '+fmt(tot)+'개를 받았어요</small><div class="bagsum" style="margin:12px 0;max-height:46vh;overflow:auto">'+ks.map(chip).join('')+'</div><button class="btn teal" data-close="1">확인</button></div></div>';}
function bShortcut(b,k){const c=TCUT[k];if(!b.bt)return toast('진행 중인 건설이 없어요.');if(!take(k))return;const left=b.bt.e-now();if(left<=c*MIN){b.bt.e=now();vilTick();}else b.bt.e-=c*MIN;SFX.play('magic');toast('건설 시간이 '+durTxt(c)+' 줄었어요.');commit();bModal(b.u);}
function bUpgrade(u){const b=bOf(u);if(!b||b.bt)return;if(building())return toast('지금 다른 건물을 짓고 있어요. 건설은 한 번에 하나씩이에요.');if(b.lv>=bMax(b))return toast('최고 단계예요.');
 if(b.k==='center'&&b.lv+1===6&&mainStage()<C6_ISL)return toast('중심부 6단계는 마을 확장(섬) '+C6_ISL+'단계 이상에서 올릴 수 있어요.');
 if(b.k!=='center'&&b.lv+1>centerLv())return toast('중심부 단계까지만 올릴 수 있어요. 먼저 중심부를 '+(b.lv+1)+'단계로 올려 주세요.');
 {const t={u:b.u,k:b.k,lv:b.lv+1,x:b.x,y:b.y};if(!vValidB(t))return toast((b.lv+1)+'단계가 되면 건물이 넓어져요. 오른쪽·아래쪽 공간이 부족하니 배치 모드에서 건물을 옮기거나 주변을 비워 주세요.');}
 const c=bCost(b.k,b.lv+1),l=costLack(c);if(l.length)return toast(l.join(', ')+'이(가) 부족해요.');
 confirmBox(BLD[b.k].n+' '+(b.lv+1)+'단계','필요: '+costTxt(c)+'\n시간: '+durMs(bBuildMs(b.k,b.lv+1))+'\n건설 중에는 생산이 멈춰요.',()=>{if(costLack(c).length)return;bHarvest(b,true);payCost(c);b.bt={to:b.lv+1,s:now(),e:now()+bBuildMs(b.k,b.lv+1)};petsOff(b);SFX.play('build');toast('건설을 시작했어요!');commit();});}
function bBuildMs(k,to){return bTime(k,to);}
/* ----- 화면 좌표 ----- */
function skinOf(){return SKINS[(acc.vil&&acc.vil.skin)||'base']||SKINS.base;}
function tileSrc(n){const s=skinOf();return 'v/'+(s.tile||'tile')+'_'+n+'.webp';}
const XDECO_N=8;function decoSrc(n){if(PROPS[n]&&PROPS[n].img)return 'v/'+PROPS[n].img+'.webp';const s=skinOf(),d=s.deco&&!(s.deco==='xdeco'&&n>=XDECO_N)?s.deco:'deco';return 'v/'+d+'_'+n+'.webp';}
function bSrc(b){if(BLD[b.k].src)return BLD[b.k].src;const lv=Math.max(1,b.lv||1);return 'v/b_'+BLD[b.k].img+'_'+lv+'.webp';}
const B_BOX={"center_1":[320,48,272,301,120],"center_2":[320,30,289,301,79],"center_3":[384,29,355,361,60],"center_4":[448,45,403,421,45],"center_5":[512,23,489,481,51],"craft_1":[160,34,125,149,56],"craft_2":[160,32,127,149,43],"craft_3":[160,30,129,145,34],"craft_4":[160,24,136,146,20],"craft_5":[160,12,147,147,9],"drink_1":[256,38,217,241,89],"drink_2":[256,24,231,241,46],"drink_3":[320,26,294,301,32],"drink_4":[384,26,357,361,38],"drink_5":[448,31,416,421,45],"earth_1":[256,38,217,241,135],"earth_2":[256,24,231,241,71],"earth_3":[320,24,296,301,41],"earth_4":[384,25,359,361,38],"earth_5":[448,31,416,421,45],"exp_1":[256,38,217,241,52],"exp_2":[256,24,231,241,40],"exp_3":[320,29,290,301,32],"exp_4":[384,30,354,361,39],"exp_5":[448,34,413,421,45],"fire_1":[256,38,217,241,102],"fire_2":[256,26,229,241,26],"fire_3":[320,28,291,301,32],"fire_4":[384,48,336,361,38],"fire_5":[448,32,416,421,45],"food_1":[256,38,217,241,82],"food_2":[256,24,231,241,39],"food_3":[320,24,296,301,36],"food_4":[384,23,361,361,53],"food_5":[448,32,416,421,45],"market_1":[256,38,217,241,79],"market_2":[256,24,231,241,56],"market_3":[320,24,296,301,46],"market_4":[384,23,361,361,50],"market_5":[448,28,420,421,45],"metal_1":[256,38,217,241,114],"metal_2":[256,24,231,241,50],"metal_3":[320,24,295,301,32],"metal_4":[384,23,360,361,38],"metal_5":[448,33,414,421,45],"soap_1":[256,38,217,241,71],"soap_2":[256,24,231,241,31],"soap_3":[320,24,296,301,40],"soap_4":[384,27,356,361,38],"soap_5":[448,20,428,421,54],"water_1":[256,38,217,241,108],"water_2":[256,24,231,241,47],"water_3":[320,24,296,301,45],"water_4":[384,23,361,361,39],"water_5":[448,38,410,421,45],"wish_1":[256,38,217,241,91],"wish_2":[256,33,222,241,26],"wish_3":[320,49,270,301,32],"wish_4":[384,50,334,361,38],"wish_5":[448,43,405,421,45],"wood_1":[256,38,217,241,94],"wood_2":[256,24,230,241,46],"wood_3":[320,27,292,301,32],"wood_4":[384,23,360,361,38],"wood_5":[448,29,418,421,45],"yinyang_1":[256,38,217,241,78],"yinyang_2":[256,24,231,241,56],"yinyang_3":[320,24,296,301,73],"yinyang_4":[384,23,361,360,61],"yinyang_5":[448,45,402,420,45]};
const D_BOX={"deco_0":[192,14,178,184,10],"deco_1":[192,9,183,184,14],"deco_2":[192,9,183,184,17],"deco_3":[192,9,183,184,65],"deco_4":[192,9,183,184,34],"deco_5":[192,9,183,184,49],"deco_6":[192,22,169,184,10],"deco_7":[192,9,183,184,52],"deco_8":[192,20,172,184,10],"xdeco_0":[160,26,133,153,7],"xdeco_1":[160,20,140,153,7],"xdeco_2":[160,29,131,153,7],"xdeco_3":[160,7,153,152,7],"xdeco_4":[160,20,139,153,7],"xdeco_5":[160,7,153,147,13],"xdeco_6":[160,7,153,149,11],"xdeco_7":[160,24,136,153,7]};
const B_GROW=[1.05,1.1,1.16,1.22,1.3];
function objHtml(o,sel,bad){const f=fpOf(o);
 if(isTile(o))return tileFlat(o,sel,bad);
 const isB=!!BLD[o.k],d=isB?bSize(o.k,o.lv).d:f.h,C=cellXY(f.x+f.w/2,f.y+d/2),cw=fpW(f.x,f.y,f.w,d)/f.w;
 let src,key;if(isB){src=bSrc(o);key=BLD[o.k].img+'_'+Math.max(1,o.lv||1);}else if(isTP(o)){const I=tpInfo(o.k);src=I?I.img:'';key=I?I.key:'';}else{const n=+o.k.slice(5);key=decoSrc(n).slice(2,-5);src=decoSrc(n);}
 const bx_=SPR[key]||[64,86,32,70,20,64],sc=cw/32,W=bx_[0]*sc,H=bx_[1]*sc,L=C[0]-bx_[2]*sc,T=C[1]-bx_[3]*sc,TOP=bx_[4]*sc;
 const z=((VS.place?VS.place.sel:VS.sel)===o.u&&!isTile(o))?6000:100+(f.x+f.w+f.y+d)*5;
 let h='<div class="vo'+(isB?' vb':' vd')+(o.fl?' flip':'')+(sel?' sel':'')+(bad?' bad':'')+(isB&&o.lv<1?' ghost':'')+'" data-vo="'+o.u+'" style="left:'+L.toFixed(1)+'px;top:'+T.toFixed(1)+'px;width:'+W.toFixed(1)+'px;height:'+H.toFixed(1)+'px;z-index:'+z+'"><img class="px" src="'+src+'" alt="'+(isB?esc(BLD[o.k].n):'')+'" draggable="false">';
 if(isB&&!VS.place&&!VS.visiting){
  if(o.bt)h+='<div class="vbuild" style="top:'+Math.round(TOP-40)+'px"><img src="i/ui/ui_build.png" alt=""><b>'+fmtDur(o.bt.e-now())+'</b></div>';
  else if(o.k==='wish'&&wishReady())h+='<button class="vbub full" data-wishgo="1" style="top:'+Math.round(TOP-62)+'px"><img class="px" src="i/ui/icon_wish.png" alt=""><b>소원</b></button>';
  else{const n=stCount(o),R=bProd(o),done=isJobB(o)&&o.job;if(R&&o.pt&&n<R.cap)h+=pgBar(o.pt,o.pt+R.ms,'vpg',Math.round(TOP-14));else if(done&&!o.job.done)h+=pgBar(o.job.s||now(),o.job.e,'vpg',Math.round(TOP-14));if(n>0||done){const k=done?(o.job.o||o.job.r):Object.keys(o.st).sort((a,b2)=>o.st[b2]-o.st[a])[0],ic=k==='coins'?'i/ui/icon_coin.png':outInfo(k).img,full=done?o.job.done:R&&n>=R.cap;
   if(!done||o.job.done)h+='<button class="vbub'+(full?' full':'')+'" data-vharv="'+o.u+'" style="top:'+Math.round(TOP-62)+'px"><img class="px" src="'+ic+'" alt=""><b>'+(done?'완성':n)+'</b></button>';
}}
  if(o.k==='tour'&&o.lv>0&&!o.bt&&acc.vil&&acc.vil.tour&&acc.vil.tour.run&&!VS.visiting){const r=acc.vil.tour.run;if(now()>=r.e)h+='<button class="vbub full" data-tourgo="1" style="top:'+Math.round(TOP-62)+'px"><img class="px" src="i/ui/ui_collect.png" alt=""><b>귀환</b></button>';else h+=pgBar(r.s,r.e,'vpg',Math.round(TOP-14));}
  if(BLD[o.k].bub)h+=BLD[o.k].bub(o,TOP);h+='<span class="vbn">'+esc(BLD[o.k].n)+(o.lv>0&&!BLD[o.k].fix?' <i>'+o.lv+'</i>':'')+'</span>';}
 const selU=VS.place?VS.place.sel:VS.sel;
 if(!isTile(o)&&!VS.visiting&&selU===o.u){
  if(VS.place)h+='<div class="vfloat" style="top:'+Math.round((TOP||0)-30)+'px">'+(VS.place.ghost&&VS.place.ghost.u===o.u?'<button class="btn teal sm" data-vbuildgo="1">✔ 여기에 건설</button>':'<button class="btn teal sm" data-vdone="1">✔ 완료</button>')+'<button class="btn ghost sm" data-vcancel="1">✕ 취소</button></div>';
  else h+='<div class="vact" style="top:'+Math.round((TOP||0)-64)+'px"><button data-vact="move" title="이동"><img src="i/ui2/act_move.png" alt="" onerror="this.replaceWith(\'✥\')"><span>이동</span></button><button data-vact="flip" title="좌우 뒤집기"><img src="i/ui2/act_flip.png" alt="" onerror="this.replaceWith(\'⇋\')"><span>뒤집기</span></button>'+(isB?'<button data-vact="info" title="자세히"><img src="i/ui2/act_info.png" alt="" onerror="this.replaceWith(\'🔍\')"><span>자세히</span></button>':'<button data-vact="store" title="보관함에 넣기"><img src="i/ui2/act_store.png" alt="" onerror="this.replaceWith(\'📦\')"><span>보관함</span></button>')+'</div>';}
 return h+'</div>';}
function petPos(p){const z=petSz(p);if(p.vb){const b=bOf(p.vb);if(b){const s=bSize(b.k,b.lv),i=(b.pets||[]).indexOf(p.born),n=Math.max(1,(b.pets||[]).length),fx=b.x+(s.w/(n+1))*(i+1)-z/2;return[fx,b.y+s.d+B_FRONT/2-z/2,z];}}return[p.vx||0,p.vy||0,z];}
/* 마을 환수 방향: 그림 대부분이 왼쪽을 봐서, 오른쪽으로 갈 때 좌우 반전. 오른쪽을 보는 그림은 FACE_R에 번호 추가 */
const FACE_R=new Set([]);
function petFlip(p,dir){const r=FACE_R.has(p.no);return (dir>0)!==r?1:0;}
function petHtml(p,i,sel,bad){const [vx,vy,z]=petPos(p),C=cellXY(vx+z/2,vy+z/2),cx=C[0],by=cellXY(vx+z,vy+z)[1],cw=fpW(vx,vy,z,z)/z,W=Math.round(p.vb?Math.min(z*cw*.8,(()=>{const b=bOf(p.vb),n=Math.max(1,((b&&b.pets)||[]).length);return b?fpW(b.x,b.y,bSize(b.k,b.lv).w,bSize(b.k,b.lv).w)/n*1.15:z*cw;})()):z*cw*.95),roam=!p.vb;
 return '<div class="vpet'+(sel?' sel':'')+(bad?' bad':'')+(p.vb?' work':'')+(roam&&!VS.place?' roam':'')+(roam&&p.vf?' flip':'')+'" data-vpet="'+i+'" data-z="'+z+'" style="left:'+Math.round(cx-W/2)+'px;top:'+Math.round(by-W-4)+'px;width:'+W+'px;z-index:'+(100+Math.ceil(vx+vy+2*z)*5+3)+';animation-delay:-'+((i*0.41)%2).toFixed(2)+'s"><img class="px" src="'+img(p.no)+'" alt="" draggable="false" style="width:'+W+'px;height:'+W+'px"><span>'+esc(NAMES[p.no])+'</span></div>';}
const petHere=p=>(p.isl||'main')===curIsl();
function vilFreeCell(z){z=z||4;const occ=vOcc(null),pets=vilPets().filter(p=>!p.vb&&petHere(p)).map(p=>({x:p.vx,y:p.vy,w:petSz(p),h:petSz(p)}));for(let r=0;r<VG;r+=2)for(let y=Math.max(0,24-r);y<=Math.min(VG-z,24+r);y++)for(let x=Math.max(0,24-r);x<=Math.min(VG-z,24+r);x++){const f={x,y,w:z,h:z};const [lo,hi]=islBounds();if(x>=lo&&y>=lo&&x+z<=hi&&y+z<=hi&&!occ.some(o=>overlap(o,f))&&!pets.some(o=>overlap(o,f)))return[x,y];}return[0,0];}
function vOcc(skip){const L=[];if(curIsl()==='main')acc.vil.b.forEach(b=>{if(b.u!==skip)L.push(fpOf(b));});acc.vil.o.forEach(o=>{if(inIsl(o)&&!isTile(o)&&o.u!==skip)L.push(fpOf(o));});return L;}
function vValid(o){const f=fpOf(o),[lo,hi]=islBounds();if(f.x<lo||f.y<lo||f.x+f.w>hi||f.y+f.h>hi)return false;
 if(isTile(o))return !acc.vil.o.some(q=>q.u!==o.u&&inIsl(q)&&isTile(q)&&overlap(fpOf(q),f));
 if(vOcc(o.u).some(q=>overlap(q,f)))return false;
 if(curIsl()==='main'&&vilPets().some(p=>!p.vb&&petHere(p)&&overlap({x:p.vx,y:p.vy,w:petSz(p),h:petSz(p)},f)))return false;return true;}
function vPetValid(p){const z=petSz(p),f={x:p.vx,y:p.vy,w:z,h:z},[lo,hi]=islBounds();if(p.vx<lo||p.vy<lo||p.vx+z>hi||p.vy+z>hi)return false;if(curIsl()!=='main')return true;return !vOcc(null).some(q=>overlap(q,f))&&!vilPets().some(q=>q!==p&&!q.vb&&petHere(q)&&overlap({x:q.vx,y:q.vy,w:petSz(q),h:petSz(q)},f));}
/* ----- 마을 화면 ----- */
function vVillage(){const v=vilInit();vilTick();GEO=null;v.isls=v.isls||[];const k=curIsl(),main=k==='main',G=geo(),z=VS.z||1;const pl=VS.place;if(!pl)vBoundsFix();
 const os=v.o.filter(inIsl),ring=vRing(),objs=ring+os.filter(isTile).map(o=>objHtml(o,pl&&pl.sel===o.u,pl&&pl.sel===o.u&&!vValid(o))).join('')+os.filter(o=>!isTile(o)).concat(main?v.b:[]).map(o=>objHtml(o,pl&&pl.sel===o.u,pl&&pl.sel===o.u&&!vValid(o))).join('')+(pl&&pl.ghost?objHtml(pl.ghost,true,!vValid(pl.ghost)):'');
 const pets=vilPets().map((p,i)=>(main?(!p.isl||p.vb):(p.isl===k&&!p.vb))?petHtml(p,i,pl&&pl.sel==='p'+i,pl&&pl.sel==='p'+i&&!p.vb&&!vPetValid(p)):'').join('');
 if(VS.sel&&!bOf(VS.sel)&&!v.o.some(q=>q.u===VS.sel))VS.sel=null;
 const bld=building(),harv=v.b.some(b=>stCount(b)>0||(b.job&&b.job.done)),isls=['main'].concat(v.isls||[]);
 const tabs='<div class="isltabs">'+isls.map(x=>'<button class="'+(x===k?'on':'')+'" data-visl="'+x+'">'+(x==='main'?'🏯 선계 마을':THEMES[x].ic+' '+THEMES[x].n)+'</button>').join('')+(v.isls&&v.isls.length===THEME_KEYS.length?'':'<button class="add" data-shop="deco" data-view="shop">＋ 테마섬</button>')+'</div>';
 const bar=pl?'<div class="vtool place"><b>배치 모드</b><span class="muted">'+(pl.ghost?BLD[pl.ghost.k].n+'을(를) 놓을 곳으로 끌어 주세요':'건물·길·소품·환수를 끌어서 옮겨요')+'</span>'+
   (pl.ghost?'<button class="btn teal sm" data-vbuildgo="1">여기에 건설</button>':'<button class="btn soft sm" data-vstore="1">보관함</button>'+(pl.sel&&!String(pl.sel).startsWith('p')&&!bOf(pl.sel)?'<button class="btn soft sm" data-vput="1">보관함에 넣기</button><button class="btn soft sm" data-vdel="1">삭제</button>':''))+
   '<button class="btn sm" data-vdone="1">완료</button><button class="btn ghost sm" data-vcancel="1">취소</button></div>'
  :'<div class="vtool">'+tabs+'<span class="vstat">'+(main?'환수 '+vilCount()+'/'+vilCap()+' · 섬 '+mainStage()+'단계'+(bld?' · 건설 중: '+esc(BLD[bld.k].n)+' '+fmtDur(bld.bt.e-now()):''):'구경 온 환수 '+vilPets().filter(p=>p.isl===k).length+'마리')+'</span>'+
   (main?'<button class="btn sm" data-vharvall="1" '+(harv?'':'disabled')+'><img src="i/ui/ui_collect.png" alt="" class="vic"> 한 번에 수확</button><button class="btn teal sm" data-vbuildmenu="1"><img src="i/ui/ui_build.png" alt="" class="vic"> 건설</button>':'<button class="btn teal sm" data-vroam="1">환수 구경 보내기</button>')+
   '<button class="btn soft sm" data-vplace="1">배치 모드</button>'+(main?'<button class="btn soft sm" data-vskin="1">스킨</button>':'<button class="btn soft sm" data-vbgm="1">'+(acc.bgmOff?'🔇':'🔊')+'</button>')+(main?'<button class="btn soft sm" data-vshow="1">⭐ 대표 환수</button>':'')+'<button class="btn soft sm" data-vtitle="1"><img src="i/ui2/icon_title.png" alt="" class="vic"> 칭호</button>'+(main?'<button class="btn soft sm" data-vgb="1"><img src="i/ui2/icon_guestbook.png" alt="" class="vic"> 방명록</button>':'')+'<button class="btn soft sm" data-vzoom="-1" aria-label="축소">－</button><button class="btn soft sm" data-vzoom="1" aria-label="확대">＋</button></div>';
 return '<div class="vwrap isl-'+k+(pl?' placing':'')+'">'+bar+'<div class="vview" id="vview" style="background:'+skyBg()+'"><div class="vsize" style="width:'+VMW*z+'px;height:'+VMH*z+'px"><div class="vmap skin-'+(v.skin||'base')+'" id="vmap" style="transform:scale('+z+')">'+skyHtml()+islImgTag(G)+(pl?gridSvg()+vFootprints():'')+objs+pets+skyFront()+'</div></div></div><canvas id="vwx" class="vwx"'+wxAttr()+'></canvas></div>';}
function vZmin(){const el=document.getElementById('vview');if(!el)return .3;return Math.max(.3,el.clientWidth/VMW,el.clientHeight/VMH);}
function vCenter(){const e=document.getElementById('vview');if(!e)return;const g=geo(),cx=(g.q[1][0]+g.q[3][0])/2,cy=(g.q[0][1]+g.q[2][1])/2-60;e.scrollLeft=cx*VS.z-e.clientWidth/2;e.scrollTop=cy*VS.z-e.clientHeight/2;}
function vFit(){const el=document.getElementById('vview');if(!el)return;wxStart();islBgm();
 if(VS.z==null){VS.z=Math.max(vZmin(),el.clientWidth<700?.6:.9);render();setTimeout(vCenter,0);return;}
 if(VS.z<vZmin()-.001){VS.z=vZmin();render();}
 if(S._vEnter){S._vEnter=0;vCenter();}}
/* ----- 건물 창 ----- */
function bModal(u){const b=bOf(u);if(!b)return;if(BLD[b.k].fix)return b6Modal(u);const D=BLD[b.k],L=document.getElementById('layer'),R=bProd(b),B=bBonus(b),slots=bSlots(b),ps=bPetsOf(b);vilTick();
 let h='<div class="overlay" data-close="1"><div class="modal bmod" role="dialog" aria-label="'+esc(D.n)+'"><div class="bmh"><img class="px" src="'+bSrc(b)+'" alt=""><div><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(D.n)+'</b> <span class="chip">'+(b.lv>0?b.lv+'단계':'건설 중')+'</span><div class="muted" style="color:#c9d8d5">배치 특성: <b>'+TRAITN[D.tr]+'</b>'+(D.d?' · '+esc(D.d):'')+'</div></div></div>';
 if(b.bt)h+='<div class="bmrow"><img src="i/ui/ui_build.png" alt="" width="28"> <b>'+(b.bt.to===1?'건설':b.bt.to+'단계로 올리는')+' 중 · 남은 '+fmtDur(b.bt.e-now())+'</b></div><div class="bmrow">'+Object.keys(TCUT).filter(k=>acc.inv[k]>0).map(k=>'<button class="btn sm" data-bcut="'+b.u+':'+k+'"><img class="px" src="'+ITEMS[k].img+'" alt="" style="width:22px;height:22px;vertical-align:-6px"> '+durTxt(TCUT[k])+' 단축 ('+acc.inv[k]+')</button>').join('')+'</div>';
 if(R&&!b.bt){const per=R.ms/MIN;h+=(b.pt&&stCount(b)<R.cap?'<div class="bmpg"><small>다음 생산까지</small>'+pgBar(b.pt,b.pt+R.ms,'big')+'</div>':'<div class="bmpg"><small class="warn">보관함이 가득 찼어요 · 수확하면 다시 생산해요</small></div>');h+='<div class="bmrow"><span>생산 <b>'+(D.make==='coins'?'환수코인':D.make==='food'?'먹이 (1~'+b.lv+'단계 음식)':D.make==='sus'?'수상한 기운':ITEMS[D.make].n)+'</b> · '+(per>=60?(per/60).toFixed(1)+'시간':per.toFixed(1)+'분')+'마다 1개 · 보관 '+stCount(b)+'/'+R.cap+'</span>'+(stCount(b)?'<button class="btn sm" data-vharv="'+b.u+'">수확</button>':'')+'</div>'+(R.mk?'<div class="muted" style="color:#c9d8d5">장터 코인은 하루 '+R.cap+'개로 정해져 있어 배치 환수·장비로 빨라지지 않아요</div>':(R.sus!=null?'<div class="muted" style="color:#c9d8d5">습 특성 배치 환수 단계만큼 생산 시간 -'+R.sus+'% (12단계면 최대 -33%)</div>':(B.sp||B.bell||R.cc||R.kd?'<div class="muted" style="color:#c9d8d5">보너스: 배치 환수 생산 속도 +'+B.sp+'%'+(R.kd?' · 기운 장식 +'+R.kd+'%':'')+(B.bell?' · 방울 -'+B.bell+'%':'')+(B.ex&&D.make!=='coins'?' · 추가 생산 '+B.ex+'%':'')+(R.cc?' · 대표 환수 -'+R.cc+'%':'')+(R.gc?' · 기린 조각상 -5%':'')+'</div>':'')))+(D.make==='coins'?'<div class="muted" style="color:#c9d8d5">환수코인 장터는 보너스를 모두 합쳐도 기본 생산의 최대 '+MARKET_MAXK+'배까지 올라가요 · 추가 생산 없음'+(R.capped?' · <b style="color:#ffd36e">지금 최대치예요</b>':'')+'</div>':'');}
 if(b.k==='wish'&&b.lv>0&&!b.bt)h+='<div class="bmsec"><b>소원 빌기</b><span class="muted" style="color:#c9d8d5">하루 한 번 · 환수코인·기운·알·금패 중 무작위</span><button class="btn teal" data-wishgo="1" '+(wishReady()?'':'disabled')+'>'+(wishReady()?'소원 빌기':'오늘은 이미 빌었어요')+'</button></div>';
 if(b.k==='conv'&&b.lv>0&&!b.bt){h+='<div class="bmsec cvsec"><b>변환</b>';
  if(b.job){const o2=b.job.o;h+='<div class="bmrow"><img class="px" src="'+outInfo(o2).img+'" width="40" alt=""> <b>'+esc(outInfo(o2).n)+' ×'+(b.job.n||1)+'</b> '+(b.job.done?'<button class="btn sm" data-vharv="'+b.u+'">받기</button>':'· 남은 '+fmtDur(b.job.e-now()))+'</div>';}
  else{const L=b.lv-1,T=S.cvT||'fire',src=S.cvS||'mix',tOk=T!=='yy'||b.lv>=CONV.yyLv,t=tOk?T:'fire',need=convNeed(b,t),mx=convMaxN(b,t,src);
   h+='<div class="cvhave"><span><img class="px" src="i/soap.png" alt=""> 비누 <b>'+fmt(acc.inv.soap||0)+'</b></span><span><img class="px" src="i/dew.png" alt=""> 설화의 이슬 <b>'+fmt(acc.inv.dew||0)+'</b></span></div>';
   h+='<div class="cvlbl">재료</div><div class="tmode cvsrc">'+[['mix','섞어서'],['soap','비누만'],['dew','이슬만']].map(([k,n])=>'<button class="'+(src===k?'on':'')+'" data-cvs="'+k+':'+b.u+'">'+n+'</button>').join('')+'</div>';
   h+='<div class="cvlbl">바꿀 기운</div><div class="cvgrid">'+EL.concat(['yy']).map(e=>{const lk=e==='yy'&&b.lv<CONV.yyLv;return '<button class="cvk'+(t===e?' on':'')+(lk?' lock':'')+'" data-cvt="'+e+':'+b.u+'" '+(lk?'disabled':'')+'><img class="px" src="'+ITEMS[KI[e]].img+'" alt=""><small>'+ITEMS[KI[e]].n.replace('의 기운','')+'</small><i>'+(lk?CONV.yyLv+'단계':fmt(acc.inv[KI[e]]||0))+'</i></button>';}).join('')+'</div>';
   h+='<p class="muted cvinfo">'+ITEMS[KI[t]].n+' 1개 = 재료 <b>'+need+'개</b> · '+durTxt(convMs(b,1)/MIN)+' · 한 번에 최대 '+CONV.max[L]+'개'+(t==='yy'?' (음양은 재료 2배)':'')+'</p>';
   const opts=[1,5,10].filter(n=>n<CONV.max[L]);h+='<div class="cvgo">'+opts.map(n=>'<button class="btn sm" data-cvgo="'+b.u+':'+n+'" '+(mx<n?'disabled':'')+'>×'+n+'<small>재료 '+(n*need)+'</small></button>').join('')+'<button class="btn sm teal" data-cvgo="'+b.u+':'+mx+'" '+(mx<1?'disabled':'')+'>최대 ×'+mx+'<small>'+(mx?durTxt(convMs(b,mx)/MIN):'재료 부족')+'</small></button></div>';}
  h+='</div>';}
 if(b.k==='craft'&&b.lv>0&&!b.bt){const sp0=bBonus(b).sp;h+='<div class="bmsec"><b>제작</b>'+(sp0?' <small class="muted" style="color:#c9d8d5">배치 환수 제작 속도 +'+sp0+'%</small>':' <small class="muted" style="color:#c9d8d5">환수를 배치하면 제작이 빨라져요</small>');if(b.job){const o2=b.job.o||b.job.r;h+='<div class="bmrow"><img class="px" src="'+outInfo(o2).img+'" width="40" alt=""> <b>'+esc(outInfo(o2).n)+' ×'+(b.job.n||1)+'</b> '+(b.job.done?'<button class="btn sm" data-vharv="'+b.u+'">받기</button>':'· 남은 '+fmtDur(b.job.e-now()))+'</div>';}
  else{const tab=S.rcpTab||'item',E=Object.entries(RCP).filter(([k,r])=>outInfo(r.out).ok&&(String(r.out).startsWith('gear:')?'gear':'item')===tab).sort((x,y)=>(x[1].lv||1)-(y[1].lv||1));h+='<div class="tmode" style="margin:4px 0"><button class="'+(tab==='item'?'on':'')+'" data-rcptab="item:'+b.u+'">아이템</button><button class="'+(tab==='gear'?'on':'')+'" data-rcptab="gear:'+b.u+'">장비</button></div>';let lastLv=0;h+=E.map(([k,r])=>{let hd='';if((r.lv||1)!==lastLv){lastLv=r.lv||1;hd='<div class="rcphd">제작소 '+lastLv+'단계'+(tab==='gear'?' · '+GN[lastLv-1]+' 장비':'')+(b.lv<lastLv?' <small>(잠김)</small>':'')+'</div>';}const c={c:r.c||0,ki:r.ki||{}},l=costLack(c),lock=b.lv<(r.lv||1),min=craftMin(b,r);return hd+'<div class="rcp'+(lock?' lock':'')+'"><img class="px" src="'+outInfo(r.out).img+'" alt=""><div><b>'+esc(outInfo(r.out).n)+(r.n>1?' ×'+r.n:'')+(outInfo(r.out).ig?' <small style="color:#ffd36e">인게임</small>':'')+'</b><small>'+(costTxt(c)||'재료 없음')+' · '+durTxt(min)+(lock?' · 제작소 '+r.lv+'단계 필요':'')+'</small></div><button class="btn sm" data-craft="'+b.u+':'+k+'" '+(lock||l.length?'disabled':'')+'>제작</button></div>';}).map((x,i)=>x).join('');}
  h+='</div>';}
 if((b.lv>0||b.k==='center')&&bSlots(b)>0){h+='<div class="bmsec"><b>'+(b.k==='center'?'중심부 환수':'배치 환수 '+ps.length+'/'+slots)+'</b> <small class="muted" style="color:#c9d8d5">'+(b.k==='center'?'중심부에서 일하며 같은 특성 건물의 생산 시간을 줄여요 (등급별 1~10%) · 대전 대표는 대전 화면에서 따로 골라요'+(centerPet()?' · 지금 '+TRAITN[TRAIT[centerPet().no]]+' 건물 -'+(isGuest(centerPet().no)?5:CENTER_CUT[grTier(GRADE_N[centerPet().no]||0)])+'%':''):'등급·단계가 높을수록, 특성이 맞을수록('+TRAITN[D.tr]+') 효과가 커요 · 둘째 환수는 효과 50%')+'</small><div class="bmpets">'+ps.map(p=>'<button class="bmp" data-vunassign="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'<br>'+TRAITN[TRAIT[p.no]]+(TRAIT[p.no]===D.tr?' ✓':'')+'</small><span>빼기</span></button>').join('')+(ps.length<slots?'<button class="bmp add" data-vassign="'+b.u+'">＋<small>환수 배치</small></button>':'')+'</div></div>';}
 if(!b.bt){if(b.lv<bMax(b)){const c=bCost(b.k,b.lv+1),lk=b.k!=='center'&&b.lv+1>centerLv()||b.k==='center'&&b.lv+1===6&&mainStage()<C6_ISL;h+='<div class="bmsec"><b>'+(b.lv+1)+'단계로 올리기</b><div class="muted" style="color:#c9d8d5">'+costTxt(c)+' · '+durMs(bBuildMs(b.k,b.lv+1))+(lk?(b.k==='center'?'<br>마을 확장(섬) '+C6_ISL+'단계 이상이 필요해요 (지금 '+mainStage()+'단계)':'<br>중심부를 먼저 '+(b.lv+1)+'단계로 올려야 해요'):'')+(b.k==='center'&&b.lv+1===6?'<br>6단계: 6×6칸으로 넓어지고 선계유람·신수의 제단·조각상을 지을 수 있어요':'')+'</div><button class="btn teal" data-vup="'+b.u+'" '+(lk||building()?'disabled':'')+'>'+(building()?'다른 건물 건설 중':'업그레이드')+'</button></div>';}else h+='<p class="muted" style="color:#ffd36e">최고 단계예요!</p>';}
 L.innerHTML=h+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function assignModal(u){const b=bOf(u),L=document.getElementById('layer'),D=BLD[b.k];const free=vilPets().map((p,i)=>[p,i]).filter(([p])=>!p.vb&&!(typeof isYs==='function'&&isYs(p.no))&&!(b.u==='center'&&noArena(p.no))&&(!D.st||stOk(b.k,p)));
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="환수 배치"><b class="serif" style="font-size:20px">'+esc(D.n)+'에 배치할 환수</b><p class="muted" style="color:#c9d8d5;margin:0">마을에 있는 환수만 배치할 수 있어요. 성장 슬롯의 환수는 먼저 마을로 보내 주세요.</p><div class="bmlist">'+(free.length?free.map(([p,i])=>{const gr=isGuest(p.no)?0:grTier(GRADE_N[p.no]||0),st=isGFinal(p.no)?9:p.st,bo=Math.min(100,PET_GB[gr]+st*(TRAIT[p.no]===D.tr?5:2));return '<button class="btn teal bmrow" data-vas="'+u+':'+i+'"><img class="px" src="'+img(p.no)+'" alt=""><span>'+esc(NAMES[p.no])+' · '+stN(p)+' · '+gradeOf(p.no)+' · '+TRAITN[TRAIT[p.no]]+(TRAIT[p.no]===D.tr?' ✓':'')+'<small>'+(D.st?esc(D.eff):'생산 속도 +'+bo+'%')+'</small></span></button>';}).join(''):'<p class="muted">'+(D.st?'마을에 12단계 '+TRAITN[D.tr]+' 환수가 없어요.':'배치할 수 있는 환수가 없어요.')+'</p>')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function vPetModal(i){const p=vilPets()[i],L=document.getElementById('layer');if(!p)return;const free=acc.slots.findIndex(q=>!q),b=p.vb&&bOf(p.vb);
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="마을 환수"><div style="display:flex;gap:12px;align-items:center"><img class="px" src="'+img(p.no)+'" alt="" style="width:80px;height:80px;object-fit:contain"><div><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(NAMES[p.no])+'</b> '+gradeTag(p.no)+'<div class="muted" style="color:#c9d8d5">no.'+dexNo(p.no)+' · '+stN(p)+' · Lv '+p.lv+' · '+elName(ELOF[p.no])+' · 특성 '+TRAITN[TRAIT[p.no]]+'</div>'+'<div style="color:#9fe0d8">행동력 '+Math.floor(restEn(p))+' / '+maxEn(p)+'</div>'+(typeof ogFlTag==='function'?ogFlTag(p):'')+'<div style="color:#ffd36e">전투력 '+fmt(cp(p))+'</div>'+(b?'<div style="color:#ffd36e">'+esc(BLD[b.k].n)+'에서 일하는 중</div>':'')+'</div></div><div class="vstat">'+statBlock(p)+'</div><p class="muted" style="color:#c9d8d5;margin:0">마을에서는 생활 수치가 줄지 않고, 행동력은 평소처럼 차요. 수련·심부름은 성장 슬롯으로 데려가야 해요.</p><div class="bmlist">'+
  '<button class="btn teal" data-vtoslot="'+i+'" '+(free<0?'disabled':'')+'>'+(free<0?'빈 성장 슬롯이 없어요':'성장 슬롯 '+(free+1)+'(으)로 데려가기')+'</button>'+(b?'<button class="btn soft" data-vunassign="'+p.born+'">배치 해제</button>':'')+(isGuest(p.no)?'<button class="btn soft" data-vtogsp="'+i+'">전용 공간으로 보내기</button>':'')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function buildMenu(){const L=document.getElementById('layer'),c=centerLv(),bd=building();
 const rows=BLD_ORDER.map(k=>{const D=BLD[k],has=acc.vil.b.filter(b=>b.k===k).length,ok=canBuild(k),nth=k==='craft'?has+1:1,cost=bCost(k,1,nth),lock=c<D.un;
  if(!ok&&!lock&&k!=='craft')return '';if(k==='craft'&&!ok&&!lock&&has>=5)return '';
  return '<div class="rcp'+(lock||!ok?' lock':'')+'"><img class="px" src="'+bSrc({k,lv:1})+'" alt=""><div><b>'+esc(D.n)+(k==='craft'?' ('+has+'/'+CRAFT_MAX_BY_C[Math.max(c,2)]+')':'')+'</b><small>'+(lock?'중심부 '+D.un+'단계에서 열려요':!ok?'중심부 단계를 올리면 더 지을 수 있어요':costTxt(cost)+' · '+durMs(bTime(k,1)))+(D.tr?' · 특성 '+TRAITN[D.tr]:'')+(D.eff?' · '+esc(D.eff):'')+'</small></div><button class="btn sm" data-vnew="'+k+'" '+(lock||!ok||bd?'disabled':'')+'>짓기</button></div>';}).join('');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod" role="dialog" aria-label="건설"><b class="serif" style="font-size:22px;color:#ffd36e">건설</b><p class="muted" style="color:#c9d8d5;margin:0">같은 건물은 한 채씩 지을 수 있어요 (제작소는 최대 5채). 건설은 한 번에 하나씩 진행돼요.'+(bd?'<br><b style="color:#ffd36e">지금 '+esc(BLD[bd.k].n)+' 건설 중 · '+fmtDur(bd.bt.e-now())+'</b>':'')+'</p>'+(rows||'<p class="muted">지금 지을 수 있는 건물이 없어요.</p>')+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function storeModal(){const L=document.getElementById('layer'),st=acc.vil.store||{},k=curIsl();let body;
 if(k==='main'){const tiles=TILES.map((t,n)=>{const kk='tile:'+n,c=t.free?'∞':(st[kk]||0);return '<button class="vsi" data-vtake="'+kk+'" '+(t.free||st[kk]>0?'':'disabled')+'><img src="'+(n===2?'v/path/main_1.webp':tileSrc(n))+'" alt=""><small>'+t.n+'<br>'+c+'</small></button>';}).join('');
  const props=PROPS.map((t,n)=>{const kk='deco:'+n;return '<button class="vsi" data-vtake="'+kk+'" '+(st[kk]>0?'':'disabled')+'><img src="'+decoSrc(n)+'" alt=""><small>'+t.n+'<br>'+(st[kk]||0)+'</small></button>';}).join('');
  body='<b>길·바닥</b><div class="vsgrid">'+tiles+'</div><b>소품</b><div class="vsgrid">'+props+'</div>';}
 else{const T=THEMES[k],props=T.props.map((n,i)=>{const kk='tp:'+k+':'+(i+1);return '<button class="vsi" data-vtake="'+kk+'" '+(st[kk]>0?'':'disabled')+'><img src="v/tp/'+k+'_'+(i+1)+'.webp" alt=""><small>'+n+'<br>'+(st[kk]||0)+'</small></button>';}).join('');
  body='<b>'+T.n+' 길</b><div class="vsgrid"><button class="vsi" data-vtake="tile:2"><img src="v/path/'+k+'_1.webp" alt=""><small>'+T.n+' 길<br>∞</small></button></div><b>'+T.n+' 소품</b><div class="vsgrid">'+props+'</div>';}
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod" role="dialog" aria-label="마을 보관함"><b class="serif" style="font-size:22px;color:#ffd36e">'+(k==='main'?'마을':THEMES[k].n)+' 보관함</b><p class="muted" style="color:#c9d8d5;margin:0">눌러서 꺼내 놓아요. 길은 무제한·무료예요. 더 많은 꾸미기는 상점의 [꾸미기]에서 살 수 있어요.</p>'+body+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function roamModal(){const L=document.getElementById('layer'),k=curIsl(),T=THEMES[k];const all=vilPets().map((p,i)=>[p,i]);const here=all.filter(([p])=>p.isl===k),can=all.filter(([p])=>!p.vb&&!p.isl);
 const row=([p,i],a,lb)=>'<button class="btn '+(a==='vroamgo'?'teal':'soft')+' bmrow" data-'+a+'="'+i+'"><img class="px" src="'+img(p.no)+'" alt=""><span>'+esc(NAMES[p.no])+' · '+stN(p)+'<small>'+lb+'</small></span></button>';
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="환수 구경"><b class="serif" style="font-size:20px">'+T.ic+' '+T.n+' 구경</b><p class="muted" style="color:#c9d8d5;margin:0">구경 온 환수는 섬을 자유롭게 돌아다녀요. 건물에서 일하는 환수는 보낼 수 없어요.</p>'+
  (here.length?'<b>구경 중</b><div class="bmlist">'+here.map(x=>row(x,'vroamback','마을로 돌려보내기')).join('')+'</div>':'')+
  '<b>마을에서 데려오기</b><div class="bmlist">'+(can.length?can.map(x=>row(x,'vroamgo','구경 보내기')).join(''):'<p class="muted">데려올 수 있는 환수가 없어요.</p>')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function skinModal(){const L=document.getElementById('layer'),v=acc.vil;
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="마을 스킨"><b class="serif" style="font-size:22px;color:#ffd36e">마을 스킨</b><div class="bmlist">'+Object.entries(SKINS).map(([k,s])=>{const own=v.skins.includes(k);return '<button class="btn '+(v.skin===k?'teal':'soft')+' bmrow" data-vskinset="'+k+'" '+(own?'':'disabled')+'><img src="'+(s.icon||'i/ui/nav_village.png')+'" alt=""><span>'+esc(s.n)+(v.skin===k?' ✓ 사용 중':own?'':'<small>'+(s.shop?'상점 → 꾸미기에서 구매':'이벤트 상점에서 구매')+'</small>')+'</span></button>';}).join('')+'</div><p class="muted" style="color:#c9d8d5;margin:0">스킨을 바꾸면 땅·길·소품 그림이 바뀌어요.</p><button class="btn ghost" data-close="1">닫기</button></div></div>';}
/* ----- 배치 모드 (끌어서 놓기) ----- */
function placeStart(ghost,single){VS.sel=null;VS.place={snap:JSON.stringify({b:acc.vil.b,o:acc.vil.o,pets:acc.vil.pets.map(p=>[p.vx,p.vy])}),sel:single||null,single:single||null,ghost:ghost||null};if(ghost){const c=vFreeFor(ghost);ghost.x=c[0];ghost.y=c[1];VS.place.sel=ghost.u;}render();}
function vFreeFor(o){const gap=BLD[o.k]?2:0,f0=fpOf(o);for(let r=0;r<VG;r++)for(let y=Math.max(0,24-r);y<=Math.min(VG-1,24+r);y++)for(let x=Math.max(0,24-r);x<=Math.min(VG-1,24+r);x++){o.x=x;o.y=y;if(vValid(o)&&(!gap||!vOcc(o.u).some(q=>overlap(q,{x:x-gap,y:y-gap,w:f0.w+gap*2,h:f0.h+gap*2}))))return[x,y];}for(let y=0;y<VG;y++)for(let x=0;x<VG;x++){o.x=x;o.y=y;if(vValid(o))return[x,y];}return[0,0];}
function placeCancel(){const pl=VS.place;if(!pl)return;const s=JSON.parse(pl.snap);acc.vil.b=s.b;acc.vil.o=s.o;acc.vil.pets.forEach((p,i)=>{if(s.pets[i]){p.vx=s.pets[i][0];p.vy=s.pets[i][1];}});if(pl.taken)Object.entries(pl.taken).forEach(([k,n])=>{acc.vil.store[k]=(acc.vil.store[k]||0)+n;});VS.place=null;render();}
function placeDone(){const pl=VS.place;if(!pl)return;if(pl.ghost)return toast('먼저 [여기에 건설]을 누르거나 취소해 주세요.');
 const bad=acc.vil.b.concat(acc.vil.o).find(o=>!vValid(o)),bp=vilPets().find(p=>!p.vb&&!vPetValid(p));if(bad||bp){pl.sel=bad?bad.u:'p'+vilPets().indexOf(bp);render();return toast('겹치거나 마을 밖에 있는 것이 있어요. 빨간 표시를 옮겨 주세요.');}
 VS.place=null;SFX.play('ok');toast('배치를 저장했어요.');commit();}
let VDRAG=null;
function vPointerDown(ev){const pl=VS.place;if(!pl)return;const t=ev.target.closest('[data-vo],[data-vpet]');if(!t)return;ev.preventDefault();
 if(ev.target.closest('.vfloat'))return;const id=t.dataset.vo||('p'+t.dataset.vpet);if(pl.single&&id!==pl.single)return;if(id.startsWith('p')){const p=vilPets()[+id.slice(1)];if(p&&p.vb){pl.sel=null;return toast('일하는 환수는 건물 창에서 배치를 해제한 뒤 옮길 수 있어요.');}}
 pl.sel=id;VDRAG={id,sx:ev.clientX,sy:ev.clientY,moved:false};try{t.setPointerCapture(ev.pointerId);}catch(e){}render();}
function vPointerMove(ev){if(!VDRAG||!VS.place)return;const m=document.getElementById('vmap');if(!m)return;const r=m.getBoundingClientRect(),z=VS.z||1,mx=(ev.clientX-r.left)/z,my=(ev.clientY-r.top)/z;
 const id=VDRAG.id;let o=null,isP=id.startsWith('p');if(isP)o=vilPets()[+id.slice(1)];else o=(VS.place.ghost&&VS.place.ghost.u===id)?VS.place.ghost:(bOf(id)||acc.vil.o.find(q=>q.u===id));if(!o)return;
 const f=isP?{w:petSz(o),h:petSz(o)}:fpOf(o),d=isP?f.h:(BLD[o.k]?bSize(o.k,o.lv).d:f.h),[cx,cy]=cellAt(mx,my+d*cellH()/2);let nx=cx-Math.floor(f.w/2),ny=cy-Math.floor(d/2);
 if(isP){if(o.vx===nx&&o.vy===ny)return;o.vx=nx;o.vy=ny;}else{if(o.x===nx&&o.y===ny)return;o.x=nx;o.y=ny;}VDRAG.moved=true;
 const sc=document.getElementById('vview'),keep=sc?[sc.scrollLeft,sc.scrollTop]:null;render();const s2=document.getElementById('vview');if(s2&&keep){s2.scrollLeft=keep[0];s2.scrollTop=keep[1];}}
function vPointerUp(){VDRAG=null;}
document.addEventListener('pointerdown',ev=>{if(VS.place&&ev.target.closest&&ev.target.closest('#vmap'))vPointerDown(ev);});
document.addEventListener('pointermove',ev=>{if(VDRAG)vPointerMove(ev);});
document.addEventListener('pointerup',vPointerUp);
function vClick(ds){const v=acc.vil;if(v6Click(ds))return;
 if(ds.vzoom){const e=document.getElementById('vview');if(!e)return;const r=e.getBoundingClientRect();vZoomTo((VS.z||1)*(+ds.vzoom>0?1.25:1/1.25),r.left+r.width/2,r.top+r.height/2);return;}
 if(ds.visl){if(VS.place)return toast('배치 모드를 먼저 끝내 주세요.');VS.sel=null;VS.isl=ds.visl;GEO=null;render();setTimeout(vCenter,0);return;}
 if(ds.vbgm){acc.bgmOff=!acc.bgmOff;islBgm();save();return render();}
 if(ds.vroam)return roamModal();
 if(ds.vroamgo!=null){const p=vilPets()[+ds.vroamgo];if(!p||p.vb)return;p.isl=curIsl();const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];closeLayer();toast(NAMES[p.no]+'이(가) '+THEMES[curIsl()].n+'에 구경 왔어요!');return commit();}
 if(ds.vroamback!=null){const p=vilPets()[+ds.vroamback];if(!p)return;const k0=VS.isl;delete p.isl;VS.isl='main';GEO=null;const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];VS.isl=k0;GEO=null;closeLayer();toast('마을로 돌아왔어요.');return commit();}
 if(ds.vharvall)return harvestAll();
 if(ds.vharv){const b=bOf(ds.vharv);vilTick();if(b&&bHarvest(b))commit();if(document.querySelector('.bmod'))bModal(ds.vharv);return;}
 if(ds.vo&&!VS.place){if(curIsl()==='main'||!bOf(ds.vo)){const ob=bOf(ds.vo)||v.o.find(q=>q.u===ds.vo);if(!ob||isTile(ob))return;VS.sel=VS.sel===ob.u?null:ob.u;return render();}return;}
 if(ds.vact){const id=VS.sel,b=bOf(id),ob=b||v.o.find(q=>q.u===id);if(!ob)return;const k=ds.vact;
  if(k==='move'){VS.sel=null;placeStart(null,id);return;}
  if(k==='flip'){ob.fl=!ob.fl;SFX.play('tap');return commit();}
  if(k==='info'){VS.sel=null;render();if(b)return bModal(b.u);return;}
  if(k==='store'&&!b){v.o=v.o.filter(q=>q.u!==id);if(ob.k!=='tile:2')v.store[ob.k]=(v.store[ob.k]||0)+1;VS.sel=null;toast('보관함에 넣었어요.');return commit();}}
 if(ds.vpet!=null&&!VS.place)return vPetModal(+ds.vpet);
 if(ds.vbuildmenu)return buildMenu();
 if(ds.vplace)return placeStart();
 if(ds.vcancel)return placeCancel();
 if(ds.vdone)return placeDone();
 if(ds.vstore)return storeModal();
 if(ds.vskin)return skinModal();
 if(ds.vskinset){if(!v.skins.includes(ds.vskinset))return;v.skin=ds.vskinset;closeLayer();SFX.play('mystic');return commit();}
 if(ds.vtake){const k=ds.vtake,free=k==='tile:2';{const pi=String(k).startsWith('deco:')?PROPS[+k.slice(5)]:null;if(pi&&pi.el&&v.o.some(o=>o.k===k))return toast(pi.n+'은(는) 하나만 놓을 수 있어요.');}if(!free){if(!(v.store[k]>0))return;v.store[k]--;VS.place.taken=VS.place.taken||{};VS.place.taken[k]=(VS.place.taken[k]||0)+1;}const o={u:uid36('o'),k,x:24,y:24};if(curIsl()!=='main')o.i=curIsl();vFreeFor(o);v.o.push(o);VS.place.sel=o.u;closeLayer();return render();}
 if(ds.vput||ds.vdel){const id=VS.place&&VS.place.sel,o=v.o.find(q=>q.u===id);if(!o)return;
  if(ds.vput){v.o=v.o.filter(q=>q.u!==id);if(o.k!=='tile:2')v.store[o.k]=(v.store[o.k]||0)+1;VS.place.sel=null;if(VS.place.taken&&VS.place.taken[o.k]){VS.place.taken[o.k]--;}return render();}
  return confirmBox('삭제',(isTile(o)?TILES[+o.k.slice(5)].n:isTP(o)?tpInfo(o.k).n:PROPS[+o.k.slice(5)].n)+'을(를) 없앨까요? 되돌릴 수 없어요.'+(o.k==='tile:2'?'':' (보관함에 넣으면 나중에 다시 쓸 수 있어요)'),()=>{v.o=v.o.filter(q=>q.u!==id);VS.place.sel=null;if(VS.place.taken&&VS.place.taken[o.k])VS.place.taken[o.k]--;render();});}
 if(ds.vnew){const k=ds.vnew;if(!canBuild(k))return;if(building())return toast('지금 다른 건물을 짓고 있어요.');closeLayer();return placeStart({u:uid36('b'),k,lv:0,x:24,y:24,pets:[]});}
 if(ds.vbuildgo){const pl=VS.place,g=pl&&pl.ghost;if(!g)return;if(!vValid(g))return toast('여기에는 지을 수 없어요. 빈 곳으로 옮겨 주세요.');const nth=g.k==='craft'?craftCount()+1:1,c=bCost(g.k,1,nth),l=costLack(c);if(l.length)return toast(l.join(', ')+'이(가) 부족해요.');
  payCost(c);g.bt={to:1,s:now(),e:now()+bBuildMs(g.k,1)};acc.vil.b.push(g);pl.ghost=null;pl.sel=null;VS.place=null;SFX.play('build');toast(BLD[g.k].n+' 건설을 시작했어요!');return commit();}
 if(ds.vup)return bUpgrade(ds.vup);
 if(ds.bcut){const [u,k]=ds.bcut.split(':');return bShortcut(bOf(u),k);}
 if(ds.cvs){const [k,u]=ds.cvs.split(':');S.cvS=k;return bModal(u);}
 if(ds.cvt){const [k,u]=ds.cvt.split(':');S.cvT=k;return bModal(u);}
 if(ds.cvgo){const [u,ns]=ds.cvgo.split(':'),b=bOf(u),n=+ns;if(!b||b.k!=='conv'||b.job||b.bt||!(n>=1))return;const t=S.cvT||'fire',src=S.cvS||'mix';if(t==='yy'&&b.lv<CONV.yyLv)return toast('음양의 기운은 변환소 '+CONV.yyLv+'단계부터 바꿀 수 있어요.');if(n>convMaxN(b,t,src))return toast('재료가 부족해요.');const need=n*convNeed(b,t);const tk=convTake(src,need);b.job={o:KI[t],n,s:now(),e:now()+convMs(b,n),cv:[tk.ts,tk.td]};SFX.play('build');toast(ITEMS[KI[t]].n+' '+n+'개로 바꾸기 시작했어요!');commit();return bModal(u);}
 if(ds.rcptab){const [tb,u]=ds.rcptab.split(':');S.rcpTab=tb;return bModal(u);}
 if(ds.craft){const [u,k]=ds.craft.split(':'),b=bOf(u),r=RCP[k];if(!b||!r||b.job||!outInfo(r.out).ok)return;if(b.lv<(r.lv||1))return toast('제작소 '+r.lv+'단계가 필요해요.');const c={c:r.c||0,ki:r.ki||{}};if(costLack(c).length)return toast('재료가 부족해요.');payCost(c);const ms=craftMin(b,r)*MIN;b.job={r:k,o:r.out,n:r.n||1,s:now(),e:now()+ms};SFX.play('build');toast(outInfo(r.out).n+' 제작을 시작했어요!');commit();return bModal(u);}
 if(ds.vassign)return assignModal(ds.vassign);
 if(ds.vas){const [u,i]=ds.vas.split(':'),b=bOf(u),p=vilPets()[+i];if(!b||!p||p.vb)return;if(typeof isYs==='function'&&isYs(p.no))return toast('요수는 특성이 없어서 마을 건물에서 일할 수 없어요.');if(BLD[b.k].st&&!stOk(b.k,p))return toast('12단계 '+TRAITN[BLD[b.k].tr]+' 환수만 배치할 수 있어요.');const slots=bSlots(b);b.pets=b.pets||[];if(b.pets.length>=slots)return toast('배치 칸이 가득 찼어요.');vilTick();bHarvest(b,true);b.pets.push(p.born);p.vb=b.u;SFX.play('equip');toast(NAMES[p.no]+'을(를) '+BLD[b.k].n+'에 배치했어요.'+(b.u==='center'?' 같은 특성 건물의 생산 시간이 줄어요.':BLD[b.k].st?' 조각상 효과가 켜졌어요! (조각상 환수는 대전에 나갈 수 없어요)':''));if(BLD[b.k].st){try{autoRep();}catch(e){}}commit();return bModal(u);}
 if(ds.vunassign){const id=+ds.vunassign,p=vilPets().find(q=>q.born===id);if(!p)return;const b=bOf(p.vb);vilTick();if(b){bHarvest(b,true);b.pets=(b.pets||[]).filter(x=>x!==id);};if(typeof ogLeave==='function')ogLeave(p);p.vb=null;const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];SFX.play('clank');toast(NAMES[p.no]+'의 배치를 해제했어요.');commit();return b?bModal(b.u):closeLayer();}
 if(ds.vtoslot!=null){const i=+ds.vtoslot,p=vilPets()[i],k=acc.slots.findIndex(q=>!q);if(!p)return;if(k<0)return toast('빈 성장 슬롯이 없어요.');if(p.vb){const b=bOf(p.vb);vilTick();if(b){bHarvest(b,true);b.pets=b.pets.filter(x=>x!==p.born);};if(typeof ogLeave==='function')ogLeave(p);p.vb=null;}
  acc.vil.pets.splice(i,1);restOut(p,true);delete p.vx;delete p.vy;acc.slots[k]=p;acc.notice[k]=null;sel=k;closeLayer();SFX.play('equip');toast(NAMES[p.no]+'이(가) 성장 슬롯 '+(k+1)+'(으)로 왔어요.');view='home';return commit();}
 if(ds.vtogsp!=null){const i=+ds.vtogsp,p=vilPets()[i];if(!p||!isGuest(p.no))return;const sr=gSer(p.no);if(gspOf(sr).length>=GSP_MAX)return toast('전용 공간이 가득 찼어요.');if(p.vb){const b=bOf(p.vb);if(b)b.pets=b.pets.filter(x=>x!==p.born);;if(typeof ogLeave==='function')ogLeave(p);p.vb=null;}acc.vil.pets.splice(i,1);gspOf(sr).push(p);closeLayer();SFX.play('mystic');toast(NAMES[p.no]+'이(가) '+GSP[sr].n+'(으)로 갔어요.');return commit();}
}

const RING_SVG='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="64"><polygon points="64,3 125,32 64,61 3,32" fill="rgba(255,215,90,.22)" stroke="#ffd36e" stroke-width="4"/><polygon points="64,9 113,32 64,55 15,32" fill="none" stroke="#fff6c8" stroke-width="1.5" stroke-dasharray="6 5"/></svg>');
function vRing(){const id=VS.place?VS.place.sel:VS.sel;if(!id||String(id).startsWith('p'))return '';const o=bOf(id)||acc.vil.o.find(q=>q.u===id)||(VS.place&&VS.place.ghost&&VS.place.ghost.u===id?VS.place.ghost:null);if(!o||isTile(o))return '';const f=fpOf(o),d=BLD[o.k]?bSize(o.k,Math.max(o.lv||1,o.bt?o.bt.to:0)).d:f.h;const C=cellXY(f.x+f.w/2,f.y+d/2),W=fpW(f.x,f.y,f.w,d)*1.35;return '<img class="vring2" src="i/ui2/sel_ring.png" alt="" style="left:'+(C[0]-W/2).toFixed(1)+'px;top:'+(C[1]-W*132/256).toFixed(1)+'px;width:'+W.toFixed(1)+'px;z-index:90">';}
document.addEventListener('click',ev=>{if(view!=='village'||VS.place||!VS.sel)return;const t=ev.target;if(!t.closest||!t.closest('#vview'))return;if(t.closest('[data-vo],.vact,[data-vpet],button'))return;VS.sel=null;render();});

const FP_SVG=c=>'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="64"><polygon points="64,1 127,32 64,63 1,32" fill="'+c+'" stroke="'+c.replace(/[\d.]+\)$/,'1)')+'" stroke-width="2"/></svg>');
const FP_OK=FP_SVG('rgba(90,220,120,.38)'),FP_BAD=FP_SVG('rgba(255,70,60,.42)'),FP_ALL=FP_SVG('rgba(255,255,255,.22)'),FP_FRONT=FP_SVG('rgba(255,230,150,.28)');
function vFootprints(){const pl=VS.place;if(!pl)return '';const v=acc.vil,L=v.o.filter(o=>inIsl(o)&&!isTile(o)).concat(curIsl()==='main'?v.b:[]).concat(pl.ghost?[pl.ghost]:[]);
 return L.map(o=>{const f=fpOf(o),sel=pl.sel===o.u,bad=sel&&!vValid(o),D=[64,0,128,32,0,32];
  if(BLD[o.k]){const d=bSize(o.k,Math.max(o.lv||1,o.bt?o.bt.to:0)).d;return flatImg(sel?(bad?FP_BAD:FP_OK):FP_ALL,f.x,f.y,f.w,d,D,'vfp','',95)+flatImg(sel?(bad?FP_BAD:FP_FRONT):FP_FRONT,f.x,f.y+d,f.w,f.h-d,D,'vfp','',95);}
  return flatImg(sel?(bad?FP_BAD:FP_OK):FP_ALL,f.x,f.y,f.w,f.h,D,'vfp','',95);}).join('');}
if(/[?&](test|mock)/.test(location.search))window.__VL={craftMin,petScore,bBonus,get RCP(){return RCP;},bProd,MARKET_MAXK,bModal,bOf,CONV,convMs,bTick:typeof bTick!=='undefined'?bTick:null,bHarvest};
