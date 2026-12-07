/* ===================== 요계원정대 (요수 · 날개 · 실시간 블록 전투 · 108스테이지) =====================
   스펙: gen/cq_spec.md · 밸런스: gen/cq_balance.md · 그림: yg/atlas.json (없으면 역할 색 대체 그림) */
const YS0=900,YS_ROLE=['guard','heal','magic','shaman','ranged','melee'],YS_RN=['수호','비호','비술','강신','비격','맹격'];
const YS_RC=['#d9a92b','#4fb37a','#4f8fd9','#b07fe0','#c9893a','#d9493f'];
const YS_R3=[['mukgap','묵갑'],['yeondam','연담'],['hyangyeon','향연'],['juryeong','주령'],['bichim','비침'],['gwanga','광아']];
const YS_SPC=[['maek','맥'],['sanye','산예'],['bihyu','비휴'],['okto','옥토'],['cheongran','청란'],['gusaengnok','구색록'],['munyoeo','문요어'],['pilbang','필방'],['guyeong','구영'],
 ['gojo','고조'],['jegang','제강'],['baektaek','백택'],['yeok','역'],['biryeom','비렴'],['cheongu','천구'],['chakyu','착유'],['juyeom','주염'],['gyu','규']];
const YS_TIERN=['기본형','상위형','최상위형'],YS_TW=[60,30,10],YS_TM=[1,1.12,1.25];
const YS_ID={},YS_INFO={};
const isYs=no=>no>=YS0&&no<YS0+62;
(()=>{const reg=(no,id,nm,st,st2,par,info)=>{YS_ID[no]=id;YS_INFO[no]=info;NAMES[no]=nm;FORMS[no]={st,st2,parent:par,cond:null,dk:1,ys:1};ELOF[no]='neutral';GRADE_N[no]=0;TRAIT[no]='jeong';};
 reg(YS0,'egg','요수알',1,1,null,{r:-1});reg(YS0+1,'child','요수유체',2,2,YS0,{r:-1});DK_RULE[YS0]={t:'one',to:YS0+1};
 const EL=['metal','wood','water','yy','earth','fire'];const m={};
 YS_R3.forEach(([id,nm],r)=>{const no=YS0+2+r;reg(no,id,nm,3,5,YS0+1,{r});if(EL[r]!=='yy')m[EL[r]]=no;
  const L=[0,1,2].map(t=>YS0+8+(r*3+t)*3);DK_RULE[no]={t:'split',l:L,w:YS_TW};});
 DK_RULE[YS0+1]={t:'el',m,yy:[YS0+5,YS0+5]};
 YS_SPC.forEach(([id,nm],i)=>{const r=Math.floor(i/3),t=i%3,b=YS0+8+i*3;
  reg(b,id+'_6',nm,6,8,YS0+2+r,{r,sp:i,t});reg(b+1,id+'_9',nm,9,11,b,{r,sp:i,t});reg(b+2,id+'_12',nm,12,12,b+1,{r,sp:i,t});
  DK_RULE[b]={t:'one',to:b+1};DK_RULE[b+1]={t:'one',to:b+2};});})();
const ysInfo=no=>YS_INFO[no]||{r:-1};
/* 알 시리즈 배율: 1차 요수알 = 1.0 · 이후 상위 알은 1.2~1.6배 (5장부터 필요) */
const YS_SER_M=no=>(YS_INFO[no]&&YS_INFO[no].m)||1;
/* 진화 재료 (6·9·12단계로 갈 때) */
const YS_MAT={6:['yg_m1',20],9:['yg_m2',30],12:['yg_m3',40]};
const YG_ITEMS={egg_ys:{n:'요수알',p:0,img:'yg/ui/egg_yosu_icon.webp',cat:'알',d:'요계 출신 요수가 깨어나는 알 · 3단계에서 오행 게이지로 역할이 정해지고 6단계에서 3종 중 하나로 분기해요'},
 yg_m1:{n:'요혼석',p:0,img:'yg/ui/mat_yohon.webp',cat:'재료',d:'요수의 혼이 담긴 돌 · 요수 6단계 진화 재료 (요계원정대 1~3장)'},
 yg_m2:{n:'화형단',p:0,img:'yg/ui/mat_hwahyeong.webp',cat:'재료',d:'요괴가 사람 모습이 되는 단약 · 요수 9단계 진화 재료 (4~6장)'},
 yg_m3:{n:'천년요단',p:0,img:'yg/ui/mat_cheonnyeon.webp',cat:'재료',d:'천 년 묵은 요괴의 내단 · 요수 12단계 진화 재료 (7~9장)'},
 yg_tk:{n:'원정 통행패',p:0,img:'yg/ui/ticket_expedition.webp',cat:'재료',d:'요계원정대 입장권 1장 (매일 3장은 따로 충전돼요)'}};
Object.assign(ITEMS,YG_ITEMS);DEF_SNAP.items=JSON.stringify(Object.assign(JSON.parse(DEF_SNAP.items),YG_ITEMS));
function ysEvoGate(p,T){if(!FORMS[p.no]||!FORMS[p.no].ys||!T||!T.list||T.stay)return null;const st=FORMS[T.list[0]].st,M=YS_MAT[st];if(!M)return null;
 return (acc.inv[M[0]]||0)>=M[1]?null:ITEMS[M[0]].n+' '+M[1]+'개 필요 (보유 '+(acc.inv[M[0]]||0)+')';}
function ysEvoPay(p,e){if(!FORMS[p.no]||!FORMS[p.no].ys||!e||!e.list||e.stay)return;const M=YS_MAT[FORMS[e.list[0]].st];if(M)acc.inv[M[0]]-=M[1];}
/* ---- 그림 (atlas) ---- */
const YGA={atlas:null,img:{},loading:0};
function ygLoad(){if(YGA.atlas||YGA.loading)return;YGA.loading=1;fetch('yg/atlas.json?'+IMG_V).then(r=>r.ok?r.json():{}).catch(()=>({})).then(a=>{YGA.atlas=a||{};if(typeof view!=='undefined'&&view==='yg'&&acc)render();fetch('yg/anchors.json?'+IMG_V).then(r=>r.json()).then(x=>{YGA.anc=x;}).catch(()=>{});});}
function ygSpr(k){if(YGA.atlas&&!YGA.atlas[k]&&YGA.atlas[k+'_hit'])k=k+'_hit';const a=YGA.atlas&&YGA.atlas[k];if(!a)return null;if(!YGA.img[k]){const i=new Image();i.src='yg/'+a.dir+'/'+k+'.webp?'+IMG_V;YGA.img[k]=i;}const im=YGA.img[k];return im.complete&&im.naturalWidth?{a,im}:null;}
function ygFi(a,t,once){if(!a.d||a.n<2)return 0;const tot=a.d.reduce((x,y)=>x+y,0);if(once&&t>=tot)return a.n-1;let r=t%tot;for(let i=0;i<a.n;i++){if((r-=a.d[i])<0)return i;}return a.n-1;}
/* ---- 계정 상태 ---- */
const YG_DAY_TK=3,YG_EGG_PRICE=300,YG_EGG_WEEK=3,YG_CAP0=3,YG_CAPMAX=9,YG_PS_PRICE=[0,0,0,0,1000,2000];
function ygCfg(){return Object.assign({open:0},(cfg&&cfg.yg)||{});}
const YG_OPEN_AT=Date.UTC(2026,11,8,21,0,0);/* 12/09 06:00 KST 자동 개방 */
function ygOpen(){return !!(ygCfg().open||now()>=YG_OPEN_AT||(typeof TEST!=='undefined'&&TEST));}
function ygAcc(){const Y=acc.yg=acc.yg||{};Y.clr=Y.clr||0;Y.form=Y.form||{};Y.w=Y.w||[];Y.cap=Y.cap||YG_CAP0;Y.ps=Y.ps||3;Y.wu=Y.wu||1;Y.ywear=Y.ywear||{};
 const dk=dayKey(now());if(!Y.tk||Y.tk.d!==dk)Y.tk={d:dk,n:0};const wk=weekKey(now());if(!Y.eg||Y.eg.w!==wk)Y.eg={w:wk,n:0};Y.firsts=Y.firsts||{};return Y;}
const ygTkLeft=()=>{const Y=ygAcc();return Math.max(0,YG_DAY_TK-Y.tk.n)+(acc.inv.yg_tk||0);};
function ygTkUse(){const Y=ygAcc();if(Y.tk.n<YG_DAY_TK){Y.tk.n++;return true;}if((acc.inv.yg_tk||0)>0){acc.inv.yg_tk--;return true;}return false;}
const ysPets=()=>acc.slots.filter(p=>p&&isYs(p.no));
const ysCount=()=>ysPets().length+((typeof vilPets==='function'?vilPets():[])||[]).filter(p=>p&&isYs(p.no)).length+(acc.inv.egg_ys||0);
/* ---- 스탯 ---- */
const YST={hp:'명기',atk:'조아',df:'인갑',mag:'요력',res:'영막',heal:'감로',spd:'질풍',rage:'폭주',crit:'급소',eva:'환영',pur:'정화'},YST_P={spd:1,rage:1,crit:1,eva:1,pur:1};
const YS_BASE=[{hp:12000,atk:300,df:600,mag:0,res:500,heal:150,crit:5,eva:3},{hp:7000,atk:200,df:250,mag:350,res:350,heal:600,crit:5,eva:5},{hp:6000,atk:150,df:200,mag:800,res:300,heal:100,crit:5,eva:5},
 {hp:7000,atk:200,df:250,mag:500,res:350,heal:150,crit:5,eva:5},{hp:6500,atk:750,df:220,mag:0,res:200,heal:100,crit:15,eva:5},{hp:9000,atk:650,df:380,mag:0,res:250,heal:100,crit:5,eva:5}];
const YW_V={hp:2000,atk:150,df:120,mag:160,res:100,heal:120,spd:15,rage:20,crit:12,eva:8,pur:15},YW_G=[.08,.14,.24,.38,.56,.78,1],YW_SUB=[2,2,3,3,4,5,6];
const YW_MAIN=['df','heal','mag','rage','crit','atk'],YW_GN=['일반','고급','희귀','영웅','전설','신화','신물'],YW_NM=['철익','영익','수익','주익','비익','광익'];
const ywVal=(k,g,p,sub,roll)=>{const v=YW_V[k]*YW_G[g]*(1+.1*(p||0))*(sub?.4*(.85+.3*(roll==null?.5:roll)):1);return YST_P[k]?Math.round(v*10)/10:Math.round(v);};
const ywOf=u=>ygAcc().w.find(w=>w.u===u);
function ywLines(w){return [[YW_MAIN[w.r],ywVal(YW_MAIN[w.r],w.g,w.p),1]].concat(w.s.map(([k,r])=>[k,ywVal(k,w.g,w.p,1,r),0]));}
function ywNew(r,g){const Y=ygAcc(),w={u:Y.wu++,r,g,p:0,s:[]};ywFill(w);Y.w.push(w);return w;}
function ywFill(w){const pool=Object.keys(YW_V).filter(k=>k!==YW_MAIN[w.r]&&!w.s.some(x=>x[0]===k));while(w.s.length<YW_SUB[w.g]&&pool.length){const k=pool.splice(Math.floor(rnd()*pool.length),1)[0];w.s.push([k,Math.round(rnd()*100)/100]);}}
function ysStats(p){const inf=ysInfo(p.no),r=Math.max(0,inf.r),B=YS_BASE[r],f=.1+.9*(Math.min(99,p.lv||1)-1)/98,tm=(inf.sp!=null?YS_TM[inf.t]:1)*(p.ysm||(typeof window!=='undefined'&&window.__ysm)||YS_SER_M(p.no)),o={};
 ['hp','atk','df','mag','res','heal'].forEach(k=>o[k]=B[k]*f*tm);o.crit=B.crit;o.eva=B.eva;o.spd=0;o.rage=0;o.pur=0;
 const w=p.born&&ygAcc().ywear[p.born]?ywOf(ygAcc().ywear[p.born]):null;if(w)ywLines(w).forEach(([k,v])=>{o[k]=(o[k]||0)+v;});
 Object.keys(o).forEach(k=>o[k]=YST_P[k]||k==='crit'||k==='eva'?Math.round(o[k]*10)/10:Math.round(o[k]));return o;}
const ysPow=s=>Math.round(s.hp/10+Math.max(s.atk,s.mag)*2+s.df+s.res+s.heal*.8);
/* ---- 스킬 ---- */
const YS_SK={mukgap:'taunt',yeondam:'healall',hyangyeon:'msingle',juryeong:'defdown',bichim:'snipe',gwanga:'dash',
 maek:'taunt',sanye:'defup',bihyu:'tauntsh',okto:'healall',cheongran:'healfield',gusaengnok:'shieldall',munyoeo:'msingle',pilbang:'mfield',guyeong:'maoe',
 gojo:'defdown',jegang:'spdup',baektaek:'stun',yeok:'snipe',biryeom:'paoe',cheongu:'prain',chakyu:'dash',juyeom:'leap',gyu:'line'};
const YS_SKN={taunt:'도발',defup:'철벽',tauntsh:'금갑 도발',healall:'일제 치유',healfield:'치유 장판',shieldall:'수호막',msingle:'요술탄',mfield:'업화 장판',maoe:'요술 범람',
 defdown:'방어 저주',spdup:'질풍 축원',stun:'봉인부',snipe:'저격',paoe:'바람 칼날',prain:'유성 화살비',dash:'돌진',leap:'도약 강타',line:'뇌전 돌진'};
