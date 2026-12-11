/* ================= 코인 변동 기록 (v296) =================
   - 유저 저장이 성공할 때마다 직전 저장 대비 환수코인이 바뀌었으면 기록해요: coinlog/{uid}_{날짜} 문서 (하루 1문서, 최대 400건)
   - 한 번에 ±1,000 이상 바뀌면 coinbig 에도 따로 남겨요 (운영자 화면 '큰 변동' 목록)
   - 기록하는 쪽이 유저 브라우저라서, 콘솔로 서버 문서를 직접 고치면 기록이 안 남아요
     → 운영자 화면에서 '지금 코인'과 '기록의 마지막 코인'이 다르면 ⚠ 표시 (기록 밖에서 코인이 바뀐 것)
   - 화면 이름(v)은 코인이 바뀐 시점에 보고 있던 화면이에요 (어디서 얻었는지 짐작용) */
const CL_BIG=1000,CL_MAX=400,CLV={uid:null,day:null,L:null,busy:Promise.resolve()};
const CL_VN={village:'마을',home:'성장',train:'수련',gear:'장비',bag:'가방',shop:'상점',code:'코드',dex:'도감',pvp:'대전',boss:'월드보스',tower:'구천탑',mail:'우편',dgn:'도깨비 야행',kr:'근두운 질주',lotto:'복권',sj:'삼재여의주',team:'단체전',kb:'깐부대전',gm:'귀문방어전',oc:'원카드',rj:'환수장단',jp:'별구름 너머',yg:'요계원정대',pr:'풍류각',jm:'선계주막',isle:'섬살이',support:'후원',visit:'방문'};
function clAfterSave(snap){try{if(MODE!=='player'||!snap||!snap.uid||typeof snap.coins!=='number')return;
 if(S.clU!==snap.uid){S.clU=snap.uid;S.clC=snap.coins;return;}
 if(S.clC==null){S.clC=snap.coins;return;}const d=snap.coins-S.clC;if(!d)return;S.clC=snap.coins;
 const e={t:Date.now(),d,c:snap.coins,v:String(snap.seenV||view||'')};CLV.busy=CLV.busy.then(()=>clWrite(snap,e)).catch(()=>{});}catch(x){}}
async function clWrite(snap,e){const day=dayKey(e.t),id=snap.uid+'_'+day;
 if(CLV.uid!==snap.uid||CLV.day!==day||!CLV.L){CLV.uid=snap.uid;CLV.day=day;try{const o=await db.doc('coinlog/'+id).get();CLV.L=o.exists&&Array.isArray(o.data().L)?o.data().L:[];}catch(x){CLV.L=[];}}
 CLV.L.push(e);if(CLV.L.length>CL_MAX)CLV.L=CLV.L.slice(-CL_MAX);
 try{await db.doc('coinlog/'+id).set({uid:snap.uid,id:snap.id||'',nick:snap.nick||'',day,t:e.t,c:e.c,L:CLV.L});}catch(x){}
 if(Math.abs(e.d)>=CL_BIG){try{await db.collection('coinbig').add({uid:snap.uid,id:snap.id||'',nick:snap.nick||'',t:e.t,d:e.d,c:e.c,v:e.v});}catch(x){}}}
