/* ===== 도깨비 야행 (30분 서바이벌) · 게임 계산부 — 화면과 분리 (시뮬레이터에서도 그대로 씀) ===== */
const DG_DUR=1800;
const DG_RANKS=['입문','소성','대성','화경','현경','신선'];
const DG_EL={fire:'화염회오리',water:'일직선 파도',wood:'부채꼴 잎사귀',metal:'할퀴기',earth:'지진 장판',yin:'연쇄 보라불',yang:'빛 장판'};
const DG_ELN={fire:'화',water:'수',wood:'목',metal:'금',earth:'토',yin:'음',yang:'양'};
const DG_CW={bat:['도깨비방망이','몸 주위를 도는 방망이'],bujeok:['부적탄','가까운 적을 따라가는 부적'],bell:['방울 음파','둘레로 퍼지며 밀쳐 내는 파동'],orb:['여의주','멀리서 도는 구슬'],
 thunder:['낙뢰','화면 안 무작위 적에게 번개'],satgat:['삿갓 부메랑','던졌다 돌아오며 꿰뚫음'],geumjul:['금줄 결계','둘레 적을 느리게 하고 조금씩 깎음'],fire:['도깨비불','적을 쫓아가 터지는 불'],
 fan:['태극선','앞으로 날아가 꿰뚫는 바람 칼날'],yeop:['엽전 표창','적 사이를 튕겨 다니는 엽전'],hori:['호리병','적을 빨아들이는 소용돌이'],jang:['장승','제자리에 서서 가까운 적을 쏘는 장승']};
// 무기 조합: 두 무기를 모두 만렙(6)으로 올리면 하나로 합쳐져요 (칸이 하나 비어요)
const DG_EVO={yeoui:{n:'여의봉',a:'bat',b:'orb',d:'주위를 크게 도는 금빛 여의봉 4개'},gwihwa:{n:'귀화 부적',a:'bujeok',b:'dfire',d:'적을 쫓아가 푸른 불로 터지는 부적'},
 sinryeong:{n:'신령 결계',a:'bell',b:'geumjul',d:'늘 펼쳐진 큰 결계 + 방울 파동'},noepung:{n:'뇌풍',a:'thunder',b:'fan',d:'번개를 내리꽂는 바람 칼날'},
 cheonnyang:{n:'천냥 삿갓',a:'satgat',b:'yeop',d:'세 방향 삿갓이 돌며 엽전을 흩뿌려요'},daejang:{n:'천하대장군',a:'hori',b:'jang',d:'적을 끌어모은 뒤 땅을 내리치는 거대 장승'},
 // 속성 기술 각성: 내 환수 속성 기본 탄막(만렙) + 짝 무기(만렙)
 hwaryun:{n:'화륜 부적',a:'fire',b:'bujeok',d:'날아가는 부적 궤적마다 작은 불 회오리가 생겨요',el:1},manpa:{n:'만파 물결',a:'water',b:'hori',d:'물결이 모든 방향으로 밀려 나가요',el:1},
 baekho:{n:'백호 삼격',a:'metal',b:'fan',d:'백호 모양 기운을 세 방향으로 날려요',el:1},jisin:{n:'지신 결계',a:'earth',b:'geumjul',d:'몇 초 동안 주위 넓은 땅을 묶어 느리게 하고 깎아요',el:1},
 sinmok:{n:'벼락 신목',a:'wood',b:'thunder',d:'벼락 맞은 나무가 자라나 가까운 적에게 연쇄 번개를 쏴요',el:1},honbul:{n:'혼불 저주',a:'yin',b:'dfire',d:'맞은 적에게 도깨비불이 붙어 계속 타요',el:1},
 haeullim:{n:'해울림',a:'yang',b:'bell',d:'빛의 고리가 음파처럼 퍼져 나가요',el:1}};
const dgWName=k=>k==='dfire'?DG_CW.fire[0]:DG_CW[k]?DG_CW[k][0]:DG_EL[k]?DG_ELN[k]+' · '+DG_EL[k]:k;
function dgEvoReady(G){return Object.keys(DG_EVO).filter(id=>!G.W['ev_'+id]&&(G.W[DG_EVO[id].a]||0)>=DG_WMAX&&(G.W[DG_EVO[id].b]||0)>=DG_WMAX);}
function dgCardRank(G,c){return c.t==='e'?3:c.k===G.el?2:c.t==='w'?1:0;}
const DG_PS={spd:['이동 속도','+8%'],mag:['영혼 흡수 범위','+25%'],heal:['체력 회복','초당 +0.4%'],cd:['쿨타임','-7%'],size:['탄 크기','+10%'],crit:['치명타','+6%'],hp:['최대 체력','+15%'],arm:['방어','받는 피해 -7%']};
// 조합 무기 화력 배율 (밸런스 조절용)
const DG_EVOM=.6;
const DG_WMAX=6,DG_PMAX=5,DG_PCMAX=3,DG_CWMAX=4;
// 몬스터: 체력·속도·피해·크기·영혼
const DG_MT={m1:{h:1,s:62,d:1,r:15,x:1},m2:{h:.6,s:112,d:.8,r:13,x:1},m3:{h:4.5,s:42,d:1.6,r:24,x:5,hv:1},m4:{h:1.3,s:52,d:1,r:15,x:5,rng:1},
 m5:{h:2,s:72,d:1,r:19,x:1,split:1},m6:{h:.8,s:98,d:1,r:15,x:1,boom:1},m7:{h:.5,s:142,d:.7,r:12,x:1,fly:1},m8:{h:3.2,s:88,d:2,r:19,x:5,hv:1},
 e1:{h:70,s:70,d:2.5,r:40,x:25,boss:1,ch:'wood',n:'방망이 장군'},e2:{h:70,s:64,d:2.5,r:40,x:25,boss:1,ch:'wood',n:'도깨비 무당'},
 b1:{h:160,s:66,d:3,r:56,x:25,boss:2,ch:'gold',n:'불도깨비 왕'},b2:{h:170,s:66,d:3,r:56,x:25,boss:2,ch:'gold',n:'물굽이 대장'},
 b3:{h:190,s:58,d:3.2,r:60,x:25,boss:2,ch:'gold',n:'무쇠 불가사리'},b4:{h:200,s:70,d:3.2,r:56,x:25,boss:2,ch:'gold',n:'그림자 이매'},
 bx:{h:520,s:62,d:3.6,r:74,x:25,boss:3,ch:'myth',n:'도깨비 대왕'},
 // 어려운 난이도 쫄몹: 부적 무당(3갈래 부적탄) · 독안개(독 장판) · 방패(앞 공격 반감) · 멧돼지(돌진) · 원혼(순간이동, 쓰러지면 원형 탄) · 북(주변 가속)
 m9:{h:1.6,s:52,d:1,r:16,x:5,tal:1},m10:{h:2.2,s:58,d:1,r:18,x:5,pz:1},m11:{h:6,s:42,d:1.5,r:22,x:5,hv:1,shield:1},
 m12:{h:2.6,s:60,d:1.6,r:20,x:5,chg:1},m13:{h:1.4,s:74,d:1,r:15,x:5,fly:1,ghost:1},m14:{h:2.6,s:46,d:.8,r:20,x:5,drum:1},
 // 어려운 난이도 보스
 h1:{h:240,s:74,d:3.2,r:58,x:25,boss:2,ch:'gold',n:'장산범'},h2:{h:300,s:60,d:3.6,r:62,x:25,boss:2,ch:'gold',n:'두억시니'},
 h3:{h:340,s:58,d:3.6,r:62,x:25,boss:2,ch:'gold',n:'그슨대'},h4:{h:360,s:64,d:3.8,r:64,x:25,boss:2,ch:'gold',n:'강철이'},
 h5:{h:760,s:62,d:4.2,r:80,x:25,boss:3,ch:'myth',n:'흑월 대왕'},
 // 난이도 전용 쫄몹 (2026-12-07): 그믐 빗자루 도깨비·어둑시니 / 백귀 등불 요괴·처녀귀신 / 흑월 장구 도깨비·야광귀
 m15:{h:1.8,s:58,d:1,r:17,x:5,broom:1},m16:{h:4,s:40,d:1.2,r:20,x:5,dark:1},
 m17:{h:2,s:50,d:1,r:17,x:5,lamp:1},m18:{h:2,s:70,d:1.1,r:16,x:5,maiden:1},
 m19:{h:3,s:40,d:1,r:20,x:5,janggu:1},m20:{h:1.2,s:96,d:.9,r:14,x:5,fly:1,shoe:1},
 // 난이도 전용 최종 보스 (27분)
 g5:{h:520,s:64,d:3.6,r:72,x:25,boss:3,ch:'myth',n:'그믐 도깨비 대왕'},k5:{h:560,s:62,d:3.8,r:76,x:25,boss:3,ch:'myth',n:'백귀 도깨비 대왕'},
 x5:{h:760,s:62,d:4.2,r:80,x:25,boss:3,ch:'myth',n:'흑월 도깨비 대왕'},
 m21:{h:.6,s:0,d:0,r:18,x:5,soul:1}};
/* ===== 난이도 · 돌연변이 ===== */
const DG_DF=[{n:'도깨비 야행',hp:1,dmg:1,sb:1,fr:1,bn:1,coin:1,mu:0,bt:0,box:0,egg:[30,20,10]},
 {n:'그믐 야행',hp:1.4,dmg:1.2,sb:1.3,sp:1.1,fr:1.15,bn:1.15,coin:1.6,mu:1,bt:0,box:5,egg:[50,30,20]},
 {n:'백귀야행',hp:2.3,dmg:1.45,sb:1.6,sp:1.25,fr:1.3,bn:1.3,coin:2.4,mu:2,bt:0,box:10,egg:[70,40,30]},
 {n:'흑월 야행',hp:3.4,dmg:1.75,sb:1.8,sp:1.5,fr:1.5,bn:1.5,coin:3.5,mu:3,bt:-20,box:15,egg:[100,50,40]}];
const DG_BOSS_DF=[null,[[300,'b1'],[600,'b2'],[900,'h1'],[1200,'b4'],[1500,'h2'],[1620,'g5']],
 [[300,'b2'],[600,'h1'],[900,'h2'],[1200,'h3'],[1500,'h4'],[1620,'k5']],
 [[300,'b4'],[600,'h2'],[900,'h3'],[1200,'h4'],[1500,'h5'],[1620,'x5']]];
const DG_MU={split:['분열','잡은 도깨비가 작은 도깨비 둘로 갈라져요'],rage:['광폭','도깨비 이동 속도 +25%'],iron:['철갑','큰 도깨비·방패 도깨비가 더 자주 나와요'],
 bullet:['흉탄','보스 탄이 더 많아져요'],boom:['폭주','잡은 도깨비가 잠시 뒤 터지며 주변에 피해를 줘요'],heal:['혈안','체력 회복 효과가 절반이에요'],
 horde:['떼거리','도깨비 떼가 더 자주, 더 많이 몰려와요'],fog:['저주 안개','시야가 좁아져요']};