const YS_SKD={taunt:'적의 공격을 끌어오고 받는 피해 20% 감소',defup:'아군 전체 방어 증가',tauntsh:'도발 + 자신 실드',healall:'아군 전체 회복',healfield:'아군 전체 지속 회복',shieldall:'아군 전체 실드',
 msingle:'적 1명 마법 피해',mfield:'적 한 줄 지속 화염 피해',maoe:'적 전체 마법 피해',defdown:'적 1명 방어 감소',spdup:'아군 전체 공격속도 증가',stun:'적 1명 기절',snipe:'체력 낮은 적 1명 강한 물리',
 paoe:'적 전체 물리',prain:'적 전체 물리 + 무작위 추가타',dash:'맨 앞 적 강한 물리',leap:'적 1명과 같은 줄 물리',line:'적 한 줄 관통 물리'};
const YS_ULT=['철아포효','향로진','금화성벽','월광선약','청란군무','구색서광','은린해일','필방업화','구두쌍천','고조곡성','제강무','만물록','사영탄','비렴질풍','천구유성우','착유광란','전운난타','뇌고천벌'];
const YS_ULTD=['적 전체 도발 + 받는 피해 감소','아군 전체 실드','아군 전체 2초 무적 + 도발','아군 전체 대회복','전체 지속 회복 + 공속 증가','전체 회복 + 쓰러진 아군 1명 부활','한 줄 관통 마법','넓은 화염 장판 + 화상',
 '적 전체 마법','적 전체 방어·공격 감소','아군 전체 전투력·공속 증가','적 전체 기절 + 아군 전투력 증가','체력 가장 낮은 적 처형 일격','적 전체 피해','다수 유성 낙하','단일 연속 베기','범위 연속 강타','적 전체 번개 + 기절'];
const ysSkill=no=>{const id=(YS_ID[no]||'').replace(/_\d+$/,'');return YS_SK[id]||null;};
/* ---- 스테이지 ---- */
const YG_CH=['탁기숲 어귀','안개늪','버려진 마을','붉은 모래협곡','얼음동굴','가라앉은 용궁','업화 화산','뇌운 부유섬','요왕성'];
const YG_CHC=['#3d5a3a','#2f5552','#4a4656','#7a3f2c','#3d6a85','#25406a','#6a2a1a','#3f3f6a','#3a1f4a'];
const YG_MON='탁기반딧불|썩은뿌리두더지|가시덩굴다람쥐|독버섯귀|이끼두꺼비|늙은고목령|송곳니멧돼지|그림자까마귀|늑대거미|덩굴뱀|썩은사슴|탁목왕|늪불귀|진흙거머리|물귀신손|갈대해골|늪악어귀|개구리무당|수달요괴|안개장어|연잎해파리|독안개두꺼비|썩은뱃사공|수귀왕|빗자루귀|짚신귀|깨진항아리귀|달걀귀신|몽달귀신|손각시|객귀|그슨대|문지기탈|등잔귀|어둑시니|장산범|모래전갈|해골독수리|사막여우귀|모래벌레|석인|붕대귀|불개미떼|선인장귀|모래폭풍정령|뿔도마뱀|사두구렁이|황사왕|서리박쥐|아기설인|고드름거미|얼음늑대|빙결두꺼비|설녀|얼음갑충|눈보라매|냉골해골|빙어귀|서리곰|한파룡|해파리귀|산호게|아귀|문어요괴|상어무사|소라기사|바다뱀|인어원귀|곰치|해마기병|거북해골|탁룡왕|화염도마뱀|용암두꺼비|불새해골|마그마골렘|화서|염귀|업화거미|화륜|흑염늑대|화산재박쥐|유황뱀|업화마왕|뇌조|구름해파리|바람족제비|천둥원숭이|폭풍독수리|부유석골렘|번개장어|하늘고래새끼|까마귀무사|연요괴|뇌신북귀|뇌공|탁기병사|탁기기사|저주무녀|해골장군|그림자쌍둥이|탁기키메라|타락저승사자|요왕근위대|원령구미|탁기용|거울요괴|탁천요왕'.split('|');
const YG_MSK='aspapsspssaapssssapaaasasspspasapaasspaassapapsapsasaasaspsaassasspassaapapsapsasaaapasaapsaspaassaasasaaasa';
/* 몬스터 기준점(일반 몬스터): 자동 전투 시뮬레이터로 맞춤 · 보스 스테이지는 웨이브·보스가 더해지므로 ×0.55(1장)/×0.45(2~3장)/×0.6(4~9장)/×0.62(108), 상자 스테이지 ×0.85 */
const YG_ANC=[[1,1000,55],[12,1050,57],[20,1320,72],[36,1930,128],[48,1870,126],[60,2680,160],[72,3530,214],[84,3480,209],[96,4780,290],[100,5400,325],[108,5900,355]];
/* 난이도 보정: 블록을 잘 쓰는 봇의 승률 50% 지점(배율)을 스테이지마다 재고, 목표 비율을 곱함 (1장 0.8 · 2~3장 0.88 · 4~8장 0.87 · 9장 0.9 · 108은 1.0=절반 승률) */
const YG_THR_N=[[1,2.113],[5,2.158],[11,2.191],[20,1.948],[30,2.663],[41,2.352],[47,2.489],[49,10.382],[53,9.736],[59,8.973],[71,7.113],[83,7.270],[95,5.709],[107,4.833]],YG_THR_B=[[12,2.266],[24,2.352],[36,3.156],[48,3.442],[60,11.785],[72,9.646],[84,10.141],[96,8.133],[108,6.950]];
function ygLerp(T,s){if(s<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++){if(s<=T[i][0]){const [a,x]=T[i-1],[b,y]=T[i];return x+(y-x)*(s-a)/(b-a);}}return T[T.length-1][1];}
function ygDiff(s){const thr=ygLerp(ygBoss(s)?YG_THR_B:YG_THR_N,s),f=s===108?1:s<=12?.8:s<=36?.88:s<=96?.87:.9;return thr*f;}
function ygMonBase(s){const W=typeof window!=='undefined'?window:{},q=ygMonBase0(s),m=(W.__ygm||1)*(W.__ygnod?1:ygDiff(s))*(ygBoss(s)?(ygCh(s)===1?.55:ygCh(s)<=3?.45:s===108?.62:.6):ygLong(s)?.85:1);return [q[0]*Math.pow(m,.45),q[1]*Math.pow(m,1.15)];} // 어려움은 주로 공격력으로 (전투가 너무 길어지지 않게)
function ygMonBase0(s){for(let i=1;i<YG_ANC.length;i++){const [a,h0,t0]=YG_ANC[i-1],[b,h1,t1]=YG_ANC[i];if(s<=b){const k=(s-a)/(b-a);return [h0+(h1-h0)*k,t0+(t1-t0)*k];}}return [6100,370];}
const ygCh=s=>Math.ceil(s/12),ygIdx=s=>(s-1)%12+1,ygBoss=s=>ygIdx(s)===12,ygLong=s=>[3,6,9].includes(ygIdx(s));
function ygWaves(s){const c=ygCh(s),i=ygIdx(s);return c<=3?(i===12?3:ygLong(s)?2:1):(i===12?5:ygLong(s)?4:3);}
function ygWave(s,w){const W=ygWaves(s),c=ygCh(s),c0=(c-1)*12+1,last=w===W-1;let n=c<=3?2+(ygIdx(s)>6?1:0):3+(c>=7?1:0);if(last&&(ygLong(s)||ygBoss(s)))n++;n=Math.min(5,n);
 const L=[];for(let k=0;k<n;k++){let ms=last?s:Math.max(c0,s-(W-1-w)-k%2);if(last&&ygBoss(s)&&k>0)ms=Math.max(c0,s-k);L.push({m:ms,boss:last&&ygBoss(s)&&k===0});}return L;}
const YG_DROP={1:[1],2:[1],3:[1],4:[1,2],5:[1,2],6:[1,2],7:[2,3],8:[2,3],9:[2,3]},YG_DW={1:[100],2:[100],3:[100],4:[75,25],5:[75,25],6:[75,25],7:[75,25],8:[75,25],9:[75,25]};

/* ---- 몬스터 특성 (조합 필요) ---- */
const YG_TRS='-|arm|thn|reg|reg|war|arm|fly|-|thn|reg|reg,arm|war|reg|war|arm|reg|back|sha|war|reg|thn|-|war,reg|-|sha|arm|war|sha|war|sha|grd|arm|back|war|sha,rag|arm|fly|war|-|arm|reg|thn|thn|war|thn|arm|arm,war|fly|grd|arm|-|pur|war|arm|fly|grd|war|arm|arm,grd|war|arm|back|pur|rag|arm|back|war|-|back|war|war,back|thn|reg|fly|arm|rag|war|thn|-|rag|fly|thn|thn,rag|fly|war|sha|rag|fly|arm|sha|grd|fly|-|pur|fly,arm|arm|arm|pur|grd|sha|rag|war|grd|war|fly|thn|pur,rag'.split('|').map(x=>x==='-'?[]:x.split(','));
const YG_TRN={arm:['철갑','🛡','물리 피해 크게 감소 · 비술·맹격으로'],war:['영막','🔮','요술 피해 크게 감소 · 비격·맹격으로'],fly:['비행','🪽','근접 공격 50% 빗나감 · 비격 1.5배'],sha:['그림자','👤','회피 50% · 비격은 필중'],
 back:['후열','🏹','뒷줄에서 아군 뒷줄을 노림 · 비격 저격·도발로'],thn:['가시','🌵','물리 피해 25% 반사 · 비술로'],reg:['재생','💚','매초 체력 2% 회복 · 화상·처형으로'],grd:['수호자','🧱','같은 줄 몬스터 피해 50% 대신 받음 · 범위기로'],
 pur:['정화막','✨','주기적으로 실드 · 해제(요기·고조·백택·필방)로'],rag:['광폭','💢','체력 50% 이하면 공격력 2배 · 수호·비호·공격 감소로']};
const yqTr=(u,k)=>!!(u&&u.tr&&u.tr.includes(k));
const yqTp=()=>{const c=ygCh(YQ.stage);return c===1?.5:c===2?.75:1;};
function ygStageTraits(s){const set={};for(let w=0;w<ygWaves(s);w++)ygWave(s,w).forEach(x=>YG_TRS[x.m-1].forEach(t=>set[t]=(set[t]||0)+1));return set;}
/* ===================== 실시간 전투 ===================== */
const YQ={};
const YQ_W=960,YQ_H=310,YQ_CX=[[110,215,320],[850,745,640]],YQ_RY=[90,175,260];
function yqUnit(side,o){return Object.assign({side,alive:true,cd:.6+Math.random()*.8,st:{},sh:0,rage:0,hit:0,act:0,fx:null},o);}
function yqStart(stage){const Y=ygAcc(),F=Y.form,units=[];
 Object.entries(F).forEach(([cell,born])=>{const p=ysPets().find(q=>q.born===born);if(!p||FORMS[p.no].st<3)return;const s=ysStats(p),inf=ysInfo(p.no);
  units.push(yqUnit(0,{p,no:p.no,nm:NAMES[p.no],r:inf.r,sp:inf.sp,tier:inf.t,cell:+cell,hpM:s.hp,hp:s.hp,s,sk:ysSkill(p.no),ult:inf.sp!=null,um:FORMS[p.no].st>=12?1.9:FORMS[p.no].st>=9?1.4:1}));});
 if(!units.length)return toast('편성에 3단계 이상 요수를 배치해 주세요.');
 if(!ygTkUse())return toast('오늘 입장권을 다 썼어요. (매일 '+YG_DAY_TK+'장 · 원정 통행패로 추가 입장)');
 Object.assign(YQ,{tut:0,tutHold:0,tutGlow:null,tutWait:null,all3:0,later:[],chaining:0,on:1,stage,wave:0,W:ygWaves(stage),allies:units,enemies:[],blocks:[],bt:0,t:0,txt:[],fx:[],end:0,wt:0,paused:0,last:performance.now(),result:null});
 yqWave();commit();render();requestAnimationFrame(yqLoop);}
function yqWave(){if(YQ.tut)return ygTutWave();const s=YQ.stage,L=ygWave(s,YQ.wave),[h,a]=ygMonBase(s),used={},tp=yqTp();if(L.some(x=>x.boss))used[4]=1;
 const pick=o=>{const c=o.find(c=>!used[c]);used[c]=1;return c;},FR=[5,2,8,4,1,7,3,0,6],BK=[3,0,6,4,1,7,5,2,8];
 YQ.enemies=L.map((x,k)=>{const tr=YG_TRS[x.m-1].slice(),bh=x.boss?6:1,ba=x.boss?1.6:1,c=x.boss?4:pick(tr.includes('back')?BK:FR);return yqUnit(1,{nm:YG_MON[x.m-1],mi:x.m,boss:x.boss,cell:c,hpM:Math.round(h*bh),hp:Math.round(h*bh),
  s:{atk:a*ba,mag:a*ba,df:30+s*5,res:30+s*5,crit:5,eva:Math.min(15,s/10),spd:0,heal:0,rage:0,pur:0},mk:YG_MSK[x.m-1],scd:4+Math.random()*3,ucd:12,tr,pcd:3});});
 YQ.enemies.forEach(e=>{if(yqTr(e,'arm'))e.s.df*=1+4*tp;if(yqTr(e,'war'))e.s.res*=1+4*tp;if(yqTr(e,'sha'))e.s.eva+=50*tp;});
 YQ.allies.forEach(u=>{u.sh=0;});YQ.wt=0;yqTxt(YQ_W/2,40,YQ.wave+1+' / '+YQ.W+' 웨이브','#ffe28a',22);}
