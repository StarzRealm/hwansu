/* ================= 환수 계산 ================= */
const MAX_SLOTS=5,SLOT_PRICE={3:300,4:999};
const VIL_CAP0=15,VIL_CAPMAX=40,VIL_EXP=[200,400,800,1500,2500];
// 슬롯 번호: 0~ 성장 슬롯, 500~ 마을, 1000~ 스타즈렐름 s1 공간, 2000~ s2 공간
const GS_L=['s1','s2','s03','s04','s05','sx'];
function petAt(i){if(i>=1000)return gspOf(GS_L[Math.floor(i/1000)-1])[i%1000];if(i>=500)return vilPets()[i-500];return acc.slots[i];}
function allPets(){return acc.slots.filter(Boolean).concat(vilPets(),tourPets(),...GS_L.map(gspOf));}
function gspOf(sr){acc.gsp=acc.gsp||{};if(sr==='s03'&&acc.gsp.s3){acc.gsp.s03=(acc.gsp.s03||[]).concat(acc.gsp.s3);delete acc.gsp.s3;}acc.gsp[sr]=acc.gsp[sr]||[];return acc.gsp[sr];}
function vilPets(){return (acc.vil&&acc.vil.pets)||[];}
// 전투 콘텐츠(구천탑·설화 던전·토벌)용: 성장 슬롯 + 마을 환수 (번호 0~4는 성장 슬롯, 5부터 마을)
function fpArr(){return acc.slots.concat(vilPets());}
const fpVil=i=>i>=acc.slots.length;
// 한 번의 도전(구천탑 등반·설화 던전 입장)에 나갈 수 있는 환수 수 = 성장 슬롯 수 (기본 3, 확장 시 4·5)
const fpCap=()=>acc.slots.length;
const runUsed=run=>[...new Set(Object.keys(run.hp||{}).concat(run.down||[]))];
const runFull=(run,key)=>run.team?!run.team.includes(key):(!runUsed(run).includes(key)&&runUsed(run).length>=fpCap());
// 출전 팀 고르기 (도전 시작 후 첫 화면) · pre: 'tw' 구천탑 / 'xm' 설화 던전
const FPSEL={};
function fpRun(pre){return pre==='tw'?twState().run:xmState().run;}
function fpSelInit(pre,run){const used=runUsed(run);if(!FPSEL[pre]||FPSEL[pre].rid!==run){const A=fpArr(),L=used.slice();A.forEach((q,i)=>{if(q&&q.sick==null&&!run.down.includes(petKey(q,i))&&L.length<fpCap()&&!L.includes(petKey(q,i))&&!fpVil(i))L.push(petKey(q,i));});FPSEL[pre]={rid:run,L};}return FPSEL[pre].L;}
function fpPicker(pre,run){const L=fpSelInit(pre,run),used=runUsed(run),cap=fpCap();
 return '<div class="card fppick"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h2 style="margin:0">출전 팀 고르기 <small class="fpcnt">'+L.length+' / '+cap+'마리</small></h2><button class="btn sm" data-fpok="'+pre+'" '+(L.length?'':'disabled')+'>이 팀으로 출발</button></div><p class="muted" style="margin:6px 0 10px">이번 '+(pre==='tw'?'등반':'입장')+'에는 성장창 칸 수만큼(<b>'+cap+'마리</b>) 데려갈 수 있어요. 성장창·마을 환수 중에서 골라 주세요. 출발하면 팀은 바꿀 수 없어요.</p><div class="fpgrid">'+fpArr().map((q,i)=>{if(!q)return '';const k=petKey(q,i),on=L.includes(k),lock=used.includes(k),off=q.sick!=null||run.down.includes(k);return '<button class="fpc'+(on?' on':'')+(off?' off':'')+'" data-fpsel="'+pre+':'+i+'" '+(off||lock?'disabled':'')+'><img class="px" src="'+img(q.no)+'" alt=""><b>'+NAMES[q.no]+'</b><small>전투력 '+fmt(cp(q))+'</small>'+(fpVil(i)?'<span class="fptag">마을</span>':'')+(on?'<i>✓</i>':'')+'</button>';}).join('')+'</div></div>';}
