/* ================= 환수 야바위 (하루 1번) ================= */
/* 놀아주기 = 환수 야바위: 환수마다 하루 1번 호감도 +10, 환수코인 보상은 하루 1번 */
const YB_REWARD=5;
function ybStart(p){const ad=accDaily();if(!p)return;const d=daily(p);if(d.play)return;d.play=1;addAff(p,10);save();
 const L=document.getElementById('layer'),X=[18,50,82];let slot=[0,1,2],hid=Math.floor(rnd()*3),phase='show';
 L.innerHTML='<div class="overlay"><div class="ybox">'+pgHead('yb')+'<div class="ystage" id="yst"><img class="px ypet" id="ypet" src="'+img(p.no)+'" alt="" style="left:'+X[hid]+'%">'+[0,1,2].map(k=>'<div class="ycup" id="yc'+k+'" data-cup="'+k+'" style="left:'+X[k]+'%"></div>').join('')+'</div><div class="ymsg" id="ymsg">'+esc(NAMES[p.no])+'이(가) 그릇 아래로 숨어요!</div><div id="ybtn"></div></div></div>';
 const $=id=>document.getElementById(id),cup=k=>$('yc'+k);
 [0,1,2].forEach(k=>cup(k).classList.add('up'));
 setTimeout(()=>{[0,1,2].forEach(k=>cup(k).classList.remove('up'));SFX.play('thud');setTimeout(()=>{const pe=$('ypet');if(pe)pe.classList.add('hid');},350);},1100);
 const swaps=[];for(let n=0;n<14;n++){const a=Math.floor(rnd()*3);let b=Math.floor(rnd()*2);if(b>=a)b++;swaps.push([a,b]);}
 let n=0;const pet=$('ypet');
 function doSwap(){if(!$('yst'))return;if(n>=swaps.length){phase='pick';$('ymsg').textContent='어느 그릇에 숨었을까? 골라 보세요!';[0,1,2].forEach(k=>cup(k).classList.add('pickable'));return;}
  const [sa,sb]=swaps[n++],ca=slot[sa],cb=slot[sb],dur=Math.max(140,480-n*34);[ca,cb].forEach(c=>{cup(c).style.transition='left '+dur+'ms ease-in-out, transform '+dur+'ms ease-in-out';});
  slot[sa]=cb;slot[sb]=ca;cup(ca).style.left=X[sb]+'%';cup(cb).style.left=X[sa]+'%';cup(ca).style.transform='translate(-50%,-22%)';cup(cb).style.transform='translate(-50%,8%)';
  if(ca===hid||cb===hid){const nh=ca===hid?sb:sa;pet.style.transition='left '+dur+'ms ease-in-out';pet.style.left=X[nh]+'%';}
  SFX.play('tap');setTimeout(()=>{cup(ca).style.transform='';cup(cb).style.transform='';setTimeout(doSwap,60);},dur);}
 setTimeout(()=>{$('ymsg').textContent='섞는 중…';doSwap();},1800);
 $('yst').onclick=ev=>{const c=ev.target.closest('.ycup');if(!c||phase!=='pick')return;phase='done';const k=+c.dataset.cup,win=k===hid;[0,1,2].forEach(q=>{cup(q).classList.remove('pickable');});c.classList.add('up');pet.classList.remove('hid');if(!win)setTimeout(()=>cup(hid).classList.add('up'),500);
  if(win){const gc=!ad.game;if(gc){ad.game=1;acc.coins+=YB_REWARD;}SFX.play('fanfare');$('ymsg').innerHTML='<b style="color:#ffd36e">찾았다!</b> 호감도 +10'+(gc?' · 환수코인 +'+YB_REWARD:'');pet.classList.add('happy');}else{SFX.play('sad');$('ymsg').innerHTML='아쉬워요… 여기 숨어 있었어요! 그래도 즐거웠대요. 호감도 +10';}
  save();$('ybtn').innerHTML='<button class="btn" id="ybOk" style="background:#f0c75e;margin-top:8px">확인</button>';$('ybOk').onclick=()=>{closeLayer();commit();};};}

/* ===== 놀아주기 미니게임 (랜덤) ===== */
const PGAMES={yb:'환수 야바위',catch:'떡 받기',mem:'짝 맞추기',simon:'오행 따라하기'};
function pgHead(k){return '<div class="pghead"><img class="px" src="i/play/play_'+k+'.png?'+IMG_V+'" alt="" onerror="this.style.display=\'none\'"><b class="serif">'+PGAMES[k]+'</b></div>';}
function playStart(p){if(!p)return;const d=daily(p);if(d.play)return;const ks=Object.keys(PGAMES),k=ks[Math.floor(rnd()*ks.length)];
 if(k==='yb')return ybStart(p);d.play=1;addAff(p,10);save();({catch:pgCatch,mem:pgMem,simon:pgSimon})[k](p);}