const yqPos=u=>{const c=u.cell%3,r=Math.floor(u.cell/3);return [YQ_CX[u.side][c],YQ_RY[r]];};
const yqAlive=side=>(side?YQ.enemies:YQ.allies).filter(u=>u.alive);
function yqTarget(u,mode){const F=yqAlive(1-u.side);if(!F.length)return null;const tn=F.find(x=>x.st.taunt);if(tn&&mode!=='low')return tn;
 if(mode==='low')return F.slice().sort((a,b)=>a.hp/a.hpM-b.hp/b.hpM)[0];
 const col=c=>c.cell%3;if(mode==='back'||yqTr(u,'back')){const bk=Math.min(...F.map(col));return F.filter(x=>col(x)===bk)[0];}
 const front=Math.max(...F.map(col)),fr=F.filter(x=>col(x)===front),row=Math.floor(u.cell/3);return fr.sort((a,b)=>Math.abs(Math.floor(a.cell/3)-row)-Math.abs(Math.floor(b.cell/3)-row))[0];}
const yqSt=(u,k)=>u.st[k]&&u.st[k].t>0?u.st[k].v:0;
function yqTxt(x,y,t,c,sz){YQ.txt.push({x,y,t,c:c||'#fff',sz:sz||16,a:1.1});}
function yqFx(x,y,c,r,k){YQ.fx.push({x,y,c,r:r||40,t:0,k:k||'ring',img:YQ.fk||null});}
const YQ_SKFX={taunt:'fx_taunt',tauntsh:'fx_taunt',defup:'fx_ironwall',healall:'fx_heal_burst',shieldall:'fx_shield',healfield:'fx_heal_dot',msingle:'fx_magic_single_hit',mfield:'fx_magic_field',maoe:'fx_magic_aoe',defdown:'fx_debuff_cast',spdup:'fx_buff_cast',stun:'fx_debuff_cast',snipe:'fx_snipe_hit',paoe:'fx_arrow_rain',prain:'fx_arrow_rain',dash:'fx_dash',leap:'fx_leap_slam',line:'fx_dash'};
function ysTierToast(to){if(!isYs(to))return;const i=ysInfo(to);if(i.sp==null||FORMS[to].st!==6)return;if(i.t===2){SFX.play('fanfare');toast('✨ 최상위형 '+NAMES[to]+' 등장! ✨');}else toast(YS_TIERN[i.t]+' '+NAMES[to]+'(으)로 분기했어요!');}
/* 피해: magic=요술(요력/영막) · opt.tru=무속성(방어 무시) · opt.el=원소(f불 i얼음 l번개 e대지 w바람 d요기) */
const YG_ELN={f:'불',i:'얼음',l:'번개',e:'대지',w:'바람',d:'요기'},YG_ELC={f:'#ff7a3a',i:'#8fd8ff',l:'#ffe25a',e:'#c99a5a',w:'#9fe0c0',d:'#b07fe0'};
const YG_WEAK=[0,'f','l','f','i','f','l','i','e',0];  /* 장별 몬스터 약점 원소 (1.3배) */
const YG_DEB=['stun','defDown','resDown','atkDown','dot','spdDown','evaDown'],YG_BUF=['atkUp','defUp','spdUp','inv','dr','imm'];
function yqDebuff(u,k,v,t){if(!u.alive)return;if(yqSt(u,'imm')&&YG_DEB.includes(k)){const [x,y]=yqPos(u);yqTxt(x,y-80,'면역','#fff');return;}yqBuff(u,k,v,t);}
function yqDispel(u){let n=0;YG_BUF.forEach(k=>{if(u.st[k]&&u.st[k].t>0){u.st[k].t=0;n++;}});if(u.sh>0){u.sh=0;n++;}if(n){const [x,y]=yqPos(u);yqTxt(x,y-82,'해제','#e0b0ff');}}
function yqCleanse(u){YG_DEB.forEach(k=>{if(u.st[k])u.st[k].t=0;});}
function yqDmg(src,tgt,mul,magic,opt){if(!tgt||!tgt.alive)return 0;opt=opt||{};const [x,y]=yqPos(tgt);
 if(YQ.tut&&tgt.side===0){yqTxt(x,y-60,'보호','#bff5d0');return 0;}
 if(yqSt(tgt,'inv')){yqTxt(x,y-60,'무적','#fff');if(yqSt(tgt,'refl')&&src.alive)yqTrue(src,(magic?src.s.mag:src.s.atk)*mul*.3,tgt);return 0;}
 const rng=src.side===0&&src.r===4,mel=src.side===0&&src.r===5,tp=yqTp();
 if(mel&&yqTr(tgt,'fly')&&!opt.tru&&Math.random()<.5*tp){yqTxt(x,y-60,'닿지 않음','#aab');return 0;}
 if(!opt.sure&&!opt.tru&&!rng&&Math.random()*100<Math.max(0,Math.min(yqTr(tgt,'sha')?65:40,(tgt.s.eva||0)-yqSt(tgt,'evaDown')))){yqTxt(x,y-60,'빗나감','#aab');return 0;}
 const crit=Math.random()*100<Math.min(100,(src.s.crit||0)+(opt.crit||0));let base=(magic?src.s.mag:src.s.atk)*(1+yqSt(src,'atkUp')-yqSt(src,'atkDown'))*mul*(crit?1.5:1);
 let d;if(opt.tru)d=base;else{const df=Math.max(0,(magic?tgt.s.res*(1-yqSt(tgt,'resDown')):tgt.s.df*(mel?.6:1))*(1+yqSt(tgt,'defUp')-yqSt(tgt,'defDown')));d=base*300/(300+df);}
 if(src.side===1&&yqTr(src,'rag')&&src.hp<src.hpM*.5)d*=1+tp;
 let weak=0;if(rng&&yqTr(tgt,'fly'))d*=1+.5*tp;if(src.side===0){d*=1+(src.s.pur||0)/100;const wk=YG_WEAK[ygCh(YQ.stage)];if(opt.el&&wk&&opt.el.indexOf(wk)>=0){d*=1.3;weak=1;}}
 if(tgt.st.taunt&&tgt.st.taunt.t>0)d*=.8;if(yqSt(tgt,'dr'))d*=1-yqSt(tgt,'dr');
 /* 대신 받기(산예): 같은 편에 cover가 있으면 30%를 대신 맞음 */
 const cov=(tgt.side?YQ.enemies:YQ.allies).find(c=>c!==tgt&&c.alive&&yqSt(c,'cover'));if(cov&&!opt.nocov){const part=d*.3;d-=part;yqDmg(src,cov,0,magic,{tru:1,sure:1,nocov:1,raw:part});}
 const gd=tgt.side===1&&!opt.nocov?YQ.enemies.find(c=>c!==tgt&&c.alive&&yqTr(c,'grd')&&Math.floor(c.cell/3)===Math.floor(tgt.cell/3)):null;if(gd){const part=d*.5*tp;d-=part;yqDmg(src,gd,0,magic,{tru:1,sure:1,nocov:1,raw:part});}
 if(opt.raw!=null)d=opt.raw;
 d=Math.max(1,Math.round(d));if(tgt.sh>0){const a=Math.min(tgt.sh,d);tgt.sh-=a;d-=a;}tgt.hp-=d;tgt.hit=.18;
 yqTxt(x+(Math.random()*20-10),y-60,(crit?'💥':'')+(weak?'약점 ':'')+fmt(d+0),weak?YG_ELC[YG_WEAK[ygCh(YQ.stage)]]:crit?'#ffd36e':tgt.side?'#fff':'#ff8a8a',crit||weak?20:15);
 if(src.side===0)src.rage=Math.min(100,src.rage+(opt.basic?3:0));
 if(opt.steal&&src.alive)yqHeal(src,d*opt.steal);
 if(yqSt(tgt,'refl')&&src.alive&&src!==tgt&&!opt.tru)yqTrue(src,d*yqSt(tgt,'refl'),tgt);
 if(yqTr(tgt,'thn')&&!magic&&!opt.tru&&src.alive)yqTrue(src,d*.25*tp,tgt);
 if(tgt.hp<=0){tgt.hp=0;tgt.alive=false;yqFx(x,y,tgt.side?'#e8e4f0':'#888',50,'die');}
 else if(opt.el&&!opt.noel)yqElHit(src,tgt,opt.el,opt.n||1,mul);
 return d;}
function yqTrue(tgt,v,from){if(!tgt.alive)return;const d=Math.max(1,Math.round(v));tgt.hp-=d;const [x,y]=yqPos(tgt);yqTxt(x,y-74,'반사 '+fmt(d),'#e8e4f0',14);if(tgt.hp<=0){tgt.hp=0;tgt.alive=false;}}
/* 원소 부가 효과 · n=연결 수 */
function yqElHit(src,tgt,el,n,mul){const k=n>=3;
 if(el.indexOf('f')>=0)yqDebuff(tgt,'dot',Math.max(yqSt(tgt,'dot'),(src.s.mag||src.s.atk)*.12*(k?2:1)),4);
 if(el.indexOf('i')>=0){yqDebuff(tgt,'spdDown',.3,4);if(k)yqDebuff(tgt,'stun',1,.8);}
 if(el.indexOf('e')>=0){yqDebuff(tgt,'defDown',.15,5);if(k)yqDebuff(tgt,'stun',1,.6);}
 if(el.indexOf('w')>=0){tgt.cd+=.6;if(tgt.scd!=null)tgt.scd+=.4;if(k)yqDebuff(tgt,'evaDown',20,5);}
 if(el.indexOf('d')>=0){yqDebuff(tgt,'resDown',.2,5);if(k)yqDispel(tgt);}
 if(el.indexOf('l')>=0&&!YQ.chaining){YQ.chaining=1;const O=yqAlive(tgt.side).filter(e=>e!==tgt);for(let c=0;c<(k?2:1)&&O.length;c++){const e=O.splice(Math.floor(Math.random()*O.length),1)[0];yqDmg(src,e,mul*.4,1,{sure:1,el:'l',noel:1});}YQ.chaining=0;}}
