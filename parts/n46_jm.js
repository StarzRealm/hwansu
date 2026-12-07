/* ================= 선계주막 · 마을 건물 · 생산 · 창고 · 장부 · 명성 (v296) =================
   - 중심부 5단계: 주막(4×4) + 생산 건물 6종(2×2) + 낚시터 · 건물 단계 없음
   - 생산: 칸마다 마을 환수 1마리 · 담당 속성이면 1단계 12시간 → 12단계 8시간, 다른 속성 12시간
     채집·수렵·과수원은 확률 생산 8개(한 칸 보관 2바퀴분 16개) · 가공소 8개 · 양조장 6병(숙성 3단계) · 훈연간 6개
   - 수확한 것은 주막 창고로 (재료별 99개) · 경영은 하루 1판(PC 웹 전용 · 모바일은 막아요)
   - 데이터: n46a_jmdata.js · 경영 미니게임: n46b_jmgame.js · 낚시: n46c_jmfish.js */
const JM_WH_CAP=99,JM_PEND=2;/* 창고 재료별 99 · 칸 보관 2바퀴분 */
const JM_BAN=['시발','씨발','병신','개새','좆','지랄','꺼져','섹스','보지','자지','fuck','shit','sex','운영자','관리자','admin'];
const JM_MOBILE=()=>{try{return matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<820||innerWidth<760;}catch(e){return false;}};
/* ----- 건물 ----- */
const JM_SIGN=[50,57.9,58,11.5]; /* 간판 칸 (그림 기준 %: 가운데 x, 가운데 y, 너비, 높이) */
Object.assign(BLD,{
 jm_house:{n:'선계주막',img:'jm_house',get src(){return 'jm/jm_house_'+(1+jmRank())+'.png';},fix:4,un:5,bt:12*H,cost:{c:3000,ki:{fire:100,water:100,wood:100,metal:100,earth:100}},jm:'house',d:'주막을 열어 하루 한 번 경영해요. 직원을 배치하고 장부에 메뉴를 올려요.',modal:u=>jmHouseModal(u),bub:o=>jmBubHouse(o)}});
Object.keys(JM_PB).forEach(k=>{const P=JM_PB[k];BLD['jm_'+k]={n:P.n,img:'jm_'+k,src:'jm/'+P.img+'.png',fix:2,un:5,bt:k==='fish'?4*H:8*H,cost:k==='fish'?{c:300,ki:{water:50}}:{c:500,ki:P.el==='yin'||P.el==='yang'?{yy:100}:{[P.el]:100}},jm:k,d:k==='fish'?'선계 연못에서 하루 15번 줄을 던져 물고기를 낚아요. 남는 물고기는 교환소에서 바꿔요.':'담당 속성 '+JM_ELN[P.el]+' · 칸마다 환수 1마리를 배치해요.',modal:u=>k==='fish'?jmFishModal(u):jmPbModal(u),bub:o=>jmBubPb(o)};});
const JM_BLDS=['jm_house','jm_gather','jm_hunt','jm_orchard','jm_process','jm_brew','jm_smoke','jm_fish'];
BLD_ORDER.push(...JM_BLDS);
Object.assign(SPR,{"jm_house_1":[128,173,64,140,38,112]});JM_BLDS.slice(1).forEach(k=>{SPR[BLD[k].img+'_1']=[64,86,32,69,2,56];});
/* SPR 키는 img+'_'+단계라서 주막 외형(평판 등급)이 바뀌어도 크기는 같아요 */
const jmB=k=>acc&&acc.vil&&acc.vil.b.find(b=>b.k===k&&b.lv>=1&&!b.bt);
/* ----- 상태 ----- */
function jmSt(){if(!acc.jm||typeof acc.jm!=='object')acc.jm={};const J=acc.jm;J.wh=J.wh||{};J.bt=J.bt||{};J.cup=J.cup||{};J.menu=J.menu||[];J.drinks=J.drinks||[];J.shelf=J.shelf||[];J.snack=J.snack||[];J.staff=J.staff||[];J.dex=J.dex||{};J.fdex=J.fdex||{};J.ages=J.ages||[null];J.rep=J.rep||0;J.tut=J.tut||0;J.regulars=J.regulars||[];return J;}
function jmRank(){const r=(acc&&acc.jm&&acc.jm.rep)||0;let k=0;JM_REP.forEach((x,i)=>{if(r>=x.need)k=i;});return k;}
const jmRankOk=key=>jmRank()>=JM_RK[key];
const whN=k=>(acc.jm&&acc.jm.wh[k])||0;
function whAdd(k,n){const J=jmSt();const room=JM_WH_CAP-(J.wh[k]||0),a=Math.max(0,Math.min(room,n));J.wh[k]=(J.wh[k]||0)+a;if(J.wh[k]<=0)delete J.wh[k];return a;}
function whTake(k,n){const J=jmSt();if((J.wh[k]||0)<n)return false;J.wh[k]-=n;if(J.wh[k]<=0)delete J.wh[k];return true;}
/* 병: J.bt[k]=[숙성1, 숙성2, 숙성3] 병 수 */
const btN=(k,a)=>{const b=(acc.jm&&acc.jm.bt[k])||[0,0,0];return a?b[a-1]||0:b[0]+b[1]+b[2];};
function btAdd(k,a,n){const J=jmSt();const b=J.bt[k]||(J.bt[k]=[0,0,0]);b[a-1]=Math.max(0,(b[a-1]||0)+n);if(!b[0]&&!b[1]&&!b[2])delete J.bt[k];}
/* 재료 하나를 갖고 있는지 (술 재료로 쓰는 청주는 병에서) */
const haveIng=(k,n)=>JM_BRW[k]?btN(k)>=n:whN(k)>=n;
function takeIng(k,n){if(JM_BRW[k]){for(let a=1;a<=3&&n>0;a++){const h=btN(k,a),t=Math.min(h,n);if(t){btAdd(k,a,-t);n-=t;}}return n<=0;}return whTake(k,n);}
/* 제작 한 번에 드는 재료: 생재료 4개를 재료 수로 나눠요 · 누룩·선계 누룩·청주(병)는 1개 */
function jmNeed(list){const one=['nuruk','seonnuruk','cheongju'],R={},main=list.filter(k=>!one.includes(k));list.filter(k=>one.includes(k)).forEach(k=>{R[k]=1;});
 const n=main.length;if(n===1)R[main[0]]=4;else if(n===2){R[main[0]]=2;R[main[1]]=2;}else if(n===3){R[main[0]]=2;R[main[1]]=1;R[main[2]]=1;}return R;}
