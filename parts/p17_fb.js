/* ================= 저장소 연결 (Firebase) ================= */
const FBV='10.14.1';
const emailOf=id=>String(id).toLowerCase()+'@hwansu.game';
const clean=d=>JSON.parse(JSON.stringify(d));
async function makeFirebase(){
 const cfg=(await import('./firebase-config.js')).firebaseConfig;
 const {initializeApp}=await import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-app.js');
 const A=await import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-auth.js');
 const F=await import('https://www.gstatic.com/firebasejs/'+FBV+'/firebase-firestore.js');
 const app=initializeApp(cfg),auth=A.getAuth(app),fs=F.getFirestore(app);
 const snap=s=>({id:s.id,exists:s.exists(),data:()=>s.exists()?s.data():undefined,metadata:s.metadata});
 function dref(path){const r=F.doc(fs,path);return{path,id:r.id,get:async()=>snap(await F.getDoc(r)),set:d=>F.setDoc(r,clean(d)),pushMail:m=>F.updateDoc(r,{mail:F.arrayUnion(clean(m)),rev:F.increment(1)}),update:d=>F.updateDoc(r,clean(d)),incr:(k,n)=>F.updateDoc(r,{[k]:F.increment(n)}),delete:()=>F.deleteDoc(r),onSnapshot:(n,e)=>F.onSnapshot(r,s=>n(snap(s)),e)};}
 function q(path,cons){const c=F.collection(fs,path);return{orderBy:(f,d)=>q(path,cons.concat(F.orderBy(f,d||'asc'))),limit:n=>q(path,cons.concat(F.limit(n))),where:(f,o,v)=>q(path,cons.concat(F.where(f,o,v))),get:async()=>{const r=await F.getDocs(F.query(c,...cons));return{docs:r.docs.map(snap),size:r.size,empty:r.empty};},doc:id=>dref(path+'/'+id),add:d=>F.addDoc(c,clean(d))};}
 /* v296 풍류각: 여러 문서를 한 번에 (batch) · 읽고 쓰기를 한 번에 (transaction) · '__ST__' = 서버 시각 */
 const stv=d=>{if(d==='__ST__')return F.serverTimestamp();if(Array.isArray(d))return d.map(stv);if(d&&typeof d==='object'&&!(d instanceof F.Timestamp)){const o={};for(const k in d)o[k]=stv(d[k]);return o;}return d;};
 const prep=d=>stv(JSON.parse(JSON.stringify(d,(k,v)=>v&&v instanceof F.Timestamp?'__TS__'+v.toMillis():v),(k,v)=>typeof v==='string'&&v.startsWith('__TS__')?F.Timestamp.fromMillis(+v.slice(6)):v));
 const batch=async ops=>{const b=F.writeBatch(fs);ops.forEach(o=>{const r=F.doc(fs,o.p);if(o.del)b.delete(r);else if(o.upd)b.update(r,prep(o.upd));else b.set(r,prep(o.set));});await b.commit();};
 const tx=fn=>F.runTransaction(fs,async t=>fn({get:async p=>snap(await t.get(F.doc(fs,p))),set:(p,d)=>{t.set(F.doc(fs,p),prep(d));},update:(p,d)=>{t.update(F.doc(fs,p),prep(d));},delete:p=>{t.delete(F.doc(fs,p));}}));
 let second=null;
 return{db:{doc:dref,collection:p=>q(p,[]),batch,tx},
  signIn:async(id,pw)=>(await A.signInWithEmailAndPassword(auth,emailOf(id),pw)).user.uid,
  signOut:()=>A.signOut(auth),
  register:async(id,pw)=>(await A.createUserWithEmailAndPassword(auth,emailOf(id),pw)).user.uid,
  createUser:async(id,pw)=>{if(!second)second=initializeApp(cfg,'hs-second');const sa=A.getAuth(second);const u=(await A.createUserWithEmailAndPassword(sa,emailOf(id),pw)).user.uid;await A.signOut(sa);return u;},
  onAuth:cb=>A.onAuthStateChanged(auth,u=>cb(u?u.uid:null))};
}
// 로컬 확인용 가짜 저장소 (주소 끝에 ?mock 을 붙였을 때만)
const TEST=MODE==='player'&&/[?&]test\b/.test(location.search);
function makeMock(){
 const K=TEST?'hs_test_v1':'hs_mock_v1';let st={docs:{},users:{}};try{st=JSON.parse(localStorage.getItem(K))||st;}catch(e){}
 const persist=path=>{try{if(path==null){localStorage.setItem(K,JSON.stringify(st));return;}/* v296: 바뀐 문서만 합쳐 쓰기 (여러 탭 테스트에서 서로 덮어쓰지 않게) */const cur=JSON.parse(localStorage.getItem(K))||{docs:{},users:{}};cur.users=Object.assign(cur.users||{},st.users);if(st.docs[path]===undefined)delete cur.docs[path];else cur.docs[path]=st.docs[path];st=cur;localStorage.setItem(K,JSON.stringify(cur));}catch(e){}};
 const sync=()=>{try{st=JSON.parse(localStorage.getItem(K))||st;}catch(e){}};
 let cur=null,listeners=[];const subs={};
 const snap=(path,d)=>({id:path.split('/').pop(),exists:d!==undefined,data:()=>d===undefined?undefined:clean(d),metadata:{hasPendingWrites:false,fromCache:false}});
 const fire=path=>(subs[path]||[]).forEach(f=>f(snap(path,st.docs[path])));
 addEventListener('storage',e=>{if(e.key!==K)return;sync();Object.keys(subs).forEach(fire);});
 const hasNest=(v,inA)=>Array.isArray(v)?(inA||v.some(x=>hasNest(x,true))):(v&&typeof v==='object'?Object.values(v).some(x=>hasNest(x,false)):false);
 function dref(path){return{path,id:path.split('/').pop(),get:async()=>{sync();return snap(path,st.docs[path]);},set:async d=>{if(hasNest(d,false))throw new Error('Nested arrays are not supported (mock: '+path+')');sync();st.docs[path]=clean(d);persist(path);setTimeout(()=>fire(path),0);},incr:async(k,n)=>{sync();const o=st.docs[path];if(!o)throw new Error('not-found');o[k]=(o[k]||0)+n;persist(path);setTimeout(()=>fire(path),0);},update:async d=>{sync();const o=st.docs[path];if(!o)throw new Error('not-found');Object.assign(o,clean(d));persist(path);setTimeout(()=>fire(path),0);},pushMail:async m=>{sync();const d=st.docs[path];if(!d)throw new Error('not-found');d.mail=(d.mail||[]).concat([clean(m)]);d.rev=(d.rev||0)+1;persist(path);setTimeout(()=>fire(path),0);},delete:async()=>{sync();delete st.docs[path];persist(path);},onSnapshot:(n)=>{(subs[path]=subs[path]||[]).push(n);setTimeout(()=>{sync();n(snap(path,st.docs[path]));},0);return()=>{subs[path]=subs[path].filter(x=>x!==n);};}};}
 function q(col,f,ord,lim){return{where:(a,o,v)=>q(col,(f||[]).concat([[a,v]]),ord,lim),orderBy:(a,d)=>q(col,f,[a,d],lim),limit:n=>q(col,f,ord,n),get:async()=>{sync();let ks=Object.keys(st.docs).filter(k=>k.startsWith(col+'/')&&k.split('/').length===col.split('/').length+1);let ds=ks.map(k=>snap(k,st.docs[k]));if(f)ds=ds.filter(s=>f.every(([a,v])=>s.data()[a]===v));if(ord)ds.sort((a,b)=>(a.data()[ord[0]]-b.data()[ord[0]])*(ord[1]==='desc'?-1:1));if(lim)ds=ds.slice(0,lim);return{docs:ds,size:ds.length,empty:!ds.length};},doc:id=>dref(col+'/'+id),add:async d=>{const r=dref(col+'/'+Math.random().toString(36).slice(2));await r.set(d);return r;}};}
 const err=c=>{const e=new Error(c);e.code=c;return e;};
 const stm=d=>{if(d==='__ST__')return Date.now();if(Array.isArray(d))return d.map(stm);if(d&&typeof d==='object'){const o={};for(const k in d)o[k]=stm(d[k]);return o;}return d;};
 const batch=async ops=>{for(const o of ops){const r=dref(o.p);if(o.del)await r.delete();else if(o.upd)await r.update(stm(o.upd));else await r.set(stm(o.set));}};
 let txq=Promise.resolve();
 const tx=fn=>{const run=txq.then(async()=>{const W=[];const T={get:async p=>dref(p).get(),set:(p,d)=>W.push({p,set:d}),update:(p,d)=>W.push({p,upd:d}),delete:p=>W.push({p,del:1})};const r=await fn(T);await batch(W);return r;});txq=run.catch(()=>{});return run;};
 return{db:{doc:dref,collection:c=>q(c),batch,tx},
  signIn:async(id,pw)=>{sync();const u=st.users[emailOf(id)];if(!u||u.pw!==pw)throw err('auth/invalid-credential');cur=u.uid;return cur;},
  signOut:async()=>{cur=null;},
  register:async(id,pw)=>{sync();const e=emailOf(id);if(st.users[e])throw err('auth/email-already-in-use');const uid='u'+Math.random().toString(36).slice(2,10);st.users[e]={uid,pw};persist();cur=uid;return uid;},
  createUser:async(id,pw)=>{sync();const e=emailOf(id);if(st.users[e])throw err('auth/email-already-in-use');const uid='u'+Math.random().toString(36).slice(2,10);st.users[e]={uid,pw};persist();return uid;},
  onAuth:cb=>{setTimeout(()=>cb(cur),0);}};
}