function pgEnd(p,win,txt){const ad=accDaily(),$=id=>document.getElementById(id);let gc=false;if(win&&!ad.game){ad.game=1;acc.coins+=YB_REWARD;gc=true;}
 SFX.play(win?'fanfare':'sad');if($('ymsg'))$('ymsg').innerHTML=(win?'<b style="color:#ffd36e">'+txt+'</b> 호감도 +10'+(gc?' · 환수코인 +'+YB_REWARD:''):txt+' 그래도 즐거웠대요. 호감도 +10');
 const pe=$('ypet');if(pe&&win)pe.classList.add('happy');save();if($('ybtn')){$('ybtn').innerHTML='<button class="btn" id="ybOk" style="background:#f0c75e;margin-top:8px">확인</button>';$('ybOk').onclick=()=>{closeLayer();commit();};}}
/* 떡 받기: 20초 동안 떨어지는 먹이를 바구니로 받기 (12개 이상이면 성공, 돌은 -2) */
function pgCatch(p){const L=document.getElementById('layer'),GOAL=12,TIME=20000,goods=['food_1','food_2','food_3','food_4','food_5'].filter(k=>ITEMS[k]).map(k=>ITEMS[k].img);if(!goods.length)goods.push('i/act_feed.png');
 L.innerHTML='<div class="overlay"><div class="ybox">'+pgHead('catch')+'<div class="pgst cst" id="cst"><img class="px pgbg" src="i/play/catch_bg.png?'+IMG_V+'" alt="" onerror="this.src=\'i/yb_bg.png\'"><img class="px ypet cpet" id="ypet" src="'+img(p.no)+'" alt=""><img class="px cbask" id="cbask" src="i/play/catch_basket.png?'+IMG_V+'" alt="" onerror="this.src=\'i/bag1.png\'"><div class="chud"><span>받은 개수 <b id="csc">0</b> / '+GOAL+'</span><span>남은 시간 <b id="ctm">20</b>초</span></div></div><div class="ymsg" id="ymsg">'+esc(NAMES[p.no])+'이(가) 떡을 던져 줘요! 바구니를 좌우로 움직여 받으세요 (마우스·손가락·←→)</div><div id="ybtn"></div></div></div>';
 const st=document.getElementById('cst'),bk=document.getElementById('cbask');let bx=50,score=0,items=[],t0=performance.now()+1500,last=t0,spawnT=t0,done=false;
 const setX=x=>{bx=Math.max(8,Math.min(92,x));bk.style.left=bx+'%';};setX(50);
 st.onpointermove=e=>{const r=st.getBoundingClientRect();setX((e.clientX-r.left)/r.width*100);};st.onpointerdown=st.onpointermove;
 const key=e=>{if(e.key==='ArrowLeft')setX(bx-7);if(e.key==='ArrowRight')setX(bx+7);};addEventListener('keydown',key);
 function spawn(){const bad=rnd()<.22,el=document.createElement('img');el.className='px citem'+(bad?' bad':'');el.src=bad?'i/play/catch_bad.png?'+IMG_V:goods[Math.floor(rnd()*goods.length)];if(bad)el.onerror=()=>{el.onerror=null;el.src='i/q.png';};
  const it={x:8+rnd()*84,y:-8,v:22+rnd()*14+(performance.now()-t0)/1000*1.6,bad,el};el.style.left=it.x+'%';st.appendChild(el);items.push(it);}
 function tick(now){if(done||!document.getElementById('cst')){removeEventListener('keydown',key);return;}const dt=Math.min(.05,(now-last)/1000);last=now;
  if(now<t0){requestAnimationFrame(tick);return;}const left=Math.max(0,TIME-(now-t0));document.getElementById('ctm').textContent=Math.ceil(left/1000);
  if(now>=spawnT){spawn();spawnT=now+Math.max(330,700-(now-t0)/40);}
  items=items.filter(it=>{it.y+=it.v*dt;it.el.style.top=it.y+'%';if(it.y>=78&&it.y<=90&&Math.abs(it.x-bx)<9){it.el.remove();if(it.bad){score=Math.max(0,score-2);SFX.play('thud');bk.classList.add('ouch');setTimeout(()=>bk.classList.remove('ouch'),250);}else{score++;SFX.play('tap');}document.getElementById('csc').textContent=score;return false;}if(it.y>100){it.el.remove();return false;}return true;});
  if(left<=0){done=true;removeEventListener('keydown',key);items.forEach(it=>it.el.remove());pgEnd(p,score>=GOAL,score>=GOAL?score+'개나 받았어요!':score+'개… 조금 모자랐어요.');return;}
  requestAnimationFrame(tick);}
 requestAnimationFrame(tick);}
