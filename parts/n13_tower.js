/* ================= 구천탑 ================= */
const TW_CAP=3,TW_TOP=100;
const TW_ZONES=[null,
 {n:'구름 문턱',el:'neutral'},{n:'염화 회랑',el:'fire'},{n:'수궁 심연',el:'water'},{n:'고목 숲',el:'wood'},{n:'토우 무덤',el:'earth'},
 {n:'쇠비늘 광산',el:'metal'},{n:'그믐 골짜기',el:'yin'},{n:'금오 제단',el:'yang'},{n:'혼돈의 틈',el:'rand'},{n:'구천 정상',el:'rand'}];
// [키, 이름, 임시그림 환수번호, 스킬이름, fx]
const TW_MON={1:[['m01a','도깨비불',81,'홀림불','orbs'],['m01b','꼬마 도깨비',2,'방망이 장난','shock'],['m01c','구름 쥐',142,'구름 갉기','bite']],
 2:[['m02a','불여우',8,'여우불','ball'],['m02b','화서',142,'불털 돌진','burst'],['m02c','등잔 귀신',121,'등잔불 뿜기','pillar']],
 3:[['m03a','물귀신',1,'끌어당기기','vortex'],['m03b','강철이',26,'물살 휘감기','vine'],['m03c','조개 요괴',41,'진주 쏘기','ball']],
 4:[['m04a','덩굴 요괴',25,'덩굴 채찍','vine'],['m04b','목각승',135,'목탁 내려치기','shock'],['m04c','송진 정령',138,'끈적 송진','rain']],
 5:[['m05a','토우 병사',149,'토우 창찌르기','spike'],['m05b','두억시니',73,'짓누르기','rock'],['m05c','흙두꺼비',45,'진흙 뱉기','ball']],
 6:[['m06a','철갑 지네',31,'철갑 물기','bite'],['m06b','녹슨 갑옷귀',145,'녹슨 칼날','slash'],['m06c','쇠까마귀',16,'쇠깃 쏘기','rain']],
 7:[['m07a','어둑시니',103,'어둠 부풀리기','vortex'],['m07b','그슨대',106,'그림자 손','claw'],['m07c','달그림자',104,'그믐 빛살','beam']],
 8:[['m08a','금빛 허수아비',84,'볕 휘두르기','slash'],['m08b','해무리 정령',83,'햇무리 고리','shock'],['m08c','볕귀신',85,'뙤약볕','beam']],
 9:[['m09a','그림자 환수',0,'그림자 일격','burst']],
 10:[['m10a','천계 수호병',72,'천계 창술','spike'],['m10b','타락한 선녀',113,'찢긴 날개옷','wave']]};
const TW_BOSS={10:['b10','외다리 도깨비 대장',75,'도깨비 방망이','rock'],20:['b20','화마',49,'화마의 불길','pillar'],30:['b30','이무기',35,'역린의 물기둥','wave'],
 40:['b40','장산범',63,'홀리는 울음','shock'],50:['b50','토왕 장군',151,'토왕의 언월도','slash'],60:['b60','불가사리',147,'쇠 삼키기','bite'],
 70:['b70','구미호',8,'아홉 꼬리 여우불','orbs'],80:['b80','삼목신장',94,'제3의 눈','beam'],100:['b100','천마',119,'천마군림','vortex']};
const TW_B90=[['b90a','흑화 주작',24,'검은 불새','pillar','fire'],['b90b','흑화 청룡',40,'흑룡승천','beam','wood'],['b90c','흑화 백호',72,'흑풍 발톱','claw','metal'],['b90d','흑화 현무',56,'검은 해일','wave','water']];
// 이중속성 시즌 (2026-12~): 구역마다 이중속성 몬스터 1종 추가 · 30·60·100층 수문장 교체 · 정상 배경 교체
const TW_DUAL_FROM='2026-12';
const TW_MON2={2:['m02d','쇳물 도깨비',49,'쇳물 끼얹기','ball','fire|metal'],3:['m03d','물풀 아귀',1,'물풀 옭아매기','vine','water|wood'],4:['m04d','들불 사슴',25,'들불 질주','burst','wood|fire'],
 5:['m05d','청동 토우',149,'청동 방패 찍기','rock','earth|metal'],6:['m06d','서리 칼귀',145,'서리 칼날','slash','metal|water'],7:['m07d','물그림자',106,'검은 물안개','vortex','yin|water'],
 8:['m08d','삼족 화조',83,'태양 깃','beam','yang|fire'],10:['m10c','쌍검 천장',72,'쌍검 천벌','slash','yang|metal']};