function fpToggle(pre,i){const run=fpRun(pre);if(!run||run.team)return;const L=fpSelInit(pre,run),q=fpArr()[i];if(!q)return;const k=petKey(q,i);if(runUsed(run).includes(k))return;const j=L.indexOf(k);if(j>=0)L.splice(j,1);else{if(L.length>=fpCap())return toast('최대 '+fpCap()+'마리까지 고를 수 있어요.');L.push(k);}render();}
function fpConfirm(pre){const run=fpRun(pre);if(!run||run.team)return;const L=fpSelInit(pre,run);if(!L.length)return toast('출전할 환수를 골라 주세요.');run.team=L.slice(0,fpCap());delete FPSEL[pre];SFX.play('mystic');commit();}
const fpTag=i=>fpVil(i)?' <span class="fptag">마을</span>':'';
// 쉬는 곳(마을·전용 공간)에 있는 동안은 시간이 멈춘 것처럼: 다시 나올 때 타이머를 그만큼 밀어요
function restIn(p){p.restAt=now();delete p.enAt;}
// 마을에서 쉬는 동안: 생활 수치는 그대로, 행동력만 평소 속도(시간당 5 + 보조무기 회복 보너스)로 차요
const EN_REGEN=5,EN_AWAY=.5;
function restEn(p){const t=now(),a=p.enAt||p.restAt||t;return Math.min(maxEn(p),p.en+enGain(p,a,t));}
/* v296: 쉬는 동안 행동력 = 시간당 5 × (1 + 보조무기 회복 + 온천 배수-1 + 행동력 꽃) · 꽃은 끝나는 시각까지만 */
function enGain(p,a,b){const h=Math.max(0,b-a)/H,mul=1+gearSum(p).regen/100+(typeof ogOnMul==='function'?ogOnMul(p)-1:0);return EN_REGEN*(mul*h+flFrac(p,'en',a,b)/100*h);}
/* 꽃 효과(선계화원): p.fl={k:'en'|'tr'|'lf',v:%,e:끝} · 구간 [a,b] 동안의 평균 % */
function flFrac(p,k,a,b){const f=p&&p.fl;if(!f||f.k!==k||!(b>a))return 0;const o=Math.max(0,Math.min(b,f.e)-Math.max(a,f.s||0));return f.v*o/(b-a);}
function flOn(p,k,t){const f=p&&p.fl;t=t==null?now():t;return f&&f.k===k&&t<f.e&&t>=(f.s||0)?f.v:0;}
/* 쉬는 중인 환수의 지금 활동력 (마을·전용 공간에서도 바로 반영) */
function enNow(p){return p&&p.restAt?restEn(p):(p?p.en:0);}
function enUse(p,n){if(p.restAt){p.en=Math.max(0,restEn(p)-n);p.enAt=now();}else p.en-=n;}
function restOut(p,regen){const d=Math.max(0,now()-(p.restAt||now()));if(regen)p.en=restEn(p);['ts','sleep','fix','fixS','sick','lastPat'].forEach(k=>{if(typeof p[k]==='number'&&p[k])p[k]+=d;});delete p.restAt;delete p.enAt;}
function moveBlock(p){if(!p)return '';if(p.train)return '수련 중인 환수는 옮길 수 없어요.';if(p.errand)return '심부름 중인 환수는 옮길 수 없어요.';if(p.result||p.errandResult)return '먼저 결과를 확인해 주세요.';if(p.sick!=null)return '아픈 환수는 옮길 수 없어요. 먼저 치료해 주세요.';return '';}
const GSP_MAX=30,GSP={s1:{no:'01',n:'우주비행사 정거장',bg:'i/gsp_s1.jpg',c:'#2a4a9a'},s2:{no:'02',n:'말랑 친구들의 방',bg:'i/gsp_s2.jpg',c:'#d0608a'},s03:{no:'03',n:'팔괘운 구름정원',bg:'i/gsp_s03.jpg',c:'#5a8ab0'},s04:{no:'04',n:'타로 별빛 살롱',bg:'i/gsp_s04.jpg',c:'#4a2a6a'},s05:{no:'05',n:'북두칠성 별의 정원',bg:'i/gsp_s05.jpg',c:'#26306a'},sx:{no:'🎄',n:'선계 성탄 마을',bg:'i/gsp_sx.jpg',c:'#1e5a3a',ev:1}};
function curePet(p){p.sick=null;['hu','th','cl'].forEach(k=>{p[k]=Math.max(p[k]||0,30);});p.aff=Math.max(p.aff,10);}
function slotPrice(){return SLOT_PRICE[acc.slots.length]||0;}
function addSlot(){if(acc.slots.length>=MAX_SLOTS)return false;acc.slots.push(null);acc.notice=acc.notice||[];while(acc.notice.length<acc.slots.length)acc.notice.push(null);return true;}
function slotFx(){SFX.play('mystic');SFX.play('fanfare');toast('성장 슬롯이 '+acc.slots.length+'칸으로 늘었어요!');}
function giveEgg(no){no=no||0;const key=no===146?'egg_yy':no===221?'egg_x':no===282?'egg_dk':no===409?'egg_zd':no===483?'egg_sj':no===545?'egg_tal':no===900?'egg_ys':'egg_n';acc.inv[key]=(acc.inv[key]||0)+1;return -1;}
function eggNo(key){return key==='egg_yy'?146:key==='egg_x'?221:key==='egg_dk'?282:key==='egg_zd'?409:key==='egg_sj'?483:key==='egg_tal'?545:key==='egg_ys'?900:key==='egg_g1'?gno('s1-00'):key==='egg_g2'?gno('s2-00'):key==='egg_g3'?gno('s03-00'):key==='egg_g4'?gno('s04-00'):key==='egg_g5'?gno('s05-00'):0;}
function hatch(key){const k=acc.slots[sel]==null?sel:acc.slots.findIndex(q=>!q);if(k<0)return toast('빈 성장 슬롯이 없어요. 환수를 마을로 보내거나 해방·선계 귀환한 뒤 부화시켜 주세요.');if(!take(key))return;const no=eggNo(key);acc.slots[k]=newPet(no);acc.notice[k]=null;dexAdd(no);sel=k;view='home';SFX.play('egg');toast(ITEMS[key].n+'을(를) 슬롯 '+(k+1)+'에 꺼냈어요!');commit();}
function newGauge(){return{fire:0,water:0,wood:0,earth:0,metal:0,yy:0};}
function newPet(no){return{no:no||0,st:FORMS[no||0].st,lv:1,exp:0,g:newGauge(),gT:newGauge(),star:0,hu:100,th:100,cl:100,aff:10,en:100,sick:null,sleep:null,train:null,errand:null,eq:{w:null,a:null,s:null,n:null,b:null},ts:now(),acc:{roll:0,low:0},daily:{d:'',pat:0,play:0,sleep:0},prev:null,result:null,born:now()+Math.floor(rnd()*1000)};}
function gearOf(u){return acc.gear.find(g=>g.u===u);}
// 장착 장비 합계
function gearSum(p){const r={atk:0,pen:0,def:0,hp:0,decay:0,crit:0,eva:0,regen:0,exp:0,bell:{prod:0,errand:0,train:0}};if(!p||!p.eq)return r;
 for(const t of GT){const g=p.eq[t]?gearOf(p.eq[t]):null;if(!g)continue;
  if(GS[t])for(const k in GS[t])r[k]+=gval(g,k);
  else if(t==='n')ngLines(g).forEach(([o,v])=>{r[o]+=v;});
  else if(t==='b')r.bell[g.k]=Math.max(r.bell[g.k],bellVal(g));}
 r.decay=Math.min(60,r.decay);return r;}