/* 짝 맞추기: 카드 8장(4쌍), 틀려도 5번까지 */
function pgMem(p){const L=document.getElementById('layer'),pool=['ki_fire','ki_water','ki_wood','ki_earth','ki_metal','ki_yy'].filter(k=>ITEMS[k]).sort(()=>rnd()-.5).slice(0,4),deck=pool.concat(pool).sort(()=>rnd()-.5),MAXM=5;
 L.innerHTML='<div class="overlay"><div class="ybox">'+pgHead('mem')+'<div class="pgst mst"><div class="mgrid" id="mgr">'+deck.map((k,i)=>'<button class="mcard" data-mi="'+i+'"><span class="mb"><img class="px" src="i/play/mem_back.png?'+IMG_V+'" alt="" onerror="this.style.display=\'none\'"></span><span class="mf"><img class="px" src="'+ITEMS[k].img+'" alt=""></span></button>').join('')+'</div></div><div class="ymsg" id="ymsg">같은 기운 카드 두 장을 찾아 주세요! 남은 실수 <b id="mmis">'+MAXM+'</b></div><div id="ybtn"><img class="px ypet mpet" id="ypet" src="'+img(p.no)+'" alt=""></div></div></div>';
 let open=[],matched=0,miss=0,lock=true,done=false;const cards=[...document.querySelectorAll('.mcard')];
 cards.forEach(c=>c.classList.add('fl'));setTimeout(()=>{cards.forEach(c=>c.classList.remove('fl'));lock=false;},1600);
 document.getElementById('mgr').onclick=e=>{const c=e.target.closest('.mcard');if(!c||lock||done||c.classList.contains('fl'))return;c.classList.add('fl');SFX.play('tap');open.push(c);if(open.length<2)return;
  const [a,b]=open;open=[];if(deck[+a.dataset.mi]===deck[+b.dataset.mi]){a.classList.add('ok');b.classList.add('ok');matched++;if(matched===pool.length){done=true;pgEnd(p,true,'전부 맞혔어요!');}}
  else{miss++;document.getElementById('mmis').textContent=Math.max(0,MAXM-miss);lock=true;setTimeout(()=>{a.classList.remove('fl');b.classList.remove('fl');lock=false;if(miss>=MAXM&&!done){done=true;cards.forEach(c=>c.classList.add('fl'));pgEnd(p,false,'실수를 다 썼어요…');}},650);}};}
/* 오행 따라하기: 환수가 보여 주는 순서를 그대로 누르기 (3→4→5개) */
function pgSimon(p){const L=document.getElementById('layer'),EL5=['fire','water','wood','earth','metal'].filter(e=>ITEMS[KI[e]]);
 L.innerHTML='<div class="overlay"><div class="ybox">'+pgHead('simon')+'<div class="pgst sst"><img class="px pgbg" src="i/play/simon_bg.png?'+IMG_V+'" alt="" onerror="this.src=\'i/yb_bg.png\'"><img class="px ypet spet" id="ypet" src="'+img(p.no)+'" alt=""><div class="srow" id="srow">'+EL5.map(e=>'<button class="sbtn" data-se="'+e+'" disabled><img class="px" src="'+ITEMS[KI[e]].img+'" alt=""><small>'+ELK[e]+'</small></button>').join('')+'</div></div><div class="ymsg" id="ymsg">'+esc(NAMES[p.no])+'이(가) 오행 순서를 보여 줘요. 잘 보고 따라 눌러 주세요!</div><div id="ybtn"></div></div></div>';
 const seq=[];let inp=0,round=0,done=false;const bt=e=>document.querySelector('.sbtn[data-se="'+e+'"]'),all=()=>[...document.querySelectorAll('.sbtn')];
 const flash=(e,ms)=>{const b=bt(e);if(!b)return;b.classList.add('lit');SFX.play('tap');setTimeout(()=>b.classList.remove('lit'),ms);};
 function next(){if(!document.getElementById('srow'))return;round++;const want=round+2;while(seq.length<want)seq.push(EL5[Math.floor(rnd()*EL5.length)]);inp=0;all().forEach(b=>b.disabled=true);document.getElementById('ymsg').textContent=round+'단계 · 잘 보세요! ('+want+'개)';
  const gap=Math.max(420,700-round*90);seq.forEach((e,i)=>setTimeout(()=>flash(e,gap-120),600+i*gap));setTimeout(()=>{if(done)return;all().forEach(b=>b.disabled=false);document.getElementById('ymsg').textContent='이제 따라 눌러 보세요! ('+want+'개)';},600+seq.length*gap);}
 document.getElementById('srow').onclick=e=>{const b=e.target.closest('.sbtn');if(!b||b.disabled||done)return;const v=b.dataset.se;flash(v,220);
  if(v!==seq[inp]){done=true;all().forEach(x=>x.disabled=true);setTimeout(()=>flash(seq[inp],600),300);pgEnd(p,false,'앗, 순서가 달랐어요… ('+round+'단계)');return;}
  inp++;if(inp>=seq.length){all().forEach(x=>x.disabled=true);if(round>=3){done=true;pgEnd(p,true,'3단계 모두 성공!');}else setTimeout(next,700);}};
 setTimeout(next,900);}