const TW_BOSS2={30:['b30x','쌍두 이무기',35,'쌍두 물기둥','wave','water|wood'],60:['b60x','용광 불가사리',147,'쇳물 삼키기','bite','metal|fire'],100:['b100x','혼원 천마',119,'혼원귀일','vortex','yin|yang']};
function twDual(sea){return (sea||twSeason())>=TW_DUAL_FROM;}
// 시즌 난이도 배율 (운영자 사이트에서 수정 · 비워 두면 2026-12 시즌부터 2배, 이중속성 시즌 1.5배)
function twMul(sea){sea=sea||twSeason();const m=cfg&&cfg.twm&&cfg.twm[sea];return m>0?+m:sea>='2026-12'?2:twDual(sea)?1.5:1;}
function twBg(f){const z=twZone(f);return z===10&&twDual()?'tw_bg10x':'tw_bg'+String(z).padStart(2,'0');}
function twPal(el){if(!String(el).includes('|'))return el==='neutral'?'neutral':el;if(!PAL[el]){const [a,b]=el.split('|').map(x=>PAL[x]||PAL.fire);PAL[el]=[a[0],b[1],a[2],b[3]];}return el;}
const TW_SHADOW=[7,13,21,27,33,36,46,51,58,61,66,70,75,87,92,96,107,112,115,123,129,136,143,150,153];
const TW_RANDEL=['fire','water','wood','earth','metal','yang','yin'];
// 받은 그림 파일 표시 (그림이 들어오면 키를 추가)
const TW_ART={m02d:1,m03d:1,m04d:1,m05d:1,m06d:1,m07d:1,m08d:1,m10c:1,b30x:1,b60x:1,b100x:1,tw_bg10x:1,c_atk_m:1,b10:1,b100:1,b20:1,b30:1,b40:1,b50:1,b60:1,b70:1,b80:1,b90a:1,b90b:1,b90c:1,b90d:1,c_atk_s:1,c_bet:1,c_coin_m:1,c_coin_s:1,c_def_s:1,c_drain:1,c_elem:1,c_first:1,c_fox:1,c_heal_all:1,c_heal_l:1,c_heal_s:1,c_revive:1,c_toad:1,m01a:1,m01b:1,m01c:1,m02a:1,m02b:1,m02c:1,m03a:1,m03b:1,m03c:1,m04a:1,m04b:1,m04c:1,m05a:1,m05b:1,m05c:1,m06a:1,m06b:1,m06c:1,m07a:1,m07b:1,m07c:1,m08a:1,m08b:1,m08c:1,m10a:1,m10b:1,tw_bg01:1,tw_bg02:1,tw_bg03:1,tw_bg04:1,tw_bg05:1,tw_bg06:1,tw_bg07:1,tw_bg08:1,tw_bg09:1,tw_bg10:1,ui_boss_cut:1,ui_card_l:1,ui_card_n:1,ui_card_r:1,ui_fall:1,ui_floor:1,ui_hall:1,ui_hpbar:1,ui_medal1:1,ui_medal2:1,ui_medal3:1,ui_rank:1,ui_ticket:1,ui_tw_banner:1};
function twImg(k,fb){return TW_ART[k]?'t/'+k+'.png?'+IMG_V:fb;}
function twSeason(t){return dayKey(t||now()).slice(0,7);}
function twPrevSeason(){const [y,m]=twSeason().split('-').map(Number);return m===1?(y-1)+'-12':y+'-'+String(m-1).padStart(2,'0');}
// 2026-12 시즌: 출전 인원 제한이 풀렸던 기록을 지우고 다시 시작 (rv 표시가 있는 기록만 순위에 반영)
// r1: v254 초기화 · r2: v255 회수 · r3: v259 난이도 2배 + 전체 재초기화 (이번 등반 보상까지 모두 회수)
const TW_RV='2026-12r3',TW_RV_SEA='2026-12',TW_RV_OK=['2026-12r3'];
const twRvOk=r=>!r||r.season!==TW_RV_SEA||TW_RV_OK.includes(r.rv);
function twClawSum(best,from){const S={c:0,it:{},g:[],title:null};for(let f=Math.max(1,from||1);f<=best;f++){const r=twReward(f);S.c+=r.c;Object.entries(r.it).forEach(([k,n])=>S.it[k]=(S.it[k]||0)+n);if(r.g!=null)S.g.push(r.g);if(r.title)S.title=r.title;}return S;}
// 회수(누적): 이미 쓴 것도 회수 → 모자라면 마이너스 · 장비는 이번 달에 받은, 강화·장착 안 한 것만
function twClaw(t,best){if(!(best>0))return;const S=twClawSum(best),C=t.claw&&!t.claw.seen?t.claw:{best:0,c:0,it:{},g:0,seen:0};
 acc.coins=(acc.coins||0)-S.c;C.c+=S.c;C.best=Math.max(C.best||0,best);C.fl=(C.fl||[]).concat([best]);
 Object.entries(S.it).forEach(([k,n])=>{acc.inv[k]=(acc.inv[k]||0)-n;C.it[k]=(C.it[k]||0)+n;});
 const t0=Date.parse(TW_RV_SEA+'-01T06:00:00+09:00');S.g.forEach(g=>{const i=(acc.gear||[]).findIndex(e=>e.g===g&&!(e.p>0)&&+String(e.u).slice(1,14)>=t0&&equippedBy(e.u)==null);if(i>=0){acc.gear.splice(i,1);C.g++;}});
 t.claw=C;setTimeout(()=>{try{commit();}catch(e){}},0);}
function twFresh(s){return{season:s,best:0,bestT:0,bestNo:null,run:null,rv:TW_RV};}
function twState(){const s=twSeason();if(!acc.tower||acc.tower.season!==s){acc.tower=twFresh(s);return acc.tower;}
 if(s===TW_RV_SEA&&acc.tower.rv!==TW_RV){const o=acc.tower,nt=twFresh(s);
  // 지금 진행 중인 등반(마지막 초기화 이후)의 보상 회수 · v254 초기화만 되고 원래 기록 회수가 안 된 유저는 서버 옛 기록도 확인
  if(o.rv==='2026-12r1'&&!o.claw)nt.clawDoc=1;if(o.clawX)nt.clawX=o.clawX;acc.tower=nt;twClaw(nt,o.best||0);}
 return acc.tower;}