function yqHeal(u,v){if(!u.alive)return;const a=Math.round(Math.min(u.hpM-u.hp,v));u.hp+=a;const [x,y]=yqPos(u);if(a>0)yqTxt(x,y-70,'+'+fmt(a),'#7cf0a0');}
function yqBuff(u,k,v,t){u.st[k]={v,t};}
function yqRow(side,row){return yqAlive(side).filter(x=>Math.floor(x.cell/3)===row);}
/* 역할 스킬: 종(sp)마다 다름 · 3~5단계는 역할 공용 · n = 연결 수(1~3) · 3연결 추가 효과 */
const YS_SKEL={hyangyeon:'d',munyoeo:'i',pilbang:'f',guyeong:'fi',gojo:'d',baektaek:'l',gyu:'l',biryeom:'w',cheongu:'f',yeok:'e',juyeom:'e',maek:'e',bihyu:'e'};
const yqId=u=>(YS_ID[u.no]||'').replace(/_\d+$/,'');
function yqSkill(u,n){if(YQ.all3>0&&n<3)n=3;const id=yqId(u),el=YS_SKEL[id]||null,k3=n>=3;YQ.fk=YQ_SKFX[u.sk];
 const m=[0,.6,1.6,4][n],D=m*2.2,E=1-u.side,[x,y]=yqPos(u),A=yqAlive(u.side),T=yqTarget(u),o=(ex)=>Object.assign({el,n},ex||{});u.act=.3;
 const fx=(t,c,r,kd)=>{if(t)yqFx(...yqPos(t),c,r,kd);};
 /* 연결 수에 따라 범위가 넓어짐: wide(1연결=대상 한 줄, 2~3연결=적 전체) · rowOr1(1~2연결=대상만, 3연결=대상 줄) */
 const wide=()=>n>=2?yqAlive(E):(T?yqRow(E,Math.floor(T.cell/3)):[]),rowOr1=t=>t?(k3?yqRow(E,Math.floor(t.cell/3)):[t]):[];
 switch(id){
 /* 수호 */
 case 'mukgap':yqBuff(u,'taunt',1,3+n*1.5);yqBuff(u,'dr',.2,3+n*1.5);if(k3){yqBuff(u,'defUp',.3,6);}yqFx(x,y,'#ff6060',60);break;
 case 'maek':yqBuff(u,'taunt',1,3+n*1.5);yqBuff(u,'dr',.3,3+n*1.5);if(k3)yqBuff(u,'refl',.2,3+n*1.5);yqFx(x,y,'#ff6060',60);break;
 case 'sanye':A.forEach(a=>yqBuff(a,'defUp',Math.min(.5,.15*m),6));if(k3)yqBuff(u,'cover',1,6);yqFx(x,y,'#ffd36e',80);break;
 case 'bihyu':yqBuff(u,'taunt',1,3+n*1.5);u.sh+=u.hpM*.1*m;if(k3)A.forEach(a=>{if(a!==u)a.sh+=u.hpM*.05;});yqFx(x,y,'#ffd36e',60);break;
 /* 비호 */
 case 'yeondam':A.forEach(a=>yqHeal(a,u.s.heal*1.1*D));if(k3)A.forEach(a=>yqBuff(a,'dr',.15,3));A.forEach(a=>fx(a,'#7cf0a0',34));break;
 case 'okto':{A.forEach(a=>yqHeal(a,u.s.heal*1.1*D));if(k3){const L=A.slice().sort((a,b)=>a.hp/a.hpM-b.hp/b.hpM)[0];if(L)yqHeal(L,u.s.heal*2*D*.5);}A.forEach(a=>fx(a,'#7cf0a0',34));break;}
 case 'cheongran':A.forEach(a=>{yqBuff(a,'hot',u.s.heal*.3*D,5);if(k3)yqBuff(a,'spdUp',.2,5);});yqFx(x+60,y,'#7cf0a0',110,'field');break;
 case 'gusaengnok':A.forEach(a=>{a.sh+=u.s.heal*1.4*D;if(k3)yqCleanse(a);fx(a,'#bff5d0',34);});break;
 /* 비술 */
 case 'hyangyeon':case 'munyoeo':if(T){rowOr1(T).forEach(e=>{yqDmg(u,e,(e===T?2.2:1.2)*D,1,o({sure:1}));if(k3)yqDebuff(e,'resDown',.25,5);fx(e,YG_ELC[el],40);});}break;
 case 'pilbang':if(T){const R=n>=2?yqRow(E,Math.floor(T.cell/3)):[T];if(k3)yqAlive(E).forEach(e=>{if(!R.includes(e))R.push(e);});R.forEach(e=>{yqDmg(u,e,.5*D,1,o());yqDebuff(e,'dot',u.s.mag*.45*D,5);if(k3){yqDebuff(e,'defDown',.15,5);yqDebuff(e,'resDown',.15,5);}});fx(T,'#ff7a3a',90,'field');}break;
 case 'guyeong':wide().forEach((e,i)=>{yqDmg(u,e,1.1*D,1,o({el:i%2?'i':'f'}));if(k3)yqDebuff(e,'stun',1,1);fx(e,i%2?'#8fd8ff':'#ff7a3a',46);});break;
 /* 강신 */
 case 'juryeong':if(T){yqDebuff(T,'defDown',.25+.1*n,6);if(k3)yqDebuff(T,'resDown',.25,6);fx(T,'#b04050',40);}break;
 case 'gojo':{const L=yqAlive(E).slice(0,k3?2:1);if(T&&!L.includes(T))L[0]=T;L.forEach(e=>{yqDebuff(e,'defDown',.25+.1*n,6);if(k3)yqDebuff(e,'resDown',.25,6);yqDmg(u,e,.3*D,1,o({sure:1}));fx(e,'#b07fe0',40);});break;}
 case 'jegang':A.forEach(a=>{yqBuff(a,'spdUp',Math.min(.6,.2*m),6);if(k3)yqBuff(a,'atkUp',.2,6);});yqFx(x,y,'#7fe0e0',70);break;
 case 'baektaek':if(T){rowOr1(T).forEach(e=>{yqDebuff(e,'stun',1,.8+.6*n);yqDmg(u,e,.6*D,1,o({sure:1}));if(k3)yqDispel(e);fx(e,'#ffe25a',40);});}break;
 /* 비격 */
 case 'bichim':case 'yeok':{const L=yqAlive(E).sort((a,b)=>a.hp/a.hpM-b.hp/b.hpM).slice(0,k3?2:1);L.forEach((e,i)=>{yqDmg(u,e,(i?1.3:2.6)*D,0,o({sure:1,crit:k3?(id==='yeok'?100:30):0}));fx(e,'#e0a050',36);});break;}
 case 'biryeom':wide().forEach(e=>{yqDmg(u,e,1.05*D,0,o());if(k3)yqDebuff(e,'evaDown',40,5);fx(e,'#9fe0c0',40);});break;
 case 'cheongu':wide().forEach(e=>{yqDmg(u,e,.95*D,0,o());if(k3)yqDmg(u,e,.4*D,0,{tru:1,sure:1});});for(let i=0;i<n;i++){const R=yqAlive(E);if(R.length)yqDmg(u,R[Math.floor(Math.random()*R.length)],.8*D,0,o());}yqFx(780,170,'#ffb060',140);break;
 /* 맹격 */
 case 'gwanga':case 'chakyu':if(T){rowOr1(T).forEach(e=>{yqDmg(u,e,(e===T?2:1)*D,0,o({sure:1}));if(k3)yqDebuff(e,'stun',1,1);fx(e,'#ff5050',40);});}break;
 case 'juyeom':if(T){(n>=2?yqRow(E,Math.floor(T.cell/3)):[T]).concat(k3?yqAlive(E).filter(e=>Math.floor(e.cell/3)!==Math.floor(T.cell/3)&&e.cell%3===T.cell%3):[]).forEach(e=>{yqDmg(u,e,1.3*D,0,o());if(k3)yqDebuff(e,'stun',1,1.5);});fx(T,'#c99a5a',70);}break;
 case 'gyu':if(T){const R=yqRow(E,Math.floor(T.cell/3)).slice(0,n>=3?9:n);R.forEach((e,i)=>{yqDmg(u,e,1.6*D,0,o({sure:1}));if(k3&&i===R.length-1)yqDebuff(e,'stun',1,1.2);});fx(T,'#ffe25a',70);}break;}
 u.rage=Math.min(100,u.rage+18*n*(1+(u.s.rage||0)/100));YQ.fk=null;}
/* 폭주 */
const YS_ULEL=['e','','e','','','','i','f','fi','d','','l','e','w','f','','e','l'];
function yqUlt(u){YQ.fk='ult_'+YS_SPC[u.sp][0]+'_'+(u.um>=1.9?12:u.um>=1.4?9:6);const k=u.um*1.6,E=1-u.side,A=yqAlive(u.side),[x,y]=yqPos(u),el=YS_ULEL[u.sp]||null,o=(ex)=>Object.assign({el,n:3,sure:1},ex||{});
 u.act=.5;u.rage=0;yqTxt(x,y-90,YS_ULT[u.sp]+'!','#e0b0ff',22);yqFx(480,170,YS_RC[u.r],260,'ult');
 const allE=(mul,mag,ex)=>yqAlive(E).forEach(e=>yqDmg(u,e,mul*k,mag,o(ex)));
 switch(u.sp){
 case 0:yqBuff(u,'taunt',1,6);yqBuff(u,'dr',.45,6);yqBuff(u,'refl',.2,6);YQ.later.push({t:6,f:()=>{if(u.alive)yqAlive(E).forEach(e=>{yqDmg(u,e,.8*k,1,{tru:1,sure:1});yqDebuff(e,'stun',1,1.2);});}});break;
 case 1:A.forEach(a=>{a.sh+=u.hpM*.18*k;yqBuff(a,'imm',1,3);});break;
 case 2:A.forEach(a=>yqBuff(a,'inv',1,2));yqBuff(u,'taunt',1,5);yqBuff(u,'refl',.3,2);break;
 case 3:A.forEach(a=>{yqHeal(a,u.s.heal*3*k);yqBuff(a,'dr',.3,5);});break;
 case 4:A.forEach(a=>{yqBuff(a,'hot',u.s.heal*.6*k,6);yqBuff(a,'spdUp',.3,6);yqCleanse(a);});break;
 case 5:{A.forEach(a=>yqHeal(a,u.s.heal*2*k));const d=YQ.allies.find(a=>!a.alive);if(d){d.alive=true;d.hp=Math.round(d.hpM*.4);d.st={};yqTxt(...yqPos(d),'부활!','#fff2a0',20);}break;}
 case 6:{const T=yqTarget(u);if(T)yqRow(E,Math.floor(T.cell/3)).forEach(e=>{yqDmg(u,e,3.2*k,1,o());e.cd+=.8;});break;}
 case 7:yqAlive(E).forEach(e=>{yqDmg(u,e,1.2*k,1,o());yqDebuff(e,'dot',u.s.mag*.7*k,6);yqDispel(e);});break;
 case 8:for(let h=0;h<9;h++)yqAlive(E).forEach(e=>yqDmg(u,e,.27*k,1,o({el:h%2?'i':'f',noel:h<7})));break;
 case 9:yqAlive(E).forEach(e=>{yqDebuff(e,'defDown',.35,8);yqDebuff(e,'resDown',.3,8);yqDebuff(e,'atkDown',.3,8);yqDispel(e);yqDmg(u,e,.5*k,1,o());});break;
 case 10:A.forEach(a=>{yqBuff(a,'atkUp',.3*k,8);yqBuff(a,'spdUp',.3,8);});YQ.all3=6;yqTxt(240,40,'6초간 모든 블록 3연결!','#ffe28a',18);break;
 case 11:yqAlive(E).forEach(e=>{yqDebuff(e,'stun',1,1.6);yqDmg(u,e,.6*k,1,o());});A.forEach(a=>yqBuff(a,'atkUp',.25*k,6));break;
 case 12:{const L=yqTarget(u,'low');if(L)yqDmg(u,L,(L.hp/L.hpM<.3?12:6)*k,0,o());break;}
 case 13:allE(2.2,0);yqAlive(E).forEach(e=>{if(e.scd!=null)e.scd+=3;if(e.ucd!=null)e.ucd+=3;});break;
 case 14:for(let i=0;i<7;i++){const R=yqAlive(E);if(R.length){const e=R[Math.floor(Math.random()*R.length)];yqDmg(u,e,.95*k,0,o());yqDebuff(e,'stun',1,1);}}break;
 case 15:{const T=yqTarget(u);for(let i=0;i<5&&T&&T.alive;i++)yqDmg(u,T,1.1*k,0,o({steal:.3}));break;}
 case 16:{const T=yqTarget(u);if(T){const hit=()=>{for(let i=0;i<3;i++)yqRow(E,Math.floor(T.cell/3)).forEach(e=>yqDmg(u,e,1*k,0,o()));};hit();if(Math.random()<.5){hit();yqTxt(x,y-110,'한 번 더!','#ffe28a',18);}}break;}
 case 17:yqAlive(E).forEach(e=>{yqDmg(u,e,1.8*k,1,o());yqDebuff(e,'stun',1,1);});break;}YQ.fk=null;}
function yqMonSkill(u){YQ.fk='mfx_'+String(u.mi).padStart(3,'0');const T=yqTarget(u),A=yqAlive(0);u.act=.4;const [x,y]=yqPos(u);if(Math.random()<.3){yqBuff(u,'atkUp',.25,6);yqTxt(x,y-80,'공↑','#ff9f5a');}
 if(u.mk==='a'){A.forEach(a=>yqDmg(u,a,1,1));yqFx(240,170,'#a050c0',130);}else if(T){yqDmg(u,T,2,u.mk==='p'?0:1);yqFx(...yqPos(T),'#a050c0',44);}YQ.fk=null;}
function yqBossUlt(u){YQ.fk='mfx_'+String(u.mi).padStart(3,'0')+'_ult';yqBuff(u,'defUp',.3,6);yqTxt(480,40,u.nm+'의 궁극기!','#ff8080',22);yqAlive(0).forEach(a=>yqDmg(u,a,2.2,1,{sure:1}));yqFx(240,170,'#ff4060',200,'ult');YQ.fk=null;}
function yqStep(dt){YQ.t+=dt;{const tp=yqTp();YQ.enemies.forEach(e=>{if(!e.alive)return;if(yqTr(e,'reg')&&e.hp<e.hpM)e.hp=Math.min(e.hpM,e.hp+e.hpM*.02*tp*dt);if(yqTr(e,'pur')){e.pcd-=dt;if(e.pcd<=0){e.pcd=8;e.sh+=e.hpM*.15*tp;yqTxt(...yqPos(e).map((v,i)=>i?v-80:v),'정화막','#fff2a0');}}});}if(YQ.all3>0)YQ.all3-=dt;YQ.later=(YQ.later||[]).filter(l=>{l.t-=dt;if(l.t<=0){l.f();return false;}return true;});const all=YQ.allies.concat(YQ.enemies);
 all.forEach(u=>{Object.keys(u.st).forEach(k=>{const s=u.st[k];if(s.t>0){s.t-=dt;if(k==='hot'&&u.alive)yqHeal(u,s.v*dt);if(k==='dot'&&u.alive){u.hp-=s.v*dt;if(u.hp<=0){u.hp=0;u.alive=false;}}}});u.hit=Math.max(0,u.hit-dt);u.act=Math.max(0,u.act-dt);});
 all.forEach(u=>{if(!u.alive||yqSt(u,'stun'))return;const sp=Math.max(.3,1+(u.s.spd||0)/100+yqSt(u,'spdUp')-yqSt(u,'spdDown'));u.cd-=dt*sp;
  if(u.cd<=0){u.cd=u.side?1.6:1.3;const magic=u.side?u.mk!=='s'&&u.mk!=='p'?0:0:(u.r===2||u.r===3||(u.r===1));const T=yqTarget(u,u.side===0&&u.r===4?'low':null);if(T){yqDmg(u,T,u.side?1:.55,magic&&u.side===0,{basic:1});u.act=.2;}}
  if(u.side===1){u.scd-=dt;if(u.scd<=0){u.scd=7;yqMonSkill(u);}if(u.boss){u.ucd-=dt;if(u.ucd<=0){u.ucd=16;yqBossUlt(u);}}}});
 // 블록
 if(YQ.tut&&YQ.tutHold){YQ.txt.forEach(t=>{t.a-=dt;});return;}
 YQ.bt-=dt;if(YQ.bt<=0){YQ.bt=1.5;const A=yqAlive(0);if(A.length&&YQ.blocks.filter(b=>!b.ult).length<8){const u=A[Math.floor(Math.random()*A.length)];YQ.blocks.push({u:YQ.allies.indexOf(u)});YQ.dirty=1;}}
 YQ.allies.forEach((u,i)=>{if(u.alive&&u.ult&&u.rage>=100&&!YQ.blocks.some(b=>b.ult&&b.u===i)){YQ.blocks.push({u:i,ult:1});YQ.dirty=1;}});
 YQ.blocks=YQ.blocks.filter(b=>YQ.allies[b.u].alive||(YQ.dirty=1,false));
 YQ.txt.forEach(t=>{t.a-=dt;t.y-=dt*30;});YQ.txt=YQ.txt.filter(t=>t.a>0);YQ.fx.forEach(f=>f.t+=dt);YQ.fx=YQ.fx.filter(f=>f.t<(f.k==='ult'?.9:.5));
 if(!yqAlive(0).length)return yqEnd(false);
 if(!yqAlive(1).length){YQ.wt+=dt;if(YQ.wt>1.2){if(YQ.wave+1>=YQ.W)return yqEnd(true);YQ.wave++;yqWave();}}
 if(YQ.t>300)return yqEnd(false);}
