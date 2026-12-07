/* ================= 선계 심부름 (10분~12시간 · 하루 10번) ================= */
const IMG_V='5';
// [이름, 분, 환수코인 범위, 기운 개수 범위, 일반 장비 확률, 고급 장비 확률]
const ERR=[['아랫마을 장터',10,[1,2],[1,1],0,0],['대숲 오솔길',30,[2,4],[1,2],.01,0],['구름 고갯길',60,[4,6],[2,3],.02,0],['연화 나루터',120,[6,9],[3,4],.04,.005],['선계 상단 행렬',240,[9,13],[4,6],.06,.015],['천상 약초원',480,[14,20],[6,9],.08,.03],['별무리 하늘길',720,[18,26],[8,12],.10,.05]]
 .map((a,i)=>({n:a[0],min:a[1],c:a[2],k:a[3],g0:a[4],g1:a[5],img:'m/e'+a[1]+'.webp'}));
const ERRAND_DAILY=10;
/* 심부름충전비서(운영자 지급): 오늘 심부름 횟수 +1 */
function errRefill(){const ad=accDaily();if(!(ad.errand>0))return toast('아직 심부름 횟수가 가득해요.');if(!take('sec_errand'))return;ad.errand=Math.max(0,ad.errand-1);SFX.play('magic');toast('심부름 횟수가 1번 충전됐어요! (남은 '+(ERRAND_DAILY-ad.errand)+'번)');commit();}
const rr=([a,b])=>a+Math.floor(rnd()*(b-a+1));
function errCut(p){return 1-(1-gearSum(p).bell.errand/100)*(1-samjokCut());}
function finishErrand(p){const m=ERR[p.errand.m],coins=rr(m.c)+Math.floor(relicV('ecoin')*m.min/60),kn=rr(m.k),ki={};for(let j=0;j<kn;j++){const k=GAUGES[Math.floor(rnd()*6)];ki[k]=(ki[k]||0)+1;}
 /* 보상은 유저가 [받기]를 눌러야 들어감 (pend) · 여러 마리가 동시에 끝나도 각자 결과가 남음 */
 const gear=[],r=rnd();if(r<m.g1)gear.push(gearNew(GT[Math.floor(rnd()*GT.length)],1));else if(r<m.g1+m.g0)gear.push(gearNew(GT[Math.floor(rnd()*GT.length)],0));
 p.errandResult={m:p.errand.m,coins,ki,gobj:gear,pend:1};const et=p.errand.end||now();p.errand=null;const d=daily(p,et);if(autoOn(p)&&d.sleep<2&&!p.sleep){p.sleep=et+8*H;d.sleep++;}}
function sendErrand(m){const p=P();if(!guard(p))return;if(p.sick!=null)return toast('아파서 심부름을 갈 수 없어요.');if(p.st<2)return toast('알은 심부름을 갈 수 없어요. 부화한 뒤에 보내 주세요.');
 const ad=accDaily();if((ad.errand||0)>=ERRAND_DAILY)return toast('오늘 심부름 횟수를 다 썼어요 (하루 '+ERRAND_DAILY+'번).');
 ad.errand=(ad.errand||0)+1;const ms=ERR[m].min*MIN*(1-errCut(p));p.errand={m,start:now(),end:now()+ms};SFX.play('whoosh');toast(NAMES[p.no]+'이(가) '+ERR[m].n+'(으)로 심부름을 떠났어요.');commit();}
// 결과는 보따리로: 10분~1시간 일반 · 2~4시간 상급 · 8~12시간 최상급 보따리. 보상 하나당 보따리 하나
const BAGS=[{n:'일반 보따리',img:'i/bag1.png?b3'},{n:'상급 보따리',img:'i/bag2.png?b3'},{n:'최상급 보따리',img:'i/bag3.png?b3'}];
const errTier=m=>m>=5?2:m>=3?1:0;
function errItems(r){const L=[{img:'i/ui/icon_coin.png',n:'환수코인',c:r.coins}];Object.entries(r.ki||{}).forEach(([k,n])=>L.push({img:ITEMS[KI[k]].img,n:ITEMS[KI[k]].n,c:n}));(r.gear||[]).forEach(u=>{const g=gearOf(u);if(g)L.push({img:gearImg(g),n:gearName(g),c:1,gear:g.g});});(r.gobj||[]).forEach(g=>L.push({img:gearImg(g),n:gearName(g),c:1,gear:g.g}));return L;}
function errClaim(p){const r=p.errandResult;if(!r)return;if(r.pend){acc.coins+=r.coins||0;Object.entries(r.ki||{}).forEach(([k,n])=>{acc.inv[KI[k]]=(acc.inv[KI[k]]||0)+n;});(r.gobj||[]).forEach(g=>acc.gear.push(g));}p.errandResult=null;}
/* 완료된 결과 목록 (유저가 직접 열어봄) */
function doneList(){const L=[];acc.slots.forEach((p,i)=>{if(!p)return;if(p.errandResult)L.push({k:'err',i});if(p.result)L.push({k:'tr',i});});return L;}
function doneBar(){const L=doneList();if(!L.length)return '';return '<div class="donebar">'+L.map(d=>{const p=acc.slots[d.i];return '<button class="donec" data-showres="'+d.k+':'+d.i+'"><img class="px" src="'+img(p.no)+'" alt=""><span><b>'+esc(NAMES[p.no])+'</b><small>'+(d.k==='err'?'심부름 완료 · 보상 받기':'수련 완료 · 결과 보기')+'</small></span></button>';}).join('')+'</div>';}
function errandOverlay(){const R=S.resShow;if(!R||R.k!=='err')return '';const i=R.i;if(!acc.slots[i]||!acc.slots[i].errandResult){S.resShow=null;return '';}const p=acc.slots[i],r=p.errandResult,m=ERR[r.m],t=errTier(r.m),L=errItems(r);
 return '<div class="overlay"><div class="modal errres" role="dialog" aria-label="심부름 결과" style="background-image:linear-gradient(180deg,rgba(14,26,30,.82),rgba(14,26,30,.95)),url('+m.img+');background-size:cover"><span style="font-size:12px;color:#f0c75e;letter-spacing:2px">'+esc(m.n)+' 심부름 완료</span><img class="px" src="'+img(p.no)+'" alt="" width="80" height="80" style="object-fit:contain"><b class="serif" style="font-size:20px;color:#fff8e6">'+esc(NAMES[p.no])+'이(가) '+BAGS[t].n+'를 '+L.length+'개 들고 왔어요!</b>'+
 '<div class="bagrow">'+L.map((x,k)=>{const tt=x.gear!=null?2:t;return '<button class="bagb t'+tt+'" data-bagopen="'+k+'" title="'+esc(BAGS[t].n)+'"><img class="px bimg" src="'+BAGS[t].img+'" alt=""><small>'+(x.gear!=null?'반짝이는 ':'')+BAGS[t].n+'</small><span class="bagc"><img class="px" src="'+x.img+'" alt=""><b>×'+x.c+'</b><i>'+esc(x.n)+'</i></span></button>';}).join('')+'</div>'+
 '<span class="muted" id="bagHint" style="color:#c9d8d5">보따리를 눌러 열어 보세요</span>'+
 '<div class="bagsum" id="bagTot" style="display:none">'+L.map(x=>'<span class="bsi"><img class="px" src="'+x.img+'" alt=""><span>'+esc(x.n)+'</span><b>×'+x.c+'</b></span>').join('')+'</div>'+
 '<div class="errfoot"><button class="btn soft" data-bagall="1">모두 열기</button><button class="btn" data-errack="'+i+'" style="background:#f0c75e">받기</button></div></div></div>';}
