/* ===================== 탁기 잠식 (요계원정대 오픈 전 이벤트) =====================
   적용 즉시 시작 → 2026-12-09 06:00(KST) 원정대 자동 개방과 함께 종료
   ① 준비 화면(마을·성장·상점 등) 가장자리 탁기: 처음 70% → 개인 정화 퍼즐 누적 점수만큼 걷힘
   ② 성장창: 하루 1마리 '기운 없음'(연출만) → 터치 정화 시 음양의 기운 3개
   ③ 마을 「탁기 정화하기」: 하루 1판 30초 부적 3연결 퍼즐 */
const TK_END=Date.UTC(2026,11,8,21,0,0);/* = 12/09 06:00 KST */
const TK_FULL=120;/* 걷히는 데 필요한 누적 정화 칸 (판당 최대 49) */
const TK_VIEWS={village:1,home:1,train:1,gear:1,bag:1,shop:1,code:1,dex:1,mail:1,support:1,visit:1};
function tkOn(){if(typeof window!=='undefined'&&window.__tkon!=null)return !!window.__tkon;return MODE==='player'&&!!acc&&now()<TK_END&&!ygCfg().open;}
function tkDay(){return dayKey(now());}/* 게임 공통 하루 = 오전 6시 초기화 */
function tkAcc(){if(!acc.tk||typeof acc.tk!=='object')acc.tk={sc:0};return acc.tk;}
function tkCov(){return .7*Math.max(0,1-(tkAcc().sc||0)/TK_FULL);}
/* 화면 탁기를 안 씌우는 유저: ① 가장 오래된 환수가 7일 안에 태어남(자동) ② 운영자가 「새내기 부적」을 보내 줌(지정)
   퍼즐·성장창 정화는 그대로 · 부적은 이벤트가 끝나면 아무 효과 없어요 */
const TK_ITEM={tk_new:{n:'새내기 부적',p:0,img:'tk/tk_btn.png',cat:'운영자',d:'탁기 잠식 이벤트 동안 화면을 가리는 탁기가 생기지 않아요 (운영자가 새로 온 환수지기에게 보내 줘요)',admin:1}};
Object.assign(ITEMS,TK_ITEM);DEF_SNAP.items=JSON.stringify(Object.assign(JSON.parse(DEF_SNAP.items),TK_ITEM));
const TK_NEWD=7;
function tkNewbie(){if(typeof window!=='undefined'&&window.__tknew!=null)return !!window.__tknew;if((acc.inv&&acc.inv.tk_new)>0)return true;let o=Infinity;(acc.slots||[]).concat(vilPets()).forEach(p=>{if(p&&p.born>1e12&&p.born<o)o=p.born;});return o===Infinity||now()-o<TK_NEWD*864e5;}
/* ---- ① 화면 탁기 ---- */
function tkFog(){let el=document.getElementById('tkfog');const on=acc&&MODE==='player'&&tkOn()&&TK_VIEWS[view]&&!document.querySelector('#layer .tkpz');
 if(!on){if(el)el.remove();return;}
 const nb=tkNewbie();if(nb&&view!=='village'){if(el)el.remove();return;}
 const c=nb?0:tkCov(),r=Math.round(Math.sqrt(2*(1-c)/(Math.PI*1.44))*100-6)/* 가린 넓이 ≈ 잠식 % (70%면 화면 약 30%가 보임) */;
 if(!el){el=document.createElement('div');el.id='tkfog';el.innerHTML='<i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><div class="tkchip"></div>';document.body.appendChild(el);}
 el.style.setProperty('--r',r+'%');el.classList.toggle('nb',nb);el.style.opacity=nb?1:c<=0?0:Math.min(1,c/.12);
 const done=tkAcc().pd===tkDay();
 el.querySelector('.tkchip').innerHTML=(nb?'<b>탁기 정화</b><span>새로 온 환수지기는 탁기가 화면을 가리지 않아요</span>':'<b>탁기 잠식 '+Math.round(c*100)+'%</b>')+(nb?'':'<span>'+(c<=0?'이 화면의 탁기를 모두 걷어냈어요':done?'오늘 정화 완료 · 내일 다시':'마을에서 「탁기 정화하기」')+'</span>')+(view==='village'&&!done?'<button class="btn teal sm" data-tk="open"><img class="tkbi" src="tk/tk_btn.png" alt="" onerror="this.remove()">탁기 정화하기</button>':'');}