/* 훈연간: 고기·생선 3 + 향신료 1 (재료 3개면 2·1·1) */
function jmNeedSnk(list){const R={};if(list.length===2){R[list[0]]=3;R[list[1]]=1;}else{R[list[0]]=2;R[list[1]]=1;R[list[2]]=1;}return R;}
const jmRecNeed=(kind,k)=>kind==='snk'?jmNeedSnk(JM_SNK[k][2]):jmNeed((kind==='prc'?JM_PRC:JM_BRW)[k][2]);
/* ----- 환수 · 속성 ----- */
const jmEl=p=>String(ELOF[p.no]||'').split('|')[0];
const jmEl2=p=>String(ELOF[p.no]||'').split('|')[1]||null;
const jmPet=born=>vilPets().find(q=>q.born===born)||null;
function jmCycle(P,p){if(!p)return 12*H;return jmEl(p)===P.el?12*H-(Math.min(12,p.st||1)-1)*(4*H/11):12*H;}
/* ----- 생산 칸 ----- */
function jmPbSt(b){const P=JM_PB[b.k.slice(3)];if(!b.jm)b.jm={n:P.slot[0],s:[]};const J=b.jm;while(J.s.length<J.n)J.s.push({pet:null,job:null,pend:{}});
 J.s.forEach(s=>{s.pend=s.pend||{};if(s.pet!=null){const p=jmPet(s.pet);if(!p||p.vb!==b.u){s.pet=null;if(P.kind==='raw')s.job=null;}}});return J;}
const pendN=s=>Object.values(s.pend||{}).reduce((a,c)=>a+c,0);
function jmRollRaw(P,p){const src=P===JM_PB.gather?'gather':P===JM_PB.hunt?'hunt':'orchard',st=Math.min(12,(p&&p.st)||1),band=jmBand(jmEl(p)===P.el?st:Math.max(1,st-3)),T=JM_TIERP[band];
 let r=rnd()*100,tier=0;for(let i=0;i<5;i++){r-=T[i];if(r<0){tier=i;break;}}const pool=Object.keys(JM_ING).filter(k=>JM_ING[k][1]===src&&JM_ING[k][2]===tier);const tw=pool.reduce((a,k)=>a+JM_ING[k][3],0);let x=rnd()*tw;for(const k of pool){x-=JM_ING[k][3];if(x<0)return k;}return pool[0];}
function jmPbTick(b,t){if(!b.k.startsWith('jm_')||b.k==='jm_house'||b.k==='jm_fish'||b.lv<1||b.bt)return false;const P=JM_PB[b.k.slice(3)],J=jmPbSt(b);let ch=false;
 J.s.forEach(s=>{const p=s.pet!=null?jmPet(s.pet):null;
  if(P.kind==='raw'){if(!p){s.job=null;return;}if(!s.job&&pendN(s)<P.out*JM_PEND){s.job={s:t,e:t+jmCycle(P,p)};ch=true;}
   while(s.job&&t>=s.job.e){for(let i=0;i<P.out;i++){const k=jmRollRaw(P,p);s.pend[k]=(s.pend[k]||0)+1;}const e=s.job.e;s.job=pendN(s)<P.out*JM_PEND?{s:e,e:e+jmCycle(P,p)}:null;ch=true;}}
  else if(s.job&&!s.job.done&&t>=s.job.e){s.job.done=1;ch=true;}});
 return ch;}
function jmTick(){if(!acc||!acc.vil)return false;let ch=false;const t=now();acc.vil.b.forEach(b=>{if(jmPbTick(b,t))ch=true;});if(acc.jm)jmStaffClean();return ch;}
function jmStaffClean(){const J=jmSt(),h=jmB('jm_house');J.staff=J.staff.filter(id=>{const p=jmPet(id);return p&&h&&p.vb===h.u;});}
/* 수확 → 창고 */
function jmCollect(b,quiet){const P=JM_PB[b.k.slice(3)],J=jmPbSt(b),got={};let lost=0;
 J.s.forEach(s=>{if(P.kind==='raw'){Object.keys(s.pend).forEach(k=>{const a=whAdd(k,s.pend[k]);got[k]=(got[k]||0)+a;lost+=s.pend[k]-a;});s.pend={};if(s.pet!=null&&!s.job){const p=jmPet(s.pet);if(p)s.job={s:now(),e:now()+jmCycle(P,p)};}}
  else if(s.job&&s.job.done&&P.kind!=='brw'){const a=whAdd(s.job.k,s.job.n);got[s.job.k]=(got[s.job.k]||0)+a;lost+=s.job.n-a;s.job=null;}});
 const ks=Object.keys(got).filter(k=>got[k]>0);if(!quiet){if(ks.length){SFX.play('coins');toast('창고로 '+ks.map(k=>jmInfo(k).n+' +'+got[k]).join(', ')+(lost?' (창고가 가득 차서 '+lost+'개는 버려졌어요)':''));}else toast('수확할 게 없어요.');}return ks.length;}
/* 제작 시작 */
function jmStart(b,i,k){const P=JM_PB[b.k.slice(3)],J=jmPbSt(b),s=J.s[i],p=s&&s.pet!=null?jmPet(s.pet):null;if(!s||s.job)return;if(!p)return toast('먼저 환수를 배치해 주세요.');
 const D=(P.kind==='prc'?JM_PRC:P.kind==='brw'?JM_BRW:JM_SNK)[k];if(!D)return;const cap=jmEl(p)===P.el?jmMake(p.st||1):5;if(D[1]<cap)return toast('이 환수로는 '+cap+'등급까지 만들 수 있어요.');
 const need=jmRecNeed(P.kind,k),lack=Object.keys(need).filter(x=>!haveIng(x,need[x]));if(lack.length)return toast('재료가 부족해요: '+lack.map(x=>jmInfo(x).n+' '+need[x]).join(', '));
 Object.keys(need).forEach(x=>takeIng(x,need[x]));const t=now();s.job={k,n:P.out,s:t,e:t+jmCycle(P,p)};SFX.play('build');toast(jmInfo(k).n+' 만들기 시작! ('+durK(s.job.e-t)+')');commit();}