// 서버에 남은 옛 기록(rv 없음 = 첫 초기화 전 기록)의 최고층으로 회수
async function twClawRemote(){const t=twState();if(!t.clawDoc||!db||MODE!=='player')return;try{const o=await db.doc('tower/'+acc.uid).get(),d=o.exists?o.data():null;delete t.clawDoc;if(d&&d.season===TW_RV_SEA&&!d.rv&&d.best>0)twClaw(t,d.best);commit();}catch(e){}}
// 구천탑 몬스터: 1층 체력 114·공격 34·방어 21·확률 12 → 100층 9412·2206·1323·72 (구역 n = 3+n단계 기준) · 수문장 체력 ×1.6 공격 ×1.2
const TW_A={hp:[114,9412],atk:[34,2206],def:[21,1323]};
function twMonStat(f,boss,mu0){const t=(f-1)/99,r={},mu=mu0||twMul();for(const k in TW_A){const [a,b]=TW_A[k];r[k]=Math.round(a*Math.pow(b/a,t)*mu);}const rr=Math.round(12+60*t);r.eva=rr;r.pen=rr;r.crit=rr;if(boss){r.hp=Math.round(r.hp*1.6);r.atk=Math.round(r.atk*1.2);}return r;}
function twRec(f){return powerOf(twMonStat(f,f%10===0));}
function twZone(f){return Math.min(10,Math.ceil(f/10));}
function twHash(n){let x=(n*2654435761)>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return x>>>0;}
function twMon(f){const z=twZone(f),Z=TW_ZONES[z],boss=f%10===0,sea=twSeason();let d,el=Z.el;
 if(boss&&f===90){const b=TW_B90[twHash(f+Number(sea.replace('-','')))%4];d=b;el=b[5];}
 else if(boss)d=(twDual(sea)&&TW_BOSS2[f])||TW_BOSS[f];
 else{const L=twDual(sea)&&TW_MON2[z]?TW_MON[z].concat([TW_MON2[z]]):TW_MON[z];d=L[(f-1)%L.length];}
 if(d[5]&&!(boss&&f===90))el=d[5];
 if(el==='rand')el=f===100?'yin':TW_RANDEL[(z===10?f:twHash(f*7+3))%7];
 let fb=d[2];if(z===9&&!boss)fb=TW_SHADOW[twHash(f*13+Number(sea.replace('-','')))%TW_SHADOW.length];
 const name=z===9&&!boss?'그림자 '+NAMES[fb]:d[1];
 return{boss:true,tw:1,big:boss,key:d[0],name,img:twImg(d[0],img(fb)),fb:!TW_ART[d[0]],el,cp:twRec(f),lv:f,bs:twMonStat(f,boss),tag:boss?(f===100?'최종 보스':f+'층 수문장'):f+'층',sub:'구천탑 · '+Z.n,skill:{n:d[3],fx:d[4],pal:twPal(el)}};}
function twStat(D){return snapStats(D);}
const TW_MAX={atk:.4,taken:-.25,drain:.15};
function twBuff(run){const b={atk:0,taken:0,drain:0,first:0,elem:0,tdef:0,tpen:0};(run.picks||[]).forEach(k=>{const e=TWC[k];if(e&&e.bf)Object.entries(e.bf).forEach(([x,v])=>{if(x==='taken'){if(v<0)b.tdef+=v;else b.tpen+=v;}else b[x]+=v;});});
 b.atk=Math.min(TW_MAX.atk,b.atk);b.tdef=Math.max(TW_MAX.taken,b.tdef);b.taken=b.tdef+b.tpen;b.drain=Math.min(TW_MAX.drain,b.drain);b.first=b.first?1:0;b.elem=b.elem?1:0;return b;}
function towerSim(A,ha0,D,bf,seed,hd0){const R=seeded(seed),sa=snapStats(A),sd=twStat(D);let ha=Math.max(1,Math.min(sa.hp,ha0)),hd=hd0!=null?Math.max(1,Math.min(sd.hp,hd0)):sd.hp,hdS=hd,turn=0,first=true;const log=[];
 while(ha>0&&hd>0&&turn<200){const aT=turn%2===0;let m=1;
  if(aT){m*=1+bf.atk;if(first&&bf.first)m*=1.5;first=false;if(bf.elem&&isAdv(sa.el,sd.el))m*=1.15;}else m*=Math.max(.3,1+bf.taken);
  const r=hitCalc(aT?sa:sd,aT?sd:sa,R,m);
  if(aT){hd=Math.max(0,hd-r.dmg);if(bf.drain&&r.dmg)ha=Math.min(sa.hp,ha+Math.round(r.dmg*bf.drain));}else{ha=Math.max(0,ha-r.dmg);if(r.back)hd=Math.max(0,hd-r.back);}
  log.push([aT?0:1,r.dmg,r.crit,r.miss,r.adv,ha,hd,r.back||0]);turn++;}
 return{log,win:hd<=0,hpA:sa.hp,hpA0:Math.round(ha0),hpD:sd.hp,hpD0:hdS,ha,hd};}