function yqGroup(i){const B=YQ.blocks,b=B[i];if(!b||b.ult)return [i];let s=i,e=i;while(s>0&&!B[s-1].ult&&B[s-1].u===b.u&&e-s<2)s--;while(e<B.length-1&&!B[e+1].ult&&B[e+1].u===b.u&&e-s<2)e++;return Array.from({length:e-s+1},(_,k)=>s+k);}
function yqTap(i){if(!YQ.on||YQ.end)return;const b=YQ.blocks[i];if(!b)return;const u=YQ.allies[b.u];if(!u||!u.alive)return;
 if(b.ult){YQ.blocks.splice(i,1);yqUlt(u);}else{if(yqSt(u,'stun'))return toast('기절해서 스킬을 못 써요.');const g=yqGroup(i);YQ.blocks.splice(g[0],g.length);yqSkill(u,g.length);}
 SFX.play('tap');YQ.dirty=1;}
function yqEnd(win){if(YQ.end)return;if(YQ.tut){YQ.end=1;return ygTutAfter(win);}YQ.end=1;const Y=ygAcc(),s=YQ.stage,first=win&&Y.clr<s,R={win,first,coins:0,mats:{},wing:null};
 if(win){if(first){Y.clr=s;R.coins=Math.round(20+s*2*(ygBoss(s)?3:1));acc.coins+=R.coins;}
  else{const c=ygCh(s),g=c<=3?0:c<=6?1:2,mk=['yg_m1','yg_m2','yg_m3'][g],n=ygBoss(s)?3:ygLong(s)?2:1;R.mats[mk]=n;if(g>0)R.mats[['yg_m1','yg_m2'][g-1]]=1;Object.entries(R.mats).forEach(([k,v])=>acc.inv[k]=(acc.inv[k]||0)+v);}
  if(ygLong(s)||ygBoss(s)){const ch=ygBoss(s)?.6:.25,force=first&&ygBoss(s);if(force||rnd()<ch){const c=ygCh(s),G=YG_DROP[c],W=YG_DW[c];let r=rnd()*100,g=G[0];for(let k=0;k<G.length;k++){if((r-=W[k])<0){g=G[k];break;}}
   R.wing=ywNew(Math.floor(rnd()*6),g-1);}}
  YQ.allies.forEach(u=>{if(u.p){u.p.exp=(u.p.exp||0);}});}
 YQ.result=R;YQ.dirty=1;commit();render();}
function yqLoop(now){if(!YQ.on)return;const dt=Math.min(.05,(now-YQ.last)/1000);YQ.last=now;if(!YQ.paused&&!YQ.end&&!document.hidden&&document.getElementById('ybcv'))yqStep(dt);yqDraw();if(YQ.dirty){YQ.dirty=0;yqBar();}requestAnimationFrame(yqLoop);}
function yqDraw(){const cv=document.getElementById('ybcv');if(!cv)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const c=ygCh(YQ.stage);
 const bg=ygSpr('bg_'+c+'_'+(ygBoss(YQ.stage)?'boss':'normal'));if(bg)x.drawImage(bg.im,0,0,bg.a.w,bg.a.h,0,0,YQ_W,YQ_H);else{const g=x.createLinearGradient(0,0,0,YQ_H);g.addColorStop(0,'#0e0b16');g.addColorStop(1,YG_CHC[c-1]);x.fillStyle=g;x.fillRect(0,0,YQ_W,YQ_H);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,40,YQ_W,YQ_H-40);}
 for(let s=0;s<2;s++)for(let cc=0;cc<3;cc++)for(let r=0;r<3;r++){x.strokeStyle=s?'rgba(255,90,90,.18)':'rgba(255,220,140,.18)';x.strokeRect(YQ_CX[s][cc]-40,YQ_RY[r]-34,80,52);}
 const all=YQ.allies.concat(YQ.enemies).sort((a,b)=>a.cell%3===b.cell%3?Math.floor(a.cell/3)-Math.floor(b.cell/3):0).sort((a,b)=>yqPos(a)[1]-yqPos(b)[1]);
 const tms=performance.now();
 all.forEach(u=>{const [px,py]=yqPos(u);let ox=u.act>0?(u.side?-14:14):0;if(u.hit>0)ox+=u.side?6:-6;x.globalAlpha=u.alive?1:.25;
  const key=u.side?'mon_'+String(u.mi).padStart(3,'0'):'ys_'+YS_ID[u.no],mot=!u.alive?'hit':u.hit>0?'hit':u.act>0?'attack':'idle',sp=ygSpr(key+'_'+mot)||ygSpr(key+'_idle');
  if(sp&&u.side===0&&u.p){const wu=ygAcc().ywear[u.p.born],w=wu&&ywOf(wu);if(w){const form=FORMS[u.no].st>=9?'h':'b',gk=w.g>=6?'div':w.g>=5?'myth':w.g>=4?'leg':'base',ws=ygSpr('wing_'+YS_ROLE[w.r]+'_'+gk+'_'+form);if(ws){const wf=ygFi(ws.a,tms),fi0=ygFi(sp.a,tms),A=YGA.anc||{},an=A[(form==='h'?'human':'beast')+'_'+mot],ai=A[(form==='h'?'human':'beast')+'_idle'];let dx=0,dy=0;if(an&&ai&&an[fi0]&&ai[wf%8]){dx=an[fi0][0]-ai[wf%8][0];dy=an[fi0][1]-ai[wf%8][1];}const sz=140,k2=sz/160;x.drawImage(ws.im,wf*ws.a.w,0,ws.a.w,ws.a.h,px-sz/2+ox+dx*k2,py+16-sz*.9+dy*k2,sz,sz);}}}
  if(sp){const sz=u.boss?220:140,fi=ygFi(sp.a,tms);x.drawImage(sp.im,fi*sp.a.w,0,sp.a.w,sp.a.h,px-sz/2+ox,py+16-sz*.9,sz,sz);}
  else{const R=u.boss?44:26;x.fillStyle=u.side?(u.boss?'#7a2a3a':'#4a3456'):YS_RC[u.r];x.beginPath();x.arc(px+ox,py-14,R,0,7);x.fill();x.strokeStyle=u.side?'#1a0f1f':'#fff8';x.lineWidth=3;x.stroke();
   x.fillStyle='#fff';x.font='bold '+(u.boss?22:15)+'px sans-serif';x.textAlign='center';x.fillText(u.nm.slice(0,u.boss?3:2),px+ox,py-9);}
  if(u.alive){const bw=u.boss?110:70,by=py+(u.boss?30:22);x.fillStyle='#000a';x.fillRect(px-bw/2,by,bw,7);x.fillStyle=u.side?'#e04848':'#5fd36a';x.fillRect(px-bw/2,by,bw*u.hp/u.hpM,7);
   if(u.sh>0){x.fillStyle='#d8f6ff';x.fillRect(px-bw/2,by-4,Math.min(bw,bw*u.sh/u.hpM),3);}
   if(u.side===0&&u.ult){x.fillStyle='#000a';x.fillRect(px-bw/2,by+8,bw,4);x.fillStyle=u.rage>=100?'#e0b0ff':'#9b5cd6';x.fillRect(px-bw/2,by+8,bw*u.rage/100,4);}
   const ic=[['taunt','도','#ff6060'],['stun','절','#ffe060'],['defDown','방↓','#c06070'],['atkDown','공↓','#a070c0'],['defUp','방↑','#ffd36e'],['atkUp','공↑','#ff9f5a'],['spdUp','속↑','#7fe0e0'],['inv','무','#fff'],['dot','화','#ff7a3a'],['hot','회','#7cf0a0'],['spdDown','둔','#8fd8ff'],['resDown','막↓','#b07fe0'],['evaDown','환↓','#9fe0c0'],['refl','반','#e8e4f0'],['cover','호','#ffd36e'],['imm','면','#fff']].filter(([k])=>u.st[k]&&u.st[k].t>0);
   if(u.side&&u.tr&&u.tr.length){x.font=(u.boss?18:14)+'px sans-serif';x.textAlign='center';x.fillText(u.tr.map(t=>YG_TRN[t][1]).join(''),px,py-(u.boss?95:62));}
   x.font='bold 11px sans-serif';ic.forEach(([,t,c],i)=>{x.fillStyle=c;x.fillText(t,px-bw/2+8+i*20,by+24);});}
  x.globalAlpha=1;});
 YQ.fx.forEach(f=>{const fs=f.img&&ygSpr(f.img);if(fs){const fi=ygFi(fs.a,f.t*1000,1),sc=Math.max(1,f.r*2.2/Math.max(fs.a.w,fs.a.h));x.drawImage(fs.im,fi*fs.a.w,0,fs.a.w,fs.a.h,f.x-fs.a.w*sc/2,f.y-14-fs.a.h*sc/2,fs.a.w*sc,fs.a.h*sc);return;}const k=f.t/(f.k==='ult'?.9:.5);x.globalAlpha=Math.max(0,1-k);x.strokeStyle=f.c;x.lineWidth=f.k==='ult'?8:4;x.beginPath();if(f.k==='field'){x.ellipse(f.x,f.y+14,f.r,f.r*.3,0,0,7);}else x.arc(f.x,f.y-14,f.r*(.4+k*.8),0,7);x.stroke();x.globalAlpha=1;});
 YQ.txt.forEach(t=>{x.globalAlpha=Math.min(1,t.a);x.font='bold '+t.sz+'px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#000c';x.strokeText(t.t,t.x,t.y);x.fillStyle=t.c;x.fillText(t.t,t.x,t.y);x.globalAlpha=1;});
 const hud=document.getElementById('ybhud');if(hud)hud.textContent=(YQ.stage)+'스테이지 · '+(YQ.wave+1)+'/'+YQ.W+' 웨이브 · '+Math.floor(YQ.t)+'초';}
function yqBar(){const el=document.getElementById('ybbar');if(!el)return;if(YQ.end){el.innerHTML='';return yqResult();}
 const B=YQ.blocks;let h='';for(let i=0;i<B.length;){const g=B[i].ult?[i]:yqGroup(i),b=B[i],u=YQ.allies[b.u],sk=b.ult?null:u.sk,n=g.length,icon=b.ult?'blk_ult_'+YS_SPC[u.sp][0]:u.sp!=null?'blk_'+YS_SPC[u.sp][0]:'blk_icon_'+({taunt:'taunt',healall:'heal_burst',msingle:'magic_single',defdown:'debuff_cast',snipe:'snipe',dash:'dash'})[sk];
  const has=YGA.atlas&&YGA.atlas[icon];
  const glow=YQ.tut&&YQ.tutGlow&&YQ.tutGlow(b,u,n);h+='<button class="ybb'+(b.ult?' ult':'')+(glow?' ytglow':'')+' n'+n+'" style="--rc:'+YS_RC[u.r]+'" data-yqt="'+i+'" title="'+esc(u.nm+' · '+(b.ult?YS_ULT[u.sp]+' (폭주)':YS_SKN[sk]))+'">'+(has?'<img src="yg/ui/'+icon+'.webp?'+IMG_V+'" alt="">':'<b>'+esc(b.ult?'폭주':(YS_SKT[yqId(u)]||[YS_SKN[sk]])[0])+'</b>')+'<small>'+esc(u.nm)+'</small>'+(n>1?'<i>×'+n+'</i>':'')+'</button>';i+=g.length;}
 el.innerHTML=h||'<span class="muted">블록이 곧 나와요…</span>';}
function yqResult(){const R=YQ.result,el=document.getElementById('ybres');if(!el||!R)return;
 el.innerHTML='<div class="ybrc"><h2 class="serif">'+(R.win?'정화 성공!':'원정 실패…')+'</h2>'+(R.win?(R.first?'<p>첫 클리어 보상 · 환수코인 <b>'+fmt(R.coins)+'</b></p>':'')+(Object.keys(R.mats).length?'<p>'+Object.entries(R.mats).map(([k,v])=>ITEMS[k].n+' ×'+v).join(' · ')+'</p>':'')
  +(R.wing?'<p class="ywget g'+R.wing.g+'">보물상자에서 <b class="c'+R.wing.g+'">'+YW_GN[R.wing.g]+' '+YW_NM[R.wing.r]+'</b>을(를) 얻었어요!</p>':''):'<p class="muted">요수의 성장·편성·날개를 다시 살펴보세요.</p>')
  +'<div class="ybbtns"><button class="btn teal" data-yg="exit">돌아가기</button>'+(R.win&&YQ.stage<108&&YQ.stage+1<=ygAcc().clr+1?'<button class="btn" data-yg="go" data-s="'+(YQ.stage+1)+'">다음 스테이지</button>':'')+'</div></div>';el.style.display='flex';}

/* ---- 추천 팀 전투력 (난이도 기준 스펙으로 계산) ---- */
const YG_REC=[[1,[902,903,904],5,-1,0],[12,[902,903,904],10,0,2],[24,[902,903,904],16,0,3],[36,[908,917,926,950],25,1,3],[48,[908,917,926,950],35,2,4],
 [49,[910,919,928,952,955],99,3,5,1.2],[60,[910,919,928,952,955],99,3,5,1.2],[72,[910,919,928,952,955],99,3,5,1.3],[84,[910,919,928,952,955],99,4,7,1.4],[96,[910,919,928,952,955],99,5,7,1.5],[107,[910,919,928,952,955],99,5,9,1.6],[108,[910,919,928,952,955],99,6,9,1.6]];