// 오늘의 돌연변이 (날짜와 난이도로 정해져서 하루 동안 같아요)
function dgMuOf(day,df){const n=(DG_DF[df]||{}).mu||0;if(!n)return[];let h=2166136261;const s=String(day)+'#'+df;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}
 const K=Object.keys(DG_MU),out=[];while(out.length<n){h=Math.imul(h^(h>>>13),1103515245)+12345>>>0;const k=K[h%K.length];if(!out.includes(k))out.push(k);}return out;}
const DG_BOSST=[[300,'e1'],[600,'b1'],[900,'b2'],[1200,'b3'],[1500,'b4'],[1620,'bx']];
function dgDef(){return{open:0,daily:1,cMin:1,cClear:10,cMax:100,k5:2,kRank:1,kMax:10,en:20,hp:100,dmg:100,spawn:100,bossT:120,eTime:[[1080,'e1'],[1260,'e2'],[1440,'e1'],[1440,'e2']]};}
function dgGrow(t){const m=t/60;return m<=10?Math.pow(1.12,m):m<=20?3.106*Math.pow(1.16,m-10):13.7*Math.pow(1.2,m-20);}
function dgDGrow(t){return Math.pow(1.075,t/60);}
function dgNeed(lv){return Math.round(8+(lv-1)*8+Math.pow(lv,1.8));}
function dgRank(G){return Math.min(5,Math.floor((G.lv-1)/5));}

function dgNew(o){const cp=Math.max(50,o.cp||100),el=DG_EL[o.el]?o.el:'yang',C=Object.assign(dgDef(),o.cfg||{}),df=Math.max(0,Math.min(3,o.df|0)),D=DG_DF[df],mu={};(o.mu||[]).forEach(k=>{if(DG_MU[k])mu[k]=1;});
 C.hp=(C.hp||100)*D.hp;C.dmg=(C.dmg||100)*D.dmg;C.sb=D.sb||1;C.fr=D.fr||1;C.bn=D.bn||1;/* 공격 빈도·탄 개수 배수 *//* 탄막·장판 피해 배수(난이도별) */if((C.bossT||0)>0)C.bossT=Math.max(60,C.bossT+D.bt);C.evBox=(C.evBox||0)+D.box;
 const G={t:0,cp,el,C,lv:1,xp:0,need:dgNeed(1),kills:0,seq:1,dead:0,clear:0,quit:0,
  p:{x:0,y:0,hp:0,mhp:0,fx:1,fy:0,inv:0,slow:0},E:[],B:[],S:[],K:[],FX:[],W:{[el]:1},P:{},
  rlHp:o.rlHp||0,rlSpd:o.rlSpd||0,ev:[],pend:0,spAcc:0,bossI:0,eI:0,Z:[],PZ:[],df,mu,waveT:180,thT:0,coinB:0,kiB:0,gear:[],eggs:[],chests:[],bosses:0,rnd:o.rnd||Math.random};
 G.p.mhp=G.p.hp=dgMhp(G);return G;}
function dgMhp(G){return 110*Math.pow(G.cp/1000,.75)*(1+.15*(G.P.hp||0))*(1+(G.rlHp||0)/100);}
const dgBD=G=>17*Math.pow(G.cp/1000,1.5);
const dgSz=G=>.9*(1+.1*(G.P.size||0));
const dgCd=G=>Math.max(.45,(1-.07*(G.P.cd||0))*1.12);
const dgSpd=G=>150*(1+.08*(G.P.spd||0))*(1+(G.rlSpd||0)/100);
const dgMag=G=>85*(1+.25*(G.P.mag||0));
function dgAdd(G,o){o.id=G.seq++;o.hit=o.hit||{};G.B.push(o);return o;}
function dgNear(G,x,y,max,skip){let b=null,bd=max*max;for(const e of G.E){if(skip&&skip[e.id])continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;b=e;}}return b;}

/* --- 몬스터 --- */
const DG_BOSSHP=1.15; // 조합 무기 밸런스 조정(2026-11-29) 뒤 난이도를 맞추려고 보스 체력 +15%
function dgSpawn(G,k,x,y,small){const T=DG_MT[k],g=dgGrow(G.t)*(G.C.hp/100),hu=20;
 const hp=T.h*hu*g*(small?.5:1)*(T.boss?DG_BOSSHP:1);
 const e={id:G.seq++,k,x,y,hp,mhp:hp,s:T.s*(small?1.15:1)*(G.mu&&G.mu.rage?1.25:1),d:T.d,r:T.r*(small?.7:1),x0:T.x,boss:T.boss||0,small:small?1:0,cd:2+G.rnd()*2,slow:0,kb:0,kx:0,ky:0,dash:0,ph:G.rnd()*6};
 G.E.push(e);if(e.boss){e.bt=G.t;e.sh=2.5;G.ev.push({k:'boss',e});}return e;}
function dgEdge(G){const a=G.rnd()*Math.PI*2,R=520+G.rnd()*120;return[G.p.x+Math.cos(a)*R,G.p.y+Math.sin(a)*R];}
function dgPick(G){const m=G.t/60,L=[['m1',m<20?6:2]];if(m>=2)L.push(['m2',3]);if(m>=5)L.push(['m3',1.5],['m4',1.2]);if(m>=10)L.push(['m5',1.4],['m7',1.6]);if(m>=15)L.push(['m6',1.2]);if(m>=20)L.push(['m8',2.5]);
 if(G.df>=1){const f=G.df;if(m>=3)L.push(['m9',.8+.3*f]);if(m>=5)L.push(['m12',.6+.3*f],['m14',.4+.15*f]);if(m>=7)L.push(['m10',.6+.3*f],['m13',.6+.3*f]);if(m>=9)L.push(['m11',.5+.3*f]);
  if(f===1){if(m>=4)L.push(['m15',1.2]);if(m>=8)L.push(['m16',.9]);}else if(f===2){if(m>=4)L.push(['m17',1.1]);if(m>=8)L.push(['m18',1]);}else if(f===3){if(m>=2)L.push(['m19',1.2]);if(m>=5)L.push(['m20',1.4]);}/* 흑월은 전용 몬스터가 더 일찍 */}
 if(G.mu&&G.mu.iron){L.forEach(x=>{if(x[0]==='m3'||x[0]==='m8'||x[0]==='m11')x[1]*=2.5;});if(m>=3&&!L.some(x=>x[0]==='m3'))L.push(['m3',1]);}
 let s=L.reduce((a,b)=>a+b[1],0)*G.rnd();for(const [k,w] of L){if((s-=w)<=0)return k;}return 'm1';}
function dgSpawnTick(G,dt){const rate=(1.3+G.t/60*.6)*(G.C.spawn/100)*((DG_DF[G.df|0]||{}).sp||1);/* 난이도별 몬스터 수 */G.spAcc+=rate*dt;
 while(G.spAcc>=1){G.spAcc--;if(G.E.length<280){const [x,y]=dgEdge(G);dgSpawn(G,dgPick(G),x,y);}}
 if(G.t>=G.waveT){G.waveT+=G.mu&&G.mu.horde?110:180;const n=Math.round((24+Math.floor(G.t/60))*(G.mu&&G.mu.horde?1.3:1));for(let i=0;i<n;i++){const a=i/n*Math.PI*2;dgSpawn(G,G.t<600?'m1':'m2',G.p.x+Math.cos(a)*560,G.p.y+Math.sin(a)*560);}G.ev.push({k:'wave'});}
 const BT=DG_BOSS_DF[G.df]||DG_BOSST;while(G.bossI<BT.length&&G.t>=BT[G.bossI][0]){const [x,y]=dgEdge(G);dgSpawn(G,BT[G.bossI][1],x,y);G.bossI++;}
 const ET=G.C.eTime||[];while(G.eI<ET.length&&G.t>=ET[G.eI][0]){const [x,y]=dgEdge(G);dgSpawn(G,ET[G.eI][1],x,y);G.eI++;}}

/* --- 피해 --- */
function dgHit(G,e,v,kb,src){if(e.hp<=0)return;if(e.sh>0)return;let c=0;
 // 방패 도깨비: 앞(환수 쪽)에서 오는 공격은 절반
 if(DG_MT[e.k]&&DG_MT[e.k].shield){const sx=(src&&src.x!=null?src.x:G.p.x)-e.x,sy=(src&&src.y!=null?src.y:G.p.y)-e.y,px=G.p.x-e.x,py=G.p.y-e.y,a=Math.hypot(sx,sy)*Math.hypot(px,py);if(a>0&&(sx*px+sy*py)/a>.4)v*=.5;}if(G.rnd()<.05+.06*(G.P.crit||0)){v*=2;c=1;}e.hp-=v;
 // 밀어내기: 보스·정예는 무시, 큰 도깨비(hv)는 강한 밀어내기(100 이상)만 약하게, 한 번 밀린 적은 0.5초 동안 다시 안 밀려요
 if(kb&&!e.boss&&!(e.kbCd>0)){const hv=DG_MT[e.k]&&DG_MT[e.k].hv;if(!hv||kb>=100){kb*=hv?.3:.6;const dx=e.x-(src?src.x:G.p.x),dy=e.y-(src?src.y:G.p.y),d=Math.hypot(dx,dy)||1;e.kx=dx/d*kb;e.ky=dy/d*kb;e.kb=.12;e.kbCd=.35;}}
 if(G.FX.length<120)G.FX.push({k:'hit',x:e.x+(G.rnd()-.5)*e.r,y:e.y-e.r*.3,t:0,life:.3,c,v:Math.round(v)});
 if(e.hp<=0)dgKill(G,e);}
function dgKill(G,e){G.kills++;const T=DG_MT[e.k];if(T.soul){G.p.inv=Math.max(G.p.inv,1);G.p.hp=Math.min(G.p.mhp,G.p.hp+G.p.mhp*.08);G.FX.push({k:'quake',x:e.x,y:e.y,t:0,life:.6,r:220});for(const q of G.E)if(q!==e&&q.hp>0&&(q.x-e.x)**2+(q.y-e.y)**2<220*220)dgHit(G,q,q.boss?q.mhp*.03:q.hp+1);}if(T.dark&&G.PZ.length<60)G.PZ.push({x:e.x,y:e.y,r:60,life:4,d:e.d*.6,dark:1});
 const xv=e.boss?25:e.x0;dgDrop(G,e.x,e.y,xv);
 if(!e.boss){const r=G.rnd();if(r<.008){/* 꿀떡: 그믐부터 확률 0.3%·20초에 1개·15초 뒤 사라짐 */if(G.df<1)G.K.push({k:'heal',x:e.x,y:e.y});else if(r<.003&&G.t-(G.lastHeal==null?-99:G.lastHeal)>=20){G.lastHeal=G.t;G.K.push({k:'heal',x:e.x,y:e.y,born:G.t});}}else if(r<.011)G.K.push({k:'magnet',x:e.x,y:e.y});else if(r<.014)G.K.push({k:'bomb',x:e.x,y:e.y});else if(r<.02)G.K.push({k:'gold',x:e.x,y:e.y});}
 if(T.split&&!e.small){for(let i=0;i<2;i++)dgSpawn(G,e.k,e.x+(i?12:-12),e.y,1);}
 else if(G.mu&&G.mu.split&&!e.boss&&!e.small&&G.E.length<300){for(let i=0;i<2;i++)dgSpawn(G,e.k==='m11'?'m1':e.k,e.x+(i?12:-12),e.y,1);}
 if(T.ghost&&!e.small){for(let i=0;i<8;i++){const a=i/8*Math.PI*2;G.S.push({x:e.x,y:e.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,r:8,d:e.d*.8,life:3});}}
 if(G.mu&&G.mu.boom&&!e.boss&&G.rnd()<.35&&G.Z.length<40){G.Z.push({x:e.x,y:e.y,r:52,w:.9,d:e.d*.9});G.FX.push({k:'warn',x:e.x,y:e.y,t:0,life:.9,r:52});}
 if(T.ch){G.K.push({k:'chest',ch:(e.k==='h5'&&G.df===3)?'gold':T.ch,x:e.x,y:e.y});G.bosses++;G.ev.push({k:'bossdown',e});}
 if(G.FX.length<150)G.FX.push({k:'die',x:e.x,y:e.y,t:0,life:.45,r:e.r});}