function bagOpen(btn){if(btn.classList.contains('open'))return;btn.classList.add('open');SFX.play(btn.classList.contains('t2')?'fanfare':btn.classList.contains('t1')?'coins':'buy');
 if(document.querySelectorAll('.bagb:not(.open)').length===0){const e=document.getElementById('bagTot');if(e)e.style.display='';const h=document.getElementById('bagHint');if(h)h.style.display='none';}}
function bagAll(){document.querySelectorAll('.bagb:not(.open)').forEach((b,k)=>setTimeout(()=>bagOpen(b),k*180));}
function vErrand(){const p=P();if(!p)return '<div class="card"><p class="muted">환수를 먼저 골라 주세요.</p></div>';const ad=accDaily(),left=ERRAND_DAILY-(ad.errand||0),cut=errCut(p);
 let h='<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><div><b class="serif" style="font-size:20px">선계 심부름</b><div class="muted">심부름을 보내면 환수코인·기운(음양 포함)·가끔 장비를 가져와요. 심부름 중에는 수련·돌보기를 할 수 없어요.'+(cut?' · '+(samjokCut()?'방울·삼족오':'방울')+' -'+Math.round(cut*100)+'%':'')+'</div></div><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="color:#2b5a5e">오늘 남은 심부름 '+left+' / '+ERRAND_DAILY+'</b>'+((acc.inv.sec_errand||0)>0?'<button class="btn soft sm errfill" data-errfill="1" '+((ad.errand||0)>0?'':'disabled')+'><img class="px" src="i/sec_errand.gif" alt="">심부름충전비서 사용 ('+acc.inv.sec_errand+')</button>':'')+'</div></div>';
 if(p.errand)h+='<div class="card errnow"><b>'+esc(NAMES[p.no])+' · '+esc(ERR[p.errand.m].n)+' 심부름 중</b><div class="stat" style="margin:4px 0"><div class="tr"><i style="width:'+Math.min(100,(now()-p.errand.start)/(p.errand.end-p.errand.start)*100)+'%;background:linear-gradient(90deg,#c9822b,#f0c98a)"></i></div></div><span class="muted">남은 시간 '+fmtDur(p.errand.end-now())+'</span></div>';
 h+='<div class="errgrid">'+ERR.map((m,k)=>'<div class="errc"><div class="errbg" style="background-image:url('+m.img+')"><span class="errt">'+durTxt(m.min)+'</span></div><div class="errb"><b class="serif" style="font-size:17px">'+esc(m.n)+'</b><small class="muted">환수코인 '+m.c.join('~')+' · 기운 '+m.k.join('~')+'개'+(m.g0?' · 일반 장비 '+(m.g0*100)+'%':'')+(m.g1?' · 고급 장비 '+(m.g1*100)+'%':'')+'</small>'+
  '<button class="btn teal" data-errand="'+k+'" '+(p.errand||p.train||p.sleep||p.sick!=null||p.st<2||left<=0?'disabled':'')+'>'+(p.errand?'심부름 중':p.train?'수련 중':p.sleep?'자는 중':p.sick!=null?'아파서 못 가요':p.st<2?'알은 못 가요':left<=0?'오늘 횟수 끝':'심부름 보내기')+'</button></div></div>').join('')+'</div>';
 const others=acc.slots.map((q,i)=>q&&q.errand&&i!==sel?'<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><img class="px" src="'+img(q.no)+'" alt="" width="36" height="36" style="object-fit:contain"><b>'+esc(NAMES[q.no])+'</b><span class="muted">'+esc(ERR[q.errand.m].n)+' · '+fmtDur(q.errand.end-now())+'</span></div>':'').join('');
 if(others)h+='<div class="card"><h2>다른 환수 심부름</h2>'+others+'</div>';
 return h;}