// 로그라이크 선택지
const TWC={
 heal_s:{n:'선계 약수',r:0,w:10,v:.2,d:'방금 싸운 환수 체력 20% 회복',fb:null},
 heal_all:{n:'주먹밥 보따리',r:0,w:8,v:.1,d:'살아 있는 환수 전원 체력 10% 회복',fb:'i/act_feed.png'},
 atk_s:{n:'날 선 발톱',r:0,w:10,d:'이번 등반 공격력 +5% (최대 +40%)',fb:'eq/0_w.gif',bf:{atk:.05}},
 def_s:{n:'단단한 비늘',r:0,w:10,d:'이번 등반 받는 피해 -4% (최대 -25%)',fb:'eq/0_a.gif',bf:{taken:-.04}},
 coin_s:{n:'환수코인 주머니',r:0,w:3,d:'환수코인 +1',fb:'i/bag1.png'},
 sus_s:{n:'수상한 기운 (소)',r:0,w:4,d:'수상한 기운(소) 1개',fb:null},
 heal_l:{n:'영약 한 모금',r:1,w:10,v:.4,d:'방금 싸운 환수 체력 40% 회복',fb:null},
 drain:{n:'흡혈 부적',r:1,w:6,d:'이번 등반 가한 피해의 3% 회복 (최대 15%)',fb:'i/sec_cure.gif',bf:{drain:.03}},
 first:{n:'선공의 깃털',r:1,w:5,d:'이번 등반 매 전투 첫 공격 피해 1.5배 (중복 안 됨)',fb:'i/act_play.png',bf:{first:1}},
 elem:{n:'오행 공명',r:1,w:5,d:'이번 등반 상성 유리 시 피해 +15% (중복 안 됨)',fb:'i/act_evolve.png',bf:{elem:1}},
 atk_m:{n:'맹수의 송곳니',r:1,w:6,d:'이번 등반 공격력 +10% (최대 +40%)',fb:'eq/1_w.gif',bf:{atk:.1}},
 coin_m:{n:'큰 환수코인 주머니',r:1,w:2,d:'환수코인 +3',fb:'i/bag2.png'},
 sus_m:{n:'수상한 기운 (중)',r:1,w:3,d:'수상한 기운(중) 1개',fb:null},
 revive:{n:'부활초',r:2,w:5,v:.3,d:'쓰러진 환수 1마리를 체력 30%로 부활 (없으면 전원 20% 회복)',fb:'i/act_return.png'},
 fox:{n:'구미호의 구슬',r:2,w:5,d:'이번 등반 공격력 +15%, 받는 피해 +10%',fb:'h/08.gif',bf:{atk:.15,taken:.1}},
 toad:{n:'황금 두꺼비',r:2,w:2,d:'환수코인 +6',fb:'i/bag3.png'},
 t60:{n:'시간단축비서 (1시간)',r:2,w:3,d:'시간단축비서(1시간) 1개',fb:null},
 bet:{n:'도깨비 내기',r:3,w:1,d:'50%: 환수코인 +4 / 50%: 방금 싸운 환수 체력 -25%',fb:'i/yb_cup.png'}};
const TWR=['일반','희귀','전설','특수'],TWRC=['n','r','l','s'];
function twcImg(k){const e=TWC[k],fb=e.fb||({sus_s:ITEMS.sus_s.img,sus_m:ITEMS.sus_m.img,heal_l:ITEMS.elixir.img,heal_s:ITEMS.dew.img,t60:ITEMS.sec_t60.img})[k];return twImg('c_'+k,fb);}
function twRoll(f,run,buffOnly){const out=[],bf=run?twBuff(run):{atk:0,taken:0,drain:0,first:0,elem:0},picks=run&&run.picks||[];
 const ok=k=>{const e=TWC[k];if(out.includes(k))return false;if(buffOnly===true&&(!e.bf||k==='fox'))return false;if(buffOnly==='noloot'&&['coin_s','coin_m','toad','sus_s','sus_m','t60','bet'].includes(k))return false;if(!e.bf)return true;if((k==='first'||k==='elem')&&picks.includes(k))return false;
  if(e.bf.atk>0&&!e.bf.taken&&bf.atk>=TW_MAX.atk)return false;if(e.bf.taken<0&&bf.tdef<=TW_MAX.taken)return false;if(e.bf.drain&&bf.drain>=TW_MAX.drain)return false;if(k==='fox'&&bf.atk>=TW_MAX.atk)return false;return true;};
 const pick=r=>{const L=Object.keys(TWC).filter(k=>TWC[k].r===r&&ok(k));if(!L.length)return null;let t=L.reduce((a,k)=>a+TWC[k].w,0)*rnd();for(const k of L){t-=TWC[k].w;if(t<=0)return k;}return L[L.length-1];};
 for(let i=0;i<3;i++){if(!buffOnly&&ok('bet')&&rnd()<.02){out.push('bet');continue;}
  const x=rnd(),r=f%10===0?(x<.15?2:1):(x<.75?0:x<.97?1:2);const k=pick(r)||pick(0)||pick(1)||pick(2);if(k)out.push(k);}
 return out;}
function petKey(q,i){if(!q.born)q.born=Date.now()+i;return String(q.born);}
function twHp(run,q,i){const k=petKey(q,i),v=run.hp[k];return v==null?1:v;}
function twUsable(run){return fpArr().map((q,i)=>q&&q.sick==null&&!run.down.includes(petKey(q,i))&&!runFull(run,petKey(q,i))?i:-1).filter(i=>i>=0);}
function twPick(k,run0){const t=run0?null:twState(),run=run0||t.run;if(!run||!run.choice||!run.choice.includes(k))return;const e=TWC[k],last=run.last;let msg=e.n+' 획득!';
 const heal=(key,v)=>{if(key==null||run.down.includes(key))return;run.hp[key]=Math.min(1,(run.hp[key]==null?1:run.hp[key])+v);};
 const alive=()=>fpArr().map((q,i)=>q?petKey(q,i):null).filter(x=>x&&!run.down.includes(x));
 if(k==='heal_s'||k==='heal_l')heal(last,e.v);if(k==='heal_all')alive().forEach(x=>heal(x,e.v));
 if(k==='coin_s')acc.coins+=1;if(k==='coin_m')acc.coins+=3;if(k==='toad')acc.coins+=6;
 if(k==='sus_s'||k==='sus_m')acc.inv[k]=(acc.inv[k]||0)+1;if(k==='t60')acc.inv.sec_t60=(acc.inv.sec_t60||0)+1;
 if(k==='revive'){const dn=fpArr().map((q,i)=>q&&run.down.includes(petKey(q,i))?{k:petKey(q,i),c:cp(q)}:null).filter(Boolean).sort((a,b)=>b.c-a.c);
  if(dn.length){run.down=run.down.filter(x=>x!==dn[0].k);run.hp[dn[0].k]=e.v;msg='부활초! '+NAMES[fpArr().find((q,i)=>q&&petKey(q,i)===dn[0].k).no]+'이(가) 다시 일어났어요.';}else alive().forEach(x=>heal(x,.2));}
 if(k==='bet'){if(rnd()<.5){acc.coins+=4;msg='도깨비 내기 승리! 환수코인 +4';SFX.play('coins');}else{if(last!=null&&!run.down.includes(last))run.hp[last]=Math.max(.01,(run.hp[last]==null?1:run.hp[last])-.25);msg='도깨비 내기 패배… 체력 -25%';SFX.play('sad');}}
 else SFX.play(e.r>=2?'fanfare':'magic');
 if(e.bf)run.picks.push(k);if(run.bless>0){run.bless--;run.choice=run.bless>0?twRoll(1,run,true):null;if(run.choice&&!run.choice.length)run.choice=null;}else run.choice=null;toast(msg);commit();}
