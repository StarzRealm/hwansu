/* ===== 주간 알 뽑기 (상점 · 알) — 주 1회, 코인으로 알 여러 개 ===== */
const GC_KEYS=['egg_n','egg_yy','egg_dk','egg_zd'];
const GC_DEF={on:1,c:300,n:5,w:[82,15,2,1],g5:0};
function gcCfg(){const c=(cfg&&cfg.gacha)||{},w=Array.isArray(c.w)&&c.w.length>=4?GC_DEF.w.map((d,i)=>c.w[i]==null?d:Math.max(0,+c.w[i]||0)):GC_DEF.w.slice();
 return{on:c.on==null?GC_DEF.on:+c.on?1:0,c:c.c!=null?Math.max(0,+c.c||0):GC_DEF.c,n:Math.max(1,Math.min(10,c.n!=null?+c.n||1:GC_DEF.n)),w,g5:c.g5==null?GC_DEF.g5:+c.g5?1:0};}
/* 아직 없는 알(십이지수비대알 출시 전)은 확률을 환수 알로 돌려요 */
function gcW(){const C=gcCfg(),w=C.w.slice();GC_KEYS.forEach((k,i)=>{if((!ITEMS[k]||(k==='egg_zd'&&!relOn('zd'))||(k==='egg_tal'&&!relOn('tal')))&&w[i]>0){w[0]+=w[i];w[i]=0;}});return w;}
function gcPct(w){const t=w.reduce((a,b)=>a+b,0)||1;return w.map(x=>Math.round(x/t*1000)/10);}
function gcPick(w,R){const t=w.reduce((a,b)=>a+b,0);if(t<=0)return 0;let r=R()*t;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i;}return w.length-1;}
function gcRoll(R){R=R||Math.random;const C=gcCfg(),w=gcW(),out=[];
 for(let i=0;i<C.n;i++){const last=i===C.n-1,hi=w.map((x,j)=>j===0?0:x);const g=last&&C.g5&&out.every(k=>k===0)&&hi.some(x=>x>0)?gcPick(hi,R):gcPick(w,R);out.push(g);}
 return out.map(i=>GC_KEYS[i]);}
function gcLeft(){const wk=accWeekly();return Math.max(0,1-(wk.gacha||0));}
function gcCard(){const C=gcCfg();if(!C.on)return '';const w=gcW(),p=gcPct(w),left=gcLeft(),hiP=gcPct(w.map((x,j)=>j?x:0));
 const rows=GC_KEYS.map((k,i)=>ITEMS[k]&&w[i]>0?'<span class="gcp g'+i+'"><img class="px" src="'+ITEMS[k].img+'" alt="">'+esc(ITEMS[k].n)+' <b>'+p[i]+'%</b></span>':'').join('');
 return '<div class="card catcard gccard"><h2>주간 알 뽑기</h2><div class="gcbody"><div class="gceggs">'+GC_KEYS.filter((k,i)=>ITEMS[k]&&w[i]>0).map(k=>'<img class="px" src="'+ITEMS[k].img+'" alt="">').join('')+'</div>'+
  '<div class="gct"><b>'+fmt(C.c)+'환수코인으로 알 '+C.n+'개</b><small>일주일에 한 번 · 매주 일요일 오전 6시 초기화 · 알은 가방에 들어가요</small><div class="gcps">'+rows+'</div>'+
  (C.g5?'<small class="gcg">'+C.n+'개 중 앞에서 모두 환수 알이면 마지막 1개는 음양알 이상 확정 ('+GC_KEYS.map((k,i)=>i&&ITEMS[k]&&w[i]>0?ITEMS[k].n+' '+hiP[i]+'%':'').filter(Boolean).join(' · ')+')</small>':'')+'</div>'+
  '<button class="btn gcbtn" data-gacha="1" '+(left<=0?'disabled':'')+'>'+(left<=0?'이번 주 완료':'뽑기 ('+fmt(C.c)+')')+'</button></div></div>';}
function gcGo(){const C=gcCfg();if(!C.on)return;const wk=accWeekly();if((wk.gacha||0)>=1)return toast('이번 주에는 이미 뽑았어요. 일요일 오전 6시에 다시 열려요.');if((acc.coins||0)<C.c)return toast('환수코인이 부족해요 ('+fmt(C.c)+'환수코인).');
 confirmBox('주간 알 뽑기',fmt(C.c)+'환수코인으로 알 '+C.n+'개를 뽑을까요? 이번 주에 한 번만 할 수 있어요.',async()=>{const wk2=accWeekly();if((wk2.gacha||0)>=1||(acc.coins||0)<C.c)return;
  const got=gcRoll();acc.coins-=C.c;wk2.gacha=(wk2.gacha||0)+1;got.forEach(k=>{acc.inv[k]=(acc.inv[k]||0)+1;});
  acc.gcLog=(acc.gcLog||[]).concat([{t:Date.now(),g:got}]).slice(-20);SFX.play('buy');await commit();gcShow(got);});}
function gcShow(got){const L=document.getElementById('layer');const best=Math.max(...got.map(k=>GC_KEYS.indexOf(k)));
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal gcmod" role="dialog" aria-label="뽑기 결과"><b class="serif gch">뽑기 결과</b><div class="gcres">'+got.map((k,i)=>{const g=GC_KEYS.indexOf(k);return '<div class="gcr g'+g+'" style="animation-delay:'+(i*.35)+'s"><img class="px" src="'+ITEMS[k].img+'" alt=""><small>'+esc(ITEMS[k].n)+'</small></div>';}).join('')+'</div>'+
  '<p class="muted" style="margin:0;color:#c9d8d5">가방에 넣었어요. 가방이나 빈 성장 칸에서 부화시킬 수 있어요.</p><button class="btn" data-close="1">확인</button></div></div>';
 setTimeout(()=>{SFX.play(best>=2?'fanfare':'egg');},got.length*350);}