/* 양조장: 담근 지 지나면 1단계 숙성 → 그대로 두면 12시간마다 한 단계(최대 3) · 숙성칸으로 옮기면 담그는 칸이 비어요 */
const jmAgeOf=(t0,a0)=>Math.min(3,(a0||1)+Math.floor(Math.max(0,now()-t0)/(12*H)));
function jmBrewTake(b,i){const s=jmPbSt(b).s[i];if(!s||!s.job||!s.job.done)return;const a=jmAgeOf(s.job.e,1);btAdd(s.job.k,a,s.job.n);toast(jmInfo(s.job.k).n+' '+s.job.n+'병을 창고로 옮겼어요. (숙성 '+a+'단계)');s.job=null;SFX.play('coins');commit();}
function jmBrewAge(b,i){const J=jmSt(),s=jmPbSt(b).s[i];if(!s||!s.job||!s.job.done)return;const free=J.ages.findIndex(x=>!x);if(free<0)return toast('숙성칸이 가득 찼어요.');J.ages[free]={k:s.job.k,n:s.job.n,a0:jmAgeOf(s.job.e,1),t:now()};s.job=null;SFX.play('equip');toast('숙성칸으로 옮겼어요. 12시간마다 한 단계씩 익어요 (최대 3단계).');commit();}
function jmAgeTake(i){const J=jmSt(),x=J.ages[i];if(!x)return;const a=jmAgeOf(x.t,x.a0);btAdd(x.k,a,x.n);J.ages[i]=null;SFX.play('coins');toast(jmInfo(x.k).n+' '+x.n+'병 · 숙성 '+a+'단계를 창고로 옮겼어요.');commit();}
/* 칸 늘리기 */
function jmSlotUp(b){const P=JM_PB[b.k.slice(3)],J=jmPbSt(b),n=J.n+1,U=P.up[n];if(!U)return;if(!jmRankOk(U[0]))return toast('주막 명성 '+JM_REP[JM_RK[U[0]]].n+' 등급부터 늘릴 수 있어요.');if(acc.coins<U[1])return toast('환수코인이 부족해요.');
 confirmBox('칸 늘리기',P.n+' '+n+'번째 칸을 '+fmt(U[1])+'환수코인으로 열까요?',()=>{if(acc.coins<U[1]||jmPbSt(b).n!==n-1)return;acc.coins-=U[1];jmPbSt(b).n=n;SFX.play('fanfare');toast(P.n+' 칸이 '+n+'개가 됐어요!');commit();jmPbModal(b.u);});}
function jmAgeUp(){const J=jmSt(),n=J.ages.length+1,U=JM_AGE_UP[n];if(!U)return;if(!jmRankOk(U[0]))return toast('주막 명성 '+JM_REP[JM_RK[U[0]]].n+' 등급부터 늘릴 수 있어요.');if(acc.coins<U[1])return toast('환수코인이 부족해요.');
 confirmBox('숙성칸 늘리기','숙성칸 '+n+'번째를 '+fmt(U[1])+'환수코인으로 열까요?',()=>{if(acc.coins<U[1]||jmSt().ages.length!==n-1)return;acc.coins-=U[1];jmSt().ages.push(null);SFX.play('fanfare');commit();jmPbModal(jmB('jm_brew').u);});}
/* 배치 */
function jmFreePets(){return vilPets().filter(p=>!p.vb&&!(typeof isYs==='function'&&isYs(p.no)));}
function jmAssign(b,i,born){const p=jmPet(born);if(!p||p.vb)return;if(b.k==='jm_house'){const J=jmSt(),mx=JM_REP[jmRank()].staff;if(J.staff.length>=mx)return toast('직원 칸이 가득 찼어요 ('+mx+'칸).');J.staff.push(born);}
 else{const s=jmPbSt(b).s[i];if(!s||s.pet!=null)return;s.pet=born;if(JM_PB[b.k.slice(3)].kind==='raw'&&!s.job&&pendN(s)<JM_PB[b.k.slice(3)].out*JM_PEND)s.job={s:now(),e:now()+jmCycle(JM_PB[b.k.slice(3)],p)};}
 p.vb=b.u;SFX.play('equip');toast(NAMES[p.no]+'을(를) '+BLD[b.k].n+'에 배치했어요.');commit();}
function jmUnassign(b,born){const p=jmPet(born);if(!p)return;if(b.k==='jm_house'){const J=jmSt();J.staff=J.staff.filter(x=>x!==born);}else jmPbSt(b).s.forEach(s=>{if(s.pet===born){s.pet=null;if(JM_PB[b.k.slice(3)].kind==='raw')s.job=null;}});
 if(p.vb===b.u)p.vb=null;const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];SFX.play('clank');commit();}