let YG_RECP=null;
function ygRecPow(s){if(!YG_RECP)YG_RECP=YG_REC.map(([st,nos,lv,wg,wp,m])=>[st,nos.reduce((a,no)=>{const q=ysStats({no,lv,ysm:m||1});if(wg>=0){const r=ysInfo(no).r,w={r,g:wg,p:wp,s:Object.keys(YW_V).filter(k=>k!==YW_MAIN[r]).slice(0,YW_SUB[wg]).map(k=>[k,.5])};ywLines(w).forEach(([k,v])=>q[k]=(q[k]||0)+v);}return a+ysPow(q);},0)]);
 const T=YG_RECP;let v=T[T.length-1][1];if(s<=T[0][0])v=T[0][1];else for(let i=1;i<T.length;i++){if(s<=T[i][0]){const [a,x]=T[i-1],[b,y]=T[i];v=x*Math.pow(y/x,(s-a)/(b-a));break;}}
 return Math.round(v*(ygBoss(s)?1.1:1)/10)*10;}
function ygTeamPow(){const Y=ygAcc(),L=ysPets();return Object.values(Y.form).reduce((a,b)=>{const p=L.find(q=>q.born===b);return p&&FORMS[p.no].st>=3?a+ysPow(ysStats(p)):a;},0);}
function ygPowTag(s){const r=ygRecPow(s),m=ygTeamPow(),k=m/r;return '<p>추천 팀 전투력 <b>'+fmt(r)+'</b> · 내 팀 <b style="color:'+(k>=1?'#2a8b5a':k>=.8?'#c79a2e':'#c8281e')+'">'+fmt(m)+'</b>'+(k>=1?' (충분)':k>=.8?' (조금 부족)':' (부족)')+'</p>';}

const YS_RADV=['적의 공격을 받아 냄 · 광폭·후열 몬스터 대응','회복·실드 · 재생·광폭 장기전 대응','요술 = 인갑 무시 · 철갑·가시 킬러 / 영막에 약함','방어 감소·해제 · 수호자·정화막 대응','아무 칸이나 공격·회피 무시·비행 1.5배 / 철갑에 약함','인갑 40% 관통·기절 · 철갑 킬러 / 앞줄만·비행에 50% 빗나감'];
/* 종별 스킬 설명 [이름, 설명, 3연결] · 공격 스킬은 1연결이 약하고 연결할수록 범위가 넓어짐 */
const YS_SKT={mukgap:['도발','자신 · 적 공격을 끌어오고 받는 피해 20%↓','인갑·영막 +30%'],yeondam:['일제 치유','아군 전체 회복','3초 받는 피해 15%↓'],hyangyeon:['요기 연기탄','적 1명 · 요술 · 🌑요기','영막 25% 감소'],
 juryeong:['방어 저주','적 1명 인갑 감소','영막도 감소'],bichim:['저격','체력 낮은 적 1명 · 물리','급소 +30%'],gwanga:['돌진','맨 앞 적 1명 · 물리','1초 기절'],
 maek:['철아도발','자신 도발 · 받는 피해 30%↓ · 🪨대지','도발 중 받은 피해 20% 반사'],sanye:['철벽','아군 전체 방어 증가','아군 피해 30% 대신 받기'],bihyu:['금갑 도발','도발 + 자신 실드 · 🪨대지','아군 전체에도 작은 실드'],
 okto:['일제 치유','아군 전체 회복','체력 가장 낮은 아군 추가 회복'],cheongran:['치유 장판','아군 전체 지속 회복','공격속도 +20%'],gusaengnok:['수호막','아군 전체 실드','해로운 효과 해제'],
 munyoeo:['서리 물방울탄','적 1명 · 요술 · ❄️얼음 (둔화)','영막 25% 감소 + 빙결'],pilbang:['업화 장판','적 한 줄 · 요술 지속 · 🔥불','장판 위 적 인갑·영막 감소'],guyeong:['요술 범람','적 전체 · 요술 · 🔥❄️불·얼음 교대','1초 기절'],
 gojo:['방어 저주','적 1명 인갑 감소 · 🌑요기','2명으로 늘고 영막도 감소'],jegang:['질풍 축원','아군 전체 공격속도 증가','조아·요력 +20%'],baektaek:['뇌인 봉인부','적 1명 기절 · ⚡번개 (연쇄)','이로운 효과 해제'],
 yeok:['모래 저격','체력 낮은 적 1명 · 물리 · 🪨대지','급소 확정'],biryeom:['바람 칼날','적 전체 · 물리 · 🌪바람 (밀쳐냄)','5초간 적 환영 감소'],cheongu:['유성 화살비','적 전체 · 물리 · 🔥불','착탄 폭발 무속성 추가 피해'],
 chakyu:['돌진','맨 앞 적 1명 · 물리','1초 기절'],juyeom:['땅울림 강타','적 한 줄 · 물리 · 🪨대지','1.5초 기절'],gyu:['뇌전 돌진','적 한 줄 관통 · 물리 · ⚡번개','마지막 적 기절']};
const YS_ULTD2=['적 전체 도발 · 받는 피해 45%↓ · 반사, 끝날 때 적 전체 기절 (🪨)','아군 전체 실드 + 3초 해로운 효과 면역','아군 전체 2초 무적 + 도발 · 반사 (🪨)','아군 전체 대회복 + 5초 받는 피해 30%↓','아군 전체 지속 회복 + 공속 + 해로운 효과 해제',
 '아군 전체 회복 + 쓰러진 아군 1명 부활','한 줄 관통 요술 + 밀쳐냄 (❄️)','넓은 화염 장판 + 이로운 효과 해제 (🔥)','적 전체 요술 9연타 (🔥❄️)','적 전체 방어·영막·공격 감소 + 이로운 효과 해제 (🌑)','아군 전체 강화 + 6초간 모든 블록 3연결 위력',
 '적 전체 기절 + 아군 전투력 증가 (⚡)','처형 일격 · 체력 30% 이하 적은 2배 (🪨)','적 전체 피해 + 적 스킬 늦추기 (🌪)','유성 7개, 각 1초 기절 (🔥)','단일 5연타 + 흡혈','범위 3연타, 50% 확률로 한 번 더 (🪨)','적 전체 번개 요술 + 기절 (⚡)'];
/* ===================== 화면 ===================== */
const YGV={tab:'stage',ch:1,sel:0,ws:null,wsel:[]};
/* 요계원정대(튜토리얼 포함)는 마을 중심부 3단계부터 */
const YG_CENTER=3;function ygLocked(){return typeof centerLv==='function'&&centerLv()<YG_CENTER;}
function vYg(){if(!ygOpen())return krClosed('요계원정대');if(ygLocked())return '<section class="card krclosed"><h2 class="serif">요계원정대</h2><p>마을 중심부가 <b>'+YG_CENTER+'단계</b>가 되면 열려요. (지금 '+centerLv()+'단계)</p><p class="muted">중심부를 올리면 원정대 튜토리얼부터 시작돼요.</p></section>';ygLoad();const Y=ygAcc();
 if(YQ.on){setTimeout(()=>{YQ.dirty=1;},0);}
 if(!Y.tut&&!YQ.on)return ygTutView();
 if(YQ.on)return '<div class="ybwrap"><div class="ybtop"><b id="ybhud"></b><button class="btn sm" data-yg="quit">포기</button></div><div class="ybcvw"><canvas id="ybcv" width="'+YQ_W+'" height="'+YQ_H+'"></canvas><div id="ybres" class="ybres"></div></div><div id="ybbar" class="ybbar"></div>'+(YQ.tut?'<div id="ytut" class="ytut"></div>':'')+'<p class="muted ybtip">같은 요수 블록 3개를 이어 쓰면 피해가 크게 늘고 공격 범위가 넓어져요 (1개만 쓰면 약해요) · 보라색 블록은 폭주(필살기)</p></div>';
 const tabs=[['stage','원정'],['form','편성'],['ys','요수'],['wing','날개'],['shop','원정 상점']];
 return '<div class="pgtitle serif">요계원정대</div><div class="card yg"><div class="ygtop"><span>오늘 입장권 <b>'+ygTkLeft()+'</b>장</span><span>최고 기록 <b>'+Y.clr+'</b> / 108</span><span>요수 <b>'+ysCount()+'</b> / '+Y.cap+'</span></div>'
  +'<div class="ygtabs">'+tabs.map(([k,n])=>'<button class="btn sm'+(YGV.tab===k?' teal':'')+'" data-yg="tab" data-t="'+k+'">'+n+'</button>').join('')+'</div>'+({stage:ygStageV,form:ygFormV,ys:ygYsV,wing:ygWingV,shop:ygShopV}[YGV.tab]||ygStageV)()+'</div>';}
function ygStageV(){const Y=ygAcc(),c=YGV.ch;let h='<div class="ygch">'+YG_CH.map((n,i)=>'<button class="btn sm'+(c===i+1?' teal':'')+'" data-yg="ch" data-c="'+(i+1)+'"'+((i*12)>Y.clr?' disabled':'')+'>'+(i+1)+'장 '+n+'</button>').join('')+'</div><div class="ygst">';
 for(let i=1;i<=12;i++){const s=(c-1)*12+i,lock=s>Y.clr+1,cl=s<=Y.clr;h+='<button class="ygnode'+(lock?' lock':'')+(cl?' clr':'')+(ygBoss(s)?' boss':ygLong(s)?' long':'')+(YGV.sel===s?' on':'')+'" data-yg="sel" data-s="'+s+'"'+(lock?' disabled':'')+'><b>'+s+'</b><small>'+esc(YG_MON[s-1])+'</small><small class="ygrp">⚔'+fmt(ygRecPow(s))+'</small></button>';}
 h+='</div>';const s=YGV.sel;if(s){const W=ygWaves(s),c2=ygCh(s),dr=ygLong(s)||ygBoss(s);
  h+='<div class="ygsel"><b>'+s+'스테이지 · '+esc(YG_MON[s-1])+(ygBoss(s)?' (장 보스)':'')+'</b>'+ygPowTag(s)+(t=>{const k=Object.keys(t);return k.length?'<p class="ygtr">등장 특성 '+k.map(c=>'<span title="'+esc(YG_TRN[c][2])+'">'+YG_TRN[c][1]+YG_TRN[c][0]+(t[c]>1?'×'+t[c]:'')+'</span>').join(' ')+'</p><p class="muted" style="font-size:12px">'+k.map(c=>YG_TRN[c][0]+': '+YG_TRN[c][2]).join(' · ')+'</p>':'';})(ygStageTraits(s))+(YG_WEAK[ygCh(s)]?'<p>약점 원소 <b style="color:'+YG_ELC[YG_WEAK[ygCh(s)]]+'">'+YG_ELN[YG_WEAK[ygCh(s)]]+'</b> (1.3배 피해)</p>':'')+'<p>'+W+'웨이브 (체력 이어짐) · 적 '+ygWave(s,W-1).length+'마리 · 몬스터 체력 약 '+fmt(ygMonBase(s)[0])+'</p><p class="muted">'+(s>Y.clr?'첫 클리어: 환수코인 '+Math.round(20+s*2*(ygBoss(s)?3:1)):'반복 클리어: '+['요혼석','화형단','천년요단'][c2<=3?0:c2<=6?1:2]+' '+(ygBoss(s)?3:ygLong(s)?2:1)+'개')+(dr?' · 보물상자 날개 '+(ygBoss(s)?'60%':'25%')+(ygBoss(s)&&s>Y.clr?' (첫 클리어 확정)':''):'')+'</p><button class="btn teal" data-yg="go" data-s="'+s+'"'+(ygTkLeft()?'':' disabled')+'>출전 (입장권 1장)</button></div>';}
 return h;}
