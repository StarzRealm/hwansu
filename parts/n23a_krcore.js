/* ===== 근두운 질주 · 게임 계산부 (화면과 분리) — 가상 높이 540 기준 ===== */
const KR_VH=540,KR_PX=.26,KR_STAGE=40;
const KR_ZONES=['구름 위 마을 하늘','노을 산맥','천둥 구름대','은하수','선계 궁궐'];
const KR_ZOB=[['goblin','kite'],['talisman','whirl','goblin'],['thunder','bolt','whirl'],['meteor','wisp','talisman'],['goblin','kite','talisman','whirl','thunder','bolt','meteor','wisp','pillar']];
const KR_OB={goblin:{r:30},kite:{r:30},talisman:{r:22,vx:260},whirl:{r:40},thunder:{r:38},meteor:{r:28,vx:200,vy:200},wisp:{r:20},pillar:{w:70,h:300},bolt:{}};
function krDef(){return{wreset:1,carry:60,open:0,daily:3,perStage:1,dailyCap:30,tc:[50,35,20,10,3],tk:[10,5,3,0,0],ty:[1,0,0,0,0],tt:[60,40,25,10,5],tch:[2,1,1,0,0],tcl:[1,1,0,0,0],rushT:25,drain:100,obst:100,mOff:[],mForce:'',mForceWk:''};}
function krRushDur(st){return st>=10?6:st>=7?5:st>=4?4:3;}
function krMaxHp(cp){return Math.min(8,3+Math.floor(cp/1000));}
const krPct=x=>Math.round(x*100)+'%',krF=x=>(Math.round(x*100)/100)+'';

/* --- 부적 (영구 보관 · 같은 종류 같은 단계 2개 + 엽전으로 합성) --- */
// [이름, 등급(1 일반 · 2 희귀 · 3 전설), 좋은 효과(L), 나쁜 효과, 적용]
const KR_CH={
 glass:['유리 구름',3,L=>'모든 점수 ×'+krF(1.4+.06*L),'최대 체력 -2',(M,L)=>{M.score*=1.4+.06*L;M.hpAdd-=2;}],
 bat:['도깨비 방망이',2,L=>'부순 장애물마다 '+krPct(.15+.05*L)+' 확률로 엽전','장애물 +20%',(M,L)=>{M.smashTok+=.15+.05*L;M.obst*=1.2;}],
 thread:['월하노인의 실',2,L=>'하트 회복 +'+krF(1+.2*L)+'칸','복숭아 점수 -20%',(M,L)=>{M.heartAmt+=1+.2*L;M.peachPts*=.8;}],
 thunder:['천둥 부적',2,L=>'번개에 다치지 않음 · 번개가 칠 때마다 +'+(10+6*L)+'점','번개 예고선이 안 보임',(M,L)=>{M.boltSafe=1;M.boltHide=1;M.boltPts+=10+6*L;}],
 pouch:['복주머니',1,L=>'엽전 +'+krPct(.4+.1*L),'점수 -10%',(M,L)=>{M.tokMul*=1.4+.1*L;M.score*=.9;}],
 basket:['선도 바구니',1,L=>'복숭아 +'+krPct(.25+.05*L),'체력 감소 +15%',(M,L)=>{M.peachN*=1.25+.05*L;M.drain*=1.15;}],
 bell:['수호 방울',1,L=>'판마다 피격 '+(1+(L>=3)+(L>=5))+'번 막기','',(M,L)=>{M.shield+=1+(L>=3)+(L>=5);}],
 pinwheel:['바람개비',1,L=>'오르내림 +'+krPct(.3+.04*L)+' 빠르게','',(M,L)=>{M.lift*=1.3+.04*L;}],
 orb:['여의주 조각',2,L=>'여의주 간격 -'+krPct(.28+.03*L),'고속질주 간격 +20%',(M,L)=>{M.pearlT*=.72-.03*L;M.rushT*=1.2;}],
 herb:['불로초',1,L=>'체력 감소 -'+krPct(.22+.03*L),'점수 -15%',(M,L)=>{M.drain*=.78-.03*L;M.score*=.85;}],
 shell:['거북 등껍질',1,L=>'최대 체력 +'+(L>=4?2:1),'점수 -10%',(M,L)=>{M.hpAdd+=L>=4?2:1;M.score*=.9;}],
 haetae:['해태 부적',2,L=>'피격 뒤 무적 시간 ×'+krF(2+.2*L),'',(M,L)=>{M.invMul*=2+.2*L;}],
 feather:['질풍 깃털',3,L=>'점수 +'+krPct(.15+.03*L),'속도 +15% (더 어려워요)',(M,L)=>{M.score*=1.15+.03*L;M.speed*=1.15;}],
 toad:['금두꺼비',3,L=>'큰 복숭아 점수 ×'+krF(2+.2*L),'작은 복숭아 점수 -10%',(M,L)=>{M.bigPts*=2+.2*L;M.peachPts*=.9;}],
 mirror:['청동 거울',3,L=>'고속질주 중 점수 ×'+krF(2+.2*L),'고속질주 시간 -1초',(M,L)=>{M.rushPts*=2+.2*L;M.rushDur-=1;}],
 lantern:['청사초롱',2,L=>'부딪히는 범위 -'+krPct(.1+.02*L)+' · 번개 예고 +0.5초','점수 -5%',(M,L)=>{M.hitR*=.9-.02*L;M.boltWarn+=.5;M.score*=.95;}],
};
const KR_CHP=[0,30,50,80];               // 0강 상점 가격 (등급별)
const KR_MG={cost:[10,20,35,60,100],ok:[100,70,50,30,10],big:[0,0,10,20,30]}; // 합성: n강→n+1강
function krChKey(id,L){return 'kr_c_'+id+'_'+L;}
function krChParse(k){const m=/^kr_c_([a-z]+)_([0-5])$/.exec(k||'');return m&&KR_CH[m[1]]?[m[1],+m[2]]:null;}
function krMergeOdds(L,bless){const ok=Math.min(100,KR_MG.ok[L]+(bless||0)),rest=100-ok;let big=KR_MG.big[L]*(bless?.5:1);big=Math.min(rest,big);return{ok,fail:rest-big,big,cost:KR_MG.cost[L]};}

