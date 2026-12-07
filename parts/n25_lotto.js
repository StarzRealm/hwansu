/* ===== 복권 (일일 복권 · 주간 복권) · 그림: i/lt/ ===== */
const LT_LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
// 화살표: [줄 번호, 위치(가로 칸, 세로 칸 · -1은 판 바깥), 회전]
const LT_ARW=[[6,-1,-1,-45],[3,0,-1,0],[4,1,-1,0],[5,2,-1,0],[7,3,-1,45],[0,-1,0,-90],[1,-1,1,-90],[2,-1,2,-90]];
const LT_PAY0=[40,1,8,4,1,3,2,1,1,2,1,2,2,1,3,10,2,15,30]; // 합계 6~24
function ltDef(){return{open:0,dCost:3,dPlays:3,pay:LT_PAY0.slice(),wPrice:[10,5,5],wMax:3,prize:[500,100,20,5],bN:[20,40,70,100],bP:[10,20,30,50],early:10,earlyMin:60,claimDays:7,carry:0,carryMax:2000,jack:0,round:1};}
function ltCfg(){const c=Object.assign(ltDef(),(cfg&&cfg.lt)||{});const d=ltDef();['pay','wPrice','prize','bN','bP'].forEach(k=>{if(!Array.isArray(c[k])||c[k].length!==d[k].length)c[k]=d[k];c[k]=c[k].map(v=>Math.max(0,+v||0));});
 ['dCost','dPlays','wMax','early','earlyMin','claimDays','carry','carryMax','jack','round'].forEach(k=>{c[k]=Math.max(0,+c[k]||0);});c.round=Math.max(1,c.round);c.wMax=Math.min(3,c.wMax||3);return c;}
function ltOpen(){return !!(ltCfg().open||(typeof TEST!=='undefined'&&TEST));}
const LTV={tab:'d',sel:-1,rounds:{},buyers:{},pick:['','','',''],busy:0,fx:''};
function ltAcc(){acc.lt=acc.lt||{};const L=acc.lt;if(!Array.isArray(L.wh))L.wh=[];return L;}
function ltPay(s){const C=ltCfg();return C.pay[s-6]||0;}
function ltLeft(){const d=accDaily();return Math.max(0,ltCfg().dPlays-(d.lt||0));}
function ltSum(b,l){return LT_LINES[l].reduce((a,i)=>a+b[i],0);}
function ltI(k,cls){return '<img class="px '+(cls||'')+'" src="i/lt/lt_'+k+'.png?'+IMG_V+'" alt="" onerror="this.style.display=\'none\'">';}

/* --- 화면 --- */
function vLotto(){if(!ltOpen())return krClosed('복권');const tab=LTV.tab;
 return '<section class="card ltcard"><div class="lthero">'+'<img class="px ltbn" src="i/lt/lt_banner.jpg?'+IMG_V+'" alt="">'+'<div class="lthero-t"><h2 class="serif">선계 복권</h2><p>일일 복권으로 줄을 맞히고, 주간 복권으로 큰 꿈을 꿔 보세요</p></div>'+ltI('vendor','ltvd')+'</div>'+
 '<div class="krtabs lttabs">'+[['d','일일 복권'],['w','주간 복권']].map(([k,n])=>'<button class="krtab'+(tab===k?' on':'')+'" data-lt="tab" data-t="'+k+'">'+n+'</button>').join('')+'</div>'+
 (tab==='d'?ltDaily():ltWeekly())+'</section>';}