function resultOverlay(){const R=S.resShow;if(!R||R.k!=='tr')return '';const i=R.i;if(!acc.slots[i]||!acc.slots[i].result){S.resShow=null;return '';}const p=acc.slots[i];let res='';{const r=p.result;SFX.once(i+'|'+r.spot+'|'+r.exp+'|'+r.lvTo+'|'+r.out,r.out);if(r.lvTo>r.lvFrom)setTimeout(()=>SFX.play('lvup'),0);const EL_=r.encs||(r.enc?[r.enc]:[]);EL_.forEach((k,j)=>setTimeout(()=>SFX.play({luck:'coins',egg:'egg',gear:'equip',kifind:'magic',susluck:'magic',blesssec:'up'}[k]||'heal'),900+j*600));const encN={bless:'성수의 축복 (경험치 ×1.5)',luck:'뜻밖의 행운 (환수코인 +'+r.coins+')',snack:'선녀의 간식 (포만감·목마름 +30)',lost:'길 잃은 기운 (무작위 오행 게이지 +1)',kifind:'기운 무더기 ('+(r.kiK?ELK[r.kiK]:'')+'의 기운 +3)',dosa:'도사의 집중수련 (레벨 +1)',egg:'환수 알 발견! ('+(r.eggBag?'가방에 보관했어요':'빈 슬롯에 알이 들어왔어요')+')',gear:'떠돌이 장비 (일반 '+(TN[r.gearT]||'장비')+' 획득)',secret:'비기 발견 (즉시완료비서 +1)',susluck:'수상한 행운 ('+(ITEMS[r.susK]?ITEMS[r.susK].n:'수상한 기운')+' +1)',blesssec:'축복비서 발견 (강화축복비서 +1)'};
  res='<div class="overlay"><div class="modal" role="dialog" aria-label="수련 결과" style="'+(r.m!=null&&TMAP[r.m]?'background-image:linear-gradient(180deg,rgba(14,26,30,.82),rgba(14,26,30,.95)),url('+TMAP[r.m].img+');background-size:cover':'')+'"><span style="font-size:12px;color:#f0c75e;letter-spacing:2px">'+esc(r.spot)+' 수련 결과</span><span class="serif" style="font-size:34px;font-weight:700;color:'+(r.out==='fail'?'#c9d8d5':'#ffd36e')+'">'+{fail:'실패…',ok:'성공',great:'대성공!'}[r.out]+'</span><img class="px" src="'+img(p.no)+'" alt="" width="96" height="96" style="object-fit:contain">'+(EL_.length>1?'<span style="color:#ffd36e;font-weight:700">✨ 인카운트 '+EL_.length+'개 동시 발생!</span>':'')+EL_.map(k=>'<div class="chip" style="background:rgba(255,255,255,.08);border:1px solid rgba(240,199,94,.5);color:#fff8e6">인카운트 · '+encN[k]+'</div>').join('')+(r.noExp?'<span style="color:#ff8a7a;font-size:13px">전투력 차이가 너무 커서 경험치를 얻지 못했어요</span>':'')+'<b style="font-size:22px">+'+fmt(r.exp)+' EXP</b><span class="muted" style="color:#c9d8d5">Lv '+r.lvFrom+' → '+r.lvTo+(r.max?' (MAX)':'')+'</span><button class="btn" data-ack="'+i+'" style="background:#f0c75e">확인</button></div></div>';}return res;}