const maxEn=p=>100;
const hearts=p=>HEART_T.filter(x=>p.aff>=x).length;
/* ===== 전투 스탯 ===== */
function baseAt(st,lv){const i=Math.max(1,Math.min(12,st))-1,s=ST_START[i],g=ST_G[i],r={};for(const k in BASE)r[k]=s[k]+(lv-1)*GROW[k]*g;return r;}
function petStats(no,st,lv,star){const bd=isBd(no),guest=isGuest(no)&&!bd,g0=guest||bd?0:(GRADE_N[no]||0),gr=bd?4:grTier(g0),gx=bd?BD_X(no):(GRADE_X[g0]||1)*lineX(no,guest),b=baseAt(st,lv),mx=baseAt(st,maxLv(st)),r={};
 for(const k in BASE)r[k]=(b[k]+mx[k]*GRADE_PCT[gr])*gx;
 ['eva','pen','crit'].forEach(k=>{r[k]=(3*st+GRADE_RATE[gr])*gx;});
 const els=String(ELOF[no]||'neutral').split('|').filter(e=>EL_STAT[e]),w=els.length>1?.6:1;
 els.forEach(e=>{const [m,s]=EL_STAT[e];if(BASE[m]!=null)r[m]+=mx[m]*.15*w;else r[m]+=st*8*w;if(BASE[s]!=null)r[s]+=mx[s]*.08*w;else r[s]+=st*4*w;});
 if(star){for(const k in BASE)r[k]*=1+.04*star;const add=star>=5?10:star>=3?6:3;['eva','pen','crit'].forEach(k=>{r[k]+=add;});}
 return r;}