function ltDaily(){const C=ltCfg(),L=ltAcc(),cur=L.cur,left=ltLeft();let board='',ctrl='';
 if(cur){const n=cur.r.length,done=cur.ln!=null&&cur.ln>=0&&cur.end;
  const cells=cur.b.map((v,i)=>{const op=cur.r.includes(i)||done,inL=(done||LTV.sel>=0)&&LT_LINES[done?cur.ln:LTV.sel]&&LT_LINES[done?cur.ln:LTV.sel].includes(i);
   return '<button class="ltc'+(op?' op':'')+(inL?' in':'')+'" data-lt="cell" data-i="'+i+'" style="grid-column:'+(i%3+2)+';grid-row:'+(Math.floor(i/3)+2)+'"'+(op||n>=4||done?' disabled':'')+'>'+ltI(op?'cell_open':'cell','ltcb')+(op?'<b>'+v+'</b>':'')+(inL?ltI('cell_pick','ltcp'):'')+'</button>';}).join('');
  const arw=LT_ARW.map(([l,x,y,r])=>{const on=(done?cur.ln:LTV.sel)===l;return '<button class="lta'+(on?' on':'')+'" data-lt="line" data-l="'+l+'" style="grid-column:'+(x+2)+';grid-row:'+(y+2)+';--r:'+r+'deg"'+(n<4||done?' disabled':'')+' aria-label="줄 '+(l+1)+'">'+ltI(on?'arrow_on':'arrow')+'<span class="fb">▼</span></button>';}).join('');
  board='<div class="ltbw"><div class="ltboard">'+ltI('daily_board','ltbbg')+'<div class="ltgrid">'+arw+cells+'</div>'+(LTV.fx?'<div class="ltfx '+LTV.fx+'"></div>':'')+'</div></div>';
  if(done){const s=ltSum(cur.b,cur.ln);ctrl='<div class="ltres"><span>합계 <b>'+s+'</b></span><span>보상 <b>환수코인 '+ltPay(s)+'</b></span></div><button class="btn teal ltgo" data-lt="next">확인</button>';}
  else ctrl='<p class="ltmsg">'+(n<4?'칸을 <b>'+(4-n)+'번</b> 더 긁어 보세요.':'줄을 하나 고르세요. 화살표를 누르면 줄이 정해져요.')+'</p>'+(n>=4?'<button class="btn teal ltgo" data-lt="decide"'+(LTV.sel<0?' disabled':'')+'>결정</button>':'');}
 else board='<div class="ltbw"><div class="ltboard idle">'+ltI('daily_board','ltbbg')+'<div class="ltidle">'+ltI('vendor','ltvd2')+'<p>1~9가 숨은 9칸 중 1칸이 보여요.<br>3칸을 더 긁고, 가로·세로·대각선 한 줄을 골라요.</p></div></div></div>';
 const pay='<div class="ltpay"><h3 class="serif">보상표 <small>줄 합계 → 환수코인</small></h3><div class="ltpt">'+C.pay.map((v,i)=>{const s=i+6,hl=cur&&cur.end&&ltSum(cur.b,cur.ln)===s;return '<div class="'+(hl?'hl':'')+(v>=10?' big':'')+'"><span>'+s+'</span><b>'+v+'</b></div>';}).join('')+'</div></div>';
 return '<div class="ltd"><div class="ltl">'+board+'<div class="ltctl">'+(cur?ctrl:'<button class="btn teal ltgo" data-lt="buy"'+(left&&acc.coins>=C.dCost?'':' disabled')+'>복권 사기 · 환수코인 '+C.dCost+'</button>')+'<p class="ltnote">오늘 남은 횟수 <b>'+left+'</b> / '+C.dPlays+' · 매일 오전 6시 초기화 · 보유 환수코인 '+fmt(acc.coins||0)+'</p></div></div>'+pay+'</div>';}
function ltBuy(){const C=ltCfg(),L=ltAcc();if(L.cur)return;if(!ltLeft())return toast('오늘 복권을 다 샀어요.');if((acc.coins||0)<C.dCost)return toast('환수코인이 부족해요.');
 acc.coins-=C.dCost;accDaily().lt=(accDaily().lt||0)+1;const b=[1,2,3,4,5,6,7,8,9];for(let i=8;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}
 L.cur={b,r:[Math.floor(Math.random()*9)],ln:-1,end:0};LTV.sel=-1;LTV.fx='';save();SFX.play('coins');render();}
function ltCell(i){const L=ltAcc(),c=L.cur;if(!c||c.end||c.r.includes(i)||c.r.length>=4)return;c.r.push(i);save();SFX.play('tap');LTV.fx='scr s'+i;render();setTimeout(()=>{LTV.fx='';},700);}
function ltDecide(){const L=ltAcc(),c=L.cur;if(!c||c.end||c.r.length<4||LTV.sel<0)return;c.ln=LTV.sel;c.end=1;const s=ltSum(c.b,c.ln),p=ltPay(s);acc.coins=(acc.coins||0)+p;L.dWon=(L.dWon||0)+p;save();
 LTV.fx=p>=10?'win':'';SFX.play(p>=10?'fanfare':p>=3?'coins':'ok');if(p>=10)toast('대박! 합계 '+s+' · 환수코인 '+p+'!');render();}
