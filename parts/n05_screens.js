/* ================= 화면 ================= */

/* ================= 우편함 ================= */
function mailParts(m){const a=[];if(m.coins)a.push('환수코인 '+fmt(m.coins));if(m.evc)a.push('이벤트 코인 '+fmt(m.evc));if(m.eggs)a.push('환수 알 ×'+m.eggs);if(m.yyEggs)a.push('음양알 ×'+m.yyEggs);Object.entries(m.items||{}).forEach(([k,n])=>{if(ITEMS[k]&&n>0)a.push(ITEMS[k].n+' ×'+n);});(m.gear||[]).forEach(g=>a.push(GN[g.g]+' '+(g.t==='n'?(g.o&&NG_OPT[g.o]?NG_OPT[g.o].n+'의 ':'')+'노리개':TN[g.t])+' +'+g.p));(m.pets||[]).forEach(pt=>{if(NAMES[pt.no])a.push('환수 '+NAMES[pt.no]+' Lv.'+pt.lv);});return a;}
function mailIcons(m){let h='';if(m.coins)h+='<span class="mchip"><img class="px" src="i/ui/icon_coin.png" alt="">'+fmt(m.coins)+'</span>';if(m.evc)h+='<span class="mchip"><img class="px" src="i/ev_coin.png" alt="">이벤트 코인 '+fmt(m.evc)+'</span>';if(m.eggs)h+='<span class="mchip"><img class="px" src="h/00.gif" alt="">환수 알 ×'+m.eggs+'</span>';if(m.yyEggs)h+='<span class="mchip"><img class="px" src="h/146.gif" alt="">음양알 ×'+m.yyEggs+'</span>';Object.entries(m.items||{}).forEach(([k,n])=>{if(ITEMS[k]&&n>0)h+='<span class="mchip"><img class="px" src="'+ITEMS[k].img+'" alt="">'+esc(ITEMS[k].n)+' ×'+n+'</span>';});(m.gear||[]).forEach(g=>{h+='<span class="mchip"><img class="px" src="'+(g.t==='n'?(g.o&&NG_OPT[g.o]?gearImg(g):'eq/n.gif'):gearImg(g))+'" alt=""><b class="c'+g.g+'">'+GN[g.g]+' '+(g.t==='n'?(g.o&&NG_OPT[g.o]?NG_OPT[g.o].n+'의 ':'')+'노리개':TN[g.t])+' +'+g.p+'</b></span>';});(m.pets||[]).forEach(pt=>{if(NAMES[pt.no])h+='<span class="mchip mpet"><img class="px" src="'+img(pt.no)+'" alt=""><b>'+esc(NAMES[pt.no])+'</b> Lv.'+pt.lv+'</span>';});return h;}
function newMailId(){return 'm'+Date.now().toString(36)+Math.floor(rnd()*1e6).toString(36);}

/* ================= 출석부 ================= */
const ATT=[{k:'sus_s'},{k:'sec_bless'},{k:'sec_active'},{k:'tal_time'},{k:'sus_m'},{k:'sus_l'},{egg:1}];
function attReward(r){return r.egg?{n:'환수 알',img:'h/00.gif'}:{n:ITEMS[r.k].n,img:ITEMS[r.k].img};}
function attCheck(){if(MODE!=='player'||!acc)return 0;const t=dayKey(now()),y=dayKey(now()-24*H),a=acc.att||{last:null,streak:0};if(a.last===t)return 0;
 const AL=attList(),st=a.last===y&&a.streak<AL.length?a.streak+1:1;acc.att={last:t,streak:st};rwGive(AL[st-1]);S.rlAtt=relicAtt();
 return st;}
function attModal(fresh,pg){const a=acc.att||{streak:0},st=a.last===dayKey(now())?a.streak:0,AL=attList(),last=AL.length-1;const L=document.getElementById('layer');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal att" role="dialog" aria-label="출석부"><b class="serif" style="font-size:24px;color:#ffd36e">출석부</b><p style="margin:0;color:#e8fff8">'+(st?'연속 <b style="color:#ffd36e">'+st+'일째</b> 출석 중!':'오늘 아직 출석하지 않았어요.')+'</p>'+
 '<div class="attgrid">'+AL.map((r,i)=>{const w=rwInfo(r),on=i<st,now_=fresh&&i===st-1;return '<div class="attc'+(on?' on':'')+(i===last?' big':'')+'"><span class="attd">'+(i+1)+'일차</span><img class="px" src="'+w.img+'" alt=""><small>'+esc(w.n)+'</small>'+(on?'<span class="seal7'+(now_?' drop':'')+'">完</span>':'')+'</div>';}).join('')+'</div>'+
 (fresh&&st?'<p style="margin:0;color:#ffd36e;font-weight:700">오늘의 보상: '+esc(rwInfo(AL[st-1]).n)+' 획득!'+(AL[st-1].egg?' (알은 가방에 보관했어요)':'')+'</p>':'')+
 (fresh&&S.rlAtt?'<p class="attpass">유물 보상: <b>'+esc(rlAttTxt(S.rlAtt))+'</b> 받았어요!</p>':'')+(pg?'<p class="attpass">월정액 '+pg.d+'일차 보상: <b>'+esc(rwInfo(pg.r).n)+'</b> 받았어요! <small>(남은 '+passLeft(S.pass)+'일)</small></p>':'')+
 '<small style="color:#c9d8d5">매일 오전 6시에 새 출석이 열려요. 하루라도 빠지면 1일차부터 다시 시작해요.</small><button class="btn" data-close="1" style="background:#f0c75e">확인</button></div></div>';
 if(fresh||pg)setTimeout(()=>SFX.play(st===AL.length?'fanfare':'egg'),350);}