function jmPickModal(u,i){const b=bOf(u),L=document.getElementById('layer'),F=jmFreePets(),P=b.k==='jm_house'?null:JM_PB[b.k.slice(3)];
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="환수 배치"><b class="serif" style="font-size:20px">'+esc(BLD[b.k].n)+'에 배치할 환수</b><p class="muted" style="color:#c9d8d5;margin:0">'+(P?'담당 속성 <b>'+JM_ELN[P.el]+'</b> 환수면 단계가 높을수록 빨라지고 좋은 것이 나와요.':'주 속성이 역할을 정해요: 화 요리 · 수 음료 · 목 서빙 · 금 치우기 · 토 계산·문지기 · 음양 만능(75%)')+'</p><div class="bmlist">'+
  (F.length?F.map(p=>{const e=jmEl(p),ok=P?e===P.el:!!JM_ROLE[e];return '<button class="btn teal bmrow" data-jmas="'+u+':'+i+':'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><span>'+esc(NAMES[p.no])+' · '+stN(p)+' · '+(JM_ELN[e]||elName(ELOF[p.no]))+(ok?' ✓':'')+'<small>'+(P?(e===P.el?durK(jmCycle(P,p))+'마다 · '+jmMake(p.st||1)+'등급까지':'다른 속성 · 12시간 · 5등급만'):jmRoleTxt(p))+'</small></span></button>';}).join(''):'<p class="muted">배치할 수 있는 마을 환수가 없어요.</p>')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
/* ----- 생산 건물 창 ----- */
function jmPbModal(u){const b=bOf(u);if(!b)return;jmTick();const P=JM_PB[b.k.slice(3)],J=jmPbSt(b),L=document.getElementById('layer'),t=now();
 let h='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="'+esc(P.n)+'"><div class="bmh"><img class="px" src="'+OGI(P.img)+'" alt="" data-emo="🏠"><div><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(P.n)+'</b> <span class="chip">담당 '+JM_ELN[P.el]+'</span><div class="muted" style="color:#c9d8d5">담당 속성 환수: 1단계 12시간 → 12단계 8시간 · 다른 속성 12시간'+(P.kind==='raw'?' · 한 바퀴에 8개 · 칸마다 2바퀴(16개)까지 쌓여요':P.kind==='brw'?' · 한 번에 6병 (1병 = 경영 4잔)':' · 한 번에 '+P.out+'개')+'</div></div></div>';
 J.s.forEach((s,i)=>{const p=s.pet!=null?jmPet(s.pet):null;h+='<div class="bmsec jmslot"><b>'+(i+1)+'번 칸</b>'+(p?'<button class="bmp" data-jmun="'+u+':'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'<br>'+stN(p)+' · '+(JM_ELN[jmEl(p)]||'?')+(jmEl(p)===P.el?' ✓':'')+'</small><span>빼기</span></button>':'<button class="bmp add" data-jmpick="'+u+':'+i+'">＋<small>환수 배치</small></button>');
  if(P.kind==='raw'){const n=pendN(s);h+='<div class="jmst">'+(s.job?pgBar(s.job.s,s.job.e,'big'):p?'<small class="warn">보관이 가득 찼어요 · 수확하면 다시 시작해요</small>':'<small class="muted">환수를 배치하면 시작해요</small>')+'<div class="jmpend">'+Object.keys(s.pend).map(k=>'<span class="jmchip">'+jmIco(k)+'<b>'+esc(jmInfo(k).n)+'</b>×'+s.pend[k]+'</span>').join('')+'</div><small>보관 '+n+' / '+P.out*JM_PEND+'</small></div>';}
  else if(s.job){const done=s.job.done;h+='<div class="jmst"><span class="jmchip">'+jmIco(s.job.k)+'<b>'+esc(jmInfo(s.job.k).n)+'</b>×'+s.job.n+'</span>'+(done?(P.kind==='brw'?'<small>숙성 '+jmAgeOf(s.job.e,1)+'단계 · 그대로 두면 12시간마다 익어요(이 칸은 못 써요)</small><div class="jmbtns"><button class="btn sm teal" data-jmbt="'+u+':'+i+'">창고로 꺼내기</button><button class="btn sm" data-jmag="'+u+':'+i+'">숙성칸으로 옮기기</button></div>':'<button class="btn sm teal" data-jmcol="'+u+'">창고로 받기</button>'):pgBar(s.job.s,s.job.e,'big'))+'</div>';}
  else if(p){const cap=jmEl(p)===P.el?jmMake(p.st||1):5,R=P.kind==='prc'?JM_PRC:P.kind==='brw'?JM_BRW:JM_SNK;
   h+='<div class="jmrecs">'+Object.keys(R).map(k=>{const D=R[k],need=jmRecNeed(P.kind,k),ok=D[1]>=cap,has=Object.keys(need).every(x=>haveIng(x,need[x]));return '<button class="jmrec'+(ok?'':' lock')+(has?'':' lack')+'" data-jmmk="'+u+':'+i+':'+k+'" '+(ok?'':'disabled')+'>'+jmIco(k)+'<span><b>'+esc(D[0])+'</b> <i>'+D[1]+'등급</i><small>'+Object.keys(need).map(x=>esc(jmInfo(x).n)+' '+need[x]+'<em>('+(JM_BRW[x]?btN(x):whN(x))+')</em>').join(' · ')+'</small></span></button>';}).join('')+'</div>';}
  else h+='<small class="muted">환수를 배치하면 만들 수 있어요</small>';
  h+='</div>';});
 const U=P.up[J.n+1];if(U)h+='<div class="bmrow"><span>'+(J.n+1)+'번째 칸: 명성 '+JM_REP[JM_RK[U[0]]].n+' · '+fmt(U[1])+'코인</span><button class="btn sm" data-jmslot="'+u+'" '+(jmRankOk(U[0])?'':'disabled')+'>칸 늘리기</button></div>';
 if(P.kind==='brw'){const A=jmSt().ages;h+='<div class="bmsec"><b>숙성칸</b> <small class="muted" style="color:#c9d8d5">환수 없이 12시간마다 한 단계씩 익어요 (최대 3단계)</small>'+A.map((x,i)=>x?'<div class="bmrow"><span class="jmchip">'+jmIco(x.k)+'<b>'+esc(jmInfo(x.k).n)+'</b>×'+x.n+' · 숙성 '+jmAgeOf(x.t,x.a0)+'단계</span><button class="btn sm" data-jmagt="'+i+'">창고로</button></div>':'<div class="bmrow"><small class="muted">'+(i+1)+'번 숙성칸 · 비어 있어요</small></div>').join('')+(JM_AGE_UP[A.length+1]?'<div class="bmrow"><span>숙성칸 '+(A.length+1)+'번째: 명성 '+JM_REP[JM_RK[JM_AGE_UP[A.length+1][0]]].n+' · '+fmt(JM_AGE_UP[A.length+1][1])+'코인</span><button class="btn sm" data-jmageup="1" '+(jmRankOk(JM_AGE_UP[A.length+1][0])?'':'disabled')+'>늘리기</button></div>':'')+'</div>';}
 if(P.kind==='raw'&&J.s.some(s=>pendN(s)))h+='<button class="btn teal" data-jmcol="'+u+'">모두 창고로 수확</button>';
 L.innerHTML=h+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function jmBubPb(o){if(o.bt||o.lv<1||VS.visiting)return '';if(o.k==='jm_fish'){const n=jmFishLeft();return n>0?'<button class="vbub" data-jmfish="1" style="top:-6px">'+ogImg('jm_float','🎣')+'<b>'+n+'</b></button>':'';}
 const P=JM_PB[o.k.slice(3)],J=jmPbSt(o);if(P.kind==='raw'){const n=J.s.reduce((a,s)=>a+pendN(s),0);if(!n)return '';const k=Object.keys(J.s.find(s=>pendN(s)).pend)[0];return '<button class="vbub'+(J.s.some(s=>pendN(s)>=P.out*JM_PEND)?' full':'')+'" data-jmcol="'+o.u+'" style="top:-6px">'+jmIco(k,'')+'<b>'+n+'</b></button>';}
 const d=J.s.find(s=>s.job&&s.job.done);return d?'<button class="vbub full" data-jmopen="'+o.u+'" style="top:-6px">'+jmIco(d.job.k,'')+'<b>완성</b></button>':'';}
/* ----- 창고 ----- */
function jmWhModal(){const J=jmSt(),L=document.getElementById('layer');const grp=[['재료',k=>JM_ING[k]],['물고기',k=>JM_FISH[k]],['가공품',k=>JM_PRC[k]],['간식',k=>JM_SNK[k]]];
 let h='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="창고"><b class="serif" style="font-size:22px;color:#ffd36e">주막 창고</b><small class="muted" style="color:#c9d8d5">재료별 99개까지 보관해요 · 경영에서 쓴 재료는 사라져요</small>';
 grp.forEach(([n,f])=>{const ks=Object.keys(J.wh).filter(f).sort((a,b)=>jmInfo(b).g-jmInfo(a).g);h+='<div class="bmsec"><b>'+n+'</b><div class="jmgrid">'+(ks.length?ks.map(k=>'<span class="jmchip" title="'+esc(jmInfo(k).n)+'">'+jmIco(k)+'<b>'+esc(jmInfo(k).n)+'</b>×'+J.wh[k]+'</span>').join(''):'<small class="muted">없어요</small>')+'</div></div>';});
 const bk=Object.keys(J.bt);h+='<div class="bmsec"><b>음료·술 (병)</b><div class="jmgrid">'+(bk.length?bk.map(k=>'<span class="jmchip">'+jmIco(k)+'<b>'+esc(jmInfo(k).n)+'</b>'+J.bt[k].map((n,a)=>n?' '+ogImg('jm_age_'+(a+1),'🏺','jmage')+'×'+n:'').join('')+'</span>').join(''):'<small class="muted">없어요</small>')+'</div></div>';
 L.innerHTML=h+'<button class="btn ghost" data-jmhome="1" style="width:100%">주막으로</button></div></div>';}
/* ----- 직원 ----- */
const JM_ROLE={fire:'요리사',water:'바텐더',wood:'서빙',metal:'정리',earth:'계산·문지기',yin:'만능',yang:'만능'};
function jmRoleTxt(p){const e=jmEl(p),r=JM_ROLE[e];if(!r)return '역할 없음 (다른 속성)';const sp=jmSpd(p);return r+(e==='fire'||e==='water'?' · '+jmCan(p.st||1)+'등급까지':e==='yin'||e==='yang'?' · '+jmCanYY(p.st||1)+'등급까지 · 75%':'')+' · 속도 '+sp.toFixed(2)+'배';}
const jmSpd=p=>Math.min(2,1+.5*Math.sqrt(Math.max(0,cp(p))/3000))*(typeof JM_STF!=='undefined'?JM_STF[Math.max(1,Math.min(12,p.st||1))]||1:1);
function jmStaff(){const J=jmSt();return J.staff.map(jmPet).filter(Boolean);}
/* 지금 직원으로 열리는 요리·음료 최고 등급 */
function jmCapOf(role){const S2=jmStaff();let c=6;S2.forEach(p=>{const e=jmEl(p);if((role==='cook'&&e==='fire')||(role==='bar'&&e==='water'))c=Math.min(c,jmCan(p.st||1));if(e==='yin'||e==='yang')c=Math.min(c,jmCanYY(p.st||1));});return c===6?5:c;}
/* ----- 주막 창 ----- */
function jmTaste(){const L=Object.keys(JM_TASTE),d=dayKey(now());let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;return L[h%L.length];}
function jmPlayed(){const J=jmSt();return J.play===dayKey(now());}
/* 운영자가 이름을 초기화했으면 (접속 중이어도) 다음에 주막을 열 때 새로 짓기 */
let jmResetChk=0;async function jmResetCheck(){if(jmResetChk)return;jmResetChk=1;try{const d=await db.doc('jmreset/'+acc.uid).get();if(d.exists){const J=jmSt(),t=d.data().t||0;if(t>(J.resetSeen||0)){J.resetSeen=t;J.name='';J.nameAt=0;save();toast('운영자가 주막 이름을 초기화했어요. 새 이름을 지어 주세요.');}}}catch(e){}}
function jmHouseModal(u){const b=bOf(u)||jmB('jm_house');if(!b)return;const J=jmSt();jmTick();if(!jmResetChk){jmResetCheck().then(()=>jmHouseModal(u));return;}if(!J.name)return jmNameModal(true);const L=document.getElementById('layer'),rk=jmRank(),R=JM_REP[rk],nx=JM_REP[rk+1],S2=jmStaff(),tst=jmTaste();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="선계주막"><div class="jmhead"><div class="jmhimg"><img class="px" src="'+OGI('jm_house_'+(rk+1))+'" alt="" data-emo="🏮"><span class="jmsign">'+esc(J.name)+'</span></div><div><b class="serif" style="font-size:24px;color:#ffd36e">'+esc(J.name)+'</b><div class="jmrank">'+ogImg('jm_rank_'+(rk+1),'🏅','jmmedal')+' 명성 <b>'+R.n+'</b> · '+J.rep+(nx?' / '+nx.need:'')+'</div><div class="jmtaste">'+ogImg('jm_taste_'+tst,'🍚','jmtic')+' 오늘은 <b>'+JM_TASTE[tst]+'</b>이(가) 당기는 날</div></div></div>'+
  '<div class="jmbtns big"><button class="btn teal" data-jmplay="1" '+(jmPlayed()?'disabled':'')+'>'+(jmPlayed()?'오늘 경영 끝 (내일 오전 6시)':'주막 경영하기 · 오늘 1번')+'</button><button class="btn" data-jmmenu="1">장부</button><button class="btn" data-jmwh="1">창고</button><button class="btn soft" data-jmrep="1">명성</button><button class="btn soft" data-jmdex="1">도감</button><button class="btn soft" data-jmname="1">이름 바꾸기</button></div>'+
  (JM_MOBILE()?'<p class="warn" style="margin:0">경영은 PC 웹에서만 할 수 있어요. 장부·창고·생산 건물·낚시는 모바일에서도 돼요.</p>':'')+
  '<div class="bmsec"><b>직원 '+S2.length+' / '+R.staff+'</b> <small class="muted" style="color:#c9d8d5">주 속성이 역할 · 단계가 다룰 등급 · 전투력이 속도</small><div class="bmpets">'+S2.map(p=>'<button class="bmp" data-jmun="'+b.u+':'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'<br>'+esc(jmRoleTxt(p))+'</small><span>빼기</span></button>').join('')+(S2.length<R.staff?'<button class="bmp add" data-jmpick="'+b.u+':0">＋<small>직원 배치</small></button>':'')+'</div>'+
  '<small class="muted jmtip">화·수는 꼭 두세요 — 요리와 술은 직원 단계가 등급을 정해요. 직원 칸이 3개인 초반에는 화·수 + 음양이 좋아요. 도둑이 신경 쓰이면 토, 손님이 밀리면 목·금을 넣어요.</small></div>'+
  '<div class="bmsec"><b>오늘의 장부</b><div class="jmgrid">'+(J.menu.length?J.menu.map(k=>'<span class="jmchip">'+(J.dex[k]?jmIco(k):ogImg('q_64','❔','jmic'))+'<b>'+esc(jmInfo(k).n)+'</b><i>'+jmInfo(k).g+'등급</i></span>').join(''):'<small class="muted">장부에 메뉴가 없어요</small>')+J.drinks.map(d=>'<span class="jmchip">'+jmIco(d.k)+'<b>'+esc(jmInfo(d.k).n)+'</b>'+ogImg('jm_age_'+d.a,'🏺','jmage')+'×'+btN(d.k,d.a)+'병</span>').join('')+'</div></div>'+
  '<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function jmBubHouse(o){if(o.bt||o.lv<1)return '';const J=acc.jm;return '<span class="jmsign v" style="left:'+JM_SIGN[0]+'%;top:'+JM_SIGN[1]+'%;width:'+JM_SIGN[2]+'%;height:'+JM_SIGN[3]+'%">'+esc((J&&J.name)||'선계주막')+'</span>'+(!VS.visiting&&J&&J.name&&!jmPlayed()?'<button class="vbub full" data-jmopen="'+o.u+'" style="top:-4px">'+ogImg('jm_pot_1','🍲')+'<b>경영</b></button>':'');}
/* ----- 이름 ----- */
function jmNameOk(s){s=String(s||'').trim();if(!s)return '';if(!/^[가-힣A-Za-z0-9 ]{2,8}$/.test(s)||/ {2,}/.test(s)||(s.match(/ /g)||[]).length>1)return null;const low=s.toLowerCase().replace(/ /g,'');if(JM_BAN.some(w=>low.includes(w)))return null;return s;}
function jmNameModal(first){const J=jmSt(),L=document.getElementById('layer');const can=first||!J.nameAt||now()-J.nameAt>=7*24*H;
 L.innerHTML='<div class="overlay"><form class="modal" data-jmnamef="1" onsubmit="return false" role="dialog" aria-label="주막 이름"><b class="serif" style="font-size:22px;color:#ffd36e">'+(first?'주막 이름 짓기':'주막 이름 바꾸기')+'</b><p class="muted" style="color:#c9d8d5;margin:0">2~8글자 (한글·영문·숫자, 띄어쓰기 1칸까지) · 비워 두면 「'+esc(acc.nick||acc.id)+'의 주막」이 돼요.'+(first?'':' 이름은 7일에 한 번 무료로 바꿀 수 있어요.')+'</p>'+
  (can?'<input id="jmNameI" type="text" maxlength="8" value="'+esc(first?'':J.name||'')+'" placeholder="'+esc((acc.nick||acc.id).slice(0,5))+'의 주막" style="width:100%;font-size:18px;padding:8px"><button class="btn teal" data-jmnamego="1">정하기</button>':'<p class="warn">다음 변경은 '+durK(7*24*H-(now()-J.nameAt))+' 뒤에 할 수 있어요.</p>')+(first?'':'<button class="btn ghost" data-jmhome="1">취소</button>')+'</form></div>';setTimeout(()=>{const i=document.getElementById('jmNameI');if(i)i.focus();},50);}
function jmNameSet(){const J=jmSt(),i=document.getElementById('jmNameI'),v=jmNameOk(i&&i.value);if(v===null)return toast('2~8글자 한글·영문·숫자로, 띄어쓰기는 1칸까지 · 쓸 수 없는 말이 있어요.');
 const first=!J.name;J.name=v||((acc.nick||acc.id).slice(0,5)+'의 주막');if(!first)J.nameAt=now();SFX.play('fanfare');toast('주막 이름: 「'+J.name+'」');commit();if(J.tut&&J.tut<99)return jmTutGo();jmHouseModal();}
/* ----- 장부 (메뉴 6 · 음료 3 · 선반 20 · 간식 접시 6) ----- */
function jmMenuModal(){const J=jmSt(),L=document.getElementById('layer'),cc=jmCapOf('cook'),bc=jmCapOf('bar'),tab=S.jmTab||'menu';
 const tb=[['menu','메뉴 '+J.menu.length+'/'+JM_GAME.menu],['drink','음료·술 '+J.drinks.length+'/'+JM_GAME.drinks],['shelf','선반 '+J.shelf.length+'/'+JM_GAME.shelf],['snack','간식 '+J.snack.length+'/'+JM_GAME.snk]];
 let body='';
 if(tab==='menu')body='<small class="muted jmtip">요리 화 직원이 '+cc+'등급까지 열어요 · 재료 칸은 처음 만들어야 보여요 · 오늘의 입맛: '+JM_TASTE[jmTaste()]+'</small><div class="jmrecs">'+Object.keys(JM_DISH).sort((a,b)=>JM_DISH[b][1]-JM_DISH[a][1]).map(k=>{const D=JM_DISH[k],on=J.menu.includes(k),lock=D[1]<cc,kn=J.dex[k];return '<button class="jmrec'+(on?' on':'')+(lock?' lock':'')+'" data-jmmenuk="'+k+'" '+(lock?'disabled':'')+'>'+(kn?jmIco(k):ogImg('q_64','❔','jmic'))+'<span><b>'+esc(D[0])+'</b> <i>'+D[1]+'등급 · '+JM_TASTE[D[3]]+'</i><small>'+(kn?D[2].map(x=>esc(jmInfo(x).n)+'('+(JM_BRW[x]?btN(x):whN(x))+')').join(' · '):'재료 '+D[2].length+'개 · '+JM_TIERN[5-D[1]]+' 재료 · ? ? ?')+'</small></span></button>';}).join('')+'</div>';
 if(tab==='drink'){const L2=[];Object.keys(J.bt).forEach(k=>[1,2,3].forEach(a=>{if(btN(k,a))L2.push([k,a]);}));body='<small class="muted jmtip">바텐더 수 직원이 '+bc+'등급까지 따라요 · 1병 = 4잔 · 숙성이 높을수록 잔당 점수가 커요</small><div class="jmrecs">'+(L2.length?L2.map(([k,a])=>{const D=JM_BRW[k],on=J.drinks.some(d=>d.k===k&&d.a===a),lock=D[1]<bc;return '<button class="jmrec'+(on?' on':'')+(lock?' lock':'')+'" data-jmdrk="'+k+':'+a+'" '+(lock?'disabled':'')+'>'+jmIco(k)+'<span><b>'+esc(D[0])+'</b> <i>'+D[1]+'등급 · '+(D[3]==='s'?'술':'음료')+' · 숙성 '+a+'</i><small>'+btN(k,a)+'병 · 잔당 '+JM_CUP[D[1]][a-1]+'점</small></span></button>';}).join(''):'<p class="muted">창고에 병이 없어요. 양조장에서 담가 와요.</p>')+'</div>';}
 if(tab==='shelf'){const ks=Object.keys(J.wh).filter(k=>JM_ING[k]||JM_FISH[k]||JM_PRC[k]).sort((a,b)=>jmInfo(b).g-jmInfo(a).g);const need=new Set();J.menu.forEach(m=>{if(J.dex[m])JM_DISH[m][2].forEach(x=>need.add(x));});
  body='<small class="muted jmtip">경영 중에는 선반 재료만 쓸 수 있어요 · 칸 하나에 그 재료를 창고에 있는 만큼(최대 99) 올려요 · 쓰지 않은 재료는 창고로 돌아와요</small><div class="jmbtns"><button class="btn sm soft" data-jmshelfauto="1">아는 레시피 재료 자동으로 올리기</button><button class="btn sm ghost" data-jmshelfclr="1">비우기</button></div><div class="jmrecs">'+(ks.length?ks.map(k=>{const on=J.shelf.includes(k);return '<button class="jmrec sm'+(on?' on':'')+(need.has(k)?' need':'')+'" data-jmshelfk="'+k+'">'+jmIco(k)+'<span><b>'+esc(jmInfo(k).n)+'</b><small>×'+J.wh[k]+'</small></span></button>';}).join(''):'<p class="muted">창고가 비어 있어요.</p>')+'</div>';}
 if(tab==='snack'){const ks=Object.keys(J.wh).filter(k=>JM_SNK[k]);body='<small class="muted jmtip">기다리는 손님에게 내주면 인내심이 차요 (판당 최대 6번) · 간식은 점수를 주지 않아요</small><div class="jmrecs">'+(ks.length?ks.map(k=>{const n=J.snack.filter(x=>x===k).length;return '<button class="jmrec sm'+(n?' on':'')+'" data-jmsnk="'+k+'">'+jmIco(k)+'<span><b>'+esc(jmInfo(k).n)+'</b><small>인내심 +'+JM_SNK_PAT[JM_SNK[k][1]]+'% · ×'+J.wh[k]+(n?' · 접시 '+n:'')+'</small></span></button>';}).join(''):'<p class="muted">간식이 없어요. 훈연간에서 만들어 와요.</p>')+'</div>'+(J.snack.length?'<button class="btn sm ghost" data-jmsnkclr="1">접시 비우기</button>':'');}
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="장부"><b class="serif" style="font-size:22px;color:#ffd36e">장부</b><div class="tmode">'+tb.map(([k,n])=>'<button class="'+(tab===k?'on':'')+'" data-jmtab="'+k+'">'+n+'</button>').join('')+'</div>'+body+'<button class="btn ghost" data-jmhome="1" style="width:100%">주막으로</button></div></div>';}
function jmShelfAuto(){const J=jmSt(),need=[];J.menu.forEach(m=>{if(J.dex[m])JM_DISH[m][2].forEach(x=>{if(!need.includes(x)&&!JM_BRW[x]&&whN(x)>0)need.push(x);});});need.forEach(k=>{if(!J.shelf.includes(k)&&J.shelf.length<JM_GAME.shelf)J.shelf.push(k);});}
/* ----- 명성 ----- */
function jmRepModal(){const J=jmSt(),rk=jmRank(),L=document.getElementById('layer');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="명성"><b class="serif" style="font-size:22px;color:#ffd36e">주막 명성</b><small class="muted" style="color:#c9d8d5">한 판 명성 점수 = 10 + 경영 점수 ÷ 150 · 지금 '+J.rep+'</small><div class="jmreps">'+JM_REP.map((R,i)=>'<div class="jmrep'+(i===rk?' on':i<rk?' done':'')+'">'+ogImg('jm_rank_'+(i+1),'🏅','jmmedal')+'<b>'+R.n+'</b><small>누적 '+R.need+'</small><small>직원 '+R.staff+'칸'+(i===1?' · 빗자루 도깨비':i===3?' · 대선인 손님':i===4?' · 칭호 「황룡 주막」':'')+'</small><small>기운 '+JM_RB[i].ki[0]+'% · 짧은 비서 '+JM_RB[i].sh[0]+'%'+(JM_RB[i].lg[0]?' · 긴 비서 '+JM_RB[i].lg[0]+'%':'')+' · 행동력 '+JM_RB[i].en[0]+'%</small></div>').join('')+'</div><small class="muted jmtip">경영 점수가 너무 낮은 판(30코인 미만)은 보너스 확률이 절반이에요.</small><button class="btn ghost" data-jmhome="1" style="width:100%">주막으로</button></div></div>';}
/* ----- 도감 ----- */
function jmDexModal(){const J=jmSt(),L=document.getElementById('layer'),n=Object.keys(J.dex).filter(k=>JM_DISH[k]).length;
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal bmod jmmod" role="dialog" aria-label="도감"><b class="serif" style="font-size:22px;color:#ffd36e">레시피 도감 '+n+' / 34</b><small class="muted" style="color:#c9d8d5">34가지를 다 모으면 칭호 「선계 숙수」</small><div class="jmgrid">'+Object.keys(JM_DISH).map(k=>{const kn=J.dex[k],D=JM_DISH[k];return '<span class="jmdex'+(kn?'':' q')+'" title="'+esc(D[0])+'">'+(kn?jmIco(k):ogImg('q_64','❔','jmic'))+'<b>'+(kn?esc(D[0]):'?')+'</b><small>'+D[1]+'등급'+(kn?'<br>'+D[2].map(x=>esc(jmInfo(x).n)).join('·'):'')+'</small></span>';}).join('')+'</div>'+
  '<b class="serif" style="font-size:18px;color:#ffd36e">낚시 도감</b><div class="jmgrid">'+Object.keys(JM_FISH).filter(k=>JM_FISH[k][1]==='pond'||J.fdex[k]).map(k=>{const f=J.fdex[k];return '<span class="jmdex'+(f?'':' q')+'">'+(f?jmIco(k):ogImg('q_64','❔','jmic'))+'<b>'+(f?esc(JM_FISH[k][0]):'?')+'</b><small>'+(f?f.n+'마리 · 최대 '+f.max+'cm':JM_TIERN[JM_FISH[k][2]])+'</small></span>';}).join('')+'</div><button class="btn ghost" data-jmhome="1" style="width:100%">주막으로</button></div></div>';}
/* 칭호 */
if(typeof TITLE_DEF!=='undefined'){TITLE_DEF.push({n:'선계 숙수',g:'rare',cond:'선계주막 레시피 34가지 모두 만들기',eff:{t:'prod',v:3},chk:()=>!!acc.jm&&Object.keys(acc.jm.dex||{}).filter(k=>JM_DISH[k]).length>=34},{n:'황룡 주막',g:'hero',cond:'선계주막 명성 황룡 달성',eff:{t:'prod',v:4},chk:()=>!!acc.jm&&(acc.jm.rep||0)>=JM_REP[4].need});}
/* ----- 클릭 ----- */
function jmClick(ds){
 if(ds.jmopen){const b=bOf(ds.jmopen);if(b)bModal(b.u);return true;}
 if(ds.jmhome){jmHouseModal();return true;}
 if(ds.jmpick){const [u,i]=ds.jmpick.split(':');jmPickModal(u,+i);return true;}
 if(ds.jmas){const [u,i,b]=ds.jmas.split(':');const B=bOf(u);if(B){jmAssign(B,+i,+b);if(J_TUT_HOOK())return true;bModal(u);}return true;}
 if(ds.jmun){const [u,b]=ds.jmun.split(':');const B=bOf(u);if(B){jmUnassign(B,+b);bModal(u);}return true;}
 if(ds.jmcol){const b=bOf(ds.jmcol);if(b){jmTick();jmCollect(b);commit();if(document.querySelector('.jmmod'))jmPbModal(b.u);}return true;}
 if(ds.jmmk){const [u,i,k]=ds.jmmk.split(':');const b=bOf(u);if(b){jmStart(b,+i,k);jmPbModal(u);}return true;}
 if(ds.jmbt){const [u,i]=ds.jmbt.split(':');const b=bOf(u);if(b){jmBrewTake(b,+i);jmPbModal(u);}return true;}
 if(ds.jmag){const [u,i]=ds.jmag.split(':');const b=bOf(u);if(b){jmBrewAge(b,+i);jmPbModal(u);}return true;}
 if(ds.jmagt!=null){jmAgeTake(+ds.jmagt);jmPbModal(jmB('jm_brew').u);return true;}
 if(ds.jmslot){const b=bOf(ds.jmslot);if(b)jmSlotUp(b);return true;}
 if(ds.jmageup){jmAgeUp();return true;}
 if(ds.jmwh){jmWhModal();return true;}
 if(ds.jmmenu){jmMenuModal();return true;}
 if(ds.jmtab){S.jmTab=ds.jmtab;jmMenuModal();return true;}
 if(ds.jmmenuk){const J=jmSt(),k=ds.jmmenuk;if(J.menu.includes(k))J.menu=J.menu.filter(x=>x!==k);else{if(J.menu.length>=JM_GAME.menu)return toast('메뉴는 '+JM_GAME.menu+'가지까지예요.'),true;J.menu.push(k);}save();jmMenuModal();return true;}
 if(ds.jmdrk){const J=jmSt(),[k,a]=ds.jmdrk.split(':');const i=J.drinks.findIndex(d=>d.k===k&&d.a===+a);if(i>=0)J.drinks.splice(i,1);else{if(J.drinks.length>=JM_GAME.drinks)return toast('음료·술은 '+JM_GAME.drinks+'가지까지예요.'),true;J.drinks.push({k,a:+a});}save();jmMenuModal();return true;}
 if(ds.jmshelfk){const J=jmSt(),k=ds.jmshelfk;if(J.shelf.includes(k))J.shelf=J.shelf.filter(x=>x!==k);else{if(J.shelf.length>=JM_GAME.shelf)return toast('선반은 '+JM_GAME.shelf+'칸이에요.'),true;J.shelf.push(k);}save();jmMenuModal();return true;}
 if(ds.jmshelfauto){jmShelfAuto();save();jmMenuModal();return true;}
 if(ds.jmshelfclr){jmSt().shelf=[];save();jmMenuModal();return true;}
 if(ds.jmsnk){const J=jmSt(),k=ds.jmsnk;if(J.snack.length>=JM_GAME.snk)return toast('간식 접시는 '+JM_GAME.snk+'칸이에요.'),true;if(J.snack.filter(x=>x===k).length>=whN(k))return toast('창고에 더 없어요.'),true;J.snack.push(k);save();jmMenuModal();return true;}
 if(ds.jmsnkclr){jmSt().snack=[];save();jmMenuModal();return true;}
 if(ds.jmrep){jmRepModal();return true;}
 if(ds.jmdex){jmDexModal();return true;}
 if(ds.jmname){jmNameModal(false);return true;}
 if(ds.jmnamego){jmNameSet();return true;}
 if(ds.jmplay){jmPlayGo();return true;}
 if(typeof jmFishClick==='function'&&jmFishClick(ds))return true;
 if(typeof jmTutClick==='function'&&jmTutClick(ds))return true;
 return false;}
function J_TUT_HOOK(){return typeof jmTutAfterAssign==='function'&&jmTutAfterAssign();}
/* 경영 시작 버튼 (안내 → 게임 화면) */
function jmPlayGo(){const J=jmSt();if(jmPlayed())return toast('오늘은 이미 경영했어요. 내일 오전 6시에 다시 열어요.');if(JM_MOBILE())return toast('경영은 PC 웹에서만 할 수 있어요.');if(!J.menu.length)return toast('장부에 메뉴를 먼저 올려 주세요.');if(!J.shelf.length)return toast('선반에 재료를 올려 주세요.');if(!jmStaff().length)return toast('직원을 1마리 이상 배치해 주세요.');
 confirmBox('주막 경영하기','5분 동안 손님 28명을 받아요. 시작하면 선반 재료와 장부의 병이 경영에 쓰여요.\n\n※ 중간에 창을 닫거나 다른 화면으로 가면 그때까지 점수로 정산하고 그날 경영은 끝나요. 쓴 재료는 돌려주지 않아요.',()=>{view='jm';S.jmStarting=1;closeLayer();render();setTimeout(()=>{S.jmStarting=0;jmGameStart(false);},30);});}
setInterval(()=>{if(!acc||MODE!=='player'||view==='jm')return;if(jmTick()){save();if(view==='village')render();}},60000);
if(/[?&](test|mock)/.test(location.search))window.__JM={jmSt,jmTick,jmPbTick,jmPbSt,jmCollect,jmStart,jmAssign,jmUnassign,jmCycle,jmRollRaw,whAdd,whN,btAdd,btN,jmRecNeed,jmBrewTake,jmBrewAge,jmAgeTake,jmHouseModal,jmPbModal,jmMenuModal,jmWhModal,jmRepModal,jmDexModal,jmNameOk,jmRank,jmCapOf,jmStaff,jmSpd,jmTaste,jmShelfAuto,JM_DISH,JM_BRW,JM_PRC,JM_SNK,JM_ING,JM_FISH,jmInfo,JM_CUST,JM_GAME};
