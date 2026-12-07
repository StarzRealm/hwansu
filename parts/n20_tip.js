/* ===== 도감·컬렉션 툴팁 (등급별 틀) ===== */
const TIP_ACC={hwansu:'#e9b779',yeongmul:'#d6e4f0',yeongsu:'#8fe3c2',seongsu:'#d4b3ff',sinsu:'#ffcf6a',starz:'#ffb3e6',guest:'#bff3e0'};
function tipKey(no){if(GRADE_N[no]===-2)return 'guest';const k=GRADE_KEY[gradeOf(no)]||'hwansu';return TIP_KEY_FB[k]||k;}
function tipHtml(t){if(String(t).startsWith('rl:'))return relicTip(t.slice(3));const unk=t[0]==='?',no=+(unk?t.slice(1):t);
 if(unk||!acc.dex[no])return{k:'hwansu',h:'<div class="gt-h"><b>???</b><small>no.'+dexNo(no)+'</small></div><div class="gt-b"><div class="gt-img q">?</div><div class="gt-i"><span>아직 만나지 못한 환수예요.</span><span class="muted">획득하면 실루엣이 보여요.</span></div></div>'};
 const d=acc.dex[no],k=tipKey(no),g=GRADE_N[no]===-2?'게스트':gradeOf(no),lit=dexLit(no),st=FORMS[no]&&FORMS[no].st;
 const stat=(typeof isEvt==='function'&&isEvt(no)&&!d.freed)?'<b style="color:#9fe3b0">불 켜짐 · 이벤트 환수</b>':d.freed?'<b style="color:#ffd36e">해방함 解</b>':lit?'<b style="color:#9fe3b0">불 켜짐</b>':'획득 · 해방 전';
 return{k,h:'<div class="gt-h"><b style="color:'+TIP_ACC[k]+'">'+esc(NAMES[no])+'</b><small>no.'+dexNo(no)+'</small></div><div class="gt-b"><div class="gt-img">'+(lit?'<img class="px" src="'+img(no)+'" alt="">':silTag(no))+'</div><div class="gt-i">'+
  '<span>등급 <b style="color:'+TIP_ACC[k]+'">'+g+'</b></span><span>속성 <b>'+elName(ELOF[no])+'</b></span>'+(st?'<span>단계 <b>'+st+(FORMS[no].st2&&FORMS[no].st2!==st?'~'+FORMS[no].st2:'')+'단계</b></span>':'')+'<span>'+stat+'</span>'+(d.d?'<span class="muted">첫 만남 '+esc(d.d)+'</span>':'')+'</div></div>'};}
let TIPEL=null;
function tipShow(el,x,y){const t=el.dataset.tip;if(t==null)return;let b=document.getElementById('gtip');if(!b){b=document.createElement('div');b.id='gtip';b.setAttribute('role','tooltip');document.body.appendChild(b);}
 const r=tipHtml(t);b.className='gtip gt-'+r.k;b.innerHTML=r.h;b.style.display='block';TIPEL=el;tipMove(x,y);}
