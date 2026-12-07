/* ================= 선계 풍류각 · 핵심 계산 (v296) =================
   - 화투 20장: id = (월-1)*2 + (a면 0, b면 1) · a/b 종류는 그림 프롬프트 표 그대로
   - 족보: 38광땡 > 광땡(18 > 13) > 땡(장땡~삥땡) > 알리 > 독사 > 구삥 > 장삥 > 장사 > 세륙 > 끗(갑오~망통)
   - 특수패: 땡잡이(3월 광+7월 열끗) 1~9땡을 이김(장땡 제외) · 암행어사(4월 열끗+7월 열끗) 13·18광땡을 이김 · 구사(4·9) 가장 높은 패가 알리 이하면 다시
   - 섞기: SRA 교환 암호 (BigInt · crypto.getRandomValues) · 카드는 이차잉여로 바꿔서 숨겨요
   - 환수 경주: 결과 = (출발 서버시각 ms + 방 번호) % 5 · 보안 규칙에서도 같은 계산으로 확인해요 */
const PR_KIND=['광','띠','열끗','띠','광','띠','열끗','띠','열끗','띠','열끗','띠','열끗','띠','광','열끗','열끗','띠','열끗','띠'];
const prMon=id=>Math.floor(id/2)+1,prAB=id=>id%2?'b':'a';
const prCardImg=(id,mini)=>(mini?'pr_m':'pr_h')+String(prMon(id)).padStart(2,'0')+prAB(id);
const PR_SP={'1,2':['알리',700],'1,4':['독사',690],'1,9':['구삥',680],'1,10':['장삥',670],'4,10':['장사',660],'4,6':['세륙',650]};
const PR_KKN=['망통','1끗','2끗','3끗','4끗','5끗','6끗','7끗','8끗','갑오'];
/* 패 평가: {v:순위값, n:이름, r:도장(gd·dd·sp·kk·x), sp:특수} */
function prHand(c1,c2){const a=Math.min(c1,c2),b=Math.max(c1,c2),m1=prMon(a),m2=prMon(b);
 if(a===4&&b===14)return{v:1000,n:'38광땡',r:'gd'};
 if(a===0&&b===14)return{v:920,n:'18광땡',r:'gd'};if(a===0&&b===4)return{v:910,n:'13광땡',r:'gd'};
 if(a===4&&b===12)return{v:600,n:'땡잡이',r:'x',sp:'ttj'};
 if(a===6&&b===12)return{v:601,n:'암행어사',r:'x',sp:'amh'};
 if(m1===m2)return{v:800+m1,n:(m1===10?'장땡':m1===1?'삥땡':m1+'땡'),r:'dd'};
 const k=PR_SP[m1+','+m2];if(k)return{v:k[1],n:k[0],r:'sp'};
 if(m1===4&&m2===9)return{v:603,n:'구사',r:'x',sp:'gusa'};
 const kk=(m1+m2)%10;return{v:600+kk,n:PR_KKN[kk],r:'kk'};}
/* 승자 판정: hands {uid:[c1,c2]} (다이 안 한 사람만) → {win:[uid…], redo:bool, best:{uid:hand}} */
function prJudge(hands){const U=Object.keys(hands),H={};U.forEach(u=>{H[u]=prHand(hands[u][0],hands[u][1]);});
 let top=Math.max(...U.map(u=>H[u].v));const bestU=U.filter(u=>H[u].v===top);
 /* 땡잡이: 가장 높은 패가 1~9땡이면 이겨요 (장땡·광땡은 못 이겨요) */
 const ttj=U.find(u=>H[u].sp==='ttj');if(ttj&&top>=801&&top<=809)return{win:[ttj],redo:false,best:H,why:'땡잡이'};
 /* 암행어사: 가장 높은 패가 13·18광땡이면 이겨요 (38광땡은 못 이겨요) */
 const amh=U.find(u=>H[u].sp==='amh');if(amh&&(top===910||top===920))return{win:[amh],redo:false,best:H,why:'암행어사'};
 /* 구사: 구사를 든 사람 말고 가장 높은 패가 알리 이하면 다시 */
 const gs=U.find(u=>H[u].sp==='gusa');if(gs){const others=U.filter(u=>u!==gs).map(u=>H[u].v);if(!others.length||Math.max(...others)<=700)return{win:[],redo:true,best:H,why:'구사'};}
 return{win:bestU,redo:false,best:H,why:''};}