/* --- 갈래 트리 (매주 초기화) --- r:줄 c:칸(0~2) req:앞 칸(배열이면 그중 하나) --- */
const KR_BR=[['surv','생존','#2f8f6b'],['col','수집','#d9677f'],['rush','질주','#e07a2a'],['asc','승천','#c9a227']];
const KR_TREE={
 dur:{b:'surv',r:0,c:1,n:'내구',mx:3,cost:[3,6,9],d:L=>'체력이 닳는 속도 -'+8*L+'%',f:(M,L)=>{M.drain*=1-.08*L;}},
 hp:{b:'surv',r:1,c:0,req:'dur',n:'단단한 몸',mx:2,cost:[8,12],d:L=>'최대 체력 +'+L,f:(M,L)=>{M.hpAdd+=L;}},
 inv:{b:'surv',r:1,c:2,req:'dur',n:'잔상',mx:3,cost:[5,8,11],d:L=>'피격 뒤 무적 +'+krF(.3*L)+'초',f:(M,L)=>{M.invAdd+=.3*L;}},
 heal:{b:'surv',r:2,c:0,req:'hp',n:'꽃 하트',mx:2,cost:[8,12],d:L=>'하트 회복 +'+krF(.5*L)+'칸',f:(M,L)=>{M.heartAmt+=.5*L;}},
 shield:{b:'surv',r:2,c:2,req:'inv',n:'구름 방패',mx:2,cost:[10,15],d:L=>'출발할 때 보호막 '+L+'번',f:(M,L)=>{M.shield+=L;}},
 revive:{b:'surv',r:3,c:1,req:['heal','shield'],n:'기사회생',mx:1,cost:[25],d:()=>'한 번 쓰러져도 체력 절반으로 다시 날아요',f:M=>{M.revive+=1;}},
 mag:{b:'col',r:0,c:1,n:'자석',mx:3,cost:[3,6,9],d:L=>'끌어오는 범위 +'+25*L,f:(M,L)=>{M.mag+=25*L;}},
 peach:{b:'col',r:1,c:0,req:'mag',n:'풍년',mx:3,cost:[5,8,11],d:L=>'복숭아 +'+10*L+'%',f:(M,L)=>{M.peachN*=1+.1*L;}},
 big:{b:'col',r:1,c:2,req:'mag',n:'큰 복숭아',mx:2,cost:[8,12],d:L=>'큰 복숭아 +'+40*L+'%',f:(M,L)=>{M.bigRate*=1+.4*L;}},
 coin:{b:'col',r:2,c:0,req:'peach',n:'엽전 운',mx:2,cost:[8,12],d:L=>'엽전 +'+25*L+'%',f:(M,L)=>{M.tokMul*=1+.25*L;}},
 chain:{b:'col',r:2,c:2,req:'big',n:'연속 수확',mx:2,cost:[10,15],d:L=>'복숭아를 끊기지 않고 10개 먹을 때마다 +'+40*L+'점',f:(M,L)=>{M.chain+=40*L;}},
 golden:{b:'col',r:3,c:1,req:['coin','chain'],n:'황금 복숭아 줄',mx:1,cost:[25],d:()=>'25초마다 황금 복숭아(30점) 줄이 나와요',f:M=>{M.golden=1;}},
 boost:{b:'rush',r:0,c:1,n:'출발 가속',mx:3,cost:[3,6,9],d:L=>'출발하자마자 고속질주 '+L+'초',f:(M,L)=>{M.startRush+=L;}},
 rcd:{b:'rush',r:1,c:0,req:'boost',n:'바람 모으기',mx:3,cost:[5,8,11],d:L=>'고속질주 간격 -'+8*L+'%',f:(M,L)=>{M.rushT*=1-.08*L;}},
 rdur:{b:'rush',r:1,c:2,req:'boost',n:'긴 질주',mx:2,cost:[8,12],d:L=>'고속질주 시간 +'+krF(.5*L)+'초',f:(M,L)=>{M.rushDur+=.5*L;}},
 rmag:{b:'rush',r:2,c:0,req:'rcd',n:'질주 자석',mx:2,cost:[8,12],d:L=>'고속질주 중 끌어오는 범위 +'+60*L,f:(M,L)=>{M.rushMag+=60*L;}},
 rpts:{b:'rush',r:2,c:2,req:'rdur',n:'질주 점수',mx:2,cost:[10,15],d:L=>'고속질주 중 점수 +'+25*L+'%',f:(M,L)=>{M.rushPts*=1+.25*L;}},
 comet:{b:'rush',r:3,c:1,req:['rmag','rpts'],n:'혜성 꼬리',mx:1,cost:[25],d:()=>'고속질주가 끝날 때 화면의 장애물을 부수고 하나에 +30점',f:M=>{M.comet=1;}},
 asc:{b:'asc',r:0,c:1,n:'승천 시간',mx:3,cost:[3,6,9],d:L=>'승천 타임 +'+krF(.6*L)+'초',f:(M,L)=>{M.ascAdd+=.6*L;}},
 pearl:{b:'asc',r:1,c:0,req:'asc',n:'여의주 부름',mx:3,cost:[5,8,11],d:L=>'여의주 간격 -'+10*L+'%',f:(M,L)=>{M.pearlT*=1-.1*L;}},
 ascpts:{b:'asc',r:1,c:2,req:'asc',n:'승천 점수',mx:2,cost:[8,12],d:L=>'승천 중 복숭아 점수 +'+30*L+'%',f:(M,L)=>{M.ascPts*=1+.3*L;}},
 ascheal:{b:'asc',r:2,c:0,req:'pearl',n:'승천 회복',mx:2,cost:[8,12],d:L=>'승천할 때 체력 +'+krF(.5*L)+'칸',f:(M,L)=>{M.ascHeal+=.5*L;}},
 step:{b:'asc',r:2,c:2,req:'ascpts',n:'구름 계단',mx:2,cost:[10,15],d:L=>'승천이 끝난 뒤 무적 '+L+'초',f:(M,L)=>{M.ascInv+=L;}},
 dragon:{b:'asc',r:3,c:1,req:['ascheal','step'],n:'용의 승천',mx:1,cost:[25],d:()=>'승천 중 큰 복숭아가 훨씬 많이 나와요',f:M=>{M.dragon=1;}},
};
function krTreeOk(T,id){const n=KR_TREE[id];if(!n.req)return true;const R=Array.isArray(n.req)?n.req:[n.req];return R.some(q=>(T[q]||0)>=1);}
function krTreeSpent(T){let s=0;for(const id in T){const n=KR_TREE[id];if(!n)continue;for(let i=0;i<Math.min(T[id],n.mx);i++)s+=n.cost[i];}return s;}

