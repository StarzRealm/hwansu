/* ===== 신규 계통 진화 화면: 삼재 합성 · 오행 맞추기 · 진·극·멸 초월 ===== */
/* 환수가 대표·대전 편성·미니게임 대표로 묶여 있으면 재료로 못 써요 */
function petBound(born){if(born==null)return '';if(acc.arenaRep===born)return '대전 대표 환수예요';if((acc.pvLine||[]).includes(born))return '대전 편성에 들어 있어요';
 if(acc.mgPet&&Object.values(acc.mgPet).includes(born))return '미니게임 대표 환수예요';const c=typeof centerPet==='function'&&centerPet();if(c&&c.born===born)return '마을 중심부에서 일하는 중이에요';return '';}
/* 성장 칸·마을에서 환수 하나를 꺼내 없애요 (장비는 가방으로) */
function petTakeOut(born){let i=acc.slots.findIndex(q=>q&&q.born===born);if(i>=0){const q=acc.slots[i];unequipAll(q);acc.slots[i]=null;acc.notice[i]=null;return q;}
 const V=vilPets();i=V.findIndex(q=>q&&q.born===born);if(i>=0){const q=V[i];if(q.vb){const b=bOf(q.vb);if(b){try{bHarvest(b,true);}catch(e){}b.pets=(b.pets||[]).filter(x=>x!==born);}q.vb=null;}unequipAll(q);V.splice(i,1);return q;}return null;}