function ygFormV(){const Y=ygAcc(),L=ysPets().filter(p=>FORMS[p.no].st>=3),used=Object.values(Y.form).filter(b=>L.some(p=>p.born===b)).length;
 let h='<p class="muted">칸을 고른 뒤 아래에서 요수를 누르면 배치돼요. 왼쪽이 뒷줄, 오른쪽이 앞줄이에요. 파티 '+used+' / '+Y.ps+' · 팀 전투력 <b>'+fmt(ygTeamPow())+'</b></p><div class="ygform">';
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){const cell=r*3+c,b=Y.form[cell],p=b&&L.find(q=>q.born===b);h+='<button class="ygcell'+(YGV.cell===cell?' on':'')+'" data-yg="cell" data-c="'+cell+'">'+(p?'<img class="px" src="'+img(p.no)+'" alt=""><small style="color:'+YS_RC[ysInfo(p.no).r]+'">'+esc(NAMES[p.no])+'</small>':'<small>'+['뒷줄','중간','앞줄'][c]+'</small>')+'</button>';}
 h+='</div><div class="yglist">'+(L.length?L.map(p=>{const inf=ysInfo(p.no),s=ysStats(p);return '<button class="ygp" data-yg="place" data-b="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><span><b>'+esc(NAMES[p.no])+'</b> <i style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+'</i>'+(inf.sp!=null?' · '+YS_TIERN[inf.t]:'')+'<small>'+FORMS[p.no].st+'단계 Lv '+p.lv+' · 전투력 '+fmt(ysPow(s))+'</small></span></button>';}).join(''):'<p class="muted">3단계 이상 요수가 없어요. 요수알은 원정 상점에서 얻을 수 있어요.</p>')+'</div>'
  +(YGV.cell!=null&&Y.form[YGV.cell]?'<button class="btn sm red" data-yg="unplace">이 칸 비우기</button>':'');return h;}
function ygYsV(){const L=ysPets();if(!L.length)return '<p class="muted">아직 요수가 없어요. 원정 상점에서 요수알을 얻고 성장 화면에서 부화시켜 주세요.</p>';
 return '<div class="yglist">'+L.map(p=>{const inf=ysInfo(p.no),s=ysStats(p),w=ygAcc().ywear[p.born]?ywOf(ygAcc().ywear[p.born]):null,sk=ysSkill(p.no),st=FORMS[p.no].st,nx=YS_MAT[st<6?6:st<9?9:12];
  return '<div class="ygp big"><img class="px" src="'+img(p.no)+'" alt=""><div><b>'+esc(NAMES[p.no])+'</b> '+(inf.r>=0?'<i style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+'</i>':'<i class="muted">역할 미정 (3단계에서 오행으로 결정)</i>')+(inf.sp!=null?' · '+YS_TIERN[inf.t]:'')
   +'<small>'+st+'단계 Lv '+p.lv+' · 전투력 '+fmt(ysPow(s))+'</small>'+(inf.r>=0?'<small style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+': '+YS_RADV[inf.r]+'</small>':'')+'<small>'+['hp','atk','df','mag','res','heal'].map(k=>YST[k]+' '+fmt(s[k])).join(' · ')+' · 급소 '+s.crit+'% · 환영 '+s.eva+'%</small>'
   +(YS_SKT[(YS_ID[p.no]||'').replace(/_\d+$/,'')]?(t=>'<small>스킬 <b>'+t[0]+'</b>: '+t[1]+' · <i style="color:#a0702a">3연결: '+t[2]+'</i></small>')(YS_SKT[(YS_ID[p.no]||'').replace(/_\d+$/,'')]):'')+(inf.sp!=null?'<small>폭주 <b>'+YS_ULT[inf.sp]+'</b>: '+YS_ULTD2[inf.sp]+'</small>':st>=3?'<small class="muted">6단계부터 폭주(필살기)가 생겨요</small>':'')
   +'<small>날개: '+(w?'<b class="c'+w.g+'">'+YW_GN[w.g]+' '+YW_NM[w.r]+' +'+w.p+'</b>':'없음')+'</small>'+(st<12&&nx?'<small class="muted">다음 진화 재료: '+ITEMS[nx[0]].n+' '+nx[1]+'개 (보유 '+(acc.inv[nx[0]]||0)+')</small>':'')+'</div></div>';}).join('')+'</div><p class="muted">블록 연결: 1개는 위력 60% · 2개는 160%·범위 넓어짐 · 3개는 400%·최대 범위 + 3연결 효과 · 레벨업·수련·심부름·진화는 기존 성장 화면에서 해요.</p>';}
function ygWingV(){const Y=ygAcc(),L=Y.w.slice().sort((a,b)=>b.g-a.g||b.p-a.p),wearBy={};Object.entries(Y.ywear).forEach(([b,u])=>wearBy[u]=+b);
 const sel=YGV.ws&&ywOf(YGV.ws);let h='<p class="muted">날개를 누르면 자세히 볼 수 있어요. 강화·합성 비용과 확률은 기존 장비와 같아요. 같은 날개·같은 등급 최대 강화 2개를 합성하면 다음 등급이 되고 부 옵션이 1줄 늘어요.</p>';
 if(sel){const mp=MAXP[sel.g],pets=ysPets().filter(p=>FORMS[p.no].st>=3),wb=wearBy[sel.u],wp=wb&&ysPets().find(p=>p.born===wb);
  h+='<div class="ywsel g'+sel.g+'"><b class="c'+sel.g+'">'+YW_GN[sel.g]+' '+YW_NM[sel.r]+' +'+sel.p+' / '+mp+'</b><small>'+YS_RN[sel.r]+'용 · '+ywLines(sel).map(([k,v,m])=>(m?'【주】':'【부】')+YST[k]+' '+v+(YST_P[k]?'%':'')).join(' · ')+'</small>'
   +'<div class="ybbtns">'+(sel.p<mp?'<button class="btn teal sm" data-yg="wenh">강화 ('+ECOST[sel.g]+'환수코인 · '+Math.round(RATE[sel.p+1]*100)+'%)</button>':sel.g<6?'<button class="btn sm" data-yg="wsyn">합성할 짝 고르기</button>':'<span class="muted">최고 등급이에요</span>')
   +(wp?'<button class="btn sm red" data-yg="wun">해제 ('+esc(NAMES[wp.no])+')</button>':pets.length?'<select id="ywto">'+pets.map(p=>'<option value="'+p.born+'">'+esc(NAMES[p.no])+' Lv'+p.lv+'</option>').join('')+'</select><button class="btn sm" data-yg="weq">장착</button>':'')+'</div></div>';
  if(YGV.syn){const M=L.filter(w=>w.u!==sel.u&&w.r===sel.r&&w.g===sel.g&&w.p===MAXP[w.g]),sy=SYN[sel.g];h+='<div class="ywsyn"><b>합성 짝 (같은 날개·같은 등급·최대 강화)</b>'+(sy&&sy.x?'<label class="muted" style="display:block"><input type="checkbox" id="ywprot"> 파괴방지비서 사용 (보유 '+(acc.inv.sec_protect||0)+')</label>':'')+(sel.p<mp?'<p class="muted">먼저 이 날개를 최대 강화해 주세요.</p>':M.length?M.map(w=>'<button class="btn sm" data-yg="wsyn2" data-u="'+w.u+'">'+YW_GN[w.g]+' '+YW_NM[w.r]+' #'+w.u+'</button>').join(''):'<p class="muted">짝이 없어요.</p>')+'</div>';}}
 h+='<div class="ywl">'+(L.length?L.map(w=>'<button class="ywi g'+w.g+(YGV.ws===w.u?' on':'')+'" data-yg="wsel" data-u="'+w.u+'"><span class="ywic" style="--rc:'+YS_RC[w.r]+'">'+YW_NM[w.r][0]+'</span><b class="c'+w.g+'">'+YW_GN[w.g]+' '+YW_NM[w.r]+'</b><small>+'+w.p+(wearBy[w.u]?' · 장착 중':'')+'</small></button>').join(''):'<p class="muted">아직 날개가 없어요. 3·6·9·12번 스테이지의 보물상자에서 얻어요.</p>')+'</div>';return h;}
function ygShopV(){const Y=ygAcc(),eg=YG_EGG_WEEK-Y.eg.n,cp=Y.cap<YG_CAPMAX?500*(Y.cap-2):0,pp=YG_PS_PRICE[Y.ps+1];
 return '<div class="ygshop"><div class="ygsi"><img class="px" src="yg/ys/egg.png" alt=""><div><b>요수알</b><small>주간 '+eg+' / '+YG_EGG_WEEK+'회 남음 · 요수 보유 한도 '+Y.cap+'마리</small></div><button class="btn teal sm" data-yg="egg"'+(eg>0?'':' disabled')+'>'+YG_EGG_PRICE+'환수코인</button></div>'
  +'<div class="ygsi"><span class="ygbig">＋</span><div><b>요수 보유 한도 +1</b><small>지금 '+Y.cap+' / 최대 '+YG_CAPMAX+'</small></div>'+(cp?'<button class="btn sm" data-yg="cap">'+fmt(cp)+'환수코인</button>':'<span class="muted">최대</span>')+'</div>'
  +'<div class="ygsi"><span class="ygbig">⚔</span><div><b>파티 칸 +1</b><small>지금 '+Y.ps+'마리 / 최대 5</small></div>'+(pp?'<button class="btn sm" data-yg="ps">'+fmt(pp)+'환수코인</button>':'<span class="muted">최대</span>')+'</div></div>';}
/* 블록은 자주 다시 그려져서 click이 빠질 수 있어요 → 누르는 순간(pointerdown)에 바로 처리 */
document.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-yqt]');if(!t)return;e.preventDefault();e.stopPropagation();yqTap(+t.dataset.yqt);},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-yqt]');if(!t)return;e.stopPropagation();if(e.detail===0)yqTap(+t.dataset.yqt);},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-yg]');if(!t||t.disabled)return;e.stopPropagation();const a=t.dataset.yg,Y=ygAcc();SFX.play('tap');
 if(a==='tab'){YGV.tab=t.dataset.t;YGV.syn=0;return render();}
 if(a==='ch'){YGV.ch=+t.dataset.c;YGV.sel=0;return render();}
 if(a==='sel'){YGV.sel=+t.dataset.s;return render();}
 if(a==='go'){YQ.on=0;return yqStart(+t.dataset.s);}
 if(a==='quit')return confirmBox('원정 포기','이번 원정을 포기할까요? 입장권은 돌아오지 않아요.',()=>{YQ.end=1;YQ.on=0;render();});
 if(a==='exit'){YQ.on=0;YGV.sel=YQ.stage<108&&YQ.result&&YQ.result.win?YQ.stage+1:YQ.stage;YGV.ch=ygCh(YGV.sel);return render();}
 if(a==='cell'){YGV.cell=+t.dataset.c;return render();}
 if(a==='unplace'){delete Y.form[YGV.cell];return commit();}
 if(a==='place'){if(YGV.cell==null)return toast('먼저 배치할 칸을 골라 주세요.');const b=+t.dataset.b;Object.keys(Y.form).forEach(k=>{if(Y.form[k]===b)delete Y.form[k];});
  const L=ysPets(),n=Object.entries(Y.form).filter(([k,v])=>+k!==YGV.cell&&L.some(p=>p.born===v)).length;if(n>=Y.ps)return toast('파티는 '+Y.ps+'마리까지예요. (원정 상점에서 칸을 늘릴 수 있어요)');Y.form[YGV.cell]=b;return commit();}
 if(a==='egg'){if(Y.eg.n>=YG_EGG_WEEK)return toast('이번 주 요수알을 다 샀어요.');if(ysCount()>=Y.cap)return toast('요수 보유 한도가 가득 찼어요.');if(acc.coins<YG_EGG_PRICE)return toast('환수코인이 부족해요.');
  acc.coins-=YG_EGG_PRICE;Y.eg.n++;acc.inv.egg_ys=(acc.inv.egg_ys||0)+1;toast('요수알을 얻었어요! 성장 화면 빈 칸에서 부화시켜 주세요.');return commit();}
 if(a==='cap'){const pr=500*(Y.cap-2);if(Y.cap>=YG_CAPMAX)return;if(acc.coins<pr)return toast('환수코인이 부족해요.');return confirmBox('요수 보유 한도','요수 보유 한도를 '+(Y.cap+1)+'마리로 늘릴까요? ('+fmt(pr)+'환수코인)',()=>{if(acc.coins<pr)return;acc.coins-=pr;Y.cap++;commit();});}
 if(a==='ps'){const pr=YG_PS_PRICE[Y.ps+1];if(!pr)return;if(acc.coins<pr)return toast('환수코인이 부족해요.');return confirmBox('파티 칸','파티 칸을 '+(Y.ps+1)+'칸으로 늘릴까요? ('+fmt(pr)+'환수코인)',()=>{if(acc.coins<pr)return;acc.coins-=pr;Y.ps++;commit();});}
 if(a==='wsel'){YGV.ws=+t.dataset.u;YGV.syn=0;return render();}
 const w=YGV.ws&&ywOf(YGV.ws);if(!w)return;
 if(a==='wenh'){if(w.p>=MAXP[w.g])return;const c=ECOST[w.g];if(acc.coins<c)return toast('환수코인이 부족해요.');acc.coins-=c;if(rnd()<RATE[w.p+1]){w.p++;SFX.play('up');toast('강화 성공! +'+w.p);}else{SFX.play('nope');toast('강화 실패…');}return commit();}
 if(a==='wsyn'){YGV.syn=1;return render();}
 if(a==='wsyn2'){const b=ywOf(+t.dataset.u);if(!b)return;const sy=SYN[w.g],fee=SFEE[w.g];if(acc.coins<fee)return toast('환수코인이 부족해요.');
  const pe=document.getElementById('ywprot'),prot=!!(sy.x&&pe&&pe.checked&&(acc.inv.sec_protect||0)>0);return confirmBox('날개 합성',YW_GN[w.g]+' '+YW_NM[w.r]+' 2개를 합성할까요? 성공 '+Math.round(sy.s*100)+'%'+(sy.d?' · 하락 '+Math.round(sy.d*100)+'%':'')+(sy.x?' · 파괴 '+Math.round(sy.x*100)+'%'+(prot?' (파괴방지비서 1개 사용)':''):'')+' · '+fee+'환수코인',()=>{
   if(acc.coins<fee)return;acc.coins-=fee;if(prot)acc.inv.sec_protect--;const r=rnd();
   if(r<sy.s){w.g++;w.p=0;ywFill(w);Y.w=Y.w.filter(x=>x.u!==b.u);Object.keys(Y.ywear).forEach(k=>{if(Y.ywear[k]===b.u)delete Y.ywear[k];});SFX.play('fanfare');toast(YW_GN[w.g]+' '+YW_NM[w.r]+' 합성 성공!');}
   else if(r<sy.s+sy.d){b.g--;b.p=0;b.s=b.s.slice(0,YW_SUB[b.g]);toast('합성 실패… 짝 날개가 '+YW_GN[b.g]+'(으)로 내려갔어요.');}
   else if(r<sy.s+sy.d+sy.x){if(prot)toast('파괴 방지! 파괴방지비서가 막았어요.');else{Y.w=Y.w.filter(x=>x.u!==b.u);Object.keys(Y.ywear).forEach(k=>{if(Y.ywear[k]===b.u)delete Y.ywear[k];});toast('합성 실패… 짝 날개가 부서졌어요.');}}
   else toast('합성 실패… 날개는 그대로예요.');YGV.syn=0;commit();});}
 if(a==='weq'){const sel=document.getElementById('ywto');if(!sel)return;Object.keys(Y.ywear).forEach(k=>{if(Y.ywear[k]===w.u)delete Y.ywear[k];});Y.ywear[sel.value]=w.u;toast('장착했어요.');return commit();}
 if(a==='wun'){Object.keys(Y.ywear).forEach(k=>{if(Y.ywear[k]===w.u)delete Y.ywear[k];});return commit();}},true);