function ltNext(){const L=ltAcc();L.cur=null;LTV.sel=-1;LTV.fx='';save();render();}

/* --- 주간 복권 --- */
async function ltRound(r,force){if(!force&&LTV.rounds[r]&&Date.now()-(LTV.rounds[r]._t||0)<60000)return LTV.rounds[r];
 try{const d=await db.doc('ltweek/'+r).get();LTV.rounds[r]=d.exists?Object.assign(d.data(),{_t:Date.now()}):{none:1,_t:Date.now()};}catch(e){LTV.rounds[r]={err:1,_t:Date.now()};}return LTV.rounds[r];}
async function ltBuyers(r){try{const s=await db.collection('ltweek/'+r+'/t').get();LTV.buyers[r]=s.size;}catch(e){LTV.buyers[r]=null;}return LTV.buyers[r];}
function ltRank(t,num){if(!num)return 0;let m=0;for(let i=3;i>=0;i--){if(t[i]===num[i])m++;else break;}return m===4?1:m===3?2:m===2?3:m===1?4:0;}
function ltPrizeOf(R,rank){return rank&&R.pz?R.pz[rank-1]||0:0;}
function ltWeekly(){const C=ltCfg(),L=ltAcc(),r=C.round,mine=L.w&&L.w.r===r?L.w.t:[],n=mine.length,cost=n<C.wMax?C.wPrice[n]:0;
 if(LTV.buyers[r]===undefined){LTV.buyers[r]=null;ltBuyers(r).then(()=>{if(view==='lotto'&&LTV.tab==='w')render();});}
 const bn=LTV.buyers[r],bp=ltBonusPct(bn||0);
 const tk=mine.map(t=>'<div class="ltt">'+ltI('week_ticket','lttbg')+'<div class="lttn">'+t.split('').map(d=>'<span>'+ltI('digit')+'<b>'+d+'</b></span>').join('')+'</div></div>').join('');
 const pickRow=n<C.wMax?'<div class="ltpick"><div class="ltt">'+ltI('week_ticket','lttbg')+'<div class="lttn">'+[0,1,2,3].map(i=>'<span>'+ltI('digit')+'<input inputmode="numeric" maxlength="1" class="ltdg" data-i="'+i+'" value="'+(LTV.pick[i]||'')+'" aria-label="'+(i+1)+'번째 숫자"></span>').join('')+'</div></div>'+
  '<div class="ltpb"><button class="btn soft sm" data-lt="rand">무작위 번호</button><button class="btn teal" data-lt="wbuy">'+(n+1)+'번째 장 사기 · 환수코인 '+cost+'</button></div></div>':'<p class="ltmsg">이번 회차 복권을 다 샀어요 ('+C.wMax+'장).</p>';
 const hist=L.wh.filter(h=>h.r<r).slice(-6).reverse().map(h=>ltHistRow(h)).join('');
 return '<div class="ltw"><div class="ltwh"><div class="ltdrum" aria-hidden="true"></div><h3 class="serif">제 '+r+'회 주간 복권</h3><p>4자리 번호를 골라 최대 '+C.wMax+'장까지 살 수 있어요 (1장 '+C.wPrice[0]+' · 2장째 '+C.wPrice[1]+' · 3장째 '+C.wPrice[2]+' 환수코인).<br><b>추첨 · 발표 시간은 공지를 확인해 주세요.</b></p>'+
  '<div class="ltwstat"><span>이번 회차 구입자 <b>'+(bn==null?'…':bn+'명')+'</b></span><span>구입자 보너스 <b>+'+bp+'%</b></span>'+(C.jack?'<span>1등 이월 <b>+'+fmt(C.jack)+'</b></span>':'')+'</div></div>'+
  (tk?'<h3 class="krh3 serif">내 복권</h3><div class="ltts">'+tk+'</div>':'')+pickRow+
  '<details class="krrules ltrule" open><summary>당첨 기준과 보상</summary><div class="ltrk">'+[1,2,3,4].map(k=>'<div>'+ltI('rank_'+k,'ltrkimg')+'<b>'+k+'등</b><small>'+['4자리 모두','끝 3자리','끝 2자리','끝 1자리'][k-1]+' 일치</small><em>'+fmt(C.prize[k-1]+(k===1?C.jack:0))+'</em></div>').join('')+'</div>'+
  '<p>당첨번호와 <b>일의 자리부터</b> 차례로 비교해요. 구입자 보너스: '+C.bN.map((v,i)=>v+'명↑ +'+C.bP[i]+'%').join(' · ')+'. 추첨 뒤 '+C.earlyMin+'분 안에 받으면 +'+C.early+'% 더! 교환 기간은 추첨 후 '+C.claimDays+'일이에요.</p></details>'+
  (hist?'<h3 class="krh3 serif">지난 회차</h3><div class="lthist">'+hist+'</div>':'')+'</div>';}