/* --- 속성별 고속질주 --- */
const KR_ELFX={fire:'질주가 끝날 때 화면의 장애물을 모두 태워요',water:'고속질주 시간 +1초',wood:'질주가 끝날 때 하트가 생겨요',metal:'질주 중 부수기 점수 +50',earth:'질주가 끝나면 보호막 1번',yin:'질주를 시작할 때 화면의 복숭아 30%가 큰 복숭아로',yang:'질주 중에는 체력이 줄지 않아요'};

/* --- 주간 변이 --- */
const KR_MUT={
 thunder:['천둥의 주','번개가 2배 자주 떨어져요 · 번개가 칠 때마다 +30점',M=>{M.addW.bolt=2;M.boltPts+=30;}],
 harvest:['선도 풍년','복숭아 +50% · 대신 체력이 15% 더 빨리 닳아요',M=>{M.peachN*=1.5;M.drain*=1.15;}],
 bigpeach:['큰 복숭아의 주','큰 복숭아가 2배 자주 · 큰 복숭아 점수 +50%',M=>{M.bigRate*=2;M.bigPts*=1.5;}],
 goblin:['도깨비 행렬','도깨비가 많아져요 · 부수기 점수 2배',M=>{M.addW.goblin=3;M.smashMul*=2;}],
 tailwind:['순풍','속도 +15% · 점수 +15%',M=>{M.speed*=1.15;M.score*=1.15;}],
 dry:['메마른 하늘','하트가 절반만 나와요 · 대신 체력이 25% 천천히 닳아요',M=>{M.heartRate*=.5;M.drain*=.75;}],
 five:['오행 공명','고속질주가 30% 더 자주 · 속성 질주 효과가 강해져요',M=>{M.rushT*=.7;M.elB=1.5;}],
 pearl:['여의주 축제','여의주가 2배 자주 · 승천 타임 +1초',M=>{M.pearlT*=.5;M.ascAdd+=1;}],
 whirl:['회오리 계절','회오리가 많아지고 하늘이 흔들려요 · 회오리를 지나칠 때마다 +20점',M=>{M.addW.whirl=3;M.passPts.whirl=20;M.sway=1;}],
 yinyang:['음양 조화','20초마다 낮과 밤이 바뀌어요 · 낮엔 복숭아 점수 +30%, 밤엔 부수기 점수 +50%',M=>{M.dayNight=1;}],
 heavy:['무거운 구름','근두운이 더 빨리 떨어져요 · 점수 +25%',M=>{M.fall*=1.3;M.score*=1.25;}],
 meteor:['별똥별 비','별똥별이 많이 떨어져요 · 부순 별똥별은 30% 확률로 엽전',M=>{M.addW.meteor=3;M.meteorTok=.3;}],
};
const KR_MUTS=Object.keys(KR_MUT);
function krHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function krMutOf(wk,C){C=C||krDef();if(C.mForce&&C.mForceWk===wk)return C.mForce==='none'?'':(KR_MUT[C.mForce]?C.mForce:'');
 const on=KR_MUTS.filter(k=>!(C.mOff||[]).includes(k));if(!on.length)return '';return on[krHash('kr'+wk)%on.length];}

