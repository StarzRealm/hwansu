/* ================= 상태 ================= */
let db=null, acc=null, cfg={expMult:1}, view='village', sel=0, selSpot=null, toastT=null, busy=false;
const S={forgeSel:[],adminSlot:0,adminAccs:null,eggs:null,logs:null,newPw:null,codeGen:''};
const now=()=>Date.now()+((acc&&acc.offset)||0);
const dayKey=t=>new Date(t+9*H-6*H).toISOString().slice(0,10);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('ko-KR');
const img=no=>isYs(no)?'yg/ys/'+YS_ID[no]+'.png?'+IMG_V:isGuest(no)?'h/'+gidOf(no)+'.gif?'+IMG_V:isDk(no)?'h/'+no+'.png?'+IMG_V:isTr(no)?'h/'+dexNo(no)+'.gif?'+IMG_V:(isZd(no)||isSj(no)||isTal(no))?'h/'+no+'.gif?'+IMG_V:'h/'+String(no).padStart(2,'0')+'.gif';
const isAdmin=()=>acc&&(acc.role==='main'||acc.role==='sub');
const isMain=()=>acc&&acc.role==='main';
function toast(m){if(typeof SFX!=='undefined'&&/(없어요|부족|아니에요|이미 |할 수 없|다 했|다 썼|수련 중이|자는 중|아직|불러요|못했|아프지|없는|더 살 수|형식이)/.test(m))SFX.nopeMaybe();const l=document.createElement('div');l.className='toast';l.textContent=m;document.body.appendChild(l);setTimeout(()=>l.remove(),2600);}
function fmtDur(ms){ms=Math.max(0,ms);const h=Math.floor(ms/H),m=Math.floor(ms%H/MIN),s=Math.floor(ms%MIN/1000);return h+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('hwansu:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}catch(e){let h=0;for(const c of 'hwansu:'+s)h=(h*31+c.charCodeAt(0))|0;return 'x'+h;}}
const rnd=()=>Math.random();

/* ================= 저장 ================= */
let saveChain=Promise.resolve();
// 한 계정은 한 기기에서만 저장: 다른 기기가 접속하면 이 기기는 저장을 멈추고 [이 기기에서 계속하기]를 보여줘요
const SESS=Math.random().toString(36).slice(2,10)+Date.now().toString(36);
/* 저장: 화면이 오래 잠들어 있다 깨어난 뒤(폰 백그라운드 등)에는 서버 기록을 먼저 확인해서,
   다른 기기 기록이 더 새로우면 덮어쓰지 않고 서버 기록을 불러온다 (옛 기록으로 되돌아가는 '초기화' 방지) */
let lastSaveOK=Date.now();S.needCheck=false;
/* Firestore 안전장치: 배열 안의 배열은 저장이 안 돼서 {0:..,1:..} 객체로 바꿔 저장 */
function noNest(v,inArr){if(Array.isArray(v)){const a=v.map(x=>noNest(x,true));return inArr?Object.assign({},a):a;}if(v&&typeof v==='object'){for(const k in v)v[k]=noNest(v[k],false);}return v;}
function save(){if(MODE==='player'&&S.kicked)return saveChain.then(()=>false);
 const base=acc.rev||0,chk=MODE==='player'&&(S.needCheck||Date.now()-lastSaveOK>90000);S.needCheck=false;
 if(MODE==='player'&&acc){acc.sess=SESS;acc.seen=Date.now();acc.seenV=view;}acc.rev=base+1;const snap=noNest(JSON.parse(JSON.stringify(acc)));
 saveChain=saveChain.then(async()=>{if(chk){const d=await db.doc('accounts/'+snap.uid).get();if(d.exists){const r=d.data();
   if(r.sess&&r.sess!==SESS){S.kicked=true;acc=normAcc(r);acc.uid=snap.uid;vilInit();render();kickModal();return false;}
   if((r.rev||0)>base){acc=normAcc(r);acc.uid=snap.uid;S.clC=acc.coins;vilInit();tickAll();render();toast('다른 곳에서 바뀐 최신 기록을 불러왔어요.');return false;}}}
  await db.doc('accounts/'+snap.uid).set(snap);lastSaveOK=Date.now();if(typeof clAfterSave==='function')clAfterSave(snap);return true;}).catch(e=>{toast('저장 실패: '+(e&&e.message||e));return false;});return saveChain;}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)S.needCheck=true;});
addEventListener('online',()=>{S.needCheck=true;});
addEventListener('pageshow',e=>{if(e.persisted)S.needCheck=true;});
async function log(msg){try{await db.collection('adminlogs').add({t:Date.now(),by:acc.id,msg});}catch(e){}}