function ltBonusPct(n){const C=ltCfg();let p=0;C.bN.forEach((v,i)=>{if(v&&n>=v)p=Math.max(p,C.bP[i]);});return p;}
function ltHistRow(h){const R=LTV.rounds[h.r];if(R===undefined){LTV.rounds[h.r]=null;ltRound(h.r).then(()=>{if(view==='lotto'&&LTV.tab==='w')render();});}
 if(!R||R.none)return '<div class="lth"><b>제 '+h.r+'회</b><span>'+h.t.join(' · ')+'</span><em>추첨 전</em></div>';if(R.err)return '<div class="lth"><b>제 '+h.r+'회</b><em>불러오지 못했어요</em></div>';
 const C=ltCfg(),exp=Date.now()>R.at+C.claimDays*86400000,early=Date.now()-R.at<C.earlyMin*60000,ranks=h.t.map(t=>ltRank(t,R.num)),sum=ranks.reduce((a,k)=>a+ltPrizeOf(R,k),0),tot=Math.round(sum*(early?1+C.early/100:1));
 return '<div class="lth"><b>제 '+h.r+'회</b><span>당첨번호 <i class="ltnum">'+R.num+'</i></span><span>'+h.t.map((t,i)=>t+(ranks[i]?' <u>'+ranks[i]+'등</u>':'')).join(' · ')+'</span>'+
  (h.got?'<em>받음 +'+h.got+'</em>':!sum?'<em>당첨 없음</em>':exp?'<em>기간 지남</em>':'<button class="btn teal sm" data-lt="claim" data-r="'+h.r+'">'+fmt(tot)+' 받기'+(early?' (조기 +'+C.early+'%)':'')+'</button>')+'</div>';}
async function ltWBuy(){const C=ltCfg(),L=ltAcc(),r=C.round;if(LTV.busy)return;if(!L.w||L.w.r!==r)L.w={r,t:[]};const n=L.w.t.length;if(n>=C.wMax)return;
 const num=LTV.pick.join('');if(!/^\d{4}$/.test(num))return toast('숫자 4자리를 모두 골라 주세요.');if(L.w.t.includes(num))return toast('이미 산 번호예요.');const cost=C.wPrice[n];if((acc.coins||0)<cost)return toast('환수코인이 부족해요.');
 LTV.busy=1;try{const R=await db.doc('ltweek/'+r).get();if(R.exists){LTV.busy=0;toast('이번 회차는 이미 추첨했어요. 새 회차를 기다려 주세요.');return;}
  const t=L.w.t.concat([num]);await db.doc('ltweek/'+r+'/t/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,t,at:Date.now()});
  acc.coins-=cost;L.w.t=t;const h=L.wh.find(x=>x.r===r);if(h)h.t=t.slice();else L.wh.push({r,t:t.slice(),got:0});if(L.wh.length>12)L.wh=L.wh.slice(-12);LTV.pick=['','','',''];LTV.buyers[r]=undefined;save();SFX.play('coins');toast('제 '+r+'회 주간 복권 '+num+'번을 샀어요!');}
 catch(e){toast('구입하지 못했어요. 잠시 뒤 다시 해 주세요.');}LTV.busy=0;render();}
async function ltClaim(r){const L=ltAcc(),h=L.wh.find(x=>x.r===r);if(!h||h.got)return;const R=await ltRound(r,1),C=ltCfg();if(!R||R.none||R.err)return;if(Date.now()>R.at+C.claimDays*86400000)return toast('교환 기간이 지났어요.');
 const sum=h.t.reduce((a,t)=>a+ltPrizeOf(R,ltRank(t,R.num)),0);if(!sum)return;const early=Date.now()-R.at<C.earlyMin*60000,tot=Math.round(sum*(early?1+C.early/100:1));
 h.got=tot;acc.coins=(acc.coins||0)+tot;save();SFX.play('fanfare');LTV.fx='win';toast('주간 복권 당첨! 환수코인 +'+tot);render();setTimeout(()=>{LTV.fx='';},1200);}
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('ltdg'))return;t.value=t.value.replace(/\D/g,'').slice(-1);LTV.pick[+t.dataset.i]=t.value;if(t.value){const nx=document.querySelector('.ltdg[data-i="'+(+t.dataset.i+1)+'"]');if(nx)nx.focus();}});
document.addEventListener('click',e=>{const t=e.target.closest('[data-lt]');if(!t||t.disabled)return;e.stopPropagation();const a=t.dataset.lt;
 if(a==='tab'){LTV.tab=t.dataset.t;SFX.play('tap');return render();}if(a==='buy')return ltBuy();if(a==='cell')return ltCell(+t.dataset.i);
 if(a==='line'){LTV.sel=+t.dataset.l;SFX.play('tap');return render();}if(a==='decide')return ltDecide();if(a==='next')return ltNext();
 if(a==='rand'){LTV.pick=[0,1,2,3].map(()=>String(Math.floor(Math.random()*10)));SFX.play('tap');return render();}if(a==='wbuy')return ltWBuy();if(a==='claim')return ltClaim(+t.dataset.r);},true);