/* --- 보정치 계산 --- */
function krMods(o){const M={score:1,speed:1,drain:1,obst:1,hpAdd:0,invMul:1,invAdd:0,shield:0,revive:0,heartAmt:1,heartRate:1,lift:1,fall:1,hitR:1,
  peachN:1,peachPts:1,bigRate:1,bigPts:1,tokMul:1,mag:0,rushMag:0,rushT:1,rushDur:0,rushPts:1,startRush:0,ascAdd:0,ascPts:1,ascHeal:0,ascInv:0,pearlT:1,
  smashMul:1,smashTok:0,meteorTok:0,boltSafe:0,boltHide:0,boltPts:0,boltWarn:0,chain:0,golden:0,comet:0,dragon:0,elB:1,addW:{},passPts:{},sway:0,dayNight:0};
 const T=o.tree||{};for(const id in T){const n=KR_TREE[id];if(n&&T[id]>0)n.f(M,Math.min(T[id],n.mx));}
 if(o.relic){M.hpAdd+=o.relic.hp||0;M.peachPts*=1+(o.relic.pe||0)/100;M.bigPts*=1+(o.relic.pe||0)/100;}
 const seen={};(o.charms||[]).forEach(c=>{const d=c&&KR_CH[c[0]];if(!d||seen[c[0]])return;seen[c[0]]=1;d[4](M,Math.max(0,Math.min(5,c[1]|0)));});
 if(o.mut&&KR_MUT[o.mut])KR_MUT[o.mut][2](M);
 if(o.el==='water')M.rushDur+=1*M.elB;
 return M;}

