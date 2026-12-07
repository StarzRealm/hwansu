/* ================= 코인 선물 (유저 ↔ 유저) ================= */
const GIFT={day:5,max:1000,min:10,msg:30};
const GF={hist:null,loading:0,last:0};
function giftToday(){const d=dayKey(now());const g=acc.gift||{};return g.d===d?g:{d,n:0,c:0};}
function giftCard(){const g=giftToday(),left=Math.max(0,GIFT.day-g.n);
 return '<div class="card giftc" style="flex:1 1 360px"><img class="gifticon px" src="i/gift/gift_icon.png" alt=""><h2>코인 선물</h2><p class="muted">다른 환수지기에게 환수코인을 선물해요. 받은 사람의 <b>우편함</b>으로 도착해요.</p>'+
 '<form data-form="gift" class="giftf"><label class="f giftto">받는 사람<input type="text" name="to" placeholder="아이디 또는 닉네임" maxlength="40" required></label>'+
 '<label class="f">코인<input type="number" name="c" min="'+GIFT.min+'" max="'+Math.min(GIFT.max,acc.coins)+'" step="1" placeholder="'+GIFT.min+'~'+fmt(GIFT.max)+'" required></label>'+
 '<div class="giftq">'+[10,100,500,1000].map((v,i)=>'<button type="button" class="giftqb" data-giftq="'+v+'" style="--i:'+i+'"><b>'+(i===3?'최대':fmt(v))+'</b></button>').join('')+'</div>'+
 '<label class="f giftm">한마디 (선택)<input type="text" name="msg" maxlength="'+GIFT.msg+'" placeholder="고마워요!"></label>'+
 '<button class="giftsend"'+(left?'':' disabled')+'><b>선물하기</b></button></form>'+
 '<p class="muted">오늘 남은 선물 '+left+'/'+GIFT.day+'회 · 한 번에 '+GIFT.min+'~'+fmt(GIFT.max)+'코인 · 보낸 코인은 되돌릴 수 없어요.</p>'+
 giftHist()+'</div>';}
function giftHist(){if(!GF.hist){giftLoad();return '<p class="muted">선물 기록을 불러오는 중…</p>';}
 if(!GF.hist.length)return '<p class="muted">아직 주고받은 선물이 없어요.</p>';
 return '<div class="gifth"><b>최근 선물 기록</b>'+GF.hist.slice(0,10).map(x=>{const out=x.from===acc.uid;return '<div class="gifti '+(out?'gout':'gin')+'" title="'+esc(new Date(x.t).toLocaleString('ko-KR')+(x.msg?' · '+x.msg:''))+'"><span>'+(out?'보냄 → '+esc(x.toNick||x.toId):'받음 ← '+esc(x.fromNick||x.fromId))+'</span><b>'+(out?'-':'+')+fmt(x.c)+'</b><small>'+new Date(x.t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})+(x.msg?' · '+esc(x.msg):'')+(out&&!x.st?' · 아직 안 받음':'')+'</small></div>';}).join('')+'</div>';}
async function giftLoad(force){if(!db||!acc||GF.loading)return;if(GF.hist&&!force)return;GF.loading=1;
 try{const [a,b]=await Promise.all([db.collection('gifts').where('from','==',acc.uid).get(),db.collection('gifts').where('to','==',acc.uid).get()]);
  GF.hist=a.docs.concat(b.docs).map(d=>Object.assign({_id:d.id},d.data())).sort((x,y)=>y.t-x.t).slice(0,30);}catch(e){GF.hist=[];}
 GF.loading=0;if(view==='code')render();}
async function giftFind(q){const tries=[['id',q],['nick',q]];
 for(const [f,v] of tries){try{const r=await db.collection('villages').where(f,'==',v).get();const us=r.docs.map(d=>d.data()).filter(u=>u&&u.uid);if(us.length===1)return us[0];if(us.length>1)return {many:1};}catch(e){}}
 return null;}
async function giftSubmit(fd){const q=String(fd.get('to')||'').trim(),c=Math.floor(Number(fd.get('c'))),msg=String(fd.get('msg')||'').trim().slice(0,GIFT.msg);
 if(!q)return toast('받는 사람을 적어 주세요.');
 if(!(c>=GIFT.min&&c<=GIFT.max))return toast('선물은 한 번에 '+GIFT.min+'~'+fmt(GIFT.max)+'코인까지 보낼 수 있어요.');
 if(acc.coins<c)return toast('환수코인이 부족해요.');
 if(giftToday().n>=GIFT.day)return toast('오늘은 더 선물할 수 없어요. 내일 다시 보내 주세요.');
 const u=await giftFind(q);
 if(!u)return toast('그런 환수지기를 찾지 못했어요. 아이디를 확인해 주세요. (마을을 한 번이라도 연 사람만 받을 수 있어요)');
 if(u.many)return toast('같은 닉네임이 여러 명이에요. 아이디로 적어 주세요.');
 if(u.uid===acc.uid)return toast('나에게는 선물할 수 없어요.');
 GF.pend={u,c,msg};const L=document.getElementById('layer');L.innerHTML='<div class="overlay"><div class="giftmodal" role="dialog" aria-label="코인 선물"><b class="serif">코인 선물</b><p><b>'+esc(u.nick||u.id)+'</b> <small>('+esc(u.id)+')</small>님에게<br>환수코인 <em>'+fmt(c)+'</em>개를 보낼까요?</p>'+(msg?'<p class="giftmsg">「'+esc(msg)+'」</p>':'')+'<small class="muted">보낸 코인은 되돌릴 수 없어요.</small><div class="giftmb"><button class="giftsend" data-giftok="1"><b>보내기</b></button><button class="btn ghost" data-giftno="1">취소</button></div></div></div>';}
