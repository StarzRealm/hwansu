// ===== 시즌 보상 자동 지급 (대전 주간 · 구천탑 월간) =====
// 시즌이 끝난 뒤 운영자가 운영자 사이트에 들어오면 지난 시즌 순위를 계산해 우편으로 자동 발송해요.
// 1위 · 2위 · 3위 · 나머지 참여자 4단계. spay/{종류}_{시즌} 문서로 한 번만 보내지게 막아요.
const SP_KIND={a:{n:'대전',per:'주간',from:'2026-11-22'},t:{n:'구천탑',per:'월간',from:'2026-11'},s:{n:'삼재여의주',per:'주간',from:'2026-11-29'},m:{n:'단체전',per:'주간',from:'2026-11-29'},g:{n:'귀문방어전 무한 모드',per:'주간',from:'2026-11-29'}};
const SP_KS=['a','m','t','s','g'];
const SP_TIER=['1위','2위','3위','나머지 참여자'];
// 기본 보상값 (운영자 사이트에서 수치 수정 가능)
function spDefR(k){const e=(t,o)=>Object.assign({title:t,msg:'',coins:0,evc:0,eggs:0,yyEggs:0,items:{},gear:[],pets:[]},o);
 if(k==='s')return[e('삼재여의주 주간 1위 보상',{coins:100,items:{sec_t480:2,sus_l:1}}),e('삼재여의주 주간 2위 보상',{coins:70,items:{sec_t300:2,sus_m:2}}),e('삼재여의주 주간 3위 보상',{coins:50,items:{sec_t180:2,sus_m:1}}),e('삼재여의주 주간 참여 보상',{coins:10,items:{sec_t60:1,sus_s:2}})];
 if(k==='g')return[e('귀문방어전 무한 모드 주간 1위 보상',{coins:50,items:{sec_t480:1,ki_yy:10,sec_gm:2}}),e('귀문방어전 무한 모드 주간 2위 보상',{coins:35,items:{sec_t300:1,ki_yy:7,sec_gm:1}}),e('귀문방어전 무한 모드 주간 3위 보상',{coins:25,items:{sec_t180:1,ki_yy:5,sec_gm:1}}),e('귀문방어전 무한 모드 주간 참여 보상',{coins:5,items:{sec_t60:1}})];
 if(k==='m')return[e('단체전 주간 1위 보상',{coins:100,eggs:1,items:{sec_pvp:3}}),e('단체전 주간 2위 보상',{coins:70,items:{sec_pvp:2}}),e('단체전 주간 3위 보상',{coins:50,items:{sec_pvp:2}}),e('단체전 주간 참여 보상',{coins:10,items:{sec_pvp:1}})];
 if(k==='t')return[e('구천탑 시즌 1위 보상',{coins:200,yyEggs:1,items:{sec_t480:2}}),e('구천탑 시즌 2위 보상',{coins:120,eggs:1,items:{sec_t480:2}}),e('구천탑 시즌 3위 보상',{coins:80,eggs:1,items:{sec_t480:1}}),e('구천탑 시즌 참여 보상',{coins:20,items:{sec_t300:1}})];
 return[e('대전 주간 1위 보상',{coins:100,eggs:1,items:{sec_pvp:3}}),e('대전 주간 2위 보상',{coins:70,items:{sec_pvp:2}}),e('대전 주간 3위 보상',{coins:50,items:{sec_pvp:2}}),e('대전 주간 참여 보상',{coins:10,items:{sec_pvp:1}})];}