function krNew(o){const C=Object.assign(krDef(),o.cfg||{}),M=krMods(o);
 const mh=Math.max(1,Math.min(10,krMaxHp(o.cp||0)+M.hpAdd));
 const G={t:0,dist:0,score:0,peach:0,big:0,tok:0,tokF:0,smash:0,stage:1,zone:0,vw:o.vw||960,cp:o.cp||0,st:o.st||1,el:o.el||'yang',C,M,mut:o.mut||'',
  p:{y:KR_VH-96,vy:0,hp:mh,mhp:mh,inv:0,sh:M.shield},O:[],K:[],FX:[],ev:[],seq:1,obT:1.6,pkT:.6,hrT:12/M.heartRate,plT:(55+Math.random()*15)*M.pearlT,gdT:25,
  rushC:0,rush:0,rushMax:1,asc:0,dead:0,quit:0,shake:0,hold:0,rev:M.revive,combo:0,comboT:0,rnd:o.rnd||Math.random};
 if(M.startRush>0)krRushGo(G,M.startRush);
 return G;}
const krPX=G=>G.vw*KR_PX;
function krSpeed(G){const base=320*Math.min(2.2,1+.05*(G.stage-1))*G.M.speed;return base*(G.rush>0?2:G.asc>0?1.5:1);}
function krMag(G){return (G.rush>0?260+G.M.rushMag:G.asc>0?200:30)+20+G.M.mag;}
function krNight(G){return G.M.dayNight&&Math.floor(G.t/20)%2===1;}
function krPts(G,v,kind){let m=G.M.score;if(G.rush>0)m*=G.M.rushPts;
 if(kind==='peach'||kind==='big'){if(G.asc>0)m*=G.M.ascPts;if(G.M.dayNight&&!krNight(G))m*=1.3;}
 if(kind==='smash'&&krNight(G))m*=1.5;G.score+=v*m;}
function krRushDurOf(G){return Math.max(1,krRushDur(G.st)+G.M.rushDur);}
function krRushGo(G,d){G.rush=d;G.rushMax=d;G.ev.push({k:'rush'});
 if(G.el==='yin'){const pr=Math.min(.9,.3*G.M.elB);for(const q of G.K)if(q.k==='peach'&&G.rnd()<pr)q.k='peach_big';}}
function krRushEnd(G){G.rush=0;G.ev.push({k:'rushend'});const M=G.M,px=krPX(G);
 if(G.el==='fire'||M.comet){for(const o of G.O){if(o.hit||o.k==='bolt'||o.x>G.vw+20||o.x<px-80)continue;o.hit=1;G.smash++;krPts(G,(G.el==='fire'?20*M.smashMul:0)+(M.comet?30:0),'smash');G.FX.push({k:'smash',x:o.x,y:o.y||KR_VH/2,t:0,life:.4});}
  G.O=G.O.filter(o=>!o.hit);}
 if(G.el==='wood')G.K.push({id:G.seq++,k:'heart',x:px+260,y:Math.max(80,Math.min(KR_VH-100,G.p.y))});
 if(G.el==='earth'){G.p.sh+=Math.round(1*G.M.elB);G.ev.push({k:'shield'});}}

/* --- 만들기 --- */
function krPeachLine(G,y,n,shape,big,gold){const x0=G.vw+40;for(let i=0;i<n;i++){let yy=y;if(shape==='arc')yy=y-Math.sin(i/(n-1)*Math.PI)*90;else if(shape==='wave')yy=y+Math.sin(i*.7)*60;
  G.K.push({id:G.seq++,k:gold?'peach_gold':big&&i===n-1?'peach_big':'peach',x:x0+i*46,y:Math.max(40,Math.min(KR_VH-50,yy))});}}
function krPickOb(G){const L=KR_ZOB[G.zone],W={};L.forEach(k=>W[k]=1);const A=G.M.addW;for(const k in A)W[k]=(W[k]||0)+A[k];
 let s=0;for(const k in W)s+=W[k];let r=G.rnd()*s;for(const k in W){r-=W[k];if(r<=0)return k;}return L[0];}