function dgDrop(G,x,y,v){const m=G.t/60;let k=v>=25?'soul3':v>=5?'soul2':'soul1';
 if(k==='soul1'&&m>=12&&G.rnd()<Math.min(.35,(m-12)*.025))k='soul2';G.K.push({k,x,y,v:k==='soul3'?25:k==='soul2'?5:1});
 if(G.K.length>600){let n=0;G.K=G.K.filter(q=>{if(q.k==='soul1'&&n<100){n++;return false;}return true;});}}
/* ===== 보스 패턴 — 상위 보스일수록 패턴이 많고 빨라요 ===== */
// 패턴: ring 원형탄 · fan 조준 부채탄 · dash 돌진 · dash3 연속돌진 · meteor 낙하 장판 · spiral 소용돌이탄 · summon 졸개 · blink 순간이동 · wave 2겹 원형탄
// cd 기본 간격 · sp 탄 속도 배율 · p2 체력 절반 아래에서 더 빨라지고 연속 패턴(콤보)
const DG_BP={e1:{cd:3.0,sp:1.05,p:['dash','ring']},e2:{cd:2.8,sp:1.05,p:['ring','fan','summon']},
 b1:{cd:2.5,sp:1.15,p:['dash','wave','meteor'],p2:1},b2:{cd:2.4,sp:1.15,p:['spiral','fan','wave','meteor'],p2:1},
 b3:{cd:2.3,sp:1.2,p:['dash3','ring','meteor','fan'],p2:1},b4:{cd:2.1,sp:1.2,p:['blink','spiral','fan','wave'],p2:1},
 bx:{cd:1.9,sp:1.25,p:['spiral','meteor','dash3','summon','wave','blink','fan'],p2:1},
 h1:{cd:2.0,sp:1.3,p:['pounce','claw','mist','fan'],p2:1},h2:{cd:2.1,sp:1.2,p:['slam','dash3','spiral','wave'],p2:1},
 h3:{cd:2.0,sp:1.25,p:['grow','spiral','blink','claw'],p2:1},h4:{cd:1.9,sp:1.3,p:['molten','wave','fan','dash'],p2:1},
 h5:{cd:1.6,sp:1.35,p:['spiral','meteor','dash3','blink','slam','molten','claw','summon','wave'],p2:1},
 // 그믐 도깨비 대왕: 은신 접근(순간이동) → 등 뒤 부채꼴 · 어둠 잔상 장판 · 원혼 소환 · 교차 부채꼴
 g5:{cd:1.8,sp:1.25,p:['blink','claw','fan','grow','mist','spiral','dash3','charm','cross'],p2:1},
 // 백귀 도깨비 대왕: 사물 순서대로 (방망이 → 부채 → 장구 → 솥 → 거울 → 빗자루)
 k5:{cd:1.8,sp:1.3,seq:['slam','wave','fan','spiral','molten','meteor','mirror','dash3'],p:['slam','wave','fan','spiral','molten','meteor','mirror','dash3'],p2:1,ico:['bat','bat','fan','janggu','sot','sot','mirror','broom']},
 // 흑월 도깨비 대왕: 흑월 대왕 패턴 + 어둠(일식) 장판
 x5:{cd:1.5,sp:1.35,p:['spiral','meteor','dash3','blink','slam','molten','claw','summon','wave','grow','eclipse','soul'],p2:1}};
function dgShot(G,e,a,sp,r,dm){const m=(DG_BP[e.k]||{}).sp||1,sk='bs_'+e.k;sp*=m;G.S.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:r||9,d:e.d*(dm||.6),life:4.5,sk});
 if(G.mu&&G.mu.bullet&&G.rnd()<.5)G.S.push({x:e.x,y:e.y,vx:Math.cos(a+.13)*sp,vy:Math.sin(a+.13)*sp,r:r||9,d:e.d*(dm||.6),life:4.5,sk});}
function dgBossAI(G,e,dx,dy,d,dt){const B=DG_BP[e.k]||DG_BP.e1,p=G.p,ang=Math.atan2(dy,dx),hard=B.p2&&e.hp<e.mhp*.5;
 if(e.k==='x5'&&!e.fin&&e.hp<e.mhp*.3){e.fin=1;for(let j=0;j<8;j++){const a=j/8*6.28;dgSpawn(G,j%2?'m12':'m11',e.x+Math.cos(a)*160,e.y+Math.sin(a)*160);}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.8,r:e.r*2.4});G.ecl=Math.max(G.ecl||0,4);}
 // 예약된 동작(연속 돌진 · 소용돌이 · 순간이동) 처리
 if(e.q&&e.q.length){const q=e.q[0];q.w-=dt;if(q.w<=0){e.q.shift();dgBossDo(G,e,q);}}
 if(e.dash>0){e.dash-=dt;if(e.dash<=.5){e.x+=e.dvx*dt;e.y+=e.dvy*dt;}return true;}
 e.cd-=dt*(G.C.fr||1);if(e.cd>0||(e.q&&e.q.length))return false;
 e.cd=(B.cd+G.rnd()*.9)*(hard?.7:1)*(e.fin?.8:1);
 // 체력 절반 아래: 40% 확률로 다음 패턴을 곧바로 이어서 (콤보)
 if(hard&&!e.combo&&G.rnd()<.4){e.combo=1;e.cd=.6;}else e.combo=0;
 // 같은 패턴이 연달아 나오지 않게
 let k;if(B.seq){e.si=(e.si||0);const i=e.si%B.seq.length;k=B.seq[i];e.si++;if(B.ico)G.FX.push({k:'bico',ico:B.ico[i],x:e.x,y:e.y-e.r-30,t:0,life:.9,r:40});}else{let L=B.p.filter(k=>k!==e.last);if(!L.length)L=B.p;k=L[Math.floor(G.rnd()*L.length)];}e.last=k;
 const n0=11+e.boss*4;
 if(k==='dash'){dgBossDash(G,e,ang,.8);}
 else if(k==='dash3'){e.q=[{w:0,k:'dash'},{w:1.35,k:'dash'},{w:1.35,k:'dash'}];}
 else if(k==='ring'){for(let i=0;i<n0;i++)dgShot(G,e,i/n0*Math.PI*2,170);}
 else if(k==='wave'){const o=G.rnd()*6;for(let i=0;i<n0;i++)dgShot(G,e,o+i/n0*Math.PI*2,150);e.q=[{w:.55,k:'ring',o:o+Math.PI/n0,sp:210,n:n0}];}
 else if(k==='fan'){const m=e.boss>=2?5:3,sp=e.boss>=2?.22:.28,rep=hard?3:e.boss>=2?2:1;e.q=[];for(let j=0;j<rep;j++)e.q.push({w:j?.45:0,k:'fan',m,sp});}
 else if(k==='spiral'){e.q=[];const st=G.rnd()*6,dir=G.rnd()<.5?1:-1,arms=hard?3:2;for(let j=0;j<14;j++)e.q.push({w:.11,k:'spiral',a:st+dir*j*.32,arms});}
 else if(k==='meteor'){const m=e.boss>=3?(hard?8:6):e.boss>=2?(hard?6:5):3;for(let j=0;j<m;j++){const r=70+G.rnd()*30,a=G.rnd()*6.28,dd=j===0?0:60+G.rnd()*170;G.Z.push({x:p.x+Math.cos(a)*dd,y:p.y+Math.sin(a)*dd,r,w:.95+j*.1,d:e.d*1.4});G.FX.push({k:'warn',x:p.x+Math.cos(a)*dd,y:p.y+Math.sin(a)*dd,t:0,life:.95+j*.1,r});}}
 else if(k==='summon'){const m=e.boss>=3?6:4;for(let j=0;j<m;j++){const a=j/m*6.28;dgSpawn(G,G.t<600?'m1':'m2',e.x+Math.cos(a)*70,e.y+Math.sin(a)*70,1);}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.5,r:e.r*1.6});}
 else if(k==='blink'){const a=G.rnd()*6.28,tx=p.x+Math.cos(a)*170,ty=p.y+Math.sin(a)*170;G.FX.push({k:'warn',x:tx,y:ty,t:0,life:.7,r:e.r*1.3});e.q=[{w:.7,k:'blink',x:tx,y:ty}];}
 // 어려운 난이도 보스 전용 패턴
 else if(k==='pounce'){e.q=[{w:0,k:'dash'},{w:.85,k:'dash'},{w:.85,k:'claw'}];}
 else if(k==='claw'){const m=Math.round((hard?9:7)*(G.C.bn||1));for(let i=0;i<m;i++)dgShot(G,e,ang+(i-(m-1)/2)*.17,250,10,.8);}
 else if(k==='mist'){for(let j=0;j<(hard?5:3);j++){const a=G.rnd()*6.28;dgSpawn(G,'m13',p.x+Math.cos(a)*200,p.y+Math.sin(a)*200,1);}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.5,r:e.r*1.6});}
 else if(k==='slam'){if(hard&&e.k==='k5'){for(let i=0;i<6;i++){const a=i/6*6.28;G.S.push({x:e.x+Math.cos(a)*e.r*1.4,y:e.y+Math.sin(a)*e.r*1.4,vx:0,vy:0,r:10,d:e.d*.6,life:7,sk:'bs_k5',hold:1.8,hm:'aim'});}}const R=e.r*2.6;G.Z.push({x:e.x,y:e.y,r:R,w:.9,d:e.d*1.6});G.FX.push({k:'warn',x:e.x,y:e.y,t:0,life:.9,r:R});e.q=[{w:.95,k:'ring',o:G.rnd()*6,sp:200,n:n0}];}
 else if(k==='grow'){e.r=Math.min(e.r*1.12,DG_MT[e.k].r*1.6);for(let j=0;j<(hard?4:3);j++){const a=G.rnd()*6.28,dd=40+G.rnd()*160;G.PZ.push({x:p.x+Math.cos(a)*dd,y:p.y+Math.sin(a)*dd,r:55,life:5,d:e.d*.6,dark:1});}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.5,r:e.r*1.5});}
 // 그믐 대왕: 홀림 탄막 (주변을 돌다 안쪽으로 조여 옴 · 맞으면 잠깐 조작 반대)
 else if(k==='charm'){const n=hard?14:11,R0=270,o=G.rnd()*6.28;for(let i=0;i<n;i++)G.S.push({x:p.x+Math.cos(o+i/n*6.28)*R0,y:p.y+Math.sin(o+i/n*6.28)*R0,vx:0,vy:0,r:9,d:e.d*.4,life:5,sk:'bs_'+e.k,orb:{cx:p.x,cy:p.y,R:R0,a:o+i/n*6.28,w:hard?1.4:1.1,t:0},cnf:1});G.FX.push({k:'warn',x:p.x,y:p.y,t:0,life:.8,r:R0});}
 // 그믐 대왕: 좌우·앞뒤에서 X자 교차 탄
 else if(k==='cross'){const o=G.rnd()*6.28;e.q=[];for(let j=0;j<5;j++)e.q.push({w:j?.14:.5,k:'cross',o,cx:p.x,cy:p.y});for(let i=0;i<4;i++){const a=o+Math.PI/4+i*Math.PI/2;G.FX.push({k:'warn',x:p.x+Math.cos(a)*320,y:p.y+Math.sin(a)*320,t:0,life:.5,r:30});}}
 // 백귀 대왕 거울: 순간이동 뒤 둘레에서 한 번 튕겨 되돌아오는 탄
 else if(k==='mirror'){const a=G.rnd()*6.28,tx=p.x+Math.cos(a)*170,ty=p.y+Math.sin(a)*170;G.FX.push({k:'warn',x:tx,y:ty,t:0,life:.7,r:e.r*1.3});e.q=[{w:.7,k:'mirror',x:tx,y:ty}];}
 // 흑월 대왕: 일식 (잠깐 어두워지고 그동안 보스 탄이 빨라짐)
 else if(k==='eclipse'){G.ecl=6;for(let i=0;i<n0;i++)dgShot(G,e,i/n0*Math.PI*2,150);}
 // 흑월 대왕: 영혼구 3개 (6초 안에 부수면 정화 폭발, 못 부수면 보스가 흡수해 강해짐)
 else if(k==='soul'){for(let j=0;j<3;j++){const a=G.rnd()*6.28,dd=180+G.rnd()*120;dgSpawn(G,'m21',p.x+Math.cos(a)*dd,p.y+Math.sin(a)*dd,1);}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.5,r:e.r*1.6});}
 else if(k==='molten'){for(let j=1;j<=(hard?7:5);j++){const t=j/(hard?7:5);G.PZ.push({x:e.x+(p.x-e.x)*t,y:e.y+(p.y-e.y)*t,r:46,life:5,d:e.d*.7,lava:1});}G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.4,r:e.r*1.3});}
 return false;}