const _tkRender=render;render=function(){_tkRender.apply(this,arguments);try{tkFog();}catch(e){console.error(e);}};
/* ---- ② 성장창 기운 없는 환수 ---- */
function tkPet(){if(!tkOn())return null;const T=tkAcc(),d=tkDay();
 if(T.dd!==d){const L=acc.slots.filter(p=>p&&!(typeof isYs==='function'&&isYs(p.no)));if(!L.length)return null;T.dd=d;T.born=L[Math.floor(Math.random()*L.length)].born;T.pp=0;}
 if(T.pp)return null;return acc.slots.find(p=>p&&p.born===T.born)||null;}
const _tkHome=vHome;vHome=function(){let h=_tkHome.apply(this,arguments);const q=tkPet();if(!q)return h;const cur=P();
 if(cur&&cur.born===q.born)h=h.replace('<img class="pet px','<div class="tkpet" aria-hidden="true"><i></i><i></i><i></i></div><button class="btn tkpure" data-tk="pure">✨ 탁기 정화하기</button><img class="pet px tkcor');
 else{const i=acc.slots.indexOf(q);h='<div class="card tknote"><b>탁기에 물든 환수가 있어요</b> · '+esc(NAMES[q.no])+'이(가) 기운이 없어요. <button class="btn sm teal" data-sel="'+i+'">보러 가기</button></div>'+h;}
 return h;};
/* ---- ③ 정화 퍼즐 ---- */
const TKC=[['화','#e0563a'],['수','#3a8be0'],['목','#3fb26a']],TKP={};
function tkOpen(){const T=tkAcc();if(T.pd===tkDay())return toast('오늘은 이미 정화했어요. 내일 다시 와 주세요!');
 Object.assign(TKP,{gid:Date.now()%100000,on:0,t:30,cells:Array.from({length:49},(_,i)=>({i,c:Math.floor(Math.random()*3),ok:0})),blocks:[],bt:0,sc:0,end:0});
 document.getElementById('layer').innerHTML='<div class="overlay"><div class="modal tkpz" role="dialog" aria-label="탁기 정화하기"><div class="tkhd"><b class="serif">탁기 정화하기</b><span id="tkst"></span></div><div id="tkgrid" class="tkgrid"></div><div id="tkbar" class="tkbar"></div><div id="tkfoot" class="tkfoot"><p>같은 색 부적 3장을 한 번에 쓰면 넓게 정화돼요 (1장 2칸 · 2장 5칸 · 3장 10칸). 30초 · 하루 1판</p><div class="ybbtns"><button class="btn teal" data-tk="start">정화 시작</button><button class="btn sm" data-tk="close">나중에</button></div></div></div></div>';
 tkDraw();tkFog();}
function tkGroup(i){const B=TKP.blocks,b=B[i];let s=i,e=i;while(s>0&&B[s-1]===b&&e-s<2)s--;while(e<B.length-1&&B[e+1]===b&&e-s<2)e++;return [s,e];}
function tkDraw(){const g=document.getElementById('tkgrid');if(!g)return;
 g.innerHTML=TKP.cells.map(c=>'<i class="c'+c.c+(c.ok?' ok':'')+'" style="--c:'+TKC[c.c][1]+'">'+(c.ok?(c.fx&&Date.now()-c.fx<900?'<u style="background-image:url(tk/tk_fx_purify.gif?'+TKP.gid+'_'+c.i+')"></u>':''):'<b>'+TKC[c.c][0]+'</b>')+'</i>').join('');
 const B=TKP.blocks;let h='',i=0;while(i<B.length){const [s,e]=tkGroup(i),n=e-s+1;h+='<button class="tkb t'+B[s]+' n'+n+'" data-tkb="'+s+'" style="--c:'+TKC[B[s]][1]+'">'+'<em></em>'.repeat(n)+'<span>'+TKC[B[s]][0]+'</span>'+(n>1?'<sup>×'+n+'</sup>':'')+'</button>';i=e+1;}
 const bar=document.getElementById('tkbar');if(bar)bar.innerHTML=h||'<span class="muted">부적이 곧 나와요…</span>';
 const st=document.getElementById('tkst');if(st)st.textContent='정화 '+TKP.sc+' / 49 · '+Math.ceil(TKP.t)+'초';}