function krSpawnOb(G){const k=krPickOb(G),x=G.vw+80,T=KR_OB[k];
 if(k==='pillar'){const top=G.rnd()<.5;G.O.push({id:G.seq++,k,x,y:top?0:KR_VH-T.h,w:T.w,h:T.h,top});return;}
 if(k==='bolt'){G.O.push({id:G.seq++,k,x:x+120,warn:1.5+G.M.boltWarn,strike:0,life:2.2+G.M.boltWarn});return;}
 if(k==='wisp'){const y0=80+G.rnd()*(KR_VH-300);for(let i=0;i<3;i++)G.O.push({id:G.seq++,k,x:x+i*20,y:y0+i*64,y0:y0+i*64,r:T.r,ph:i});return;}
 if(k==='meteor'){G.O.push({id:G.seq++,k,x:x+80,y:-40,r:T.r,vx:T.vx,vy:T.vy+G.rnd()*80});return;}
 const y=k==='thunder'?60+G.rnd()*150:60+G.rnd()*(KR_VH-130);
 G.O.push({id:G.seq++,k,x,y,y0:y,r:T.r,vx:T.vx||0,ph:G.rnd()*6});}
function krSpawn(G,dt){const M=G.M;
 if(G.asc>0){G.pkT-=dt;if(G.pkT<=0){G.pkT=.22;krPeachLine(G,80+G.rnd()*(KR_VH-160),1,'line',G.rnd()<(M.dragon?.6:.25));}return;}
 const dens=Math.min(2.4,(1+.07*(G.stage-1))*(G.C.obst/100)*M.obst);
 G.obT-=dt;if(G.obT<=0){G.obT=Math.max(.45,(1.7-.06*(G.stage-1))/dens*(.75+G.rnd()*.5));krSpawnOb(G);}
 G.pkT-=dt;if(G.pkT<=0){G.pkT=1.1+G.rnd()*.6;const sh=['line','arc','wave'][Math.floor(G.rnd()*3)],n=Math.min(14,Math.round((6+Math.floor(G.rnd()*5))*M.peachN));krPeachLine(G,90+G.rnd()*(KR_VH-180),n,sh,G.rnd()<Math.min(.9,.25*M.bigRate));
  if(G.rnd()<.35)G.K.push({id:G.seq++,k:'coin',x:G.vw+80+G.rnd()*200,y:70+G.rnd()*(KR_VH-140)});}
 G.hrT-=dt;if(G.hrT<=0){G.hrT=(11+G.rnd()*4)/M.heartRate;G.K.push({id:G.seq++,k:'heart',x:G.vw+60,y:80+G.rnd()*(KR_VH-160)});}
 G.plT-=dt;if(G.plT<=0){G.plT=(55+G.rnd()*20)*M.pearlT;G.K.push({id:G.seq++,k:'pearl',x:G.vw+60,y:90+G.rnd()*(KR_VH-180)});}
 if(M.golden){G.gdT-=dt;if(G.gdT<=0){G.gdT=25;krPeachLine(G,90+G.rnd()*(KR_VH-180),8,'wave',0,1);G.ev.push({k:'golden'});}}}

/* --- 진행 --- */
function krInvT(G){return 1.2*G.M.invMul+G.M.invAdd;}
function krHurt(G){if(G.p.inv>0||G.rush>0||G.asc>0)return false;const p=G.p;
 if(p.sh>0){p.sh--;p.inv=Math.max(.8,krInvT(G)*.6);G.FX.push({k:'shield',x:krPX(G),y:p.y,t:0,life:.45});G.ev.push({k:'block'});return true;}
 p.hp=Math.max(0,p.hp-1);p.inv=krInvT(G);G.shake=.35;G.FX.push({k:'hit',x:krPX(G),y:p.y,t:0,life:.4});G.ev.push({k:'hurt'});if(p.hp<=0)krDie(G);return true;}