/* ================= 도감 컬렉션 (해방하면 불이 들어와요) ================= */
function colPath(a,b){const r=[];let x=b;while(x!=null){r.unshift(x);if(x===a)break;x=FORMS[x].parent;}return r[0]===a?r:[a,b];}
function vMail(){const ms=(acc.mail||[]).slice().sort((a,b)=>b.t-a.t);
 return '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><div class="pgtitle t-mail serif" style="margin:0">우편함</div>'+(ms.length>1?'<button class="btn teal" data-mclaim="*">모두 받기 ('+ms.length+')</button>':'')+'</div>'+
 (ms.length?'<div class="mlist">'+ms.map(m=>'<div class="card mail'+(m.gift?' mgift':'')+'"><div class="mhead"><b class="serif" style="font-size:18px">'+(m.gift?'<img class="px mgic" src="i/gift/mail_gift.png" alt="">':'')+esc(m.gift?String(m.title||'').replace(/^🎁 /,''):m.title||'우편')+'</b><small class="muted">'+esc(m.from||'운영자')+' · '+new Date(m.t).toLocaleDateString('ko-KR')+'</small></div>'+(m.msg?'<p style="margin:6px 0;white-space:pre-wrap;white-space:pre-line">'+esc(m.msg)+'</p>':'')+'<div class="mchips">'+mailIcons(m)+'</div><div style="text-align:right;margin-top:8px"><button class="btn" data-mclaim="'+esc(m.id)+'">'+(mailParts(m).length?'받기':'확인')+'</button></div></div>').join('')+'</div>'
 :'<div class="card" style="text-align:center;padding:40px 16px"><img class="px" src="i/ui4/mail_empty.png" alt="" style="width:160px;height:120px"><p class="muted">받은 우편이 없어요.</p></div>');}
function claimMail(id){const list=acc.mail||[];const want=id==='*'?list.slice().sort((a,b)=>a.t-b.t):list.filter(m=>m.id===id);if(!want.length)return;const got=[],done=new Set();let free=acc.slots.filter(q=>!q).length,blocked=0;
 let pSlot=acc.slots.filter(q=>!q).length,pVil=Math.max(0,vilCap()-vilCount()),held=0,gotPets=0;
 want.forEach(m=>{const e=(m.eggs||0)+(m.yyEggs||0);const pn=(m.pets||[]).filter(pt=>NAMES[pt.no]&&FORMS[pt.no]).length;if(pn>pSlot+pVil){held++;return;}
  (m.pets||[]).forEach(pt=>{if(!NAMES[pt.no]||!FORMS[pt.no])return;const np=newPet(pt.no);np.lv=Math.min(maxLvP(np),Math.max(1,pt.lv||1));dexAdd(pt.no);gotPets++;const k=acc.slots.findIndex(q=>!q);if(k>=0){acc.slots[k]=np;acc.notice[k]=null;pSlot--;}else{vilInit();restIn(np);np.vb=null;const c=vilFreeCell(petSz(np));np.vx=c[0];np.vy=c[1];acc.vil.pets.push(np);pVil--;}});
  if(m.coins)acc.coins+=m.coins;if(m.evc)acc.evc=(acc.evc||0)+m.evc;Object.entries(m.items||{}).forEach(([k,n])=>{if(ITEMS[k]&&n>0)acc.inv[k]=(acc.inv[k]||0)+n;});(m.gear||[]).forEach(g=>{const n=gearNew(g.t,g.g);if(g.t==='n'&&g.o&&NG_OPT[g.o]){n.o=g.o;n.subs=[];ngFill(n);}if(g.t==='b'&&BELL[g.k])n.k=g.k;n.p=g.p||0;acc.gear.push(n);});
  for(let j=0;j<e;j++){if(giveEgg(j<(m.eggs||0)?0:146)<0)blocked++;}
  got.push(...mailParts(m));done.add(m.id);});
 acc.mail=list.filter(m=>!done.has(m.id));
 
 if(held)toast('환수를 둘 자리가 없어서 우편 '+held+'통은 남겨 뒀어요. 성장 슬롯이나 마을 자리를 비운 뒤 다시 받아 주세요.');
 if(got.length){SFX.play(gotPets||got.some(t=>t.startsWith('환수 알')||t.startsWith('음양알'))?'egg':'coins');toast('받았어요! '+got.slice(0,4).join(', ')+(got.length>4?' 외 '+(got.length-4)+'개':'')+(blocked?' (알 '+blocked+'개는 가방에 보관했어요)':''));}else SFX.play('ok');
 commit();}