function twReward(f){const r={c:0,it:{},g:null,title:null};
 if(f%10===0){const B={10:[15,{sec_t60:1}],20:[15,{},1],30:[20,{sec_t180:1}],40:[20,{sec_bless:1},2],50:[30,{sec_t300:1,sus_l:1}],60:[30,{},3],70:[40,{sec_t480:1,sec_protect:1}],80:[50,{},4],90:[60,{egg_n:1}],100:[100,{egg_yy:1}]}[f];
  r.c=B[0];r.it=Object.assign({},B[1]);if(B[2]!=null)r.g=B[2];if(f===100)r.title='천마를 벤 자';}
 else if(f%5===0){const el=TW_ZONES[twZone(f)].el,ki=EL.includes(el)?'ki_'+el:'ki_yy';const L=[{tal_time:1},{sus_s:2},{[ki]:5},{sec_aff:1},{sus_m:1},{sec_bless:1}];r.it=L[((f/5-1)/2)%L.length];}
 else r.c=f<=30?2:f<=60?3:f<=90?4:6;
 return r;}
function twRewardTxt(r){const a=[];if(r.c)a.push('환수코인 '+r.c);Object.entries(r.it).forEach(([k,n])=>a.push(ITEMS[k].n+(n>1?' ×'+n:'')));if(r.g!=null)a.push(GN[r.g]+' 장비');if(r.title)a.push('칭호 「'+r.title+'」');return a.join(', ');}
function twGive(r){acc.coins+=r.c;Object.entries(r.it).forEach(([k,n])=>{acc.inv[k]=(acc.inv[k]||0)+n;});if(r.g!=null)acc.gear.push({u:'g'+Date.now()+Math.floor(rnd()*1e6),t:['w','a','s'][Math.floor(rnd()*3)],g:r.g,p:0,aff:'fire'});if(r.title){acc.titles=acc.titles||[];if(!acc.titles.includes(r.title))acc.titles.push(r.title);}}
const TV={tab:'climb',rank:null,prev:null,loaded:false,busy:false};
function twTickets(){const d=dayKey(now());if(!acc.twTk){const ad=accDaily();acc.twTk={n:Math.max(0,TW_CAP-(ad.tw||0)+(ad.twx||0)),d};}const k=acc.twTk;if(k.d!==d){const days=Math.max(0,Math.round((Date.parse(d)-Date.parse(k.d))/864e5));if(k.n<TW_CAP)k.n=Math.min(TW_CAP,k.n+days);k.d=d;}
 return{used:0,max:k.n,left:k.n};}
function twStart(){const t=twState();if(t.run)return;if(t.best>=TW_TOP)return toast('이번 시즌 구천탑을 정복했어요!');const k=twTickets();if(k.left<=0)return toast('남은 도전 기회가 없어요. 매일 오전 6시에 1회씩 충전돼요 (최대 '+TW_CAP+'회).');
 if(!fpArr().some(q=>q&&q.sick==null))return toast('출전할 수 있는 환수가 없어요.');
 acc.twTk.n--;t.run={hp:{},down:[],picks:[],choice:null,last:null,n:0,bless:twBlessN(t.best)};if(t.run.bless)t.run.choice=twRoll(1,t.run,true);SFX.play('mystic');toast('구천탑 등반 시작! '+(t.best+1)+'층으로 올라가요.'+(t.run.bless?' 출발 축복 '+t.run.bless+'개를 골라요.':''));commit();}