function spCfg(k){const c=(cfg&&cfg.spay&&cfg.spay[k])||{};const d=spDefR(k);return{on:c.on==null?true:!!c.on,r:[0,1,2,3].map(i=>(c.r&&c.r[i])||d[i])};}
function spHas(r){return !!(r&&(r.coins||r.evc||r.eggs||r.yyEggs||Object.keys(r.items||{}).length||(r.gear||[]).length||(r.pets||[]).length));}
// 지난 시즌 키
function spPrev(k){return k==='a'?arenaWk(now()-7*24*H):k==='m'?sunKey(now()-7*24*H):k==='s'||k==='g'?wkPrev(weekKey(now())):twPrevSeason();}
function spCur(k){return k==='a'?arenaWk(now()):k==='m'?sunKey(now()):k==='s'||k==='g'?weekKey(now()):twSeason();}
function spLabel(k,key){if(k==='t')return key.replace('-','년 ')+'월';const d=key.split('-');return (+d[1])+'월 '+(+d[2])+'일 주';}
// 순위 계산: [{uid,nick,val,part}]
async function spRank(k,key){
 if(k==='g'){const q=await db.collection('gmweek/V'+key+'/s').get();return q.docs.map(d=>d.data()).filter(r=>r.uid&&r.w>0).sort(gmRkCmp).map(r=>({uid:r.uid,nick:r.nick||'',val:r.w,part:true}));}
 if(k==='s'){const q=await db.collection('sjweek/'+key+'/s').get();return q.docs.map(d=>d.data()).filter(r=>r.uid&&r.score>0).sort((x,y)=>y.score-x.score||(x.at||0)-(y.at||0)).map(r=>({uid:r.uid,nick:r.nick||'',val:r.score,part:true}));}
 if(k==='a'||k==='m'){const q=await db.collection(k==='m'?'tbattles':'battles').where('week','==',key).get();const M={};
  q.docs.map(d=>d.data()).sort((x,y)=>x.t-y.t).forEach(b=>{
   const put=(uid,nick,m)=>{if(!uid||m==null)return;const o=M[uid]||(M[uid]={uid,nick:nick||'',val:0,atk:0,t:0});o.val=m;o.t=b.t;if(nick)o.nick=nick;return o;};
   const a=put(b.auid,b.a&&b.a.nick,b.ma);if(a)a.atk++;put(b.duid,b.d&&b.d.nick,b.md);});
  return Object.values(M).sort((x,y)=>y.val-x.val||y.atk-x.atk||x.t-y.t).map(o=>({uid:o.uid,nick:o.nick,val:o.val,part:o.atk>0}));}
 const M={};const add=r=>{if(!r||!r.uid||!(r.best>0)||(typeof twRvOk==='function'&&!twRvOk(r)))return;const o=M[r.uid];if(!o||r.best>o.best||(r.best===o.best&&r.t<o.t))M[r.uid]=r;};
 const a=await db.collection('tower').where('season','==',key).get();a.docs.forEach(d=>add(d.data()));
 try{const b=await db.collection('towerhist').where('season','==',key).get();b.docs.forEach(d=>add(d.data()));}catch(e){}
 return Object.values(M).sort((x,y)=>y.best-x.best||x.t-y.t).map(r=>({uid:r.uid,nick:r.nick||r.id||'',val:r.best,part:true}));}
function spVal(k,v){return k==='a'||k==='m'?'메달 '+fmt(v):k==='s'?fmt(v)+'점':k==='g'?v+'웨이브':v+'층';}
// 정산 (한 시즌)
async function spSettle(k,key,why){const C=spCfg(k),K=SP_KIND[k],ref=db.doc('spay/'+k+'_'+key);
 const s=await ref.get(),old=s.exists?s.data():null;if(old&&old.state==='done')return{skip:1};
 const L=await spRank(k,key),paid=(old&&old.paid)||[];
 await ref.set({kind:k,key,state:'paying',at:Date.now(),by:acc.id,paid});
 let n=0,fail=0;
 for(let i=0;i<L.length;i++){const r=L[i],tier=i<3?i:(r.part?3:-1);if(tier<0||paid.includes(r.uid))continue;const m=C.r[tier];if(!spHas(m))continue;
  const msg=(m.msg?m.msg+'\n':'')+spLabel(k,key)+' '+K.n+' '+(tier<3?(tier+1)+'위':'참여')+' 보상이에요. ('+spVal(k,r.val)+')';
  try{await db.doc('accounts/'+r.uid).pushMail(stampMail(Object.assign({},m,{from:K.n+' 시즌 보상',title:m.title||(K.n+' '+SP_TIER[tier]+' 보상'),msg})));paid.push(r.uid);n++;await ref.update({paid});}catch(e){let gone=false;try{gone=!(await db.doc('accounts/'+r.uid).get()).exists;}catch(e2){}if(gone){paid.push(r.uid);await ref.update({paid});}else fail++;}}
 const top=L.slice(0,3).map(r=>({uid:r.uid,nick:r.nick,val:r.val}));
 await ref.set({kind:k,key,state:fail?'paying':'done',at:Date.now(),by:acc.id,paid,n,total:L.length,top,why:why||'auto'});
 log(K.n+' '+spLabel(k,key)+' 시즌 보상 우편 '+n+'명'+(fail?' (실패 '+fail+'명)':'')+(why==='manual'?' · 수동':' · 자동'));
 return{n,fail,total:L.length};}