function dgBossDash(G,e,ang,warn){const p=G.p,a=Math.atan2(p.y-e.y,p.x-e.x),sp=e.boss>=3?620:e.boss>=2?560:520;e.dash=.5+warn;e.dvx=Math.cos(a)*sp;e.dvy=Math.sin(a)*sp;G.FX.push({k:'warn',x:e.x+Math.cos(a)*260,y:e.y+Math.sin(a)*260,t:0,life:warn,r:e.r*1.2});}
function dgBossDo(G,e,q){const p=G.p,a=Math.atan2(p.y-e.y,p.x-e.x),n0=Math.round((10+e.boss*4)*(G.C.bn||1));
 if(q.k==='dash')dgBossDash(G,e,a,.55);
 else if(q.k==='ring'){const qn=Math.round(q.n*(G.C.bn||1));for(let i=0;i<qn;i++)dgShot(G,e,q.o+i/qn*Math.PI*2,q.sp);}
 else if(q.k==='fan'){for(let i=0;i<q.m;i++)dgShot(G,e,a+(i-(q.m-1)/2)*q.sp,230,8,.7);}
 else if(q.k==='claw'){for(let i=0;i<7;i++)dgShot(G,e,a+(i-3)*.17,250,10,.8);}
 else if(q.k==='spiral'){for(let j=0;j<q.arms;j++)dgShot(G,e,q.a+j*Math.PI*2/q.arms,190,8,.5);}
 else if(q.k==='cross'){for(let i=0;i<4;i++){const a=q.o+Math.PI/4+i*Math.PI/2,sx=q.cx+Math.cos(a)*320,sy=q.cy+Math.sin(a)*320,b=a+Math.PI,sp=260*((DG_BP[e.k]||{}).sp||1);G.S.push({x:sx,y:sy,vx:Math.cos(b)*sp,vy:Math.sin(b)*sp,r:9,d:e.d*.6,life:3,sk:'bs_'+e.k});}}
 else if(q.k==='mirror'){e.x=q.x;e.y=q.y;G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.4,r:e.r*1.5});const m=Math.round(14*(G.C.bn||1));for(let i=0;i<m;i++){const a=i/m*Math.PI*2,sp=170*((DG_BP[e.k]||{}).sp||1);G.S.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:9,d:e.d*.6,life:6,sk:'bs_'+e.k,bnc:{cx:e.x,cy:e.y,R:430}});}}
 else if(q.k==='blink'){e.x=q.x;e.y=q.y;G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.4,r:e.r*1.5});const m=Math.round((e.boss>=3?16:12)*(G.C.bn||1));for(let i=0;i<m;i++)dgShot(G,e,i/m*Math.PI*2,160);}}
// 낙하 장판 처리
function dgZones(G,dt){const p=G.p;
 // 오래 남는 장판 (독안개 · 그슨대 어둠 · 강철이 쇳물): 밟고 있으면 계속 피해
 if(G.PZ&&G.PZ.length){for(const z of G.PZ){z.life-=dt;if((p.x-z.x)**2+(p.y-z.y)**2<(z.r+8)**2)dgHurt(G,6*z.d*dgDGrow(G.t)*(G.C.dmg/100)*(G.C.sb||1)*dt*1.6);}G.PZ=G.PZ.filter(z=>z.life>0);}
 if(!G.Z||!G.Z.length)return;for(const z of G.Z){z.w-=dt;if(z.w<=0){z.done=1;G.FX.push({k:'boom',x:z.x,y:z.y,t:0,life:.45,r:z.r});if((p.x-z.x)**2+(p.y-z.y)**2<(z.r+10)**2)dgHurt(G,6*z.d*dgDGrow(G.t)*(G.C.dmg/100)*(G.C.sb||1));}}G.Z=G.Z.filter(z=>!z.done);}
// 보스 제한시간(초): 대왕은 판이 끝날 때까지(최소 기본값의 1.5배)
function dgBossLim(G,e){const b=G.C.bossT||0;/* 백귀 25분 강철이 ×1.25 (쉽게) · 흑월 25분 흑월 대왕 ×1 (어렵게) */if(e.k==='h4'&&G.df===2)return Math.round(b*1.25);return (e.k==='h5'&&G.df===3)?b:(e.k==='bx'||e.k==='h5'||e.k==='g5'||e.k==='k5'||e.k==='x5')?Math.max(b*1.5,DG_DUR-(e.bt||0)):(e.k==='b3'||e.k==='b4')?Math.round(b*1.25):b;}
function dgHurt(G,v){if(G.p.inv>0)return;v*=Math.max(.3,1-.07*(G.P.arm||0));G.p.hp-=v;if(G.p.hp<=0){G.p.hp=0;G.dead=1;G.ev.push({k:'end'});}}

