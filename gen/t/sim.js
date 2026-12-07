// 브라우저 안에서 실행: 자동 플레이어로 경영 시뮬레이션
window.__SIM=function(sc,N,skill){const R=[];for(let n=0;n<N;n++){
 const dex={};Object.keys(__JM.JM_DISH).forEach(k=>dex[k]=1);
 const shelf={};sc.menu.forEach(m=>__JM.JM_DISH[m][2].forEach(x=>{if(!__JM.JM_BRW[x])shelf[x]=99;}));
 const G=__JMG.jmgNew({staff:sc.staff,menu:sc.menu,drinks:sc.drinks.map(d=>({k:d[0],a:d[1],bottles:12,cups:0})),shelf,snack:['pheasantjerky','pheasantjerky','pheasantjerky','pheasantjerky','pheasantjerky','pheasantjerky'],dex,rank:sc.rank||2,taste:'soup',seed:1000+n*7919});
 let busy=0,att=0;const sk=skill||1;
 while(!G.done){const t=G.t;
  if(t>=busy){/* 플레이어 손: 한 번에 하나 */
   let did=0;
   const doneP=G.pots.findIndex(p=>p.st==='done');if(doneP>=0){__JMG.jmgPotTake(G,doneP);busy=t+.5/sk;did=1;}
   if(!did){const fp=G.pass.find(x=>x.t==='fail');if(fp){G.pass=G.pass.filter(y=>y!==fp);busy=t+.6/sk;did=1;}}
   if(!did){const th=G.thieves.find(T=>T.st==='on');if(th&&Math.random()<.9){__JMG.jmgHit(G,th.id);busy=t+.35/sk;did=1;}}
   if(!did){/* 솥 채우기: 가장 급한 주문 */const pi=G.pots.findIndex(p=>p.st==='idle');if(pi>=0){const P=G.pots[pi];
     const cooking={};G.pots.forEach(p=>{if(p.dish)cooking[p.dish]=(cooking[p.dish]||0)+1;});G.pass.forEach(x=>{if(x.t==='dish')cooking[x.k]=(cooking[x.k]||0)+1;});
     const want=[];G.cust.filter(c=>c.st==='wait').sort((a,b)=>a.pat-b.pat).forEach(c=>c.orders.forEach(o=>{if(!o.dd)want.push(o.d);}));
     const need={};want.forEach(d=>need[d]=(need[d]||0)+1);const d=want.find(d=>(need[d]||0)>(cooking[d]||0)&&__JM.JM_DISH[d][1]>=P.cap);
     let d2=d;if(!d2&&sk>=1){const M=sc.menu.filter(m=>__JM.JM_DISH[m][1]>=P.cap&&!(cooking[m]>=(sk>=1?3:2)));if(M.length)d2=M[Math.floor(Math.random()*M.length)];}
     if(d2){const d=d2;const it=__JM.JM_DISH[d][2];if(P.items.length<it.length){const k=it[P.items.length];const si=G.shelf.findIndex(s=>s.k===k&&s.n>0);if(si>=0){__JMG.jmgPotAdd(G,pi,si);busy=t+.6/sk;did=1;}}else{__JMG.jmgCook(G,pi);busy=t+.4/sk;did=1;}}}}
   if(!did){/* 직원 없는 일 거들기 */const free=r=>!G.workers.some(W=>W.roles[r]===1||W.yy);
    const tasks=[];
    if(free('pay'))G.cust.forEach(c=>{if(c.st==='pay')tasks.push(['pay',{c:c.id}]);});
    if(free('serve'))G.pass.forEach(x=>{if(x.t==='fail')return;const W=G.cust.filter(c=>c.st==='wait');for(const c of W){const j=x.t==='cup'?(x.c===c.id?x.j:-1):c.orders.findIndex(o=>!o.dd&&o.d===x.k);if(j>=0){tasks.push(['serve',{x:x.id,c:c.id,j}]);break;}}});
    if(free('bar'))G.cust.forEach(c=>{if(c.st==='wait')c.orders.forEach((o,j)=>{if(o.dk&&!o.kd&&!o.cupQ)tasks.push(['bar',{c:c.id,j}]);});});
    if(free('clean'))G.tables.forEach(tb=>{if(tb.dirty)tasks.push(['clean',{tb:tb.i}]);});
    for(const [r,o] of tasks){if(__JMG.jmgManual(G,r,o)){busy=t+.5/sk;did=1;break;}}}
   if(!did){const c=G.cust.filter(c=>c.st==='wait'&&c.pat<35).sort((a,b)=>a.pat-b.pat)[0];const si=G.snack.findIndex(k=>k);if(c&&si>=0&&G.snackUsed<6){__JMG.jmgSnack(G,si,c.id);busy=t+.6/sk;}}
  }
  __JMG.jmgStep(G,.1);}
 R.push([G.score,G.served,G.left,G.fails,G.miss,G.perfect?1:0]);}
 const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);return{score:avg(R.map(r=>r[0])),coins:avg(R.map(r=>Math.max(10,Math.min(300,Math.floor(r[0]/10))))),served:avg(R.map(r=>r[1])),left:avg(R.map(r=>r[2])),perfect:R.filter(r=>r[5]).length,min:Math.min(...R.map(r=>r[0])),max:Math.max(...R.map(r=>r[0]))};};