// 운영자 접속 시 자동 정산
async function spAuto(){if(!acc||!isAdmin()||spAuto.run)return;spAuto.run=1;
 try{for(const k of SP_KS){const C=spCfg(k),key=spPrev(k);if(!C.on||key<SP_KIND[k].from)continue;
  const s=await db.doc('spay/'+k+'_'+key).get();if(s.exists&&s.data().state==='done')continue;
  const r=await spSettle(k,key,'auto');if(r&&!r.skip&&r.n)toast(SP_KIND[k].n+' '+spLabel(k,key)+' 시즌 보상을 '+r.n+'명에게 우편으로 보냈어요.');}}
 catch(e){console.warn('spAuto',e);}finally{spAuto.run=0;AS.spm=null;if(MODE==='admin'&&AS.tab==='spay')render();}}
// 유저 화면 안내 한 줄
function spNote(k){const C=spCfg(k);if(!C.on||!C.r.some(spHas))return '';const K=SP_KIND[k];
 return '<div class="card spnote spn-'+k+'"><b>'+K.n+' 시즌 보상</b> <span class="muted">'+(k==='t'?'매달 1일 오전 6시':'매주 일요일 오전 6시')+' 시즌이 끝나면 우편으로 자동 지급돼요.</span><div class="spnl">'+
  C.r.map((m,i)=>spHas(m)?'<span><b>'+SP_TIER[i]+'</b> '+esc(mailParts(m).join(', '))+'</span>':'').join('')+'</div></div>';}