/* --- 무기 --- */
// 조합 무기별 피해 보정 (2026-11-29 밸런스: 같은 두 무기 만렙 합보다 1.3~1.8배, 서로 비슷한 화력대로)
const DG_EVK={yeoui:1.25,gwihwa:1.85,sinryeong:0.8,noepung:1,cheonnyang:1.2,daejang:.85,hwaryun:2.5,manpa:1.05,baekho:1,jisin:1,sinmok:2.2,honbul:2.0,haeullim:1.15};
function dgWeapons(G,dt){const p=G.p,bd=dgBD(G),be=bd*DG_EVOM,sz=dgSz(G),cd=dgCd(G);G.wt=G.wt||{};const W=G.W;
 const tick=(k,base)=>{G.wt[k]=(G.wt[k]||0)-dt;if(G.wt[k]<=0){G.wt[k]=base*cd;return true;}return false;};
 const fa=Math.atan2(p.fy,p.fx);
 for(const k in W){const lv=W[k];
  if(k==='fire'&&tick(k,2.7)){const n=1+Math.floor(lv/2),a0=G.rnd()*Math.PI*2;for(let i=0;i<n;i++){const a=a0+i*Math.PI*2/n+(G.rnd()-.5)*.5,R=150+G.rnd()*170;dgAdd(G,{k:'fire',x:p.x+Math.cos(a)*R,y:p.y+Math.sin(a)*R,vx:0,vy:0,r:(lv<=3?50:44)*sz,dmg:bd*(1+.25*lv)*.55,life:lv<=3?3.1:2.8,tk:.4,pierce:1e9,stick:1});}}
  if(k==='water'&&tick(k,1.4)){const dirs=lv>=4?[fa,fa+Math.PI]:[fa];dirs.forEach(a=>dgAdd(G,{k:'water',x:p.x,y:p.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,a,r:(30+lv*4)*sz,dmg:bd*(1.3+.3*lv)*.9,life:1.4,pierce:1e9,tk:1e9,kb:60}));}
  if(k==='wood'&&tick(k,1.0)){const n=3+lv,sp=.9;for(let i=0;i<n;i++){const a=fa-sp/2+sp*i/(n-1);dgAdd(G,{k:'wood',x:p.x,y:p.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,a,r:12*sz,dmg:bd*(.75+.18*lv)*1.08,life:.9,pierce:1+(lv>=5?1:0),tk:1e9});}}
  if(k==='metal'&&tick(k,.8)){const R=(105+8*lv)*sz*1.25,arc=1.8;dgAdd(G,{k:'metal',x:p.x,y:p.y,vx:0,vy:0,a:fa,r:R,dmg:bd*(2.2+.45*lv)*1.22,life:.25,once:1,arc,follow:1,kb:80});
   // Lv3부터 앞으로 날아가는 칼바람 (보스 탄을 피하면서도 닿게)
   if(lv>=3){const t=dgNear(G,p.x,p.y,520),a=t?Math.atan2(t.y-p.y,t.x-p.x):fa;dgAdd(G,{k:'mwave',sk:'fx_metal',x:p.x,y:p.y,vx:Math.cos(a)*460,vy:Math.sin(a)*460,a,r:(22+3*lv)*sz,dmg:bd*(.5+.12*lv),life:.75,pierce:1e9,tk:1e9});}}
  if(k==='earth'&&tick(k,2.8)){const R=(66+6*lv)*sz;dgAdd(G,{k:'earth',x:p.x+p.fx*120,y:p.y+p.fy*120,vx:0,vy:0,r:R,dmg:bd*(.5+.12*lv),life:3,tk:.5,pierce:1e9,stick:1,slow:.45});}
  if(k==='yin'&&tick(k,1.0)){dgAdd(G,{k:'yin',x:p.x,y:p.y,vx:Math.cos(fa)*460,vy:Math.sin(fa)*460,a:fa,r:14*sz,dmg:bd*(1.4+.3*lv)*1.1,life:1.2,pierce:1,tk:1e9,chain:2+lv});}
  if(k==='yang'){G.yangT=(G.yangT||0)-dt;if(G.yangT<=0){G.yangT=.5*cd;const R=(88+8*lv)*sz;for(const e of G.E){if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)dgHit(G,e,bd*(.45+.12*lv));}G.FX.push({k:'yangp',x:p.x,y:p.y,t:0,life:.5,r:R});}}
  if(k==='bat'){const n=lv,R=78*sz;G.batA=(G.batA||0)+dt*3.2;if(!G.B.some(b=>b.k==='bat'&&b.n===n)){G.B=G.B.filter(b=>b.k!=='bat');for(let i=0;i<n;i++)dgAdd(G,{k:'bat',i,n,x:p.x,y:p.y,r:18*sz,dmg:bd*(.7+.2*lv),life:1e9,pierce:1e9,tk:.5,orb:R,spd:3.2,kb:40});}}
  if(k==='orb'){const n=1+lv,R=135*sz;if(!G.B.some(b=>b.k==='orb'&&b.n===n)){G.B=G.B.filter(b=>b.k!=='orb');for(let i=0;i<n;i++)dgAdd(G,{k:'orb',i,n,x:p.x,y:p.y,r:14*sz,dmg:bd*(.5+.15*lv),life:1e9,pierce:1e9,tk:.6,orb:R,spd:-1.8});}}
  if(k==='bujeok'&&tick(k,1.0)){const n=Math.ceil(lv/2);for(let i=0;i<n;i++){const t=dgNear(G,p.x,p.y,600);const a=t?Math.atan2(t.y-p.y,t.x-p.x):G.rnd()*7;dgAdd(G,{k:'bujeok',x:p.x,y:p.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,a,r:12*sz,dmg:bd*(1+.25*lv),life:2.2,pierce:1,tk:1e9,home:1});}}
  if(k==='bell'&&tick(k,2.5)){dgAdd(G,{k:'bell',x:p.x,y:p.y,vx:0,vy:0,r:10,rmax:(150+12*lv)*sz,dmg:bd*(.8+.2*lv),life:.5,pierce:1e9,tk:1e9,ring:1,follow:1,kb:110});}
  if(k==='thunder'&&tick(k,2.0)){const vis=G.E.filter(e=>Math.abs(e.x-p.x)<420&&Math.abs(e.y-p.y)<420);for(let i=0;i<lv&&vis.length;i++){const e=vis.splice(Math.floor(G.rnd()*vis.length),1)[0];G.FX.push({k:'thunder',x:e.x,y:e.y,t:0,life:.4});for(const q of G.E)if((q.x-e.x)**2+(q.y-e.y)**2<(40*sz)**2)dgHit(G,q,bd*(1.6+.35*lv));}}
  if(k==='satgat'&&tick(k,1.6)){const t=dgNear(G,p.x,p.y,500),a=t?Math.atan2(t.y-p.y,t.x-p.x):fa;dgAdd(G,{k:'satgat',x:p.x,y:p.y,vx:Math.cos(a)*360,vy:Math.sin(a)*360,r:20*sz,dmg:bd*(1+.25*lv),life:1.6,pierce:1e9,tk:.35,boom:1,t0:0});}
  if(k==='geumjul'){G.gjT=(G.gjT||0)-dt;const R=(110+10*lv)*sz;for(const e of G.E)if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)e.slow=Math.max(e.slow,.2);if(G.gjT<=0){G.gjT=.7*cd;for(const e of G.E)if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)dgHit(G,e,bd*(.25+.08*lv));}G.gjR=R;}
 }
 // --- 새 무기 ---
 if(W.fan&&tick('fan',1.3)){const lv=W.fan,dirs=lv>=4?[fa,fa+Math.PI]:[fa];dirs.forEach(a=>dgAdd(G,{k:'fan',x:p.x,y:p.y,vx:Math.cos(a)*430,vy:Math.sin(a)*430,a,r:(24+lv*3)*sz,dmg:bd*(1.1+.28*lv),life:1.15,pierce:1e9,tk:1e9,kb:40}));}
 if(W.yeop&&tick('yeop',1.5)){const lv=W.yeop,n=1+Math.floor(lv/2);for(let i=0;i<n;i++){const t=dgNear(G,p.x,p.y,520);const a=t?Math.atan2(t.y-p.y,t.x-p.x)+(i-(n-1)/2)*.35:G.rnd()*7;dgAdd(G,{k:'yeop',x:p.x,y:p.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,r:11*sz,dmg:bd*(.7+.18*lv),life:2.2,pierce:1e9,tk:1e9,bnc:2+lv});}}
 if(W.hori&&tick('hori',4.0)){const lv=W.hori,t=dgNear(G,p.x,p.y,420),x=t?t.x:p.x+p.fx*150,y=t?t.y:p.y+p.fy*150;dgAdd(G,{k:'hori',x,y,vx:0,vy:0,r:(56+7*lv)*sz,dmg:bd*(.35+.1*lv),life:2.4+.2*lv,tk:.4,pierce:1e9,stick:1,pull:90+10*lv});}
 if(W.jang||W.ev_daejang){const lv=W.jang||8,mx=W.ev_daejang?3:lv>=4?2:1; // 천하대장군도 작은 장승(Lv8급, 최대 3개)을 계속 세워요
 if(tick('jang',W.ev_daejang?4.5:6.5)&&G.B.filter(b=>b.k==='jang').length<mx){const ja=G.rnd()*6.28;dgAdd(G,{k:'jang',x:p.x+Math.cos(ja)*70,y:p.y+Math.sin(ja)*70,vx:0,vy:0,r:0,dmg:0,life:7+.6*lv,pierce:1e9,tk:1e9,stick:1,nohit:1,sc:0,lv});}}
 // --- 조합 무기 ---
 if(W.ev_yeoui){const R=125*sz;if(!G.B.some(b=>b.k==='ev_yeoui'))for(let i=0;i<4;i++)dgAdd(G,{k:'ev_yeoui',i,n:4,x:p.x,y:p.y,r:30*sz,dmg:(be*DG_EVK.yeoui)*3.4,life:1e9,pierce:1e9,tk:.35,orb:R,spd:3.4,kb:120});}
 if(W.ev_gwihwa&&tick('ev_gwihwa',.85)){for(let i=0;i<4;i++){const a=fa+i*Math.PI/2+G.rnd()*.4;dgAdd(G,{k:'ev_gwihwa',x:p.x,y:p.y,vx:Math.cos(a)*340,vy:Math.sin(a)*340,a,r:14*sz,dmg:(be*DG_EVK.gwihwa)*3.2,life:2.6,pierce:1,tk:1e9,home:1,boomR:85*sz});}}
 if(W.ev_sinryeong){const R=195*sz;G.snR=R;G.snT=(G.snT||0)-dt;for(const e of G.E)if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)e.slow=Math.max(e.slow,e.boss?.2:.4);
  if(G.snT<=0){G.snT=.5*cd;for(const e of G.E)if((e.x-p.x)**2+(e.y-p.y)**2<(R+e.r)**2)dgHit(G,e,bd*1.0*DG_EVK.sinryeong);}
  if(tick('ev_sinryeong',2.0))dgAdd(G,{k:'bell',x:p.x,y:p.y,vx:0,vy:0,r:10,rmax:270*sz,dmg:bd*3.2,life:.55,pierce:1e9,tk:1e9,ring:1,follow:1,kb:170});}
 if(W.ev_noepung&&tick('ev_noepung',.9)){[fa,fa+Math.PI,fa+Math.PI/2,fa-Math.PI/2].forEach(a=>dgAdd(G,{k:'ev_noepung',x:p.x,y:p.y,vx:Math.cos(a)*460,vy:Math.sin(a)*460,a,r:34*sz,dmg:(be*DG_EVK.noepung)*3,life:1.2,pierce:1e9,tk:1e9,kb:60,zap:.2,zt:0}));}
 if(W.ev_cheonnyang&&tick('ev_cheonnyang',1.25)){for(let i=0;i<3;i++){const a=fa+i*Math.PI*2/3;dgAdd(G,{k:'ev_cheonnyang',x:p.x,y:p.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,r:28*sz,dmg:(be*DG_EVK.cheonnyang)*4,life:1.7,pierce:1e9,tk:.3,boom:1,t0:0,emit:.2,et:0});}}
 if(W.ev_daejang&&tick('ev_daejang',4.0)){const t=dgNear(G,p.x,p.y,460),x=t?t.x:p.x+p.fx*180,y=t?t.y:p.y+p.fy*180;dgAdd(G,{k:'ev_daejang',x,y,vx:0,vy:0,r:0,dmg:0,life:1.7,pierce:1e9,tk:1e9,stick:1,nohit:1,pull:170,pr:270*sz,slamR:210*sz,sd:(be*DG_EVK.daejang)*13});}
 // --- 속성 기술 각성 ---
 if(W.ev_hwaryun&&tick('ev_hwaryun',.9)){for(let i=0;i<3;i++){const t=dgNear(G,p.x,p.y,600);const a=(t?Math.atan2(t.y-p.y,t.x-p.x):fa)+(i-1)*.6;dgAdd(G,{k:'bujeok',sk:'cw_ev_hwaryun',x:p.x,y:p.y,vx:Math.cos(a)*330,vy:Math.sin(a)*330,a,r:15*sz,dmg:(be*DG_EVK.hwaryun)*2.6,life:2.2,pierce:2,tk:1e9,home:1,trail:.26,trT:0});}}
 if(W.ev_manpa&&tick('ev_manpa',1.3)){for(let i=0;i<12;i++){const a=fa+i*Math.PI/6;dgAdd(G,{k:'water',sk:'cw_ev_manpa',x:p.x,y:p.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,a,r:40*sz,dmg:(be*DG_EVK.manpa)*3.0,life:1.3,pierce:1e9,tk:1e9,kb:80});}}
 if(W.ev_baekho&&tick('ev_baekho',.8)){for(let i=-1;i<=1;i++){const a=fa+i*.48;dgAdd(G,{k:'baekho',sk:'cw_ev_baekho',x:p.x,y:p.y,vx:Math.cos(a)*400,vy:Math.sin(a)*400,a,r:96*sz,dmg:(be*DG_EVK.baekho)*3.0,life:1.3,pierce:1e9,tk:1e9,kb:90});}}
 if(W.ev_jisin&&tick('ev_jisin',5.0)){dgAdd(G,{k:'earth',sk:'cw_ev_jisin',x:p.x,y:p.y,vx:0,vy:0,follow:1,r:230*sz,dmg:(be*DG_EVK.jisin)*2.2,life:3.5,tk:.5,pierce:1e9,slow:.55});}
 if(W.ev_sinmok&&tick('ev_sinmok',3.0)&&G.B.filter(b=>b.k==='sinmok').length<4){const a=G.rnd()*6.28,d=90+G.rnd()*70;dgAdd(G,{k:'sinmok',x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d,vx:0,vy:0,r:0,dmg:0,life:9,pierce:1e9,tk:1e9,stick:1,nohit:1,sc:.3});}
 if(W.ev_honbul&&tick('ev_honbul',.8)){for(let i=0;i<2;i++){const t=dgNear(G,p.x,p.y,600);const a=(t?Math.atan2(t.y-p.y,t.x-p.x):fa)+(i?.25:-.25);dgAdd(G,{k:'yin',sk:'cw_ev_honbul',x:p.x,y:p.y,vx:Math.cos(a)*470,vy:Math.sin(a)*470,a,r:16*sz,dmg:(be*DG_EVK.honbul)*2.8,life:1.3,pierce:1,tk:1e9,chain:6,burn:(be*DG_EVK.honbul)*1.3});}}
 if(W.ev_haeullim&&tick('ev_haeullim',1.2)){dgAdd(G,{k:'bell',sk:'cw_ev_haeullim',x:p.x,y:p.y,vx:0,vy:0,r:10,rmax:360*sz,gt:1.0,dmg:(be*DG_EVK.haeullim)*3.4,life:1.05,pierce:1e9,tk:1e9,ring:1,follow:1,kb:70});}
 for(const b of G.B){
  if(b.trail){b.trT-=dt;if(b.trT<=0){b.trT=b.trail;dgAdd(G,{k:'fire',sk:'cw_ev_hwaryun_w',x:b.x,y:b.y,vx:0,vy:0,r:32*sz,dmg:be*.8,life:1.4,tk:.3,pierce:1e9,stick:1});}}
  if(b.k==='sinmok'){b.sc-=dt;if(b.sc<=0){const t=dgNear(G,b.x,b.y,320);if(t){b.sc=.6*cd;G.FX.push({k:'bolt',x:b.x,y:b.y-60,x2:t.x,y2:t.y,t:0,life:.3});dgHit(G,t,be*4*DG_EVK.sinmok);dgChain(G,t,4,be*2.6*DG_EVK.sinmok,0,'bolt');}}}}
 // 장승 포탑 · 조합 무기 보조 동작
 for(const b of G.B){
  if(b.k==='jang'){b.sc-=dt;if(b.sc<=0){const t=dgNear(G,b.x,b.y,330);if(t){b.sc=.5*cd;const a=Math.atan2(t.y-b.y,t.x-b.x);dgAdd(G,{k:'jangshot',x:b.x,y:b.y-30,vx:Math.cos(a)*460,vy:Math.sin(a)*460,a,r:10*sz,dmg:bd*(1.25+.32*b.lv),life:1,pierce:1+(b.lv>=6?1:0),tk:1e9});}}}
  if(b.zap){b.zt-=dt;if(b.zt<=0){b.zt=b.zap;const t=dgNear(G,b.x,b.y,150);if(t){G.FX.push({k:'thunder',x:t.x,y:t.y,t:0,life:.35});dgHit(G,t,be*2.4);}}}
  if(b.emit){b.et-=dt;if(b.et<=0){b.et=b.emit;const a=G.rnd()*7;dgAdd(G,{k:'yeop',x:b.x,y:b.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,r:9*sz,dmg:be*1.3,life:.8,pierce:1,tk:1e9});}}
  if(b.pull){const PR=b.pr||b.r*1.6;for(const e of G.E){const dx=b.x-e.x,dy=b.y-e.y,d2=dx*dx+dy*dy;if(d2<PR*PR&&d2>25){const d=Math.sqrt(d2),f=(e.boss?.25:1)*b.pull*dt;e.x+=dx/d*Math.min(f,d);e.y+=dy/d*Math.min(f,d);}}}
  if(b.k==='ev_daejang'&&!b.slam&&b.age>=1.15){b.slam=1;b.pull=0;G.FX.push({k:'boom',x:b.x,y:b.y,t:0,life:.6,r:b.slamR});G.FX.push({k:'quake',x:b.x,y:b.y,t:0,life:.5,r:b.slamR});for(const e of G.E)if((e.x-b.x)**2+(e.y-b.y)**2<(b.slamR+e.r)**2)dgHit(G,e,b.sd,140,b);}}
 if(W.dfire&&tick('dfire',1.8)){for(let i=0;i<Math.ceil(W.dfire/2);i++)dgAdd(G,{k:'dfire',x:p.x,y:p.y,vx:(G.rnd()-.5)*200,vy:(G.rnd()-.5)*200,r:14*sz,dmg:bd*(1.2+.3*W.dfire),life:3,pierce:1,tk:1e9,home:1,boomR:55*sz});}}