function twBlessN(best){return Math.min(3,Math.floor(best/20));}
function twRetreat(){const t=twState();if(!t.run)return;confirmBox('등반 끝내기','지금 등반을 끝낼까요? 다음 도전은 기회 1회를 써서 모든 환수가 체력이 가득 찬 상태로 '+(t.best+1)+'층부터 시작해요.',()=>{t.run=null;SFX.play('wake');commit();});}
function twTicketUse(){const k=twTickets();if(k.left>0)return toast('아직 도전 기회가 남아 있어요.');if(!take('sec_tower'))return;acc.twTk.n++;SFX.play('magic');toast('구천탑 도전 기회 +1');commit();}
async function twSync(){if(!db||!acc||MODE!=='player')return false;const t=twState();if(!t.best)return false;try{try{const o=await db.doc('tower/'+acc.uid).get();const od=o.exists?o.data():null;if(od&&od.season&&od.season!==t.season&&od.best>0)await db.doc('towerhist/'+od.season+'_'+acc.uid).set(od);}catch(e){}await db.doc('tower/'+acc.uid).set({uid:acc.uid,id:acc.id||'',nick:acc.nick||acc.id||'',season:t.season,rv:TW_RV,best:t.best,t:t.bestT||Date.now(),no:t.bestNo==null?null:t.bestNo,gm:1,title:acc.title||null});TV.err=null;return true;}catch(e){TV.err=(e&&(e.code||e.message))||'error';console.warn('twSync',e);return false;}}
async function twFight(i){if(TV.busy)return;const t=twState(),run=t.run,q=fpArr()[i];if(!run)return toast('먼저 도전을 시작해 주세요.');if(run.choice)return toast('먼저 보상을 하나 골라 주세요.');if(!q)return;
 const key=petKey(q,i);if(run.down.includes(key))return toast('쓰러진 환수는 이번 등반에서 나갈 수 없어요.');if(runFull(run,key))return toast('이번 등반에는 최대 '+fpCap()+'마리까지 나갈 수 있어요. 이미 나간 환수로 계속해 주세요.');if(q.sick!=null)return toast('아픈 환수는 나갈 수 없어요.');
 const f=t.best+1;if(f>TW_TOP)return;TV.busy=true;
 try{const A=rlSnap(q,'tower'),D=twMon(f),bf=twBuff(run),frac=twHp(run,q,i),ha0=Math.max(1,Math.round(bStat(A).hp*frac));
  const mh=run.mhp&&run.mhp.k===f?run.mhp.hp:null,res=towerSim(A,ha0,D,bf,Math.floor(rnd()*4294967296),mh);run.last=key;run.n++;
  let rw=null,ended=false;run.mhp=res.win?null:{k:f,hp:res.hd};
  if(res.win){run.hp[key]=res.ha/res.hpA;t.best=f;t.bestT=Date.now();t.bestNo=q.no;rw=twReward(f);twGive(rw);if(f<TW_TOP&&f%5===0)run.choice=twRoll(f,run);else run.choice=null;}
  else{run.hp[key]=0;run.down.push(key);}
  if(!twUsable(run).length||t.best>=TW_TOP){if(!(res.win&&run.choice)){t.run=null;ended=true;}}
  await save();if(res.win)twSync();
  const bz=twBg(f);battleAnim({kind:'tower',t:Date.now(),a:{nick:acc.nick||acc.id,pet:A},d:{nick:'',pet:D},hpA:res.hpA,hpA0:res.hpA0,hpD:res.hpD,hpD0:res.hpD0,logS:JSON.stringify(res.log),win:res.win,floor:f,lbl:'구천탑 '+f+'층',wtxt:f+'층 돌파!',rlbl:'첫 돌파 보상',cut:f===TW_TOP?'최종 보스':f+'층 수문장',bgUrl:TW_ART[bz]?'t/'+bz+'.png?'+IMG_V:'',reward:rw?twRewardTxt(rw):'',ended,endTxt:ended?(f>=TW_TOP&&res.win?'구천탑 정복!':'출전할 환수가 없어 등반이 끝났어요.'):'',left:twUsable(run).length},'atk');
 }catch(e){toast('전투에 실패했어요: '+(e&&e.message||e));}finally{TV.busy=false;}}
async function loadTower(){TV.loaded=true;await twClawRemote();try{const s=twSeason(),p=twPrevSeason();
  const getT=async()=>{const a=await db.collection('tower').where('season','==',s).get();return a.docs.map(d=>gFixDoc(d.data())).filter(r=>r.best>0&&twRvOk(r)).sort((x,y)=>y.best-x.best||x.t-y.t);};let L=await getT();{const t=twState(),me=L.find(r=>r.uid===acc.uid);if(t.best>0&&(!me||me.best<t.best)){if(await twSync())L=await getT();}}TV.rank=L;
  const b=await db.collection('tower').where('season','==',p).get(),PM={};b.docs.forEach(d=>{const x=gFixDoc(d.data());if(twRvOk(x))PM[x.uid]=x;});try{const b2=await db.collection('towerhist').where('season','==',p).get();b2.docs.forEach(d=>{const x=gFixDoc(d.data());if(!PM[x.uid]||x.best>PM[x.uid].best)PM[x.uid]=x;});}catch(e){}TV.prev=Object.values(PM).filter(r=>r.best>0).sort((x,y)=>y.best-x.best||x.t-y.t).slice(0,3);}
 catch(e){TV.rank=TV.rank||[];TV.prev=TV.prev||[];}
 if(view==='tower'&&!document.getElementById('layer').innerHTML)render();}