function krDie(G){const p=G.p;if(G.rev>0){G.rev--;p.hp=Math.max(1,p.mhp/2);p.inv=2.5;G.O.forEach(o=>{if(o.k!=='bolt')o.hit=1;});G.ev.push({k:'revive'});return;}p.hp=0;G.dead=1;G.ev.push({k:'end'});}
function krStep(G,dt,hold){if(G.dead||G.quit)return;dt=Math.min(dt,.05);G.t+=dt;const p=G.p,px=krPX(G),M=G.M;
 const st=1+Math.floor(G.t/KR_STAGE);if(st!==G.stage){G.stage=st;G.zone=(st-1)%5;G.ev.push({k:'stage',st});}
 if(M.dayNight){const ph=Math.floor(G.t/20)%2;if(ph!==G.dn){if(G.dn!==undefined)G.ev.push({k:ph?'night':'day'});G.dn=ph;}}
 // 조작
 G.hold=hold?1:0;if(hold)p.vy=Math.max(-430,p.vy-1600*M.lift*dt);else p.vy=Math.min(500*Math.sqrt(M.fall),p.vy+1350*M.fall*(1+(M.lift-1)*.5)*dt);
 p.y+=p.vy*dt;if(p.y<36){p.y=36;p.vy=Math.max(0,p.vy);}if(p.y>KR_VH-96){p.y=KR_VH-96;p.vy=Math.min(0,p.vy);}
 if(p.inv>0)p.inv-=dt;if(G.shake>0)G.shake-=dt;if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0;}
 // 체력 감소
 const drain=(1/22)*(1+.12*(G.stage-1))*(G.C.drain/100)*M.drain;
 if(G.asc<=0&&!(G.rush>0&&G.el==='yang'))p.hp-=drain*dt;if(p.hp<=0){krDie(G);if(G.dead)return;}
 // 고속질주·승천
 if(G.rush>0){G.rush-=dt;if(G.rush<=0)krRushEnd(G);}
 else if(G.asc<=0){G.rushC+=dt;if(G.rushC>=G.C.rushT*M.rushT){G.rushC=0;krRushGo(G,krRushDurOf(G));}}
 if(G.asc>0){G.asc-=dt;if(G.asc<=0){G.asc=0;G.ev.push({k:'ascend'});if(M.ascInv>0)p.inv=Math.max(p.inv,M.ascInv);}}
 const v=krSpeed(G);G.dist+=v*dt;krPts(G,v*dt/10,'dist');
 krSpawn(G,dt);
 // 장애물
 const hr=M.hitR;
 for(const o of G.O){o.x-=(v+(o.vx||0))*dt;
  if(o.k==='goblin'||o.k==='wisp'){o.ph+=dt*2.4;o.y=o.y0+Math.sin(o.ph)*(o.k==='wisp'?30:60);}
  if(o.k==='meteor')o.y+=o.vy*dt;
  if(o.k==='bolt'){o.life-=dt;if(o.warn>0){o.warn-=dt;if(o.warn<=0){o.strike=.45;G.ev.push({k:'bolt'});}}else if(o.strike>0){o.strike-=dt;if(o.strike<=0&&!o.zap&&M.boltPts){krPts(G,M.boltPts,'bolt');G.FX.push({k:'pts',x:o.x,y:80,t:0,life:.8,v:Math.round(M.boltPts)});}}}
  if(!o.hit&&!o.passed&&M.passPts[o.k]&&o.x+(o.w||o.r||0)<px-30){o.passed=1;krPts(G,M.passPts[o.k],'pass');G.FX.push({k:'pts',x:px,y:o.y||p.y,t:0,life:.8,v:M.passPts[o.k]});}
  if(o.hit)continue;
  let col=false;
  if(o.k==='pillar'){const cx=Math.max(o.x,Math.min(px,o.x+o.w)),cy=Math.max(o.y,Math.min(p.y,o.y+o.h));col=(cx-px)**2+(cy-p.y)**2<(24*hr)**2;}
  else if(o.k==='bolt')col=o.strike>0&&Math.abs(o.x-px)<34*hr&&!M.boltSafe;
  else col=(o.x-px)**2+(o.y-p.y)**2<((o.r+24)*hr)**2;
  if(col){if(G.rush>0||G.asc>0){if(o.k!=='bolt'){o.hit=1;G.smash++;krPts(G,(20+(G.rush>0&&G.el==='metal'?50*M.elB:0))*M.smashMul,'smash');G.FX.push({k:'smash',x:o.x,y:o.y||p.y,t:0,life:.4});
     const tc=M.smashTok+(o.k==='meteor'?M.meteorTok:0);if(tc>0&&G.rnd()<tc){G.tokF+=M.tokMul;G.tok=Math.floor(G.tokF);G.FX.push({k:'tok',x:o.x,y:(o.y||p.y)-30,t:0,life:.7});}}}
   else if(krHurt(G)){o.hit=1;if(o.k==='bolt')o.zap=1;}}}
 G.O=G.O.filter(o=>o.x>-160&&(o.k!=='bolt'||o.life>0)&&!(o.hit&&o.k!=='bolt'&&(G.rush>0||G.asc>0))&&(o.k!=='meteor'||o.y<KR_VH+80));
 // 획득물
 const MG=krMag(G);
 for(const q of G.K){q.x-=v*dt;const dx=px-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
  if(d<MG&&q.k!=='pearl'&&q.k!=='heart'||q.pull){q.pull=1;const s=Math.max(500,v*1.6);q.x+=dx/(d||1)*s*dt;q.y+=dy/(d||1)*s*dt;}
  if(d<30){q.got=1;
   if(q.k==='peach'||q.k==='peach_gold'||q.k==='peach_big'){
    if(q.k==='peach_big'){G.big++;krPts(G,100*M.bigPts,'big');}else{G.peach++;krPts(G,(q.k==='peach_gold'?30:10)*M.peachPts,'peach');}
    G.combo++;G.comboT=1.3;if(M.chain&&G.combo%10===0){krPts(G,M.chain,'chain');G.FX.push({k:'pts',x:px,y:p.y-40,t:0,life:.8,v:Math.round(M.chain)});}}
   else if(q.k==='coin'){G.tokF+=M.tokMul;G.tok=Math.floor(G.tokF);}
   else if(q.k==='heart'){p.hp=Math.min(p.mhp,p.hp+M.heartAmt);G.ev.push({k:'heal'});}
   else if(q.k==='pearl'){G.asc=4+M.ascAdd;if(M.ascHeal)p.hp=Math.min(p.mhp,p.hp+M.ascHeal);G.O.forEach(o=>o.hit=1);G.ev.push({k:'ascstart'});}
   G.FX.push({k:q.k==='heart'?'heal':'get',x:px,y:p.y,t:0,life:.35});}}
 G.K=G.K.filter(q=>!q.got&&q.x>-60);
 for(const f of G.FX)f.t+=dt;G.FX=G.FX.filter(f=>f.t<f.life);}