/* ---------- 운영자 화면 ---------- */
const CLA={big:null,q:'',days:3,user:null,err:''};
const clVn=v=>CL_VN[v]||v||'-';
function aCoinLog(){if(!CLA.big)setTimeout(()=>AD.clBig(),0);
 let h='<div class="card adm"><h2>코인 변동 기록</h2><p class="muted" style="margin:0 0 8px">저장할 때마다 환수코인이 바뀐 만큼 남겨요 (화면 = 그때 보던 화면). 유저 브라우저가 남기는 기록이라, <b>지금 코인과 기록의 마지막 코인이 다르면 ⚠</b> — 기록 밖(콘솔 등)에서 코인이 바뀐 거예요.</p>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f">아이디<input id="clId" value="'+esc(CLA.q)+'" style="width:160px"></label><label class="f">기간<select id="clDays">'+[1,3,7,14].map(n=>'<option value="'+n+'"'+(n===CLA.days?' selected':'')+'>'+n+'일</option>').join('')+'</select></label><button class="btn sm" data-x="clFind">유저 기록 보기</button></div>'+(CLA.err?'<p class="muted">'+esc(CLA.err)+'</p>':'');
 const U=CLA.user;if(U){const last=U.L.length?U.L[U.L.length-1].c:null,bad=last!=null&&last!==U.now;let gain=0,spend=0;U.L.forEach(x=>{if(x.d>0)gain+=x.d;else spend-=x.d;});
  const by={};U.L.forEach(x=>{const k=clVn(x.v);by[k]=(by[k]||0)+x.d;});
  h+='<div style="margin-top:12px"><b>'+esc(U.id)+'</b> <span class="muted">('+esc(U.nick)+')</span> · 지금 코인 <b>'+fmt(U.now)+'</b>'+(last!=null?' · 기록의 마지막 코인 <b>'+fmt(last)+'</b>':'')+(bad?' <b style="color:#e0533d">⚠ 기록 밖에서 '+(U.now-last>0?'+':'')+fmt(U.now-last)+' 바뀜</b>':'')+
   '<br><span class="muted">'+CLA.days+'일 합계: 얻음 +'+fmt(gain)+' · 씀 -'+fmt(spend)+' · 화면별 '+Object.keys(by).sort((a,b)=>by[b]-by[a]).map(k=>esc(k)+' '+(by[k]>0?'+':'')+fmt(by[k])).join(' · ')+'</span></div>'+
   '<div style="overflow-x:auto;max-height:420px;overflow-y:auto"><table class="t" style="margin-top:8px"><tr><th>시각</th><th>변동</th><th>잔액</th><th>화면</th></tr>'+(U.L.slice().reverse().map(x=>'<tr'+(Math.abs(x.d)>=CL_BIG?' style="background:rgba(224,83,61,.12)"':'')+'><td>'+new Date(x.t).toLocaleString('ko-KR')+'</td><td style="color:'+(x.d>0?'#2f9a5a':'#c0503a')+'">'+(x.d>0?'+':'')+fmt(x.d)+'</td><td>'+fmt(x.c)+'</td><td>'+esc(clVn(x.v))+'</td></tr>').join('')||'<tr><td colspan="4" class="muted">기록이 없어요</td></tr>')+'</table></div>';}
 const B=CLA.big||[];h+='<h3 style="margin:16px 0 6px">큰 변동 (한 번에 ±'+fmt(CL_BIG)+' 이상 · 최근 200건) <button class="btn soft sm" data-x="clBig">새로고침</button></h3>'+
  (!CLA.big?'<p class="muted">불러오는 중…</p>':!B.length?'<p class="muted">아직 없어요.</p>':'<div style="overflow-x:auto;max-height:420px;overflow-y:auto"><table class="t"><tr><th>시각</th><th>아이디</th><th>변동</th><th>잔액</th><th>화면</th></tr>'+B.map(x=>'<tr><td>'+new Date(x.t).toLocaleString('ko-KR')+'</td><td><button class="btn soft sm" data-x="clPick" data-id="'+esc(x.id)+'">'+esc(x.id)+'</button></td><td style="color:'+(x.d>0?'#2f9a5a':'#c0503a')+'">'+(x.d>0?'+':'')+fmt(x.d)+'</td><td>'+fmt(x.c)+'</td><td>'+esc(clVn(x.v))+'</td></tr>').join('')+'</table></div>');
 return h+'</div>';}
async function clLoadUser(id){CLA.q=id;CLA.err='';CLA.user=null;
 try{const q=await db.collection('accounts').where('id','==',id).limit(1).get();if(!q.docs.length){CLA.err='그 아이디를 찾지 못했어요.';render();return;}const a=q.docs[0].data(),uid=a.uid||q.docs[0].id;
  let L=[];for(let i=CLA.days-1;i>=0;i--){const day=dayKey(Date.now()-i*86400000);try{const o=await db.doc('coinlog/'+uid+'_'+day).get();if(o.exists&&Array.isArray(o.data().L))L=L.concat(o.data().L);}catch(x){}}
  L.sort((x,y)=>x.t-y.t);CLA.user={id:a.id||id,nick:a.nick||'',now:a.coins||0,L};}catch(x){CLA.err='불러오지 못했어요: '+(x&&x.message||x);}render();}
if(typeof AD!=='undefined'){
 AD.clBig=async()=>{try{const q=await db.collection('coinbig').orderBy('t','desc').limit(200).get();CLA.big=q.docs.map(d=>d.data());}catch(x){CLA.big=[];}render();};
 AD.clFind=async()=>{const id=String((document.getElementById('clId')||{}).value||'').trim();CLA.days=+((document.getElementById('clDays')||{}).value||3);if(!id)return toast('아이디를 넣어 주세요.');await clLoadUser(id);};
 AD.clPick=async t=>{const id=t&&t.dataset?t.dataset.id:'';if(id)await clLoadUser(id);};}