function twMonHp(run,k,D){if(!run||!run.mhp||run.mhp.k!==k)return '';const mx=twStat(D).hp,v=run.mhp.hp/mx;return '<div class="twmhp"><small>남은 체력 '+fmt(run.mhp.hp)+' / '+fmt(mx)+' · 다음 환수가 이어서 싸워요</small>'+twHpBar(v)+'</div>';}
function twHpBar(v){const w=Math.max(0,Math.min(100,v*100));return '<div class="twhp'+(TW_ART.ui_hpbar?' fr':'')+'"><i style="width:'+w+'%;background:'+(w>50?'#4caf50':w>20?'#f0b429':'#e5484d')+'"></i></div>';}
function vTower(){if(!TV.loaded)setTimeout(loadTower,0);const t=twState(),run=t.run,k=twTickets(),f=t.best+1,done=t.best>=TW_TOP;
 const banner=TW_ART.ui_tw_banner?'background-image:linear-gradient(90deg,rgba(20,14,30,.72),rgba(20,14,30,.05) 45%,rgba(20,14,30,.05) 55%,rgba(20,14,30,.72)),url(t/ui_tw_banner.png?'+IMG_V+')':'';
 let h='<div class="twtop" style="'+banner+'"><div><div class="serif twttl">구천탑</div>'+(trlOpen()?'<button class="btn sm trlgo" data-view="trial">시련의탑 ▸ '+esc(TR_T[trlAcc().el].n)+'</button>':'')+'<div class="twsub">'+t.season.replace('-','년 ')+'월 시즌 · 매달 1일 오전 6시 초기화</div></div><div class="twstat"><span>최고 층<b>'+t.best+'</b></span><span>남은 도전<b>'+(TW_ART.ui_ticket?'<img class="px twtk" src="t/ui_ticket.png?'+IMG_V+'" alt="">':'')+k.left+' / '+TW_CAP+'</b></span>'+((acc.inv.sec_tower||0)>0?'<button class="btn sm" data-twticket="1"><img class="px" src="'+ITEMS.sec_tower.img+'" alt="" style="width:22px;height:22px;vertical-align:-6px"> 탑재도전비서 ('+acc.inv.sec_tower+')</button>':'')+'</div></div>';
 if(t.claw&&!t.claw.seen){const C=t.claw,L=[];if(C.c)L.push('환수코인 '+fmt(C.c));Object.entries(C.it).forEach(([k2,n])=>L.push(ITEMS[k2].n+' ×'+n));if(C.g)L.push('장비 '+C.g+'개');
  h+='<div class="card twclaw"><b>⚠️ 12월 구천탑 기록 초기화 안내</b><p>12월 구천탑은 난이도를 올려 처음부터 다시 시작해요. 공정한 진행을 위해 초기화 전에 받은 첫 돌파 보상('+((C.fl||[C.best]).map(x=>'1~'+x+'층').join(' + '))+')을 회수했어요.</p><p class="twclawl">회수: '+(L.length?L.join(' · '):'회수할 보상 없음 (이미 사용함)')+'</p><p class="muted">이미 사용한 보상은 마이너스(-)로 표시되고, 다음에 얻는 만큼 자동으로 채워져요. 다시 올라가면 첫 돌파 보상을 그대로 받을 수 있어요.</p><button class="btn sm" data-twclawok="1">확인</button></div>';}
 if(t.claw2&&!t.claw2.seen){const C=t.claw2,L=[];if(C.c)L.push('환수코인 '+fmt(C.c));Object.entries(C.it).forEach(([k2,n])=>L.push(ITEMS[k2].n+' ×'+n));
  h+='<div class="card twclaw"><b>⚠️ 구천탑 보상 추가 회수 안내</b><p>초기화 전에 받은 첫 돌파 보상 중 '+(C.rs||(C.from+'~'+C.to+'층'))+' 보상을 회수했어요.</p><p class="twclawl">회수: '+(L.length?L.join(' · '):'없음')+'</p><p class="muted">이미 사용한 보상은 마이너스(-)로 표시되고, 다음에 얻는 만큼 자동으로 채워져요.</p><button class="btn sm" data-twclaw2ok="1">확인</button></div>';}
 h+='<div class="tmode"><button class="'+(TV.tab==='climb'?'on':'')+'" data-twtab="climb">등반</button><button class="'+(TV.tab==='rank'?'on':'')+'" data-twtab="rank">구천탑 순위</button></div>';
 if(TV.tab==='rank')return h+vTowerRank();
 if(done)return h+'<div class="card" style="text-align:center"><b class="serif" style="font-size:26px;color:#b0302a">구천탑 정복!</b><p class="muted">이번 시즌 100층을 모두 올랐어요. 다음 시즌에 다시 도전해요.</p></div>';
 const D=twMon(f),rw=twReward(f);
 const fbz=twBg(f);h+='<div class="row"><section class="grow"><div class="card twfloor'+(TW_ART[fbz]?' hasbg':'')+'"'+(TW_ART[fbz]?' style="background-image:linear-gradient(180deg,rgba(8,12,20,.15),rgba(8,12,20,0) 30%,rgba(8,12,20,0) 55%,rgba(8,12,20,.82)),url(t/'+fbz+'.png?'+IMG_V+')"':'')+'><div class="twplt'+(D.big?' b':'')+'"><span class="serif">'+f+'층'+(D.big?' · 수문장':'')+'</span></div><div class="twzn"><span>'+esc(TW_ZONES[twZone(f)].n)+'</span></div><div class="twmon'+(D.big?' big':'')+'"><img class="px'+(D.fb?' twfb':'')+'" src="'+D.img+'" alt=""></div><div class="twnm'+(D.big?' b':'')+'"><b class="serif">'+esc(D.name)+'</b>'+elTag(D.el)+'</div>'+twMonHp(run,f,D)+'<div class="twinfs"><div class="twinf"><img class="px" src="i/tw/ui_ic_cp.png?'+IMG_V+'" alt=""><span><small>추천 전투력</small><b>'+fmt(D.cp)+'</b></span></div><div class="twinf"><img class="px" src="i/tw/ui_ic_rw.png?'+IMG_V+'" alt=""><span><small>첫 돌파 보상</small><b>'+esc(twRewardTxt(rw))+'</b></span></div></div></div>';
 if(!run){h+='<div class="card" style="text-align:center"><p class="muted" style="margin-top:0">도전 기회는 매일 오전 6시에 1회씩 충전되고 최대 '+TW_CAP+'회까지 쌓여요. 기회 1회를 쓰면 등반이 시작돼요.'+(twBlessN(t.best)?'<br><b style="color:#9e6a10">✨ 출발 축복: 시작할 때 버프 '+twBlessN(t.best)+'개를 골라서 출발해요 (최고 층 20층마다 1개, 최대 3개)</b>':'<br><small>최고 층 20층마다 시작할 때 버프를 1개씩 골라서 출발해요 (최대 3개).</small>')+' 층마다 환수 한 마리를 골라 싸우고, 체력은 등반이 끝날 때까지 이어져요.<br>쓰러진 환수는 그 등반에서 다시 못 나가요.</p><button class="btn teal" data-twstart="1" style="min-height:52px;font-size:17px;min-width:240px" '+(k.left<=0?'disabled':'')+'>'+(k.left<=0?'남은 도전 기회가 없어요':'도전 시작 · '+f+'층부터')+'</button></div>';}
 else if(run.choice){const bn=twBlessN(t.best);h+='<div class="card"><h2 style="text-align:center">'+(run.bless>0?'✨ 출발 축복 ('+(bn-run.bless+1)+'/'+bn+') · 버프를 하나 고르세요':t.best+'층 돌파! 보상을 하나 고르세요')+'</h2><div class="twch">'+run.choice.map(c=>{const e=TWC[c];return '<button class="twcard r'+TWRC[e.r]+'" data-twpick="'+c+'"><small>'+TWR[e.r]+'</small><img class="px" src="'+twcImg(c)+'" alt=""><b>'+esc(e.n)+'</b><span>'+esc(e.d)+'</span></button>';}).join('')+'</div></div>';}
 else if(!run.team)h+=fpPicker('tw',run);
 else{const bf=twBuff(run),chips=[];if(bf.atk)chips.push('공격력 '+(bf.atk>0?'+':'')+Math.round(bf.atk*100)+'%');if(bf.tdef)chips.push('받는 피해 감소 '+Math.round(bf.tdef*100)+'%');if(bf.tpen)chips.push('받는 피해 증가 +'+Math.round(bf.tpen*100)+'%');if(bf.drain)chips.push('흡혈 '+Math.round(bf.drain*100)+'%');if(bf.first)chips.push('첫 공격 1.5배');if(bf.elem)chips.push('상성 피해 +15%');
  h+='<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h2 style="margin:0">출전할 환수 <small class="fpcnt">'+(run.team||runUsed(run)).length+' / '+fpCap()+'마리</small></h2><button class="btn soft sm" data-twret="1">등반 끝내기</button></div>'+(chips.length?'<div class="twbuf">'+chips.map(c=>'<span class="chip">'+c+'</span>').join('')+'</div>':'')+'<div class="twpets">'+fpArr().map((q,i)=>{if(!q||(run.team&&!run.team.includes(petKey(q,i))))return '';const key=petKey(q,i),dn=run.down.includes(key),hp=dn?0:twHp(run,q,i),c=cp(q),ratio=c/D.cp;
   return '<div class="twpet'+(dn?' down':'')+'"><span class="twpi"><img class="px" src="'+img(q.no)+'" alt="">'+(dn&&TW_ART.ui_fall?'<img class="px twfall" src="t/ui_fall.png?'+IMG_V+'" alt="쓰러짐">':'')+'</span><div class="t"><b>'+NAMES[q.no]+fpTag(i)+'</b> '+elTag(ELOF[q.no])+'<small>전투력 '+fmt(c)+' · <span style="color:'+(ratio>=1?'#2e7d3a':'#b02a1f')+'">'+(ratio>=1?'여유 +':'부족 ')+Math.round((ratio-1)*100)+'%</span>'+(isAdv(ELOF[q.no],D.el)?' · <b style="color:#2e7d3a">상성 유리</b>':isAdv(D.el,ELOF[q.no])?' · <b style="color:#b02a1f">상성 불리</b>':'')+'</small>'+twHpBar(hp)+'<small>'+(dn?'쓰러짐':'체력 '+Math.round(hp*100)+'%')+'</small></div><button class="btn sm teal" data-twgo="'+i+'" '+(dn||q.sick!=null||TV.busy||runFull(run,key)?'disabled':'')+'>'+(dn?'쓰러짐':q.sick!=null?'아픔':runFull(run,key)?'인원 초과':'출전')+'</button></div>';}).join('')+'</div></div>';}
 h+='</section><aside class="side"><div class="card twside"><h2 class="serif">층 안내</h2><div class="twlist twl2">'+[0,1,2,3,4].map(d=>{const g=f+d;if(g>TW_TOP)return '';const M=twMon(g);return '<div class="twrw'+(d===0?' on':'')+(M.big?' b':'')+'"><b>'+g+'층</b><span class="nm">'+esc(M.name)+'</span>'+elTag(M.el)+'<small>'+fmt(M.cp)+'</small></div>';}).join('')+'</div><p class="muted twsnote" style="margin-bottom:0">10층마다 수문장이 지켜요. 수문장을 깨면 희귀 이상 보상만 나와요.</p></div></aside></div>';
 return h;}