/* --- 보상 --- */
function krReward(G,coinLeft,ev){ev=ev||{};const stage=G.stage,cm=(ev.coin||1)*(1+(ev.rlc||0)/100),want=Math.round(stage*G.C.perStage*cm),c=Math.max(0,Math.min(want,coinLeft));
 return{t:Math.round(G.t),stage,score:Math.floor(G.score),peach:G.peach+G.big,tok:Math.floor(G.tok*(ev.tok||1)),tokBase:G.tok,coins:c,full:coinLeft<want};}
function krScoreOk(score,t){return t>=1&&t<=3600&&score<=t*5000+2000;}
/* --- 자동 조종 (시뮬레이터) --- */
function krBot(G){const px=krPX(G),p=G.p;let ty=KR_VH/2,danger=null,dd=1e9;
 for(const o of G.O){if(o.hit)continue;const dx=o.x-px;if(dx<-40||dx>260)continue;const oy=o.k==='pillar'?o.y+o.h/2:o.k==='bolt'?null:o.y;if(oy==null)continue;if(dx<dd){dd=dx;danger={y:oy,o};}}
 let best=null,bd=1e9;for(const q of G.K){const dx=q.x-px;if(dx>0&&dx<220&&dx<bd){bd=dx;best=q;}}
 if(best)ty=best.y;
 if(danger){const o=danger.o;if(o.k==='pillar')ty=o.top?KR_VH-90:90;else if(Math.abs(danger.y-ty)<90)ty=danger.y<KR_VH/2?danger.y+140:danger.y-140;}
 return p.y>ty+8||(p.y>ty-20&&p.vy>120);}
function krSim(cp,st,cfg,o){o=o||{};const G=krNew(Object.assign({cp,st,cfg},o));const dt=1/30;while(!G.dead&&G.t<1200){krStep(G,dt,krBot(G));G.ev.length=0;}return{t:G.t,stage:G.stage,score:Math.floor(G.score),tok:G.tok,peach:G.peach+G.big};}