/* ----- SRA 교환 암호 ----- */
/* 1024비트 안전 소수 (RFC 2409 Oakley Group 2) · p-1 = 2q */
const PR_P=BigInt('0x'+'FFFFFFFFFFFFFFFFC90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74020BBEA63B139B22514A08798E3404DDEF9519B3CD3A431B302B0A6DF25F14374FE1356D6D51C245E485B576625E7EC6F44C42E9A637ED6B0BFF5CB6F406B7EDEE386BFB5A899FA5AE9F24117C4B1FE649286651ECE65381FFFFFFFFFFFFFFFF'),PR_P1=PR_P-1n,PR_Q=PR_P1/2n;
function prPow(b,e,m){let r=1n;b%=m;while(e>0n){if(e&1n)r=r*b%m;e>>=1n;b=b*b%m;}return r;}
function prRandBig(bytes){const a=new Uint8Array(bytes);crypto.getRandomValues(a);let h='0x';a.forEach(x=>{h+=x.toString(16).padStart(2,'0');});return BigInt(h);}
function prEgcd(a,b){let [x0,x1,y0,y1]=[1n,0n,0n,1n];while(b){const q=a/b;[a,b]=[b,a%b];[x0,x1]=[x1,x0-q*x1];[y0,y1]=[y1,y0-q*y1];}return[a,x0,y0];}
function prInv(a,m){const [g,x]=prEgcd(((a%m)+m)%m,m);if(g!==1n)return null;return((x%m)+m)%m;}
/* 열쇠: e는 홀수이고 q의 배수가 아니면 p-1과 서로소 */
function prKey(){for(;;){let e=prRandBig(64)|1n;if(e%PR_Q===0n||e<3n)continue;const d=prInv(e,PR_P1);if(d)return{e:e.toString(16),d:d.toString(16)};}}
const prBig=h=>BigInt('0x'+h),prHex=b=>b.toString(16);
/* 카드 → 이차잉여: (id+2)^2 mod p */
const prEnc0=id=>prHex(prPow(BigInt(id+2),2n,PR_P));
const PR_PLAIN=Array.from({length:20},(_,i)=>prEnc0(i));
function prLock(list,eHex){const e=prBig(eHex);return list.map(h=>prHex(prPow(prBig(h),e,PR_P)));}
function prUnlock(list,dHex){const d=prBig(dHex);return list.map(h=>prHex(prPow(prBig(h),d,PR_P)));}
function prShuffle(list){const a=list.slice();for(let i=a.length-1;i>0;i--){const r=new Uint32Array(1);crypto.getRandomValues(r);const j=r[0]%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const prCardOf=h=>PR_PLAIN.indexOf(h);
/* 검증: 모든 열쇠로 마지막 덱을 풀면 20장이 모두 다른 카드여야 해요 + 단계마다 앞 덱을 잠근 것과 같은 묶음 */
function prVerify(stages,keys){try{for(const u in keys){const e=prBig(keys[u].e),d=prBig(keys[u].d);if(e*d%PR_P1!==1n)return '열쇠가 맞지 않아요: '+u;}
  for(let i=1;i<stages.length;i++){const u=stages[i].u,lk=prLock(stages[i-1].deck,keys[u].e).slice().sort().join(),cur=stages[i].deck.slice().sort().join();if(lk!==cur)return '섞기 '+i+'단계가 맞지 않아요';}
  let D=stages[stages.length-1].deck;Object.keys(keys).forEach(u=>{D=prUnlock(D,keys[u].d);});const ids=D.map(prCardOf);if(ids.some(x=>x<0)||new Set(ids).size!==20)return '카드 묶음이 맞지 않아요';return null;}catch(e){return '검증 오류';}}
/* ----- 환수 경주 ----- */
const PR_RACE={max:10,horses:5,close:120000,run:20000,min:10,maxBet:1000};
const prTs=v=>v==null?null:typeof v==='number'?v:v.toMillis?v.toMillis():v.seconds!=null?v.seconds*1000+Math.floor((v.nanoseconds||0)/1e6):+v;
function prRaceWin(go,ridn){return (prTs(go)+ridn)%5;}
/* 배당: 전체 판돈을 1등을 맞힌 사람이 건 비율대로 (소수점 아래는 버려요) · 아무도 못 맞히면 돌려받기 */
function prRacePay(B,pot,win){const W=B.filter(x=>x.h===win),ws=W.reduce((a,x)=>a+x.a,0),R={};if(!ws){B.forEach(x=>{R[x.u]=x.a;});return{pay:R,refund:1};}W.forEach(x=>{R[x.u]=Math.floor(pot*x.a/ws);});return{pay:R,refund:0};}
/* 한 사람만 들어오거나 모두 같은 환수에 걸면 판 취소 */
function prRaceCancel(B){return B.length<2||new Set(B.map(x=>x.h)).size<2;}
/* 경주 연출: 시드로 각 환수의 구간 속도를 정하고, 1등이 맨 먼저 들어오게 맞춰요 (확률은 모두 20%) */
function prRaceTrack(go,ridn,win){let s=((prTs(go)>>>0)^(ridn>>>0)^0x9e3779b9)>>>0;const R=()=>{s=(Math.imul(s^(s>>>15),2246822507)+12345)>>>0;return s/4294967296;};
 const K=PR_RACE.run/20000,T=[0,1,2,3,4].map(h=>{const fin=(h===win?17+R()*1.2:18.6+R()*1.3)*K;const k=[0,1,2,3,4,5].map(()=>.6+R()*.8);const tot=k.reduce((a,c)=>a+c,0);return{fin,seg:k.map(x=>x/tot)};});
 return T;}
function prRacePos(T,h,t){const H=T[h];if(t>=H.fin)return 1;const f=t/H.fin,n=H.seg.length;let acc=0;for(let i=0;i<n;i++){const s=1/n;if(f<=(i+1)*s){return acc+H.seg[i]*((f-i*s)/s);}acc+=H.seg[i];}return 1;}
if(/[?&](test|mock)/.test(location.search))window.__PRC={prHand,prJudge,prKey,prLock,prUnlock,prShuffle,prVerify,prCardOf,PR_PLAIN,prRaceWin,prRacePay,prRaceCancel,prRaceTrack,prRacePos,prPow,PR_P,prEnc0};