function dgBullets(G,dt){const p=G.p;
 for(const b of G.B){b.life-=dt;b.age=(b.age||0)+dt;
  if(b.orb){const A=(b.age*b.spd)+b.i/b.n*Math.PI*2;b.x=p.x+Math.cos(A)*b.orb;b.y=p.y+Math.sin(A)*b.orb;}
  else if(b.follow){b.x=p.x;b.y=p.y;if(b.ring)b.r=10+(b.rmax-10)*Math.min(1,b.age/(b.gt||.45));}
  else if(!b.stick){if(b.home){const t=dgNear(G,b.x,b.y,400);if(t){const a=Math.atan2(t.y-b.y,t.x-b.x),s=Math.hypot(b.vx,b.vy)||300;b.vx+=(Math.cos(a)*s-b.vx)*Math.min(1,dt*5);b.vy+=(Math.sin(a)*s-b.vy)*Math.min(1,dt*5);b.a=Math.atan2(b.vy,b.vx);}}
   if(b.boom){b.t0+=dt;if(b.t0>.7){const a=Math.atan2(p.y-b.y,p.x-b.x);b.vx=Math.cos(a)*420;b.vy=Math.sin(a)*420;if(Math.hypot(p.x-b.x,p.y-b.y)<24)b.life=0;}}
   if(b.swirl){const c=Math.cos(b.swirl*dt),s=Math.sin(b.swirl*dt),vx=b.vx*c-b.vy*s;b.vy=b.vx*s+b.vy*c;b.vx=vx;}
   b.x+=b.vx*dt;b.y+=b.vy*dt;}
  if(b.life<=0||b.nohit)continue;
  for(const e of G.E){if(e.hp<=0)continue;const R=b.r+e.r,dx=e.x-b.x,dy=e.y-b.y;if(dx*dx+dy*dy>R*R)continue;
   if(b.arc!=null&&!b.full){let da=Math.atan2(dy,dx)-b.a;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>b.arc/2)continue;}
   if(b.ring&&dx*dx+dy*dy<(b.r-30)**2)continue;
   const last=b.hit[e.id];if(last!=null&&(b.once||b.tk>=1e9||b.age-last<b.tk))continue;b.hit[e.id]=b.age;
   dgHit(G,e,b.dmg,b.kb,b);if(b.slow)e.slow=Math.max(e.slow,b.slow);if(b.burn){e.burn=3;e.burnD=b.burn;}
   if(b.chain){dgChain(G,e,b.chain,b.dmg*(b.chainM||.95),b.burn);b.chain=0;}
   if(b.boomR){G.FX.push({k:'boom',x:b.x,y:b.y,t:0,life:.35,r:b.boomR});for(const q of G.E)if(q!==e&&(q.x-b.x)**2+(q.y-b.y)**2<b.boomR**2)dgHit(G,q,b.dmg*.6);}
   if(b.bnc!=null){if(b.bnc--<=0){b.life=0;break;}const t=dgNear(G,b.x,b.y,280,b.hit);if(!t){b.life=0;break;}const a=Math.atan2(t.y-b.y,t.x-b.x),s=Math.hypot(b.vx,b.vy)||420;b.vx=Math.cos(a)*s;b.vy=Math.sin(a)*s;b.life=Math.max(b.life,.8);break;}
   if(--b.pierce<=0){b.life=0;break;}}}
 G.B=G.B.filter(b=>b.life>0);}
function dgChain(G,e0,n,v,burn,fk){let cur=e0;const seen={[e0.id]:1};for(let i=0;i<n;i++){const t=dgNear(G,cur.x,cur.y,170,seen);if(!t)break;seen[t.id]=1;G.FX.push({k:fk||'chain',x:cur.x,y:cur.y,x2:t.x,y2:t.y,t:0,life:.25});dgHit(G,t,v);if(burn){t.burn=3;t.burnD=burn;}cur=t;}}