/* ===================== 프롤로그 · 정화 시험 원정 (튜토리얼) =====================
   그림: yg/ui/guide_<표정>.webp (안내자 묘연 초상), yg/ui/prologue_1~5.webp (장면) · 없으면 대체 표시 */
const YG_GUIDE='묘연';
const YG_PRO=[
 ['prologue_1','어느 날, 선계 하늘에 보랏빛 연기가 스며들기 시작했어요. 영기가 흐려진 곳마다 환수들이 하나둘 기운을 잃고 쓰러졌지요.'],
 ['prologue_2','연기의 정체는 「탁기」. 그 근원은 요계 깊은 곳, 요왕성이었어요. 탁기가 번지자 저승의 귀문 봉인마저 흔들리기 시작했어요.'],
 ['prologue_3','환수들은 곧장 요계로 향하려 했지만… 아주 오래전 맺은 선계·요계의 맹약 때문에, 선계의 존재는 요계에 발을 들일 수 없었어요.'],
 ['prologue_4','그때, 요계 경계에서 탁기에 물들지 않은 작은 요수가 나타났어요. "요계의 일은 요수가 풀어야 하는 법이에요."'],
 ['prologue_5','요수를 길러 원정대를 꾸리고, 탁기의 근원을 정화하는 것. 그렇게 「요계원정대」의 여정이 시작돼요.']];
const YG_TUTS=[
 {k:'pro'},
 {k:'talk',f:'smile',t:'안녕하세요! 저는 요계의 길잡이 '+YG_GUIDE+'예요. 바로 요수를 맡기기 전에, 제가 아끼는 친구들을 잠깐 빌려 드릴게요. 정화 시험 원정, 시작해 볼까요?'},
 {k:'battle',n:1},
 {k:'talk',f:'happy',t:'잘했어요! 블록을 누르면 그 요수가 스킬을 써요. 이번엔 「연결」을 배워 볼게요.'},
 {k:'battle',n:2},
 {k:'talk',f:'think',t:'같은 요수 블록 3개를 한 번에 쓰면 위력은 4배, 범위도 넓어져요. 1개씩 쓰면 약하니까 꼭 기억해요!'},
 {k:'battle',n:3},
 {k:'talk',f:'happy',t:'완벽해요! 몬스터마다 특성이 달라서, 판마다 데려갈 요수를 바꾸는 게 원정의 핵심이에요. 스테이지 정보에서 등장 특성을 꼭 확인해요.'},
 {k:'talk',f:'smile',t:'이제 당신만의 요수를 키울 차례예요. 요수알을 드릴게요! 성장 화면 빈 칸에서 부화시키고, 3단계에서 오행 기운으로 역할을 정해 주세요.'},
 {k:'done'}];
function ygTutImg(k,cls,alt){const a=YGA.atlas&&YGA.atlas[k];return a?'<img class="'+cls+'" src="yg/ui/'+k+'.webp?'+IMG_V+'" alt="'+esc(alt||'')+'">':'';}
function ygTutView(){ygLoad();const Y=ygAcc();Y.tutStep=Y.tutStep||0;const st=YG_TUTS[Y.tutStep]||{k:'done'};
 if(st.k==='pro'){const i=Y.tutPro||0,[im,tx]=YG_PRO[i];
  return '<div class="pgtitle serif">요계원정대</div><div class="card yg ytpro">'+(ygTutImg(im,'ytscene','')||'<div class="ytscene ph ph'+i+'"></div>')+'<p class="ytstory">'+esc(tx)+'</p><div class="ybbtns"><button class="btn teal" data-yt="pro">'+(i<4?'다음':'안내자 만나기')+'</button>'+(i<4?'<button class="btn sm" data-yt="skip">건너뛰기</button>':'')+'</div><p class="muted" style="text-align:center">'+(i+1)+' / 5</p></div>';}
 if(st.k==='talk')return '<div class="pgtitle serif">요계원정대</div><div class="card yg">'+ygTutBubble(st.f,st.t,'<button class="btn teal" data-yt="next">다음</button>')+'</div>';
 if(st.k==='battle')return '<div class="pgtitle serif">요계원정대 · 정화 시험 원정 '+st.n+'/3</div><div class="card yg">'+ygTutBubble('smile','준비됐나요? 제가 옆에서 알려 드릴게요.','<button class="btn teal" data-yt="battle" data-n="'+st.n+'">시험 원정 시작</button>')+'</div>';
 return '';}
function ygTutBubble(face,text,btns){return '<div class="ytb">'+(ygTutImg('guide_'+(face||'smile'),'ytface',YG_GUIDE)||'<div class="ytface ph">🐈‍⬛</div>')+'<div class="ytbx"><b>'+YG_GUIDE+'</b><p>'+esc(text)+'</p>'+(btns?'<div class="ybbtns" style="justify-content:flex-start">'+btns+'</div>':'')+'</div></div>';}
function ygTutSay(face,text,hold){YQ.tutHold=!!hold;YQ.paused=!!hold;const el=document.getElementById('ytut');if(!el)return;el.innerHTML=ygTutBubble(face,text,hold?'<button class="btn teal sm" data-yt="ok">알겠어요</button>':'');el.style.display=text?'block':'none';}
/* 빌려주는 요수: 맥(수호) · 옥토(비호) · 문요어(비술) · 착유(맹격) — 6단계 Lv20 */
function ygTutBattle(n){const L=[[908,5],[917,2],[926,0],[953,8]].slice(0,n===1?3:4),units=L.map(([no,cell],i)=>{const p={no,lv:20,born:-1-i},s=ysStats(p),inf=ysInfo(no);
  return yqUnit(0,{p:null,no,nm:NAMES[no],r:inf.r,sp:inf.sp,tier:inf.t,cell,hpM:s.hp,hp:s.hp,s,sk:ysSkill(no),ult:inf.sp!=null,um:1});});
 Object.assign(YQ,{tut:n,tutHold:0,tutGlow:null,tutStage:0,all3:0,later:[],chaining:0,on:1,stage:1,wave:0,W:1,allies:units,enemies:[],blocks:[],bt:0,t:0,txt:[],fx:[],end:0,wt:0,paused:0,last:performance.now(),result:null});
 yqWave();render();requestAnimationFrame(yqLoop);setTimeout(()=>ygTutScript(),60);}
function ygTutWave(){const n=YQ.tut,mk=(mi,cell,hp,tr)=>yqUnit(1,{nm:YG_MON[mi-1],mi,cell,hpM:hp,hp,s:{atk:40,mag:40,df:30,res:30,crit:0,eva:0,spd:0,heal:0,rage:0,pur:0},mk:'s',scd:99,ucd:99,tr:tr||[],pcd:99});
 if(n===1)YQ.enemies=[mk(1,4,900),mk(1,1,900)];
 else if(n===2)YQ.enemies=[mk(5,5,2600),mk(6,2,2600),mk(8,8,2600)];
 else{YQ.enemies=[mk(41,4,3500,['arm']),mk(39,1,3500,['war'])];YQ.enemies[0].s.df=900;YQ.enemies[1].s.res=900;}
 YQ.enemies.forEach(e=>{e.cd=2.5;});}
function ygTutScript(){const n=YQ.tut;
 if(n===1){YQ.blocks=[{u:0},{u:2},{u:1}];YQ.tutGlow=()=>true;YQ.dirty=1;ygTutSay('smile','아래에 나온 블록이 요수의 스킬이에요. 아무 블록이나 눌러 볼까요?',0);YQ.tutWait='tap';}
 if(n===2){YQ.blocks=[{u:2},{u:2},{u:2},{u:0}];YQ.tutGlow=(b,u,c)=>c>=3;YQ.dirty=1;ygTutSay('think','문요어 블록 3개가 붙어 있죠? 한 번 누르면 3개가 한꺼번에 나가요. 빛나는 블록을 눌러 보세요!',1);YQ.tutWait='chain';}
 if(n===3){YQ.blocks=[{u:2},{u:2},{u:2},{u:3},{u:3},{u:3}];YQ.tutGlow=(b,u,c)=>c>=3;YQ.dirty=1;ygTutSay('think','🛡철갑 몬스터는 물리에 강하고, 🔮영막 몬스터는 요술에 강해요. 철갑엔 문요어(요술), 영막엔 착유(물리)! 3연결로 써 보세요.',1);YQ.tutWait='ult';}}
const _yqTap=yqTap;yqTap=function(i){const b=YQ.blocks[i],len=b?(b.ult?1:yqGroup(i).length):0;_yqTap(i);if(!YQ.tut)return;
 if(YQ.tutWait==='tap'){YQ.tutWait=null;YQ.tutGlow=null;ygTutSay('happy','좋아요! 블록은 계속 새로 나와요. 남은 적도 정화해 볼까요?',0);setTimeout(()=>ygTutSay('',''),2500);}
 else if(YQ.tutWait==='chain'&&len>=3){YQ.tutWait=null;YQ.tutGlow=null;ygTutSay('happy','봤죠? 3연결은 범위가 넓어져서 여러 적이 한꺼번에 맞아요!',0);setTimeout(()=>ygTutSay('',''),2500);}
 else if(YQ.tutWait==='ult'&&len>=3&&!YQ.tutUlt){YQ.tutUlt=1;const u=YQ.allies[2];u.rage=100;setTimeout(()=>{YQ.tutGlow=b=>b.ult;YQ.dirty=1;ygTutSay('happy','스킬을 쓰면 폭주 게이지가 차요. 보라색 블록이 바로 폭주(필살기)예요! 눌러서 마무리해요!',1);YQ.tutWait='ultTap';},400);}
 else if(YQ.tutWait==='ultTap'&&b&&b.ult){YQ.tutWait=null;YQ.tutGlow=null;ygTutSay('','');}};
function ygTutAfter(win){const Y=ygAcc();YQ.on=0;YQ.tut=0;YQ.tutUlt=0;Y.tutStep++;commit();render();}
function ygTutFinish(){const Y=ygAcc();Y.tut=1;acc.inv.egg_ys=(acc.inv.egg_ys||0)+1;acc.inv.yg_tk=(acc.inv.yg_tk||0)+3;SFX.play('fanfare');toast('요수알 1개와 원정 통행패 3장을 받았어요!');commit();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-yt]');if(!t)return;e.stopPropagation();const a=t.dataset.yt,Y=ygAcc();SFX.play('tap');
 if(a==='pro'){Y.tutPro=(Y.tutPro||0)+1;if(Y.tutPro>=5){Y.tutPro=0;Y.tutStep=1;}return commit();}
 if(a==='skip'){Y.tutPro=0;Y.tutStep=1;return commit();}
 if(a==='next'){Y.tutStep++;if((YG_TUTS[Y.tutStep]||{}).k==='done')ygTutFinish();return commit();}
 if(a==='battle')return ygTutBattle(+t.dataset.n);
 if(a==='ok'){ygTutSay('','');YQ.tutHold=0;YQ.paused=0;return;}},true);
/* ---- 운영자 ---- */
function aYgCfg(){return '<div class="card adm"><h2>요계원정대</h2>'+admOpenRow('yg',ygCfg().open)+'<p class="muted">12/09(수) 오전 6:00에 자동으로 열려요 (그 전에 열기 버튼을 누르면 바로 개방 + 탁기 잠식 이벤트 종료) · 입장권은 매일 '+YG_DAY_TK+'장 자동 충전 · 추가 입장권은 우편 아이템 「원정 통행패」로 보내 주세요 · 요수알은 주간 '+YG_EGG_WEEK+'회 '+YG_EGG_PRICE+'환수코인 (임시)</p><p class="muted">탁기 잠식: 가장 오래된 환수가 7일 안인 유저는 자동으로 화면 탁기가 안 생겨요. 그 밖의 유저를 새내기로 지정하려면 우편으로 아이템 「새내기 부적」(tk_new)을 1개 보내 주세요.</p></div>';}
/* ---- 요수 도감 (스페셜 · y-00 번호) : 얻기만 하면 불이 들어와요 ---- */
function ysDexV(){const L=Object.keys(YS_ID).map(Number).sort((a,b)=>a-b),own=L.filter(i=>acc.dex[i]).length;
 return '<p class="muted pgdesc" style="margin:4px 0 8px">요계 출신 요수 도감이에요. 얻기만 하면 불이 들어와요 · '+own+' / '+L.length+'</p><div class="dex dexnum">'+L.map(i=>{const d=acc.dex[i],no=dexNo(i),inf=ysInfo(i);
  if(!d)return '<div class="dc no" data-tip="?'+i+'"><span class="dno">'+no+'</span><b class="q">?</b><span class="n">???</span></div>';
  return '<div class="dc lit" data-tip="'+i+'"><span class="dno">'+no+'</span><img class="px" src="'+img(i)+'" alt=""><span class="n" title="'+esc(inf.r>=0?YS_RN[inf.r]+(inf.sp!=null?' · '+YS_TIERN[inf.t]:''):'')+'">'+esc(NAMES[i])+'</span>'+'</div>';}).join('')+'</div>';}