function statsOf(p){const r=petStats(p.no,p.st,p.lv,p.star||0),G=gearSum(p),hb=(1+HEART_BON[hearts(p)]/100)*(1+titleEff('cp')/100);
 r.atk+=G.atk;r.pen+=G.pen;r.def+=G.def;r.hp+=G.hp;r.crit+=G.crit;r.eva+=G.eva;
 for(const k in BASE)r[k]*=hb;for(const k in r)r[k]=Math.round(r[k]);return r;}
const powerOf=s=>Math.round(s.hp*.25+s.atk*1.6+s.def*1.2+(s.eva+s.pen+s.crit)*1.5);
function cp(p){return powerOf(statsOf(p));}
const critP=c=>Math.min(.5,.05+c/(c+200)),evaP=(e,pen)=>Math.min(.4,Math.max(0,e-pen)/(e+200)),penP=p=>Math.min(.35,p/(p+300));
const ADV={wood:'earth',earth:'water',water:'fire',fire:'metal',metal:'wood',yin:'yang',yang:'yin'};
function isAdv(a,d){const A=String(a||'').split('|'),D=String(d||'').split('|');return A.some(x=>D.some(y=>ADV[x]===y));}
// 공격 1회: ATK²/(ATK+DEF) · ±30% · 치명 ×1.6 · 상성 ×1.2
// 신물·신기 고유 효과: dv 문자열에 장착 부위(w 주작·a 현무·s 청룡·n 백호)
//  w 치명 ×1.8 · s 상성 ×1.3 · a 받은 피해 10% 반사 · n 회피하면 50% 반격 → back(공격자가 받는 피해)
const dvHas=(X,t)=>!!(X&&X.dv&&X.dv.indexOf(t)>=0);
function hitCalc(A,D,R,mul){const ev=evaP(D.eva||0,A.pen||0);if(R()<ev){let back=0;if(dvHas(D,'n')&&(D.atk||0)>0){const df=(A.def||0)*(1-penP(D.pen||0));back=Math.max(1,Math.round(D.atk*D.atk/(D.atk+df)*.5));}return{dmg:0,crit:0,miss:1,adv:0,back,ctr:back?1:0};}
 const def=(D.def||0)*(1-penP(A.pen||0)),crit=R()<critP(A.crit||0),adv=isAdv(A.el,D.el);
 let d=A.atk*A.atk/(A.atk+def)*(.7+R()*.6)*(crit?(dvHas(A,'w')?1.8:1.6):1)*(adv?(dvHas(A,'s')?1.3:1.2):1)*(mul||1);const dmg=Math.max(1,Math.round(d)),back=dvHas(D,'a')?Math.round(dmg*.1):0;return{dmg,crit:crit?1:0,miss:0,adv:adv?1:0,back,ref:back?1:0};}