function vTowerRank(){const L=TV.rank;if(!L)return '<div class="card"><p class="muted">순위를 불러오는 중…</p></div>';
 const me=L.findIndex(r=>r.uid===acc.uid);let h='';
 if(TV.prev&&TV.prev.length){h+='<div class="card twhall twhall2"><div class="hallt serif">지난 시즌 명예의 전당</div>'+podium(TV.prev.slice(0,3).map(r=>({no:r.no,nick:r.nick,val:r.best+'층',sub:r.no!=null?NAMES[r.no]:'',me:r.uid===acc.uid})),'pb-hall','👑 1위')+'</div>';}
 h+=spNote('t');h+='<div class="card twrankc"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><h2 style="margin:0">이번 시즌 순위</h2><button class="btn soft sm" data-twreload="1">새로고침</button></div><p class="muted">최고 층이 높은 순, 같으면 먼저 도달한 사람이 위예요.</p>'+
  podium(L.slice(0,3).map(r=>({no:r.no,nick:r.nick,val:r.best+'층',sub:r.no!=null?NAMES[r.no]:'',me:r.uid===acc.uid})),'pb-tower')+rankBoard('tower','구천탑 순위',['순위','닉네임','최고 층','돌파 환수','도달 시각'],'64px minmax(0,2.2fr) 80px minmax(0,1.6fr) 110px',L.slice(0,50).map(r=>({me:r.uid===acc.uid,cells:[nickT(r.nick,r.title),'<b>'+r.best+'층</b>',(r.no!=null?'<img class="px rkpet" src="'+img(r.no)+'" alt=""> '+NAMES[r.no]:''),new Date(r.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})]})),'아직 기록이 없어요. 첫 번째 등반자가 되어 보세요!')+
  '<p style="margin:10px 0 0"><b>내 순위:</b> '+(me>=0?(me+1)+'위 · '+L[me].best+'층':'기록 없음')+'</p>'+(TV.err?'<p class="muted" style="color:#b02a1f">순위를 서버에 저장하지 못했어요 ('+esc(String(TV.err))+'). 운영자에게 알려 주세요.</p>':'')+'</div>';
 return h;}