/* --- 운영자 --- */
function aLtCfg(){const C=ltCfg(),main=isMain(),r=C.round,n=(id,l,v,w)=>'<label class="f">'+l+'<input type="number" id="'+id+'" value="'+v+'" min="0" style="width:'+(w||70)+'px"></label>';
 if(AS.ltb!==r){AS.ltb=r;ltBuyers(r).then(()=>{if(MODE==='admin'&&AS.tab==='ltcfg')render();});}
 const past=[];for(let i=r-1;i>=Math.max(1,r-8);i--)past.push(i);past.forEach(i=>{if(LTV.rounds[i]===undefined){LTV.rounds[i]=null;ltRound(i).then(()=>{if(MODE==='admin'&&AS.tab==='ltcfg')render();});}});
 return '<div class="card adm"><h2>복권</h2>'+admOpenRow('lt',C.open)+
 '<h3 class="serif adh3">주간 복권 추첨 · 제 '+r+'회</h3><p class="muted">이번 회차 구입자 <b>'+(LTV.buyers[r]==null?'…':LTV.buyers[r]+'명')+'</b> · 구입자 보너스 +'+ltBonusPct(LTV.buyers[r]||0)+'% · 1등 이월 '+fmt(C.jack)+'</p>'+
 (main?'<div class="admrow"><label class="f">당첨번호 (비우면 무작위)<input id="ltNum" maxlength="4" inputmode="numeric" style="width:90px"></label><button class="btn red" data-x="ltDraw">제 '+r+'회 추첨하기</button></div><p class="muted">추첨하면 이번 회차 판매가 끝나고 제 '+(r+1)+'회 판매가 바로 시작돼요. 유저에게는 "발표 시간은 공지 확인"이라고 안내돼요.</p>':'')+
 '<table class="t"><tr><th>회차</th><th>당첨번호</th><th>추첨 시각</th><th>구입자</th><th>1등</th><th>2등</th><th>3등</th><th>4등</th></tr>'+past.map(i=>{const R=LTV.rounds[i];if(!R)return '<tr><td>'+i+'</td><td colspan="7">불러오는 중…</td></tr>';if(R.none||R.err)return '<tr><td>'+i+'</td><td colspan="7">기록 없음</td></tr>';
  return '<tr><td>'+i+'</td><td><b>'+R.num+'</b></td><td>'+new Date(R.at).toLocaleString('ko-KR')+'</td><td>'+(R.n||0)+'</td>'+[0,1,2,3].map(k=>'<td>'+((R.w||[])[k]||0)+'명 · '+fmt((R.pz||[])[k]||0)+'</td>').join('')+'</tr>';}).join('')+'</table>'+
 '<h3 class="serif adh3">일일 복권</h3><div class="admrow">'+n('ltDc','1회 비용',C.dCost)+n('ltDp','하루 횟수',C.dPlays)+'</div><div class="ltapay">'+C.pay.map((v,i)=>'<label class="f">합계 '+(i+6)+'<input type="number" id="ltP'+i+'" value="'+v+'" min="0" style="width:60px"></label>').join('')+'</div>'+
 '<h3 class="serif adh3">주간 복권</h3><div class="admrow">'+n('ltW0','1장 가격',C.wPrice[0])+n('ltW1','2장째',C.wPrice[1])+n('ltW2','3장째',C.wPrice[2])+n('ltWm','최대 장수(1~3)',C.wMax)+'</div>'+
 '<div class="admrow">'+[0,1,2,3].map(k=>n('ltZ'+k,(k+1)+'등 보상',C.prize[k],80)).join('')+'</div>'+
 '<div class="admrow">'+[0,1,2,3].map(k=>n('ltBn'+k,'보너스'+(k+1)+' 인원',C.bN[k])+n('ltBp'+k,'+%',C.bP[k],56)).join('')+'</div>'+
 '<div class="admrow">'+n('ltE','조기 교환 +%',C.early)+n('ltEm','조기 교환 시간(분)',C.earlyMin)+n('ltCd','교환 기간(일)',C.claimDays)+n('ltCa','1등 없을 때 이월',C.carry)+n('ltCm','이월 최대',C.carryMax,80)+n('ltJk','현재 이월액',C.jack,80)+'</div>'+
 '<p class="muted">이월: 1등이 없으면 다음 회차 1등 보상에 위 금액을 더해요 (0이면 이월 없음).</p>'+
 (main?'<div class="admrow"><button class="btn soft sm" data-x="ltDef">기본값</button><button class="btn teal sm" data-x="ltSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+'</div>';}
MAIN_ONLY.add('ltSave');MAIN_ONLY.add('ltDraw');
Object.assign(AD,{
 ltDef(){const o=(cfg.lt&&cfg.lt.open)||0,r=ltCfg().round,j=ltCfg().jack;cfg.lt={open:o,round:r,jack:j};render();toast('기본값을 불러왔어요. [저장]을 눌러야 적용돼요.');},
 async ltSave(){const g=id=>Math.max(0,+document.getElementById(id).value||0),C=ltCfg();
  cfg.lt=Object.assign({},cfg.lt||{},{dCost:g('ltDc'),dPlays:g('ltDp'),pay:C.pay.map((_,i)=>g('ltP'+i)),wPrice:[0,1,2].map(i=>g('ltW'+i)),wMax:Math.max(1,Math.min(3,g('ltWm'))),prize:[0,1,2,3].map(k=>g('ltZ'+k)),
   bN:[0,1,2,3].map(k=>g('ltBn'+k)),bP:[0,1,2,3].map(k=>g('ltBp'+k)),early:g('ltE'),earlyMin:g('ltEm'),claimDays:Math.max(1,g('ltCd')),carry:g('ltCa'),carryMax:g('ltCm'),jack:g('ltJk'),round:C.round});await saveGlobal('복권 설정 변경');},
 async ltDraw(){const C=ltCfg(),r=C.round;let num=(document.getElementById('ltNum').value||'').trim();if(num&&!/^\d{4}$/.test(num))return toast('당첨번호는 숫자 4자리예요.');if(!num)num=String(Math.floor(Math.random()*10000)).padStart(4,'0');
  const ex=await db.doc('ltweek/'+r).get();if(ex.exists)return toast('이미 추첨한 회차예요.');if(!confirm('제 '+r+'회 당첨번호를 '+num+'(으)로 추첨할까요? 되돌릴 수 없어요.'))return;
  const s=await db.collection('ltweek/'+r+'/t').get(),w=[0,0,0,0];s.docs.forEach(d=>(d.data().t||[]).forEach(t=>{const k=ltRank(t,num);if(k)w[k-1]++;}));
  const bp=ltBonusPct(s.size),pz=C.prize.map((p,k)=>Math.round((p+(k===0?C.jack:0))*(1+bp/100)));
  await db.doc('ltweek/'+r).set({r,num,at:Date.now(),n:s.size,bp,pz,w});
  const jack=w[0]?0:Math.min(C.carryMax,C.jack+C.carry);cfg.lt=Object.assign({},cfg.lt||{},{round:r+1,jack});await saveGlobal('복권 제 '+r+'회 추첨 ('+num+')');
  log('복권 제 '+r+'회 추첨 '+num+' · 구입 '+s.size+'명 · 당첨 '+w.join('/'));LTV.rounds[r]=undefined;toast('제 '+r+'회 당첨번호 '+num);render();}});
if(/[?&](test|mock)/.test(location.search))window.__LT={LTV,ltBuy,ltCell,ltDecide,ltNext,ltAcc,ltCfg,ltRank,ltWBuy,ltClaim,go:v=>{view=v;render();}};