function dgEnemies(G,dt){const p=G.p;
 for(const e of G.E){if(e.hp<=0)continue;const T=DG_MT[e.k];const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;
  if(e.burn>0){e.burn-=dt;e.bnT=(e.bnT||0)-dt;if(e.bnT<=0){e.bnT=.5;dgHit(G,e,e.burnD*.5);if(e.hp<=0)continue;}}
  if(e.kbCd>0)e.kbCd-=dt;if(e.sh>0)e.sh-=dt;
  let sp=e.s*(1-e.slow);e.slow=Math.max(0,e.slow-dt*.8);
  if(e.kb>0){e.kb-=dt;e.x+=e.kx*dt*6;e.y+=e.ky*dt*6;continue;}
  if(e.boss){if(dgBossAI(G,e,dx,dy,d,dt))continue;}
  if(e.buf>0){e.buf-=dt;sp*=1.35;}
  if(T.tal&&d<330){e.cd-=dt*(G.C.fr||1);if(e.cd<=0){e.cd=2.8;const a=Math.atan2(dy,dx);for(let i=-1;i<=1;i++)G.S.push({x:e.x,y:e.y,vx:Math.cos(a+i*.26)*210,vy:Math.sin(a+i*.26)*210,r:8,d:e.d,life:3.5,sk:'bs_m9'});}sp*=d<260?0:1;}
  if(T.pz){e.pzT=(e.pzT||1)-dt;if(e.pzT<=0){e.pzT=1.6;if(G.PZ.length<60)G.PZ.push({x:e.x,y:e.y,r:42,life:4,d:e.d*.7,sk:'bs_m10'});}}
  if(T.chg){if(e.cs>0){e.cs-=dt;if(e.cs<=.6){e.x+=e.cvx*dt;e.y+=e.cvy*dt;}if(d<e.r+16)dgHurt(G,6*e.d*dgDGrow(G.t)*(G.C.dmg/100)*dt*2);continue;}
   e.cd-=dt*(G.C.fr||1);if(e.cd<=0&&d<380){e.cd=3.6+G.rnd();e.cs=1.2;const a=Math.atan2(dy,dx);e.cvx=Math.cos(a)*430;e.cvy=Math.sin(a)*430;G.FX.push({k:'warn',x:e.x+Math.cos(a)*130,y:e.y+Math.sin(a)*130,t:0,life:.6,r:e.r});continue;}}
  if(T.ghost){e.tp=(e.tp||3+G.rnd()*2)-dt;if(e.tp<=0){e.tp=4+G.rnd()*2;const a=G.rnd()*6.28,R=150+G.rnd()*80;G.FX.push({k:'die',x:e.x,y:e.y,t:0,life:.35,r:e.r});e.x=p.x+Math.cos(a)*R;e.y=p.y+Math.sin(a)*R;G.FX.push({k:'die',x:e.x,y:e.y,t:0,life:.35,r:e.r});}}
  if(T.drum){e.dmT=(e.dmT||0)-dt;if(e.dmT<=0){e.dmT=2.5;G.FX.push({k:'drum',x:e.x,y:e.y,t:0,life:.6,r:200});for(const q of G.E)if(q!==e&&!q.boss&&(q.x-e.x)**2+(q.y-e.y)**2<200*200)q.buf=2.6;}}
  if(T.soul){e.sl=(e.sl==null?6:e.sl)-dt;if(e.sl<=0){e.hp=0;const bo=G.E.find(q=>q.k==='x5'&&q.hp>0);if(bo){if((bo.sb||0)<3){bo.sb=(bo.sb||0)+1;bo.d*=1.12;}G.FX.push({k:'boom',x:bo.x,y:bo.y,t:0,life:.5,r:bo.r*1.4});G.FX.push({k:'chain',x:e.x,y:e.y,x2:bo.x,y2:bo.y,t:0,life:.4});}continue;}continue;}
  if(e.zq&&e.zq.length){e.zq[0].w-=dt;if(e.zq[0].w<=0){const q=e.zq.shift();q.f(G,e);}}
  const mfire=(a,sp,r,dm,sk,o)=>{G.S.push(Object.assign({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:r||8,d:e.d*(dm||1),life:4,sk:sk||'bs_'+e.k},o||{}));};
  // 빗자루 도깨비: 부채꼴 5~7발 → 가운데가 비는 지그재그 교차 연사
  if(T.broom){if(d<300)sp*=d<240?-.4:0;e.cd-=dt*(G.C.fr||1);if(e.cd<=0&&d<400){e.cd=3.6;const a=Math.atan2(dy,dx),n=5+Math.floor(G.rnd()*3);for(let i=0;i<n;i++)mfire(a+(i-(n-1)/2)*.2,200);e.zq=[.8,.25,.25,.25].map((w,j)=>({w,f:(G2,e2)=>{const a2=Math.atan2(G2.p.y-e2.y,G2.p.x-e2.x),o=j%2?.5:.28;mfire(a2-o,230);mfire(a2+o,230);}}));}}
  // 어둑시니: 가까이 가면 커지고 빨라짐, 쓰러지면 어둠 장판
  if(T.dark){if(d<230){e.r=Math.min(T.r*1.8,e.r+dt*8);sp*=1.5;}else e.r=Math.max(T.r,e.r-dt*4);}
  // 등불 요괴: 느린 도깨비불을 띄워 두었다가 2~3초 뒤 한꺼번에 가속 (번갈아 조준·방사)
  if(T.lamp){if(d<320)sp*=d<260?-.4:0;e.cd-=dt*(G.C.fr||1);if(e.cd<=0&&d<460){e.cd=4.4;e.lm=(e.lm||0)+1;const md=e.lm%2?'aim':'rad',n=5,h=2+G.rnd();for(let i=0;i<n;i++){const a=i/n*6.28;G.S.push({x:e.x+Math.cos(a)*44,y:e.y+Math.sin(a)*44,vx:Math.cos(a)*18,vy:Math.sin(a)*18,r:10,d:e.d,life:h+4,sk:'bs_m17',hold:h,hm:md,cx:e.x,cy:e.y});}}}
  // 처녀귀신: 순간이동 → 머리카락 채찍(한 줄로 길게 날아오는 탄)
  if(T.maiden){e.tp=(e.tp||3+G.rnd()*2)-dt;if(e.tp<=0){e.tp=5+G.rnd()*2;const a=G.rnd()*6.28,R=210;G.FX.push({k:'die',x:e.x,y:e.y,t:0,life:.35,r:e.r});e.x=p.x+Math.cos(a)*R;e.y=p.y+Math.sin(a)*R;G.FX.push({k:'die',x:e.x,y:e.y,t:0,life:.35,r:e.r});
    const a2=Math.atan2(p.y-e.y,p.x-e.x);G.FX.push({k:'warn',x:e.x+Math.cos(a2)*110,y:e.y+Math.sin(a2)*110,t:0,life:.6,r:24});e.zq=[{w:.6,f:(G2,e2)=>{const b=Math.atan2(G2.p.y-e2.y,G2.p.x-e2.x);for(let i=0;i<7;i++)G2.S.push({x:e2.x-Math.cos(b)*i*20,y:e2.y-Math.sin(b)*i*20,vx:Math.cos(b)*360,vy:Math.sin(b)*360,r:7,d:e2.d*.8,life:2.2,sk:'bs_m18'});}}];}}
  // 장구 도깨비: 제자리 기준 나선 / 겹 동심원 링
  if(T.janggu){if(d<340)sp*=.15;e.cd-=dt*(G.C.fr||1);if(e.cd<=0&&d<520){e.cd=3;e.jg=(e.jg||0)+1;const o=G.rnd()*6.28;if(e.jg%2){e.zq=[];for(let j=0;j<12;j++)e.zq.push({w:.09,f:(G2,e2)=>{for(let k=0;k<2;k++)mfire(o+j*.42+k*Math.PI,170,8,.8);}});}else{for(let i=0;i<12;i++)mfire(o+i/12*6.28,150,8,.8);e.zq=[{w:.4,f:()=>{for(let i=0;i<12;i++)mfire(o+(i+.5)/12*6.28,190,8,.8);}}];}}}
  // 야광귀: 맞으면 잠깐 느려지는 끈적 탄 (신발 훔치기)
  if(T.shoe&&d<280){e.cd-=dt*(G.C.fr||1);if(e.cd<=0){e.cd=2.6;mfire(Math.atan2(dy,dx),220,8,.6,'bs_m20',{slw:1});}}
  if(T.rng&&d<240){e.cd-=dt*(G.C.fr||1);if(e.cd<=0){e.cd=2.6;G.S.push({x:e.x,y:e.y,vx:dx/d*200,vy:dy/d*200,r:8,d:e.d,life:3.5});}sp*=d<200?-.5:0;}
  if(T.fly){e.ph+=dt*4;e.x+=Math.cos(e.ph)*40*dt;e.y+=Math.sin(e.ph)*40*dt;}
  e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;
  const dd=dgDGrow(G.t)*(G.C.dmg/100);
  if(d<e.r+16){if(T.boom){e.hp=0;G.kills++;G.FX.push({k:'boom',x:e.x,y:e.y,t:0,life:.4,r:60});dgHurt(G,6*dd*3);dgDrop(G,e.x,e.y,1);continue;}dgHurt(G,6*e.d*dd*dt*(e.boss?1.5:1));}}
 // 몰림 풀기 (가벼운 밀어내기)
 const E=G.E;for(let i=0;i<E.length;i+=2){const a=E[i],b=E[(i+7)%E.length];if(!b||a===b)continue;const dx=a.x-b.x,dy=a.y-b.y,R=a.r+b.r,dd=dx*dx+dy*dy;if(dd<R*R&&dd>0){const d=Math.sqrt(dd),f=(R-d)/2/d;a.x+=dx*f;a.y+=dy*f;b.x-=dx*f;b.y-=dy*f;}}
 G.E=E.filter(e=>e.hp>0&&(e.boss||Math.abs(e.x-p.x)<1400&&Math.abs(e.y-p.y)<1400));
 for(const s of G.S){s.life-=dt;if(s.orb){const o=s.orb;o.t+=dt;o.a+=o.w*dt;if(o.t>.8)o.R=Math.max(0,o.R-70*dt);s.x=o.cx+Math.cos(o.a)*o.R;s.y=o.cy+Math.sin(o.a)*o.R;if(o.R<=0)s.life=0;}else{if(s.bnc&&(s.x-s.bnc.cx)**2+(s.y-s.bnc.cy)**2>s.bnc.R*s.bnc.R){s.vx=-s.vx;s.vy=-s.vy;s.bnc=null;}const ek=G.ecl>0&&s.sk&&s.sk.slice(0,3)==='bs_'&&!/bs_m/.test(s.sk)?1.25:1;s.x+=s.vx*dt*(ek-1);s.y+=s.vy*dt*(ek-1);}if(s.hold>0){s.hold-=dt;if(s.hold<=0){const a=s.hm==='aim'?Math.atan2(p.y-s.y,p.x-s.x):Math.atan2(s.y-s.cy,s.x-s.cx);s.vx=Math.cos(a)*300;s.vy=Math.sin(a)*300;}}if(!s.orb){s.x+=s.vx*dt;s.y+=s.vy*dt;}if((s.x-p.x)**2+(s.y-p.y)**2<(s.r+14)**2){s.life=0;dgHurt(G,6*s.d*dgDGrow(G.t)*(G.C.dmg/100)*(G.C.sb||1));if(s.slw)p.slow=Math.max(p.slow||0,.4);if(s.cnf&&!(p.cnf>0)){p.cnf=.9;G.FX.push({k:'cnf',x:p.x,y:p.y,t:0,life:.9,r:20});}}}
 G.S=G.S.filter(s=>s.life>0);dgZones(G,dt);}

function dgPickups(G,dt){const p=G.p,M=dgMag(G);
 for(const q of G.K){const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
  if(q.pull||d<M||(q.k==='chest'&&d<40)){if(q.k!=='chest'){q.pull=1;const s=Math.max(260,d*6);q.x+=dx/(d||1)*s*dt;q.y+=dy/(d||1)*s*dt;}}
  if(d<22||(q.k==='chest'&&d<44)){q.got=1;
   if(q.v){G.xp+=q.v*(G.C.evXp||1);G.souls=(G.souls||0)+1;}else if(q.k==='heal'){p.hp=Math.min(p.mhp,p.hp+p.mhp*(G.df>=3?.15:G.df===2?.2:G.df===1?.25:.3)*(G.mu&&G.mu.heal?.5:1));}else if(q.k==='magnet'){G.K.forEach(z=>{if(z.v)z.pull=1;});}
   else if(q.k==='bomb'){G.FX.push({k:'bomb',x:p.x,y:p.y,t:0,life:.6});G.E.forEach(e=>{if(Math.abs(e.x-p.x)<480&&Math.abs(e.y-p.y)<480)dgHit(G,e,e.boss?dgBD(G)*20:e.hp+1);});}
   else if(q.k==='gold'){G.coinB+=1;}else if(q.k==='chest'){G.chests.push(q.ch);G.ev.push({k:'chest',ch:q.ch});}}}
 G.K=G.K.filter(q=>!q.got&&!(q.born!=null&&G.t-q.born>15));
 while(G.xp>=G.need){G.xp-=G.need;G.lv++;G.need=dgNeed(G.lv);G.pend++;}}