function dvOf(p){if(!p||!p.eq)return '';let s='';for(const t of ['w','a','s','n']){const g=p.eq[t]?gearOf(p.eq[t]):null;if(g&&g.g===DV_G)s+=t;}return s;}
function snapStats(s){if(s.bs)return Object.assign({el:s.el},s.bs,s.dv?{dv:s.dv}:{});const b=petStats(s.no||0,s.st||1,s.lv||1,0);for(const k in b)b[k]=Math.round(b[k]);b.el=s.el;return b;}
function seeded(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
/* ===== 하루 · 주 ===== */
function autoOn(p){return p.autoSleep===undefined?acc.autoSleep===true:p.autoSleep===true;}
function fixOverlap(p,a,b){if(!p.fix)return 0;const s0=Math.max(a,p.fixS||0),e0=Math.min(b,p.fix);return Math.max(0,e0-s0);}
function daily(p,t){const d=dayKey(t==null?now():t);if(!p.daily||p.daily.d!==d){if(p.daily&&t!=null&&p.daily.d>d)return{d,pat:0,play:0,sleep:0};p.daily={d,pat:0,play:0,sleep:0};}return p.daily;}
// 주간 초기화: 2026-11-29(일)부터 매주 일요일 오전 6시 (그 전은 월요일 기준)
const WK_SUN_FROM='2026-11-29';
function weekKey(t){const dk=dayKey(t),d=new Date(dk+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-(dk>=WK_SUN_FROM?d.getUTCDay():(d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
function wkPrev(wk){return weekKey(Date.parse(wk+'T06:00:00+09:00')-1);}
function accWeekly(){const w=weekKey(now());if(!acc.weekly||acc.weekly.w!==w)acc.weekly={w,egg:0};return acc.weekly;}

function accDaily(){const d=dayKey(now());if(!acc.daily||acc.daily.d!==d)acc.daily={d};return acc.daily;}
const huRate=p=>p.st===2?100/3:10;
function addAff(p,v){p.aff=Math.min(100,p.aff+v);}
// 오행 게이지: 단계별 최대치(5×(단계-1), 11·12단계 50)까지만
function addG(p,k,n){const cap=gCapP(p),cur=p.g[k]||0,nv=Math.min(cap,cur+n);if(nv>cur){p.g[k]=nv;p.gT[k]=now();}return nv-cur;}
function addExp(p,amt){const mx=maxLvP(p);if(p.lv>=mx)return;p.exp+=amt;while(p.lv<mx&&p.exp>=needP(p)){p.exp-=needP(p);p.lv++;}if(p.lv>=mx){p.lv=mx;p.exp=0;}}
function lvUp(p,n){const mx=maxLvP(p);p.lv=Math.min(mx,p.lv+n);if(p.lv>=mx)p.exp=0;}
const stN=p=>{if(!(p&&isGuest(p.no))||isBd(p.no))return p.st+'단계';const t=gSer(p.no)==='s03'?'GUEST':'STARZ';return isGFinal(p.no)?t:(p.st===1?t+' 알':t+' 유체');};
const maxLvP=p=>isGFinal(p.no)?GUEST_MAX:isGuest(p.no)&&!isBd(p.no)?(p.st===1?G_EGG_LV:G_BABY_LV):maxLv(p.st);
const lineXP=p=>isZd(p.no)?(p.st>=10?1.5:1.1):1;
const needP=p=>isGFinal(p.no)?need(p.lv,9):isGuest(p.no)&&!isBd(p.no)?Math.round(need(p.lv,p.st===1?2:4)*.5):Math.round(need(p.lv,p.st)*lineXP(p));
function randG(){return GAUGES[Math.floor(rnd()*6)];}
function makeSick(p,t){if(p.sick==null){p.sick=t;SFX.play('sick');if(p.train)p.train=null;}}
/* ===== 선계수련 (12곳 · 10분~12시간) ===== */
const TMAP=['운무 계곡','청류 연못','송운 숲','홍염 고개','황토 평원','백금 협곡','현수 심연','오행 제단','천계 문턱','선계 정상','은하 운해','태초의 천궁'].map((n,i)=>({n,img:'m/t'+String(i+1).padStart(2,'0')+'.webp',xph:XPH[i]}));
const TDUR=[10,30,60,120,240,480,720],TEFF=[.85,.9,.95,1,1.05,1.1,1.15],TCOST=[1,3,6,13,28,58,90];
const durTxt=m=>m<60?Math.round(m)+'분':m%60?Math.floor(m/60)+'시간 '+Math.round(m%60)+'분':(m/60>=48&&m%1440===0?(m/1440)+'일':(m/60)+'시간');
const durMs=ms=>{const m=Math.round(ms/MIN);if(m>=1440){const d=Math.floor(m/1440),h=Math.round((m%1440)/60);return d+'일'+(h?' '+h+'시간':'');}return durTxt(m);};
TMAP.forEach((m,i)=>{const st=i+1,s=petStats(25,st,Math.ceil(maxLv(st)*.6),0);m.rec=powerOf(s);});
const ENC_W={egg:2,gear:4,kifind:8,dosa:8,susluck:10,blesssec:10,bless:14,luck:14,snack:14,lost:16};
const LUCK=[[2,4],[3,5],[3,6],[4,8],[5,10],[6,13],[7,16],[9,20],[11,25],[13,30],[16,36],[18,40]];
function trainCut(p){return 1-(1-gearSum(p).bell.train/100)*(1-samjokCut());}
function finishTraining(p,t){
 const tr=p.train,mp=TMAP[tr.m],hrs=TDUR[tr.d]/60,dur=Math.max(0,(tr.end-tr.start)-fixOverlap(p,tr.start,tr.end))/H,G=gearSum(p),m=.5*(1-G.decay/100);
 const ded=(k,rate)=>{p[k]=Math.max(0,p[k]-rate*dur*m);};ded('hu',huRate(p));ded('th',10);ded('cl',100/24);
 const ratio=(tr.cp!=null?tr.cp:cp(p))/mp.rec;let fail=8,great=12;if(ratio<1){fail=Math.min(85,8+(1-ratio)*70);great=4;}else if(ratio>=1.5){fail=4;great=20;}
 if((p.st||1)<=9){fail=Math.max(0,fail-relicV('fail'));great+=relicV('great');}
 const r=rnd()*100,out=r<fail?'fail':r<fail+great?'great':'ok';const noExp=out==='fail'&&ratio<.5;
 let exp=(noExp?0:mp.xph*hrs*TEFF[tr.d]*{fail:.3,ok:1,great:1.5}[out])*(1+(G.exp+flFrac(p,'tr',tr.start,tr.end)+HEART_BON[hearts(p)])/100)*expM()*welXpK(p);
 const lvFrom=p.lv;let coins=0,gearT=null,susK=null,kiK=null;
 const er=rnd()*100,en=er<1?3:er<6?2:er<16?1:0;
 const pool=Object.keys(ENC_W).filter(k=>(k!=='dosa'||p.st>=5));let encs=[];
 for(let j=0;j<en&&pool.length;j++){const tot=pool.reduce((s2,k)=>s2+ENC_W[k],0);let x=rnd()*tot,pick=pool.length-1;for(let z=0;z<pool.length;z++){x-=ENC_W[pool[z]];if(x<0){pick=z;break;}}encs.push(pool.splice(pick,1)[0]);}
 const has=k=>encs.includes(k);
 if(has('bless'))exp*=1.5;if(tr.seal)exp*=1.5;if(tr.xb)exp*=1+tr.xb;if(tr.fm)exp*=1+tr.fm;if(tr.fx)exp+=tr.fx;
 if(!noExp&&(p.st||1)<=9)exp+=relicV('xp')*hrs;
 addExp(p,Math.round(exp));
 if(has('luck')){const [lo,hi]=LUCK[Math.min(11,tr.m)];coins=lo+Math.floor(rnd()*(hi-lo+1));acc.coins+=coins;}
 let eggTo=null;if(has('egg'))eggTo=giveEgg(0);
 if(has('gear')){gearT=GT[Math.floor(rnd()*GT.length)];acc.gear.push(gearNew(gearT,0));}
 if(has('kifind')){kiK=GAUGES[Math.floor(rnd()*6)];acc.inv[KI[kiK]]=(acc.inv[KI[kiK]]||0)+3;}
 if(has('susluck')){susK='sus_s';acc.inv.sus_s=(acc.inv.sus_s||0)+1;}
 if(has('blesssec'))acc.inv.sec_bless=(acc.inv.sec_bless||0)+1;
 if(has('snack')){p.hu=Math.min(100,p.hu+30);p.th=Math.min(100,p.th+30);}
 if(has('lost'))addG(p,randG(),1);
 if(has('dosa'))lvUp(p,1);
 p.result={spot:mp.n,m:tr.m,out,noExp,encs,exp:Math.round(exp),lvFrom,lvTo:p.lv,coins,gearT,susK,kiK,eggBag:eggTo===-1,max:p.lv>=maxLvP(p)};
 p.train=null;
 const d=daily(p,t);if(autoOn(p)&&d.sleep<2){p.sleep=t+8*H;d.sleep++;}
}
// 시간 흐름 (성장 슬롯의 환수만): 반환 'vanish'면 소멸
function advance(p,to){
 let t=p.ts;if(!(to>t))return;let ev=false;
 while(t<to){
  let step=Math.min(to-t,10*MIN);
  if(p.train&&p.train.end>t&&p.train.end<t+step)step=p.train.end-t;
  if(p.errand&&p.errand.end>t&&p.errand.end<t+step)step=p.errand.end-t;
  if(p.sleep&&p.sleep>t&&p.sleep<t+step)step=p.sleep-t;
  if(p.fix&&p.fix>t&&p.fix<t+step)step=p.fix-t;
  if(p.fl&&p.fl.e>t&&p.fl.e<t+step)step=p.fl.e-t;
  if(p.sick!=null&&p.sick+24*H>t&&p.sick+24*H<t+step)step=p.sick+24*H-t;
  const h=step/H,G=gearSum(p),training=p.train&&t<p.train.end;
  const away=training||(p.errand&&t<p.errand.end);/* 수련·심부름 중에는 행동력 절반만 회복 */
  p.en=Math.min(maxEn(p),p.en+EN_REGEN*(away?EN_AWAY:1)*(1+(G.regen+flOn(p,'en',t))/100)*h);
  if(!training){
   const m=(p.fix&&t<p.fix&&t>=(p.fixS||0)?0:1)*(p.sleep&&t<p.sleep?.4:1)*(1-Math.max(G.decay,flOn(p,'lf',t))/100);
   p.hu=Math.max(0,p.hu-huRate(p)*m*h);p.th=Math.max(0,p.th-10*m*h);p.cl=Math.max(0,p.cl-(100/24)*m*h);
  }
  // 생활 수치 중 하나라도 10 이하면 시간당 호감도 -1, 호감도 0 이하면 병
  if(p.hu<=10||p.th<=10||p.cl<=10){p.acc.low=(p.acc.low||0)+h;while(p.acc.low>=1){p.acc.low-=1;addAff(p,-1);}}else p.acc.low=0;
  if(p.aff<=0&&p.sick==null){makeSick(p,t);ev=true;}
  t+=step;
  if(p.train&&t>=p.train.end){finishTraining(p,p.train.end);ev=true;}
  if(p.sleep&&t>=p.sleep)p.sleep=null;
  if(p.sick!=null&&t-p.sick>=24*H){p.ts=t;return 'vanish';}
 }
 p.ts=to;return ev?'event':null;
}
function tickAll(){let changed=false;acc.slots.forEach((p,i)=>{if(!p)return;const r=advance(p,now());if(acc.slots[i]&&p.errand&&now()>=p.errand.end){finishErrand(p);changed=true;}if(r==='vanish'){vanish(i,'병을 이기지 못하고 선계로 돌아갔어요.');changed=true;}else if(r)changed=true;});
 if(typeof vilTick==='function'&&vilTick())changed=true;if(hotCheck())changed=true;return changed;}
function vanish(i,msg){const p=acc.slots[i];SFX.play('sad');unequipAll(p);acc.notice[i]=NAMES[p.no]+'은(는) '+msg;acc.slots[i]=null;}
function unequipAll(p){if(p&&p.eq)GT.forEach(t=>{p.eq[t]=null;});}
/* ===== 진화 판정 ===== */
// 분기점(조건 있는 자식): 조건 2개짜리 우선 → 먼저 달성한 조건 → 무작위. 실패 시 none 그룹 풀(있으면) 무작위, 없으면 '조건 미충족' 대기
// 분기점이 아닌 구간: 다음 형태의 속성 게이지(이중 속성은 둘 다)가 가득 + 최대 레벨
function condOk(p,c){const m=typeof welKiK==='function'?welKiK(p):1;return Object.entries(c).every(([k,v])=>(p.g[k]||0)>=Math.ceil(v*m));}
function condT(p,c){return Math.max(...Object.keys(c).map(k=>p.gT[k]||0));}
/* 도깨비 계통: 한 모습이 여러 단계(st~st2)를 이어 가요. 구간 안에서는 같은 모습으로 단계만 올라요 */
const DK_SLOT=['yy','yy','fire','water','wood','metal','earth'];
function dkTargets(p){const f=FORMS[p.no],cap=gCapP(p),full=k=>cap>0&&(p.g[k]||0)>=cap,both=gEls(p.no),main=isTal(p.no)?both.slice(0,1):both;
 if(p.st<(f.st2||f.st))return main.every(full)?{list:[p.no],stay:1}:{stuck:true,needG:main};
 const R=DK_RULE[p.no];if(!R)return{done:true};
 const firstFull=ks=>ks.filter(full).sort((a,b)=>(p.gT[a]||0)-(p.gT[b]||0))[0];
 if(R.t==='one')return main.every(full)?{list:[R.to]}:{stuck:true,needG:main};
 /* 삼재: 6→7 같은 환수 6단계 최대 레벨 2마리 합성 · 8→9 오행 맞추기(틀리면 설화로 이탈) */
 if(R.t==='fuse')return main.every(full)?{list:[R.to],fuse:1}:{stuck:true,needG:main};
 if(R.t==='guess')return main.every(full)?{list:[R.to],guess:1,dev:R.dev}:{stuck:true,needG:main};
 if(R.t==='split')return main.every(full)?{list:R.l,w:R.w}:{stuck:true,needG:main};
 /* 탈: 6→7 이중 둘 다 → 정석 · 주속성만 → 무속 이탈 랜덤 / 9→10 이중 둘 다 채워야 진화 · 정석 p% · 나머지 탈 이탈 랜덤 */
 if(R.t==='tdual'){if(!main.every(full))return{stuck:true,needG:main};return both.every(full)?{list:[R.to]}:{list:R.dev};}
 if(R.t==='tdual10'){if(!both.every(full))return{stuck:true,needG:both};const q=(100-R.p)/R.dev.length;return{list:[R.to].concat(R.dev),w:[R.p].concat(R.dev.map(()=>q))};}
 if(R.t==='all6')return GAUGES.every(full)?{list:[R.to]}:{stuck:true,needG:GAUGES};
 if(R.t==='el'){const k=firstFull(['fire','water','wood','metal','earth','yy']);if(!k)return{stuck:true,needG:['fire','water','wood','metal','earth','yy'],any:1};return k==='yy'?{list:R.yy,w:[1,1]}:{list:[R.m[k]]};}
 if(R.t==='arrow'){const ks=[...new Set(DK_SLOT)],k=firstFull(ks);if(!k)return{stuck:true,needG:ks,any:1};const L=[],W=[];DK_SLOT.forEach((g,i)=>{if(g===k){L.push(R.s[i][0],R.s[i][1]);W.push(1,9);}});return{list:L,w:W};}
 return{done:true};}
function evoTargets(p){if(FORMS[p.no]&&FORMS[p.no].dk)return dkTargets(p);const kids=CHILD[p.no]||[];if(!kids.length)return{done:true};
 if(isGuest(p.no)&&!isBd(p.no))return{list:kids,guest:true};
 const br=kids.filter(k=>FORMS[k].cond);
 if(br.length){const ok=br.filter(k=>condOk(p,FORMS[k].cond));
  if(ok.length){const mk=Math.max(...ok.map(k=>Object.keys(FORMS[k].cond).length));let c=ok.filter(k=>Object.keys(FORMS[k].cond).length===mk);const t0=Math.min(...c.map(k=>condT(p,FORMS[k].cond)));c=c.filter(k=>condT(p,FORMS[k].cond)===t0);return{list:c};}
  if(POOL[p.no])return{list:POOL[p.no],pool:true};return{stuck:true};}
 const k=kids[0],need_=gEls(k),cap=gCapP(p),fl=e=>(p.g[e]||0)>=cap;if(need_.every(fl)&&(p.st<11||need_.length>=2||GAUGES.some(e=>!need_.includes(e)&&fl(e))))return{list:[k]};return{stuck:true,needG:need_};}
function evoCheck(p){
 if(isGFinal(p.no))return{done:true,reason:'스타즈렐름 환수는 더 진화하지 않고 Lv '+GUEST_MAX+'까지 성장해요'};
 const T=evoTargets(p);if(T.done)return{done:true,reason:'최종 형태예요'};
 const ml=maxLvP(p);
 if(p.lv<ml)return{ok:false,reason:'Lv '+ml+' 필요'};
 if(T.stuck)return{ok:false,stuck:true,reason:'진화 조건이 충족되지 않았어요'};
 if(p.sick!=null)return{ok:false,reason:'아파서 진화할 수 없어요'};
 if(p.train)return{ok:false,reason:'수련 중이에요'};
 if(p.errand)return{ok:false,reason:'심부름 중이에요'};
 if(p.sleep)return{ok:false,reason:'자는 중이에요'};
 {const yn=typeof ysEvoGate==='function'?ysEvoGate(p,T):null;if(yn)return{ok:false,reason:yn};}
 return{ok:true,list:T.list,guest:T.guest,w:T.w,stay:T.stay,fuse:T.fuse,guess:T.guess,dev:T.dev};
}
function evoPick(e){if(e.guest)return gRoll(e.list);if(e.w){const s=e.w.reduce((a,b)=>a+b,0);let r=rnd()*s;for(let i=0;i<e.list.length;i++){if((r-=e.w[i])<0)return e.list[i];}return e.list[e.list.length-1];}return e.list[Math.floor(rnd()*e.list.length)];}
function condText(no){return '';}
function dexAdd(no){if(!acc.dex[no])acc.dex[no]={d:dayKey(now()).slice(5).replace('-','.'),freed:false};}
function badgeOf(p){const e=evoCheck(p);return e.stuck?'wait':e.done?'final':'';}
// 각성: 최종 형태 + 최대 레벨 · 6단계 최종 ★1 · 9단계 ★3 · 12단계 ★5 · 재료는 주 속성 기운(이중 속성은 반씩)
function awakeCost(p){const s=(p.star||0)+1,n=STAR_COST[s-1],els=gEls(p.no);if(!els.length)return {};const r={},add=(k,v)=>{r[KI[k]]=(r[KI[k]]||0)+v;};
 if((s===3||s===5)&&!els.includes('yy')){const h=Math.ceil(n/2),each=Math.ceil(h/els.length);els.forEach(e=>add(e,each));add('yy',n-h);}else{const each=Math.ceil(n/els.length);els.forEach(e=>add(e,each));}return r;}
function awakeOk(p){const mx=STAR_MAX(p.no);if(!mx)return '각성할 수 없는 환수예요 (6·9·12단계 최종 형태만)';if((p.star||0)>=mx)return '최대 각성이에요 (★'+mx+')';if(p.lv<maxLvP(p))return '최대 레벨에서 각성할 수 있어요';return '';}