async function giftSend(u,c,msg){if(busy)return;busy=true;try{
 if(acc.coins<c)return toast('환수코인이 부족해요.');const g=giftToday();if(g.n>=GIFT.day)return toast('오늘은 더 선물할 수 없어요.');
 acc.coins-=c;acc.gift={d:g.d,n:g.n+1,c:g.c+c};await commit();
 const doc={from:acc.uid,fromId:acc.id,fromNick:acc.nick||acc.id,to:u.uid,toId:u.id,toNick:u.nick||u.id,c,msg,t:Date.now(),st:0};
 try{await db.collection('gifts').add(doc);}catch(e){acc.coins+=c;acc.gift={d:g.d,n:g.n,c:g.c};await commit();return toast('선물을 보내지 못했어요. 코인은 돌려드렸어요.');}
 SFX.play('coins');toast('🎁 '+(u.nick||u.id)+'님에게 '+fmt(c)+'코인을 선물했어요!');
 GF.hist=[Object.assign({_id:'n'+doc.t},doc)].concat(GF.hist||[]);render();
}finally{busy=false;}}
/* 받은 선물 → 우편함 */
async function giftCheck(){if(!db||!acc||MODE!=='player'||S.kicked)return;const t=Date.now();if(t-GF.last<20000)return;GF.last=t;
 let r;try{r=await db.collection('gifts').where('to','==',acc.uid).where('st','==',0).get();}catch(e){return;}
 if(!r||!r.docs.length)return;const ms=[];
 for(const d of r.docs){const x=d.data();if(!x||!(x.c>0))continue;
  try{await db.doc('gifts/'+d.id).update({st:1,ct:Date.now()});}catch(e){continue;}
  ms.push(stampMail({gift:1,title:'🎁 '+(x.fromNick||x.fromId)+'님의 선물',from:x.fromNick||x.fromId,msg:x.msg||'환수코인을 선물했어요!',coins:x.c}));}
 if(!ms.length)return;acc.mail=(acc.mail||[]).concat(ms);await commit();SFX.play('egg');
 giftArrive(ms);GF.hist=null;}
function giftArrive(ms){const L=document.getElementById('layer');if(!L||L.innerHTML.trim()||document.getElementById('ocw')){toast('🎁 선물이 '+ms.length+'개 도착했어요! 우편함을 확인해 주세요.');return;}
 const tot=ms.reduce((a,m)=>a+(m.coins||0),0),fr=[...new Set(ms.map(m=>m.from))];
 L.innerHTML='<div class="overlay" data-giftno="1"><div class="giftarr"><div class="giftarrt"><b class="serif">선물이 도착했어요!</b><p>'+esc(fr.slice(0,2).join(', '))+(fr.length>2?' 외 '+(fr.length-2)+'명':'')+'님이 환수코인 <em>'+fmt(tot)+'</em>개를 보냈어요'+(ms.length===1&&ms[0].msg?'<br><small>「'+esc(ms[0].msg)+'」</small>':'')+'</p><div class="giftmb"><button class="giftsend" data-giftmail="1"><b>우편함 가기</b></button><button class="btn ghost" data-giftno="1">닫기</button></div></div></div></div>';}
let giftTimer=0;function giftStart(){if(giftTimer)return;giftTimer=setInterval(()=>{if(document.visibilityState==='visible')giftCheck();},180000);setTimeout(giftCheck,2500);setTimeout(()=>{try{if(MODE==='player'&&acc){twState();twClawRemote();}}catch(e){}},3000);}
if(/[?&](test|mock)/.test(location.search))window.__GF={db:()=>db,GF,giftCheck,giftLoad,render:()=>render()};

document.addEventListener('click',e=>{const t=e.target.closest('[data-giftq],[data-giftok],[data-giftno],[data-giftmail]');if(!t)return;
 if(t.dataset.giftq){e.preventDefault();const i=document.querySelector('form[data-form=gift] [name=c]');if(i){const v=+t.dataset.giftq;i.value=v>=1000?Math.min(GIFT.max,Math.max(GIFT.min,acc.coins)):v;}return;}
 if(t.dataset.giftok){const p=GF.pend;GF.pend=null;closeLayer();if(p)giftSend(p.u,p.c,p.msg);return;}
 if(t.dataset.giftmail){closeLayer();view='mail';render();return;}
 if(t.dataset.giftno&&(e.target===t||t.tagName==='BUTTON')){GF.pend=null;closeLayer();}});