/* ---------- 삼재 6→7 합성 ---------- */
function sjFuseList(p){return acc.slots.concat(vilPets()).filter(q=>q&&q!==p&&q.no===p.no&&q.st===p.st&&q.lv>=maxLvP(q)&&!q.train&&!q.errand&&q.sick==null);}
function sjFuseModal(p,target){const L=document.getElementById('layer'),C=sjFuseList(p);if(!p.born)p.born=Date.now();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="삼재 합성"><b class="serif" style="font-size:20px">삼재 합성</b><p class="muted" style="color:#c9d8d5;margin:0">같은 환수 <b>'+esc(NAMES[p.no])+'</b> '+p.st+'단계 최대 레벨 한 마리를 더 넣으면 <b>'+esc(NAMES[target])+'</b>(으)로 확정 진화해요. 재료로 쓴 환수는 사라지고, 끼고 있던 장비는 가방으로 돌아가요.</p>'+
  '<div class="bmlist">'+(C.length?C.map(q=>{if(!q.born)q.born=Date.now()+Math.floor(Math.random()*1e6);const b=petBound(q.born);return '<button class="btn teal bmrow" data-sjfuse="'+q.born+'" '+(b?'disabled':'')+'><img class="px" src="'+img(q.no)+'" alt=""><span>'+esc(NAMES[q.no])+' · Lv '+q.lv+(q.vb?' · 마을 건물에서 일하는 중':'')+'<small>'+(b||'재료로 쓰기')+'</small></span></button>';}).join(''):'<p class="muted">재료로 쓸 환수가 없어요. 같은 환수를 '+p.st+'단계 최대 레벨까지 한 마리 더 키워 주세요 (성장 칸이나 마을).</p>')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function sjFuseDo(born){const p=P();if(!p)return;const e=evoCheck(p);if(!e.ok||!e.fuse)return toast(e.reason||'지금은 합성할 수 없어요.');born=+born;const q=sjFuseList(p).find(x=>x.born===born);if(!q)return toast('재료 환수를 찾을 수 없어요.');const b=petBound(born);if(b)return toast(b);
 confirmBox('삼재 합성',esc(NAMES[q.no])+'(Lv '+q.lv+')을(를) 재료로 써서 합성할까요? 재료 환수는 되돌릴 수 없어요.',()=>{const p2=P(),e2=evoCheck(p2);if(!p2||!e2.ok||!e2.fuse)return;if(!petTakeOut(born))return toast('재료 환수를 찾을 수 없어요.');acc.sjLog=(acc.sjLog||[]).concat([{t:Date.now(),k:'fuse',no:p2.no,mat:born}]).slice(-30);evoAnim(p2,e2.list[0]);});}
/* ---------- 삼재 8→9 오행 맞추기 ---------- */
const SJ_GEL=['wood','fire','earth','metal','water'];
function sjAns(p){if(!p.born)p.born=Date.now();let x=(Number(p.born)^0x5bd1e995)>>>0;x=Math.imul(x^(x>>>15),2246822519)>>>0;x^=x>>>13;return SJ_GEL[x%5];}
function sjGuessModal(p,e){const L=document.getElementById('layer');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="오행 맞추기"><b class="serif" style="font-size:20px">오행 맞추기</b><p class="muted" style="color:#c9d8d5;margin:0"><b>'+esc(NAMES[p.no])+'</b>이(가) 품은 오행을 하나 골라 주세요. 환수마다 정답이 달라요.<br>맞히면 <b>'+esc(NAMES[e.list[0]])+'</b>(으)로 진화하고, 틀리면 원래 길에서 벗어나 다른 설화 속 환수가 돼요. 한 번 고르면 되돌릴 수 없어요.</p>'+
  '<div class="sjgel">'+SJ_GEL.map(k=>'<button class="btn sjg" data-sjguess="'+k+'" style="border-color:'+ELC[k]+'"><img src="i/'+k+'.svg" alt="">'+ELK[k]+'</button>').join('')+'</div><button class="btn ghost" data-close="1">나중에 하기</button></div></div>';}
function sjGuessDo(k){const p=P();if(!p)return;const e=evoCheck(p);if(!e.ok||!e.guess)return toast(e.reason||'지금은 진화할 수 없어요.');if(!SJ_GEL.includes(k))return;
 confirmBox('오행 맞추기',ELK[k]+'의 기운으로 정할까요? 되돌릴 수 없어요.',()=>{const p2=P(),e2=evoCheck(p2);if(!p2||!e2.ok||!e2.guess)return;const ok=sjAns(p2)===k,to=ok?e2.list[0]:e2.dev[Math.floor(rnd()*e2.dev.length)];
  acc.sjLog=(acc.sjLog||[]).concat([{t:Date.now(),k:'guess',no:p2.no,pick:k,ok:ok?1:0,to}]).slice(-30);if(!ok)toast('기운이 어긋났어요… 다른 설화의 길로 접어들어요.');evoAnim(p2,to);});}
/* ---------- 진·극·멸 초월 ---------- */
/* 진: ★5 + 최대 레벨 · 극·멸: 중심부 6단계 공개 후(신수의 정수 · 확률 · 천장) */
const TR_RATE=[1,1,.3,.1],TR_PITY=[0,0,4,9];
function trNextNo(p){if(!p)return null;const b=TR_BASES_ALL.includes(p.no)?p.no:isTr(p.no)?FORMS[p.no].base:null;if(b==null)return null;const t=isTr(p.no)?FORMS[p.no].tr+1:1;return t<=3?trOf(b,t):null;}
function trTier(no){return isTr(no)?FORMS[no].tr:0;}
function trCost(p){const to=trNextNo(p);if(to==null)return null;const t=trTier(to),e=gEls(p.no).find(x=>x!=='yy')||'fire';
 return t===1?{c:500,it:{[KI[e]]:600,[KI.yy]:200}}:t===2?{c:1000,it:{tr_ess:20,[KI[e]]:300}}:{c:2000,it:{tr_ess:40,[KI[e]]:500,[KI.yy]:200}};}
function trOpen(t,to){return to!=null&&isTalTr(to)?relOn('tal'):t===1?relOn('jin'):relOn('geuk');}
function trOk(p){const to=trNextNo(p);if(to==null)return 'x';const t=trTier(to);if(!trOpen(t,to))return 'x';if((p.star||0)<5)return '★5 각성 후에 초월할 수 있어요';if(p.lv<maxLvP(p))return '최대 레벨에서 초월할 수 있어요';if(p.train||p.errand||p.sleep||p.sick!=null)return '쉬고 있을 때만 초월할 수 있어요';return '';}
function trBtn(p){const w=trOk(p);if(w==='x')return '';const to=trNextNo(p),C=trCost(p),t=trTier(to),pt=(acc.trPity||{})[p.born]||0;
 const tip=(w?'필요 조건을 달성하지 못했습니다.\n'+w+'\n':'')+NAMES[to]+'(으)로 초월'+(t>1?' · 성공 '+Math.round(TR_RATE[t]*100)+'% · 실패 '+pt+'/'+TR_PITY[t]+' (다 차면 확정)':'')+'\n필요: 환수코인 '+C.c+', '+Object.entries(C.it).map(([k,n])=>ITEMS[k].n+' '+n).join(', ');
 return '<span class="bbw" data-bt="'+esc(tip)+'"><button class="bigb evo trb" data-a="transcend" '+(w?'disabled':'')+'><img class="px" src="i/ui/ui_final_badge.png" alt=""><span>'+['','진','극','멸'][t]+' 초월</span></button></span>';}
function trDo(){const p=P();if(!p)return;const w=trOk(p);if(w)return toast(w==='x'?'초월할 수 없는 환수예요.':w);const to=trNextNo(p),C=trCost(p),t=trTier(to);
 const lack=[];if((acc.coins||0)<C.c)lack.push('환수코인');Object.entries(C.it).forEach(([k,n])=>{if((acc.inv[k]||0)<n)lack.push(ITEMS[k].n);});if(lack.length)return toast(lack.join(', ')+'이(가) 부족해요.');
 confirmBox(['','진','극','멸'][t]+' 초월',esc(NAMES[p.no])+'을(를) '+esc(NAMES[to])+'(으)로 초월할까요?\n재료: 환수코인 '+C.c+', '+Object.entries(C.it).map(([k,n])=>ITEMS[k].n+' ×'+n).join(', ')+(t>1?'\n성공 '+Math.round(TR_RATE[t]*100)+'% · 실패하면 재료 절반을 돌려받아요':'')+'\n레벨·장비·호감도·별은 그대로예요. 되돌릴 수 없어요.',()=>{
  const p2=P();if(!p2||trOk(p2)||trNextNo(p2)!==to)return;acc.coins-=C.c;Object.entries(C.it).forEach(([k,n])=>{acc.inv[k]-=n;});
  if(!p2.born)p2.born=Date.now();acc.trPity=acc.trPity||{};const pt=acc.trPity[p2.born]||0,win=t===1||pt>=TR_PITY[t]||rnd()<TR_RATE[t];
  acc.trLog=(acc.trLog||[]).concat([{t:Date.now(),from:p2.no,to,win:win?1:0,pity:pt}]).slice(-30);
  if(!win){acc.trPity[p2.born]=pt+1;acc.coins+=Math.floor(C.c/2);Object.entries(C.it).forEach(([k,n])=>{acc.inv[k]+=Math.floor(n/2);});SFX.play('sad');commit();return trFail(p2,to,pt+1,TR_PITY[t]);}
  delete acc.trPity[p2.born];trShow(p2,to);});}
function trFail(p,to,n,mx){const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal trmod" role="dialog" aria-label="초월 실패"><b class="serif" style="font-size:22px;color:#c9d8d5">초월 실패…</b><div class="trfx"><img class="px" src="'+img(p.no)+'" alt=""><i class="trsp fail"></i></div><p style="margin:0;color:#e8efe9">'+esc(NAMES[to])+'(으)로 오르지 못했어요. 재료 절반을 돌려받았어요.<br>실패 '+n+' / '+mx+' · 다 차면 다음 도전은 확정 성공이에요.</p><button class="btn" data-close="1">확인</button></div></div>';}
function trShow(p,to){const from=p.no,L=document.getElementById('layer');p.no=to;dexAdd(to);SFX.play('fanfare');commit();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal trmod" role="dialog" aria-label="초월"><b class="serif trh">초월!</b><div class="trfx"><i class="trsp up"></i><img class="px trnew" src="'+img(to)+'" alt=""></div><div class="trimg"><img class="px" src="'+img(from)+'" alt=""><span>➜</span><img class="px" src="'+img(to)+'" alt=""></div><p style="margin:0;color:#fff4d0">'+esc(NAMES[from])+'이(가) <b>'+esc(NAMES[to])+'</b>(으)로 초월했어요!<br>'+gradeOf(to)+' 등급 · 별이 무지개빛으로 바뀌었어요.</p><button class="btn" data-close="1">확인</button></div></div>';}
/* 진화 버튼에서 삼재 특수 진화로 나눠 보내요 */
function nlEvolve(p,e){if(e.fuse){sjFuseModal(p,e.list[0]);return true;}if(e.guess){sjGuessModal(p,e);return true;}return false;}
/* 아직 그림이 없는 신규 환수·명패는 대신 그림으로 (그림을 올리면 자동으로 바뀌어요) */
try{document.addEventListener('error',ev=>{const el=ev.target;if(!el||el.tagName!=='IMG'||el.dataset.nlfb)return;const s=el.getAttribute('src')||'';
 if(/(^|\/)h\/(4(09|[1-9]\d)|5\d\d|\d\d\d?-0[123]|s05-\d\d)\.gif/.test(s)){el.dataset.nlfb=1;el.src='i/nl_wait.png?'+IMG_V;}
 else if(/(^|\/)t\/trial\/[a-z]+_\d[abcx]\.png/.test(s)){el.dataset.nlfb=1;el.src='i/nl_wait.png?'+IMG_V;}
 else if(/t\/trial\/ui_trial_ticket/.test(s)){el.dataset.nlfb=1;el.src='t/ui_ticket.png';}
 else if(/t\/trial\/ui_trial_token/.test(s)){el.dataset.nlfb=1;el.src='i/q.png';}},true);}catch(e){}