function tkTap(i){if(!TKP.on||TKP.end)return;const [s,e]=tkGroup(i),n=e-s+1,col=TKP.blocks[s];TKP.blocks.splice(s,n);
 let k=[0,2,5,10][n];const left=TKP.cells.filter(c=>!c.ok);let pick=left.filter(c=>c.c===col);if(!pick.length){pick=left;k=Math.ceil(k/2);}
 pick.sort(()=>Math.random()-.5).slice(0,k).forEach(c=>{c.ok=1;c.fx=Date.now();TKP.sc++;});setTimeout(tkDraw,950);SFX.play(n>=3?'fanfare':'tap');
 if(TKP.sc>=49)tkEnd();tkDraw();}
function tkLoop(t0){let last=t0;const step=t=>{if(!TKP.on||TKP.end)return;const dt=Math.min(.1,(t-last)/1000);last=t;if(!document.getElementById('tkgrid')){TKP.on=0;return;}
  TKP.t-=dt;TKP.bt-=dt;if(TKP.bt<=0&&TKP.blocks.length<7){TKP.bt=.55;const r=Math.random();TKP.blocks.push(r<.45&&TKP.blocks.length?TKP.blocks[TKP.blocks.length-1]:Math.floor(Math.random()*3));tkDraw();}
  if(TKP.t<=0)return tkEnd();if(Math.ceil(TKP.t)!==Math.ceil(TKP.t+dt))tkDraw();requestAnimationFrame(step);};requestAnimationFrame(step);}
function tkStart(){const T=tkAcc();if(T.pd===tkDay())return toast('오늘은 이미 정화했어요.');T.pd=tkDay();commit();/* 시작하면 오늘 판 사용 (새로고침 반복 방지) */
 TKP.on=1;TKP.bt=0;const ft=document.getElementById('tkfoot');ft.innerHTML='';ft.classList.add('play');tkLoop(performance.now());}
const TK_KI=['ki_fire','ki_water','ki_wood','ki_earth','ki_metal','ki_yy'];
function tkReward(sc){return {coin:sc+(sc>=49?50:0),ki:TK_KI[Math.floor(Math.random()*TK_KI.length)]};}
function tkEnd(){if(TKP.end)return;TKP.end=1;TKP.t=Math.max(0,TKP.t);const T=tkAcc(),sc=TKP.sc,R=tkReward(sc),c0=tkCov();
 T.sc=(T.sc||0)+sc;acc.coins+=R.coin;acc.inv[R.ki]=(acc.inv[R.ki]||0)+1;commit();tkDraw();SFX.play('fanfare');
 const f=document.getElementById('tkfoot');if(f)f.classList.remove('play');if(f)f.innerHTML='<p><b>'+sc+'칸 정화!</b>'+(sc>=49?' 완벽 정화 보너스 +50!':'')+'<br>환수코인 '+fmt(R.coin)+' · '+ITEMS[R.ki].n+' 1개<br>화면 탁기 '+Math.round(c0*100)+'% → '+Math.round(tkCov()*100)+'%</p><div class="ybbtns"><button class="btn teal" data-tk="close">확인</button></div>';}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tk],[data-tkb]');if(!t)return;e.stopPropagation();
 if(t.dataset.tkb!=null)return;const a=t.dataset.tk;
 if(a==='open')return tkOpen();if(a==='start')return tkStart();
 if(a==='close'){if(TKP.on&&!TKP.end)return;closeLayer();return tkFog();}
 if(a==='pure'){const q=tkPet();if(!q)return;const T=tkAcc();T.pp=1;acc.inv.ki_yy=(acc.inv.ki_yy||0)+3;SFX.play('fanfare');toast(NAMES[q.no]+'의 탁기를 걷어냈어요! 음양의 기운 3개를 받았어요.');commit();}},true);
document.addEventListener('pointerdown',e=>{const t=e.target.closest('[data-tkb]');if(!t)return;e.preventDefault();tkTap(+t.dataset.tkb);},true);
/* 그림이 들어오면 대체 글자 숨김 */
(()=>{const chk=(src,cls)=>{const im=new Image();im.onload=()=>document.documentElement.classList.add(cls);im.src=src;};chk('tk/tk_cell_fire.png','tkimg-cell');chk('tk/tk_tal_fire.png','tkimg-tal');chk('tk/tk_frame.png','tkimg-frame');chk('tk/tk_fx_purify.gif','tkimg-fx');})();