// 운영자 화면
function aSpay(){const main=isMain();
 if(!AS.spm){AS.spm={};Promise.all(SP_KS.map(async k=>{const key=spPrev(k);try{const s=await db.doc('spay/'+k+'_'+key).get();AS.spm[k]=s.exists?s.data():0;}catch(e){AS.spm[k]=0;}
  try{AS.spm[k+'L']=await spRank(k,key);}catch(e){AS.spm[k+'L']=[];}})).then(()=>{if(MODE==='admin'&&AS.tab==='spay')render();});}
 let h='<div class="card adm"><h2>시즌 보상 자동 지급</h2><p class="muted">시즌이 끝난 뒤 운영자가 운영자 사이트에 들어오면 지난 시즌 순위를 계산해서 우편으로 자동으로 보내요. 같은 시즌은 한 번만 보내져요.<br>개인전·단체전은 매주(일요일 오전 6시 초기화), 삼재여의주는 매주(일요일 오전 6시 초기화), 구천탑은 매달(1일 오전 6시 초기화) 정산해요. 보상을 비워 둔 단계는 보내지 않아요.<br>개인전·단체전 나머지 참여자 = 그 주에 한 번 이상 공격한 유저 · 구천탑 나머지 참여자 = 1층 이상 오른 유저 · 삼재여의주 나머지 참여자 = 그 주에 점수를 기록한 유저</p></div>';
 for(const k of SP_KS){const K=SP_KIND[k],C=spCfg(k),key=spPrev(k),M=AS.spm[k],L=AS.spm[k+'L'];
  const st=M===undefined?'불러오는 중…':M&&M.state==='done'?'보냄 · '+fmt(M.n||0)+'명 ('+new Date(M.at).toLocaleString('ko-KR')+')':M&&M.state==='paying'?'보내는 중 멈춤 · '+fmt((M.paid||[]).length)+'명 보냄 (다시 누르면 나머지만 보내요)':key<K.from?'자동 지급 시작 전 시즌':'아직 안 보냄';
  h+='<div class="card adm"><h2>'+K.n+' '+K.per+' 보상</h2>'+
   '<label class="f" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="sp'+k+'On"'+(C.on?' checked':'')+'> 자동 지급 켜기</label>'+
   '<p class="muted" style="margin:6px 0">이번 시즌: '+spLabel(k,spCur(k))+' · 지난 시즌: <b>'+spLabel(k,key)+'</b> — '+st+'<br>자동 지급은 '+spLabel(k,K.from)+' 시즌부터 적용돼요.</p>'+
   (L?'<p style="margin:4px 0">지난 시즌 순위: '+(L.length?L.slice(0,3).map((r,i)=>'<b>'+(i+1)+'위</b> '+esc(r.nick)+' ('+spVal(k,r.val)+')').join(' · ')+' · 나머지 참여자 '+fmt(L.slice(3).filter(r=>r.part).length)+'명':'참여자 없음')+'</p>':'')+
   (main&&!(M&&M.state==='done')&&M!==undefined&&key>=K.from?'<button class="btn teal sm" data-x="spRun" data-k="'+k+'">'+spLabel(k,key)+' 보상 지금 보내기</button>':'')+
   C.r.map((m,i)=>'<details class="spd"><summary><b>'+SP_TIER[i]+'</b> <span class="muted">'+(spHas(m)?esc(mailParts(m).join(', ')):'보상 없음 (보내지 않아요)')+'</span></summary>'+mailForm('sp'+k+i,m)+'</details>').join('')+'</div>';}
 h+=(main?'<div class="card adm admrow"><button class="btn soft sm" data-x="spDef">기본값 불러오기</button><button class="btn" data-x="spSave">시즌 보상 설정 저장</button></div>':'<div class="card adm"><p class="muted">설정은 메인 운영자만 바꿀 수 있어요.</p></div>');
 return h;}
MAIN_ONLY.add('spSave');MAIN_ONLY.add('spDef');MAIN_ONLY.add('spRun');
Object.assign(AD,{
 spDef(){const o={};for(const k of SP_KS)o[k]={on:spCfg(k).on?1:0,r:spDefR(k)};cfg.spay=o;render();toast('기본값을 불러왔어요. [저장]을 눌러야 적용돼요.');},
 async spSave(){const o={};for(const k of SP_KS){o[k]={on:document.getElementById('sp'+k+'On').checked?1:0,r:[0,1,2,3].map(i=>readMail('sp'+k+i))};}
  cfg.spay=o;await saveGlobal('시즌 보상 설정 저장 (대전 '+(o.a.on?'켬':'끔')+' · 구천탑 '+(o.t.on?'켬':'끔')+' · 삼재여의주 '+(o.s.on?'켬':'끔')+')');render();},
 async spRun(t){const k=t.dataset.k,key=spPrev(k),K=SP_KIND[k];
  confirmBox(K.n+' 시즌 보상 보내기',spLabel(k,key)+' '+K.n+' 순위 보상을 지금 우편으로 보낼까요? 저장된 보상 설정으로 보내요. (설정을 바꿨다면 먼저 저장해 주세요)',async()=>{const r=await spSettle(k,key,'manual');AS.spm=null;toast(r.skip?'이미 보낸 시즌이에요.':fmt(r.n)+'명에게 보냈어요.'+(r.fail?' (실패 '+r.fail+'명)':''));render();});}
});