function tipMove(x,y){const b=document.getElementById('gtip');if(!b||b.style.display!=='block')return;const W=240,H=160,vw=innerWidth,vh=innerHeight;let L=x+14,T=y+16;if(L+W>vw-6)L=x-W-14;if(L<6)L=6;if(T+H>vh-6)T=y-H-12;if(T<6)T=6;b.style.left=Math.round(L)+'px';b.style.top=Math.round(T)+'px';}
function tipHide(){const b=document.getElementById('gtip');if(b)b.style.display='none';TIPEL=null;}
document.addEventListener('mouseover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest&&e.target.closest('[data-tip]');if(el){if(el!==TIPEL)tipShow(el,e.clientX,e.clientY);}else if(TIPEL)tipHide();});
document.addEventListener('mousemove',e=>{if(TIPEL)tipMove(e.clientX,e.clientY);});
document.addEventListener('touchstart',e=>{const el=e.target.closest&&e.target.closest('[data-tip]');if(!el){if(TIPEL)tipHide();return;}const p=e.touches[0];if(TIPEL===el)return tipHide();tipShow(el,p.clientX,p.clientY);},{passive:true});
addEventListener('scroll',()=>{if(TIPEL)tipHide();},true);

document.addEventListener('touchstart',e=>{const w=e.target.closest&&e.target.closest('.bbw');document.querySelectorAll('.bbw.show').forEach(x=>{if(x!==w)x.classList.remove('show');});if(w)w.classList.toggle('show');},{passive:true});

/* 접속 표시: 화면이 켜져 있으면 2분마다 마지막 접속 시각만 갱신 (운영자 페이지에서 온라인 확인) */
setInterval(()=>{if(MODE!=='player'||!acc||!db||S.kicked||document.hidden||!acc.uid)return;const t=Date.now();if(acc.seen&&t-acc.seen<110000)return;acc.seen=t;acc.seenV=view;db.doc('accounts/'+acc.uid).update({seen:t,seenV:view}).catch(()=>{});},30000);

/* ===== 수동 저장 (하루 5번 · 자동 저장은 그대로) =====
   지금 기록을 backups/{uid}_a|b|c 세 칸에 돌아가며 보관 → 문제가 생기면 운영자가 골라서 복구 */
const MSAVE_MAX=5;
function msaveLeft(){const ms=acc.msave||{};return ms.day===dayKey(now())?Math.max(0,MSAVE_MAX-(ms.n||0)):MSAVE_MAX;}
function msaveModal(){const L=document.getElementById('layer'),ms=acc.msave||{},left=msaveLeft();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="수동 저장"><b class="serif" style="font-size:22px;color:#ffd36e">💾 수동 저장</b><p style="margin:0">지금 기록을 서버에 <b>따로 한 번 더</b> 보관해 둬요. 계정이 예전 기록으로 돌아가는 문제가 생기면, 운영자가 이 기록으로 되돌려 줄 수 있어요.</p><p class="muted" style="color:#c9d8d5;margin:0">하루에 <b>5번</b>까지 할 수 있어요 (최근 5개를 보관). 그날 플레이를 마치고 <b>자기 전에</b> 꼭 한 번 눌러 주세요. 자동 저장은 그대로 계속돼요.</p>'+(ms.t?'<p class="muted" style="color:#ffe9b0;margin:0">마지막 수동 저장: '+new Date(ms.t).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+'</p>':'')+
 (left?'<button class="btn teal" id="msGo">지금 저장하기 (오늘 '+left+'번 남음)</button>':'<button class="btn" disabled>오늘은 5번 모두 저장했어요</button>')+'<button class="btn ghost" data-close="1">닫기</button></div></div>';
 const g=document.getElementById('msGo');if(g)g.onclick=async()=>{g.disabled=true;g.textContent='저장 중…';if(S.kicked){closeLayer();return toast('다른 기기에서 접속 중이라 저장할 수 없어요.');}
  S.needCheck=true;const ok=await save();if(!ok){closeLayer();return toast('서버 기록이 더 최신이라 먼저 불러왔어요. 확인한 뒤 다시 저장해 주세요.');}
  const t=Date.now(),dk=dayKey(now()),prev=acc.msave,slot='abcde'[((prev&&prev.k)||0)%5];acc.msave={day:dk,n:(prev&&prev.day===dk?prev.n||0:0)+1,t,k:((prev&&prev.k)||0)+1};const snap=JSON.parse(JSON.stringify(acc));
  try{await db.doc('backups/'+acc.uid+'_'+slot).set({uid:acc.uid,id:acc.id||'',nick:acc.nick||'',t,day:dk,slot,rev:snap.rev||0,coins:snap.coins||0,lv:Math.max(0,...(snap.slots||[]).filter(Boolean).map(q=>q.lv||0)),pets:(snap.slots||[]).filter(Boolean).length+((snap.vil&&snap.vil.pets)||[]).length,data:JSON.stringify(snap)});await save();SFX.play('fanfare');closeLayer();render();toast('수동 저장 완료! (오늘 '+msaveLeft()+'번 남음)');}
  catch(e){acc.msave=prev;closeLayer();toast('수동 저장 실패: '+(e&&e.message||e));}};}