function dgStep(G,dt,ix,iy){if(G.dead||G.clear||G.quit)return;dt=Math.min(dt,.05);G.t+=dt;const p=G.p;
 if(p.cnf>0){p.cnf-=dt;ix=-ix;iy=-iy;}const L=Math.hypot(ix,iy);if(L>.05){const s=dgSpd(G)*Math.min(1,L)*(1-(p.slow||0));p.x+=ix/L*s*dt;p.y+=iy/L*s*dt;p.fx=ix/L;p.fy=iy/L;}
 p.mhp=dgMhp(G);p.hp=Math.min(p.mhp,p.hp+p.mhp*.004*(G.P.heal||0)*dt*(G.mu&&G.mu.heal?.5:1));if(p.inv>0)p.inv-=dt;if(p.slow>0)p.slow=Math.max(0,p.slow-dt*.3);if(G.ecl>0)G.ecl-=dt;
 dgSpawnTick(G,dt);dgWeapons(G,dt);dgBullets(G,dt);dgEnemies(G,dt);dgPickups(G,dt);
 for(const f of G.FX)f.t+=dt;G.FX=G.FX.filter(f=>f.t<f.life);
 // 보스 제한시간: 나온 뒤 정해진 시간 안에 못 잡으면 게임 오버
 if(!G.dead&&(G.C.bossT||0)>0){for(const e of G.E)if(e.boss&&e.hp>0&&G.t-(e.bt||0)>=dgBossLim(G,e)){G.dead=1;G.tout=e.k;G.p.hp=0;G.ev.push({k:'end'});break;}}
 if(G.t>=DG_DUR&&!G.dead){G.clear=1;G.ev.push({k:'end'});}}

/* --- 레벨업 카드 --- */
function dgCards(G,n){const L=[],wk=Object.keys(G.W),cw=wk.filter(k=>DG_CW[k]||k==='dfire'||k.slice(0,3)==='ev_').length;
 wk.forEach(k=>{if(k.slice(0,3)!=='ev_'&&(G.W[k]||0)<DG_WMAX)L.push({t:'w',k,lv:G.W[k]+1});});
 // 탄막 칸은 기본 탄막·조합 무기 포함 전체 DG_CWMAX+1(5)칸
 if(wk.length<DG_CWMAX+1)Object.keys(DG_CW).forEach(k=>{const kk=k==='fire'?'dfire':k;if(!G.W[kk])L.push({t:'w',k:kk,lv:1,nw:1});});
 // 보조 능력은 최대 DG_PCMAX 종류까지 (뱀서식 칸 제한)
 const pc=Object.keys(G.P).filter(k=>G.P[k]>0).length;Object.keys(DG_PS).forEach(k=>{const v=G.P[k]||0;if(v<DG_PMAX&&(v>0||pc<DG_PCMAX))L.push({t:'p',k,lv:v+1});});
 const out=[];const ev=dgEvoReady(G);if(ev.length&&n>0)out.push({t:'e',k:ev[Math.floor(G.rnd()*ev.length)]});
 while(out.length<n&&L.length)out.push(L.splice(Math.floor(G.rnd()*L.length),1)[0]);
 // 강화를 모두 다 올리면 남은 칸은 '코인 +3' · '꿀떡 한 상' 카드로 채워요
 if(out.length<n){out.push({t:'c'});if(out.length<n)out.push({t:'h'});}
 if(!out.length)out.push({t:'c'});return out;}
function dgApply(G,c){if(c.t==='e'){const E=DG_EVO[c.k];delete G.W[E.a];delete G.W[E.b];G.W['ev_'+c.k]=1;G.B=G.B.filter(b=>b.k!==E.a&&b.k!==E.b&&b.k!=='fire2');G.FX.push({k:'evo',x:G.p.x,y:G.p.y,t:0,life:1,fol:1});G.ev.push({k:'evo',id:c.k});return;}
 if(c.t==='w')G.W[c.k]=(G.W[c.k]||0)+1;else if(c.t==='p'){G.P[c.k]=(G.P[c.k]||0)+1;if(c.k==='hp'){const m=dgMhp(G);G.p.hp+=m-G.p.mhp;G.p.mhp=m;}}else if(c.t==='c'){G.coinB+=3;}else{G.p.hp=G.p.mhp;G.coinB+=1;}}
function dgCardInfo(c){if(c.t==='e'){const E=DG_EVO[c.k];return{n:E.n,d:'무기 조합 · '+dgWName(E.a)+' + '+dgWName(E.b)+' → '+E.d,ic:'w_ev_'+c.k,evo:1};}
 if(c.t==='c')return{n:'엽전 꾸러미',d:'강화를 모두 마쳤어요! 코인 +3',ic:'pk_gold'};if(c.t==='h')return{n:'꿀떡 한 상',d:'체력을 모두 회복하고 코인 +1',ic:'pk_heal'};
 if(c.t==='p')return{n:DG_PS[c.k][0],d:DG_PS[c.k][1]+' (Lv '+c.lv+'/'+DG_PMAX+')',ic:'p_'+c.k};
 if(DG_EL[c.k])return{n:DG_ELN[c.k]+' · '+DG_EL[c.k],d:'기본 탄막 강화 (Lv '+c.lv+'/'+DG_WMAX+')',ic:'e_'+c.k,el:1};
 const k=c.k==='dfire'?'fire':c.k;return{n:DG_CW[k][0],d:(c.nw?'새 탄막 · ':'')+DG_CW[k][1]+' (Lv '+c.lv+'/'+DG_WMAX+')',ic:'w_'+k,nw:c.nw};}

/* --- 상자 · 보상 --- */
function dgChestRoll(G,ch){const r=G.rnd(),R=x=>Math.floor(x[0]+G.rnd()*(x[1]-x[0]+1)),out=[],eg=G.C.evEgg||1,lk=G.C.evBox||0,RG=x=>{const g=R(x);return lk&&g<3&&G.rnd()*100<lk?g+1:g;};
 /* 상자 장비 확률 하향(2026-12-07): 나무 5%→2% · 금 약17%→8% · 신화 확정→60% */
 if(ch==='wood'){if(r<.73){const c=R([3,5]);G.coinB+=c;out.push(['coins',c]);}else if(r<.98){G.kiB+=1;out.push(['ki',1]);}else{const g=RG([0,1]);G.gear.push(g);out.push(['gear',g]);}}
 else if(ch==='gold'){const pe=Math.min(.2,.03*eg);const eT=1-pe,gT=eT-.08,kT=Math.min(.89,gT);if(r<.52){const c=R([5,10]);G.coinB+=c;out.push(['coins',c]);}else if(r<kT){G.kiB+=2;out.push(['ki',2]);}else if(r<eT){const g=RG([1,2]);G.gear.push(g);out.push(['gear',g]);}else{G.eggs.push('egg_n');out.push(['egg','egg_n']);}}
 else{if(G.rnd()<.6){const g=RG([2,3]);G.gear.push(g);out.push(['gear',g]);}else{const c=R([20,30]);G.coinB+=c;out.push(['coins',c]);G.kiB+=3;out.push(['ki',3]);}if(G.rnd()<Math.min(.4,.1*eg)){G.eggs.push('egg_yy');out.push(['egg','egg_yy']);}if(G.rnd()<Math.min(.2,.03*eg)){G.eggs.push('egg_dk');out.push(['egg','egg_dk']);}}
 const up=[],n=ch==='wood'?1:ch==='gold'?(G.rnd()<.4?2:1):2;for(let i=0;i<n;i++){const ev=ch!=='wood'?dgEvoReady(G):[];const c=ev.length?{t:'e',k:ev[0]}:dgCards(G,1).filter(x=>x.t!=='e')[0]||{t:'c'};dgApply(G,c);up.push(c);}
 return{out,up};}
function dgReward(G){const t=Math.min(DG_DUR,G.t),m=Math.floor(t/60),rk=dgRank(G),R=x=>Math.floor(x[0]+G.rnd()*(x[1]-x[0]+1));
 const C=G.C||dgDef(),er=C.evRew||1,eg=C.evEgg||1,cm0=(DG_DF[G.df|0]||DG_DF[0]).coin,cm=G.clear?cm0:1+(cm0-1)*Math.min(1,m/20),/* 높은 난이도 코인 배수는 버틴 시간만큼(20분·완주에 전부) — 찍먹 방지 */coins=Math.round(Math.min(C.cMax*cm,(C.cMin*m+(G.clear?C.cClear:0)+G.coinB)*cm)*er),ki=Math.round(Math.min(C.kMax,C.k5*Math.floor(m/5)+C.kRank*rk+G.kiB)*er),gear=G.gear.slice(),eggs=G.eggs.slice();
 if(m>=15){gear.push(G.clear?(G.rnd()<.85?2:3):m>=25?(G.rnd()<.6?1:2):(G.rnd()<.7?0:1));}
 const EP=(DG_DF[G.df|0]||DG_DF[0]).egg||[30,20,10],P=i=>G.rnd()*100<Math.min(100,EP[i]*eg);
 if(m>=15&&P(0))eggs.push('egg_n');if(m>=25&&P(1))eggs.push('egg_yy');if(G.clear&&P(2))eggs.push('egg_dk');
 return{t:Math.round(t),m,rk,lv:G.lv,kills:G.kills,clear:G.clear,df:G.df|0,coins,ki,gear:gear.map(g=>Math.min(3,g)),eggs};}

/* --- 자동 조종 (시뮬레이터용) --- */
function dgBot(G){const p=G.p;let ax=0,ay=0;
 for(const e of G.E){const dx=p.x-e.x,dy=p.y-e.y,d2=dx*dx+dy*dy;if(d2<300*300&&d2>1){const w=(e.boss?6:1)/d2;ax+=dx*w;ay+=dy*w;}}
 for(const s of G.S){const dx=p.x-s.x,dy=p.y-s.y,d2=dx*dx+dy*dy;if(d2<120*120&&d2>1){ax+=dx*3/d2;ay+=dy*3/d2;}}
 let L=Math.hypot(ax,ay);if(L>0){ax/=L;ay/=L;}
 for(const z of (G.Z||[])){const dx=p.x-z.x,dy=p.y-z.y,d2=dx*dx+dy*dy,R=z.r+40;if(d2<R*R){const d=Math.sqrt(d2)||1;ax+=dx/d*3;ay+=dy/d*3;}}
 let best=null,bd=320*320;for(const q of G.K){const d=(q.x-p.x)**2+(q.y-p.y)**2;if(d<bd){bd=d;best=q;}}
 if(best){const dx=best.x-p.x,dy=best.y-p.y,d=Math.sqrt(bd)||1;ax+=dx/d*1.1;ay+=dy/d*1.1;}
 const a=G.t*.25;ax+=Math.cos(a)*.35;ay+=Math.sin(a)*.35;L=Math.hypot(ax,ay)||1;return[ax/L,ay/L];}
function dgSim(cp,el,cfg,maxT){const G=dgNew({cp,el,cfg});const dt=1/15,lim=maxT||DG_DUR;
 while(!G.dead&&!G.clear&&G.t<lim){const [x,y]=dgBot(G);dgStep(G,dt,x,y);G.ev.length=0;
  while(G.pend>0){G.pend--;const cs=dgCards(G,3);cs.sort((a,b)=>dgCardRank(G,b)-dgCardRank(G,a));dgApply(G,cs[0]);}
  while(G.chests.length)dgChestRoll(G,G.chests.shift());}
 return{t:G.t,lv:G.lv,kills:G.kills,clear:G.clear};}
