// ===== 환수장단 화면 · 플레이 · 순위 · 운영자 =====
const RJV={songs:null,sel:null,d:'m',tab:'now',rank:{},ld:0,G:null,raf:0,ac:null,src:null,t0:0,bufs:{},charts:{},ims:{},res:null,keyH:null,keyU:null};
function rjI(n){if(RJV.ims[n]!==undefined)return RJV.ims[n];const im=new Image();RJV.ims[n]=null;im.onload=()=>{RJV.ims[n]=im;};im.onerror=()=>{RJV.ims[n]=0;};im.src='i/rj/'+n+'.webp?'+IMG_V;return null;}
function rjPc(){const coarse=matchMedia('(pointer:coarse)').matches&&!matchMedia('(pointer:fine)').matches;return !coarse&&innerWidth>=720;}
async function rjLoadSongs(){if(RJV.songs||RJV.ld)return;RJV.ld=1;try{const r=await fetch('rj/songs.json?'+IMG_V);RJV.songs=await r.json();}catch(e){RJV.songs=[];}RJV.ld=0;if(!RJV.sel&&RJV.songs.length)RJV.sel=RJV.songs[0].id;if(view==='rj')render();}
const rjSong=id=>(RJV.songs||[]).find(s=>s.id===id);
// 주간 대상곡: 매주(일 06시) 곡 목록에서 3곡씩 돌아가며 · 운영자가 그 주만 직접 고를 수도 있어요 (cfg.rj.pick[주]=[곡id…])
const RJ_PICKN=3,RJ_ANC='2026-11-29';
function rjTargets(wk){const L=(RJV.songs||[]).map(s=>s.id).sort();if(!L.length)return [];const P=(rjCfg().pick||{})[wk];if(P&&P.length)return P.filter(id=>L.includes(id));
 if(L.length<=RJ_PICKN)return L;
 /* 12/6 주부터: 이번 바퀴에 아직 안 나온 곡 중에서 랜덤 3곡 · 다 나오면 새 바퀴 · 새 곡은 songs.json의 add(들어온 주)부터 후보 */
 if(wk<RJ_RAND0){const n=Math.round((Date.parse(wk+'T00:00:00Z')-Date.parse(RJ_ANC+'T00:00:00Z'))/(7*864e5)),st=((n*RJ_PICKN)%L.length+L.length)%L.length,out=[];for(let i=0;i<RJ_PICKN;i++)out.push(L[(st+i)%L.length]);return out;}
 return rjBag(wk);}
const RJ_RAND0='2026-12-06',RJ_BAGC={};
function rjBag(wk){const key=wk+'|'+(RJV.songs||[]).map(s=>s.id+(s.add||'')).join(',');if(RJ_BAGC[key])return RJ_BAGC[key];
 const S=(RJV.songs||[]).map(s=>({id:s.id,add:s.add||RJ_ANC})).sort((a,b)=>a.id<b.id?-1:1);
 const shuf=(A,w,salt)=>{let h=2166136261;for(const c of 'rj'+w+salt){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}const R=seeded(h);A=A.slice();for(let i=A.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[A[i],A[j]]=[A[j],A[i]];}return A;};
 let used=new Set(['s01','s02','s03']),out=['s01','s02','s03'];
 for(let t=Date.parse(RJ_RAND0+'T00:00:00Z');t<=Date.parse(wk+'T00:00:00Z');t+=7*864e5){const w=new Date(t).toISOString().slice(0,10),avail=S.filter(s=>s.add<=w).map(s=>s.id);
  if(avail.length<=RJ_PICKN){out=avail.slice();continue;}
  const prev=out;let pool=shuf(avail.filter(id=>!used.has(id)),w,'a');out=pool.slice(0,RJ_PICKN);
  if(out.length<RJ_PICKN){used=new Set(out);const rest=avail.filter(id=>!out.includes(id)),fresh=rest.filter(id=>!prev.includes(id)),need=RJ_PICKN-out.length;
   const more=shuf(fresh.length>=need?fresh:rest,w,'b').slice(0,need);out=out.concat(more);}
  out.forEach(id=>used.add(id));}
 return RJ_BAGC[key]=out;}
const rjIsT=(id,wk)=>rjTargets(wk||rjWk()).includes(id);
const rjWk=t=>weekKey(t||now());
async function rjRankLoad(wk,id,force){const k=wk+'_'+id;if(RJV.rank[k]&&!force)return;RJV.rank[k]={loading:1,list:[]};
 try{const q=await db.collection('rjweek/'+k+'/s').get();RJV.rank[k]={list:q.docs.map(d=>d.data()).filter(r=>r.uid&&r.score>0).sort((a,b)=>b.score-a.score||b.acc-a.acc||(a.at||0)-(b.at||0)).slice(0,50)};}catch(e){RJV.rank[k]={list:[],err:1};}
 if(view==='rj'||(MODE==='admin'&&AS.tab==='rjcfg'))render();}
function rjThumb(s,cls){return s&&s.thumb?'<img class="'+(cls||'rjth')+'" src="rj/'+s.id+'.webp?'+IMG_V+'" alt="">':'<span class="'+(cls||'rjth')+' rjth0">♪</span>';}
function vRj(){if(!rjOpen())return krClosed('환수장단');rjLoadSongs();const C=rjCfg(),R=rjAcc(),L=RJV.songs;
 let h='<section class="card rjcard"><div class="rjhero"><h2 class="serif">환수장단</h2><p>선계의 장단에 맞춰 <b>S D F · J K L</b> 여섯 줄을 두드려요.</p></div>';
 if(!rjPc())h+='<div class="rjpc">⌨️ 환수장단은 <b>PC 키보드 전용</b>이에요. 컴퓨터에서 접속해 주세요. (곡 목록과 순위는 볼 수 있어요)</div>';
 h+='<div class="rjinfo"><span class="rjday'+(rjLeft()?'':' done')+'">오늘의 보상 · 어떤 난이도든 곡을 끝까지 치면 <b>무작위 기운 '+C.ki+'개</b> <em>'+(rjLeft()?'남은 '+rjDayLeft()+'회'+(R.x?' + 추가 '+R.x+'회':''):'오늘 다 받았어요')+'</em></span><span class="muted">정확도 '+C.acc+'% 이상일 때 받아요 · 매일 오전 6시 초기화</span></div>'+(RJV.songs&&RJV.songs.length?'<div class="rjinfo rjwtl">🎵 이번 주 장단 (주간 순위 보상 대상): <b>'+rjTargets(rjWk()).map(id=>esc((rjSong(id)||{}).title||id)).join(' · ')+'</b></div>':'');
 h+='<div class="rjset"><span>노트 속도 <button class="rjpm" data-rj="spd" data-v="-1">−</button><b>'+R.spd.toFixed(1)+'</b><button class="rjpm" data-rj="spd" data-v="1">+</button></span><span>싱크 <button class="rjpm" data-rj="off" data-v="-10">−</button><b>'+(R.off>0?'+':'')+R.off+'ms</b><button class="rjpm" data-rj="off" data-v="10">+</button><small class="muted">노트가 소리보다 늦게 맞는 느낌이면 +</small></span></div></section>';
 if(!L)return h+'<div class="card"><p class="muted">곡을 불러오는 중…</p></div>';
 if(!L.length)return h+'<div class="card"><p class="muted">아직 곡이 없어요.</p></div>';
 const s=rjSong(RJV.sel)||L[0];
 h+='<div class="row rjrow"><section class="card grow rjlist"><h3 class="serif">곡 선택</h3>'+L.map(x=>{const on=x.id===s.id;return '<button class="rjsong'+(on?' on':'')+'" data-rj="sel" data-id="'+esc(x.id)+'">'+rjThumb(x)+'<span class="rjst"><b>'+(rjIsT(x.id)?'<i class="rjwt">이번 주 장단</i>':'')+esc(x.title)+'</b><small>'+esc(x.artist||'')+' · BPM '+x.bpm+' · '+dgClock(Math.round(x.dur))+'</small><span class="rjlv">'+RJ_DK.map(d=>'<i class="rjd rjd-'+d+'">'+RJ_DIF[d][0]+' '+x.lv[d]+'</i>').join('')+'</span></span></button>';}).join('')+'</section>';
 // 선택한 곡
 h+='<section class="card rjsel"><div class="rjselh">'+rjThumb(s,'rjthb')+'<div><h3 class="serif">'+esc(s.title)+'</h3><p class="muted">'+esc(s.artist||'')+' · BPM '+s.bpm+'</p></div></div><div class="rjdiffs">'+RJ_DK.map(d=>{const b=R.best[s.id+'_'+d];return '<button class="rjdb rjd-'+d+(RJV.d===d?' on':'')+'" data-rj="dif" data-d="'+d+'"><b>'+RJ_DIF[d]+'</b><small>Lv.'+s.lv[d]+' · 노트 '+(s.nn&&s.nn[d]||'')+'</small><em>'+(b?rjRank(b.a/100)+' · '+fmt(b.s):'기록 없음')+'</em></button>';}).join('')+'</div>'+
  '<button class="btn rjgo" data-rj="go" '+(rjPc()?'':'disabled')+'>▶ '+RJ_DIF[RJV.d]+' 시작</button><p class="muted rjkey">S D F J K L · 길게 이어진 노트는 끝까지 누르고 있기 · Esc 그만두기</p></section></div>';
 // 주간 순위 (MAXIMUM)
 const wk=RJV.tab==='prev'?wkPrev(rjWk()):rjWk();rjRankLoad(wk,s.id);const RK=RJV.rank[wk+'_'+s.id];
 h+='<section class="card rjrk"><div class="rjrkh"><h3 class="serif">「'+esc(s.title)+'」 MAXIMUM 주간 순위</h3><div class="tmode"><button class="'+(RJV.tab!=='prev'?'on':'')+'" data-rj="tab" data-t="now">이번 주</button><button class="'+(RJV.tab==='prev'?'on':'')+'" data-rj="tab" data-t="prev">지난 주</button></div></div>'+
  (C.wk.some(n=>n>0)?(rjIsT(s.id,wk)?'<p class="rjwtn">🎵 '+(RJV.tab==='prev'?'지난 주':'이번 주')+' 장단 · 주간 보상 대상곡이에요</p>':'<p class="muted">이 곡은 '+(RJV.tab==='prev'?'지난 주':'이번 주')+' 보상 대상곡이 아니에요. 순위 기록만 남아요. (대상곡: '+rjTargets(wk).map(id=>esc((rjSong(id)||{}).title||id)).join(', ')+')</p>')+'<p class="muted">매주 일요일 오전 6시 정산 · 대상곡 3곡 각각 1위 무작위 기운 '+C.wk[0]+'개 · 2위 '+C.wk[1]+'개 · 3위 '+C.wk[2]+'개'+(C.wk[3]?' · 나머지 참여자 '+C.wk[3]+'개':'')+' (우편)</p>':'')+
  (!RK||RK.loading?'<p class="muted">불러오는 중…</p>':RK.err?'<p class="muted">순위를 불러오지 못했어요.</p>':!RK.list.length?'<p class="muted">아직 기록이 없어요. 첫 기록을 남겨 보세요!</p>':
   '<div class="rjrkl">'+RK.list.map((r,i)=>'<div class="rjrkr'+(r.uid===acc.uid?' me':'')+(i<3?' top t'+i:'')+'"><span class="no">'+(i+1)+'</span><span class="nm">'+esc(r.nick||'?')+'</span><span class="rk">'+rjRank(r.acc/100)+'</span><span class="ac">'+(r.acc/100).toFixed(2)+'%</span><b>'+fmt(r.score)+'</b></div>').join('')+'</div>')+'</section>';
 return h;}
// ---- 플레이 ----
async function rjAudio(){if(!RJV.ac){const AC=window.AudioContext||window.webkitAudioContext;RJV.ac=new AC();}if(RJV.ac.state==='suspended')await RJV.ac.resume();return RJV.ac;}
async function rjStart(){const s=rjSong(RJV.sel),d=RJV.d;if(!s||!rjPc())return;
 /* 두 번 눌림(더블클릭 · 스페이스로 시작 버튼이 다시 눌림) 막기: 불러오는 중·연주 중이면 무시 · 남은 소리는 먼저 끄기 */
 if(RJV.busy||(RJV.G&&!RJV.res))return;RJV.busy=1;try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur();}catch(e){}rjStop();
 const L=document.getElementById('layer');L.innerHTML='<div class="dgw rjw" id="rjw"><div class="rjload">「'+esc(s.title)+'」 불러오는 중…</div></div>';
 try{const ac=await rjAudio();if(!RJV.charts[s.id]){const r=await fetch('rj/'+s.id+'.json?'+IMG_V);RJV.charts[s.id]=await r.json();}
  if(!RJV.bufs[s.id]){const r=await fetch('rj/'+s.id+'.mp3?'+IMG_V);RJV.bufs[s.id]=await ac.decodeAudioData(await r.arrayBuffer());}
  ['gear','note_w','note_b','note_g','hold_h','hold_b','hold_t','hit','beam','bg'].forEach(rjI);
  RJV.tim=null;if(s.thumb){const ti=new Image();ti.onload=()=>{RJV.tim=ti;};ti.src='rj/'+s.id+'.webp?'+IMG_V;}
  RJ_JM=1+relicV('rjjd')/100;const G=rjNew(s,d,RJV.charts[s.id].charts[d]);RJV.G=G;RJV.res=null;
  L.innerHTML='<div class="dgw rjw" id="rjw"><canvas id="rjc"></canvas><div class="rjhud"><div class="rjtt">'+rjThumb(s,'rjths')+'<div><b>'+esc(s.title)+'</b><small class="rjd-'+d+'">'+RJ_DIF[d]+' Lv.'+s.lv[d]+'</small></div></div><div class="rjsc"><small>SCORE</small><b id="rjS">0</b><small id="rjA">100.00%</small></div><button class="rjq" data-rjb="quit">Esc 그만두기</button></div><div class="rjov" id="rjov"></div></div>';
  const src=ac.createBufferSource();src.buffer=RJV.bufs[s.id];src.connect(ac.destination);const lead=2.2;RJV.t0=ac.currentTime+lead;src.start(RJV.t0);RJV.src=src;
  rjKeysOn();cancelAnimationFrame(RJV.raf);RJV.raf=requestAnimationFrame(rjLoop);
 }catch(e){console.warn(e);RJV.G=null;L.innerHTML='';toast('곡을 불러오지 못했어요. 잠시 뒤 다시 해 주세요.');}finally{RJV.busy=0;}}
function rjNow(){return (RJV.ac.currentTime-RJV.t0)*1000-rjAcc().off;}
function rjKeysOn(){rjKeysOff();RJV.keyH=e=>{if(!RJV.G||RJV.res)return;if(e.code==='Escape'){e.preventDefault();return rjQuit();}const l=RJ_KEYS.indexOf(e.code);if(l<0){if(['Space','Enter','NumpadEnter','Tab','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.code)){e.preventDefault();e.stopPropagation();}return;}e.stopPropagation();e.preventDefault();if(e.repeat||RJV.G.down[l])return;rjPress(RJV.G,l,rjNow());};
 RJV.keyU=e=>{if(!RJV.G||RJV.res)return;const l=RJ_KEYS.indexOf(e.code);if(l<0)return;e.preventDefault();rjRelease(RJV.G,l,rjNow());};
 addEventListener('keydown',RJV.keyH,true);addEventListener('keyup',RJV.keyU,true);RJV.blur=()=>{if(RJV.G)for(let l=0;l<6;l++)if(RJV.G.down[l])rjRelease(RJV.G,l,rjNow());};addEventListener('blur',RJV.blur);}
function rjKeysOff(){if(RJV.keyH)removeEventListener('keydown',RJV.keyH,true);if(RJV.keyU)removeEventListener('keyup',RJV.keyU,true);if(RJV.blur)removeEventListener('blur',RJV.blur);RJV.keyH=RJV.keyU=RJV.blur=null;}
function rjStop(){cancelAnimationFrame(RJV.raf);try{RJV.src&&RJV.src.stop();}catch(e){}RJV.src=null;rjKeysOff();}
function rjQuit(){if(!RJV.G)return;rjStop();RJV.G=null;document.getElementById('layer').innerHTML='';toast('연주를 그만뒀어요. (보상 없음)');render();}
function rjLoop(){const G=RJV.G;if(!G)return;const tm=rjNow();rjTick(G,tm);rjDraw(G,tm);
 const S=document.getElementById('rjS'),A=document.getElementById('rjA');if(S)S.textContent=fmt(G.score);if(A)A.textContent=rjAccPct(G).toFixed(2)+'%';
 if(rjDone(G,tm))return rjFinish(G);RJV.raf=requestAnimationFrame(rjLoop);}
function rjDraw(G,tm){const c=document.getElementById('rjc');if(!c)return;const dpr=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);}
 const x=c.getContext('2d'),I=RJV.ims;x.setTransform(dpr,0,0,dpr,0,0);x.imageSmoothingEnabled=true;x.clearRect(0,0,W,H);
 const bg=I.bg||RJV.tim;if(bg){const k=Math.max(W/bg.width,H/bg.height);x.drawImage(bg,(W-bg.width*k)/2,(H-bg.height*k)/2,bg.width*k,bg.height*k);x.fillStyle='rgba(6,8,20,.38)';x.fillRect(0,0,W,H);}else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1030');g.addColorStop(1,'#1d1236');x.fillStyle=g;x.fillRect(0,0,W,H);}
 const GW=Math.min(500,Math.max(300,W*.36)),gx=(W-GW)/2,LW=GW/6,JY=H*.84,sp=rjAcc().spd*.42*(H/900);
 // 판 (원본 비율 유지: 레인 영역 56~968/1024, 판정선 84.96%, 키 패드 92.3%)
 const gear=I.gear;let padY=JY+(H-JY)/2;
 if(gear){const iw=GW*1024/912,ih=iw*2,ix=gx-iw*56/1024,iy=JY-ih*.8496,sw=gear.width,sh=gear.height;
  if(iy>0)x.drawImage(gear,0,sh*.1,sw,sh*.3,ix,0,iw,iy+1);
  x.drawImage(gear,ix,iy,iw,ih);if(iy+ih<H){x.fillStyle='#0d1020';x.fillRect(ix,iy+ih,iw,H-iy-ih);}padY=iy+ih*.923;}
 else{x.fillStyle='rgba(8,10,24,.82)';x.fillRect(gx,0,GW,H);x.strokeStyle='rgba(201,163,74,.5)';x.lineWidth=1;for(let l=0;l<=6;l++){x.beginPath();x.moveTo(gx+l*LW+.5,0);x.lineTo(gx+l*LW+.5,H);x.stroke();}x.fillStyle='#ffd36e';x.fillRect(gx,JY-2,GW,4);}
 // 누름 빛
 for(let l=0;l<6;l++)if(G.down[l]){if(I.beam){const bw=LW*1.05,bh=bw*4;x.globalAlpha=.85;x.drawImage(I.beam,gx+l*LW+(LW-bw)/2,JY-bh+bw*.25,bw,bh);x.globalAlpha=1;}else{const g=x.createLinearGradient(0,JY,0,JY-H*.45);g.addColorStop(0,'rgba(255,240,190,.38)');g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.fillRect(gx+l*LW+2,JY-H*.45,LW-4,H*.45);}}
 // 노트
 const NI=[I.note_w,I.note_b,I.note_g,I.note_g,I.note_b,I.note_w],nh=LW*86/464,ahead=(JY+60)/sp;
 for(let l=0;l<6;l++){const L=G.lanes[l];for(let p=G.ptr[l];p<L.length;p++){const n=L[p];if(n.t-tm>ahead)break;if(n.gone)continue;
  const y=JY-(n.t-tm)*sp,lx=gx+l*LW,col=RJ_LC[l];
  if(n.len){const y2=JY-(n.t+n.len-tm)*sp,yh=n.hold?JY:y;
   if(I.hold_b){x.globalAlpha=n.hold?1:.8;const bw=LW*.86,bx=lx+(LW-bw)/2;x.drawImage(I.hold_b,24,0,464,256,bx,y2,bw,Math.max(0,yh-y2));x.globalAlpha=1;}else{x.fillStyle=n.hold?'rgba(130,255,200,.55)':'rgba(130,230,200,.32)';x.fillRect(lx+LW*.2,y2,LW*.6,Math.max(0,yh-y2));}
   if(I.hold_t)x.drawImage(I.hold_t,24,10,464,118,lx,y2-LW*118/464,LW,LW*118/464);
   const hy=n.hold?JY:y;if(I.hold_h)x.drawImage(I.hold_h,24,0,464,118,lx,hy-LW*118/464/2,LW,LW*118/464);else rjNote(x,lx+3,hy,LW-6,Math.max(12,LW*.28),'#b8ffe0');}
  else if(NI[l])x.drawImage(NI[l],24,21,464,86,lx,y-nh/2,LW,nh);else rjNote(x,lx+3,y,LW-6,Math.max(12,LW*.28),col);}}
 // 키 글자 (패드 위)
 x.font='800 '+Math.round(LW*.26)+'px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let l=0;l<6;l++){x.fillStyle=G.down[l]?'#ffd36e':'rgba(255,255,255,.7)';x.fillText(RJ_KL[l],gx+l*LW+LW/2,padY);}
 // 타격 이펙트
 G.fx=G.fx.filter(f=>tm-f.t<280);G.fx.forEach(f=>{const age=tm-f.t,cx=gx+f.l*LW+LW/2;if(I.hit){const fr=Math.min(7,Math.floor(age/280*8)),sz=LW*1.9;x.drawImage(I.hit,fr*256,0,256,256,cx-sz/2,JY-sz/2,sz,sz);}else{const a=1-age/280,r=LW*(.35+.5*(1-a));x.strokeStyle='rgba(255,226,140,'+a+')';x.lineWidth=3;x.beginPath();x.arc(cx,JY,r,0,Math.PI*2);x.stroke();}});
 // 판정 글자 · 콤보
 if(G.last&&tm-G.last.t<600){const j=G.last.j,a=1-(tm-G.last.t)/600,nm=j<3?RJ_J[j][0]:'MISS',cl=['#fff2a8','#8fe3ff','#b8f28f','#ff8a8a'][j];x.globalAlpha=Math.max(0,a);x.font='900 '+Math.round(GW*.085)+'px sans-serif';x.fillStyle=cl;x.strokeStyle='rgba(0,0,0,.6)';x.lineWidth=4;x.strokeText(nm,gx+GW/2,H*.42);x.fillText(nm,gx+GW/2,H*.42);x.globalAlpha=1;}
 if(G.combo>=3){x.font='900 '+Math.round(GW*.12)+'px sans-serif';x.fillStyle='rgba(255,255,255,.92)';x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=4;x.strokeText(G.combo,gx+GW/2,H*.3);x.fillText(G.combo,gx+GW/2,H*.3);x.font='700 '+Math.round(GW*.035)+'px sans-serif';x.fillStyle='#ffd36e';x.fillText('COMBO',gx+GW/2,H*.3+GW*.08);}
 // 진행 막대
 const pr=Math.max(0,Math.min(1,tm/G.end));x.fillStyle='rgba(255,255,255,.15)';x.fillRect(gx,0,GW,4);x.fillStyle='#ffd36e';x.fillRect(gx,0,GW*pr,4);
 if(tm<-200){x.font='900 '+Math.round(GW*.1)+'px sans-serif';x.fillStyle='#fff';x.fillText('준비',gx+GW/2,H*.5);}}
function rjNote(x,lx,y,lw,nh,col){const g=x.createLinearGradient(0,y-nh/2,0,y+nh/2);g.addColorStop(0,'#fff');g.addColorStop(.45,col);g.addColorStop(1,col);x.fillStyle=g;x.beginPath();const r=nh/2.5;x.moveTo(lx+r,y-nh/2);x.arcTo(lx+lw,y-nh/2,lx+lw,y+nh/2,r);x.arcTo(lx+lw,y+nh/2,lx,y+nh/2,r);x.arcTo(lx,y+nh/2,lx,y-nh/2,r);x.arcTo(lx,y-nh/2,lx+lw,y-nh/2,r);x.closePath();x.fill();x.strokeStyle='rgba(120,80,20,.8)';x.lineWidth=1.5;x.stroke();}
function rjFinish(G){rjStop();const C=rjCfg(),s=G.song,a=Math.round(rjAccPct(G)*100),R=rjAcc(),key=s.id+'_'+G.d,ok=a/100>=C.acc;let got=null,how=null;
 if(ok&&C.ki>0){how=rjUse();if(how)got=rjGiveKi(C.ki);}
 const b=R.best[key],nb=!b||G.score>b.s;if(nb)R.best[key]={s:G.score,a,c:G.maxc,t:Date.now()};
 let wnew=false;if(G.d==='m'&&G.score>0){const wk=rjWk(),wkey=wk+'_'+s.id,ob=R.wk[wkey]||0;if(G.score>ob){R.wk[wkey]=G.score;wnew=true;
  Object.keys(R.wk).forEach(k=>{if(k.slice(0,10)<wkPrev(wk))delete R.wk[k];});
  try{db.doc('rjweek/'+wkey+'/s/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,score:G.score,acc:a,mc:G.maxc,t:Math.round(G.end/1000),at:Date.now()}).then(()=>rjRankLoad(wk,s.id,1)).catch(e=>console.warn('rj rank',e));}catch(e){}}}
 commit();RJV.res={G,a,got,how,nb,wnew,ok};SFX.play(a>=90?'fanfare':'clear');rjResult();}
function rjResult(){const r=RJV.res;if(!r)return;const G=r.G,s=G.song,C=rjCfg(),rk=rjRank(r.a/100);
 const o=document.getElementById('rjov');if(!o)return;
 o.innerHTML='<div class="rjres"><div class="rjrank r'+rk.replace('+','p')+'">'+rk+'</div><h3 class="serif">'+esc(s.title)+' <small class="rjd-'+G.d+'">'+RJ_DIF[G.d]+'</small></h3>'+
  '<div class="rjrs"><span>점수<b>'+fmt(G.score)+'</b></span><span>정확도<b>'+(r.a/100).toFixed(2)+'%</b></span><span>최대 콤보<b>'+G.maxc+'</b></span></div>'+
  '<div class="rjjc">'+['PERFECT','GREAT','GOOD','MISS'].map((n,i)=>'<span class="j'+i+'">'+n+'<b>'+G.cnt[i]+'</b></span>').join('')+'</div>'+
  (r.nb?'<p class="rjnew">🎉 이 난이도 최고 기록!</p>':'')+(r.wnew?'<p class="rjnew">📈 이번 주 MAXIMUM 순위 기록을 올렸어요</p>':'')+
  '<p class="rjgot">'+(r.got?'보상 · 무작위 기운 '+C.ki+'개: <b>'+rjKiTxt(r.got)+'</b>'+(r.how==='x'?' (추가 횟수 사용)':''):!r.ok?'정확도 '+C.acc+'% 이상이면 보상을 받아요.':C.ki?'오늘 보상은 다 받았어요. 기록은 계속 올릴 수 있어요.':'')+'</p>'+
  '<div class="rjbtns"><button class="btn" data-rjb="again">다시 하기</button><button class="btn soft" data-rjb="close">곡 선택으로</button></div></div>';}
document.addEventListener('click',e=>{const t=e.target.closest('[data-rjb]');if(!t)return;e.stopPropagation();const a=t.dataset.rjb;
 if(a==='quit')return rjQuit();if(a==='again'){RJV.res=null;RJV.G=null;return rjStart();}if(a==='close'){RJV.res=null;RJV.G=null;document.getElementById('layer').innerHTML='';render();}},true);
document.addEventListener('click',e=>{const t=e.target.closest('[data-rj]');if(!t||t.disabled)return;e.stopPropagation();const a=t.dataset.rj,R=rjAcc();
 if(a==='sel'){RJV.sel=t.dataset.id;SFX.play('tap');return render();}
 if(a==='dif'){RJV.d=t.dataset.d;SFX.play('tap');return render();}
 if(a==='tab'){RJV.tab=t.dataset.t;return render();}
 if(a==='spd'){R.spd=Math.max(1,Math.min(8,Math.round((R.spd+(+t.dataset.v)*.5)*10)/10));commit();return render();}
 if(a==='off'){R.off=Math.max(-300,Math.min(300,R.off+(+t.dataset.v)));commit();return render();}
 if(a==='go'){SFX.play('tap');return rjStart();}},true);
// ---- 운영자 ----
function aRjCfg(){const C=rjCfg();if(!RJV.songs)rjLoadSongs().then(()=>{if(MODE==='admin'&&AS.tab==='rjcfg')render();});const L=RJV.songs||[],sid=AS.rjS||(L[0]&&L[0].id),wk=AS.rjwk||rjWk();if(sid)rjRankLoad(wk,sid);const RK=sid?RJV.rank[wk+'_'+sid]:null;
 return '<div class="card adm"><h2>별구름 너머 (점프맵)</h2>'+admOpenRow('jp',jpCfg().open)+'<p class="muted">열면 미니게임 메뉴에 보여요 · 주간 보상은 운영자 접속 때 자동 정산 (연습 주간 '+JP_NORANK.join(', ')+' 제외)</p></div>'+'<div class="card adm"><h2>환수장단</h2>'+admOpenRow('rj',C.open)+
  '<div class="admrow"><label class="f">곡 완주 보상 · 무작위 기운<input type="number" id="rjKi" min="0" value="'+C.ki+'" style="width:70px"></label><label class="f">하루 보상 횟수<input type="number" id="rjDay" min="0" value="'+C.day+'" style="width:70px"></label><label class="f">보상 최소 정확도 %<input type="number" id="rjAc" min="0" max="100" value="'+C.acc+'" style="width:70px"></label></div>'+
  '<div class="admrow"><label class="f">곡별 MAXIMUM 주간 1위 기운<input type="number" id="rjW0" min="0" value="'+C.wk[0]+'" style="width:70px"></label><label class="f">2위<input type="number" id="rjW1" min="0" value="'+C.wk[1]+'" style="width:70px"></label><label class="f">3위<input type="number" id="rjW2" min="0" value="'+C.wk[2]+'" style="width:70px"></label><label class="f">나머지 참여자<input type="number" id="rjW3" min="0" value="'+C.wk[3]+'" style="width:70px"></label>'+(isMain()?'<button class="btn teal sm" data-x="rjSave">저장</button>':'')+'</div>'+
  '<h3 class="serif adh3">이번 주 장단 (주간 보상 대상곡)</h3><p>'+rjTargets(rjWk()).map(id=>esc((rjSong(id)||{}).title||id)).join(' · ')+' <span class="muted">· 다음 주: '+rjTargets(rjWk(Date.now()+7*864e5)).map(id=>esc((rjSong(id)||{}).title||id)).join(' · ')+'</span></p>'+(L.length?'<div class="admrow">'+L.map(s=>'<label class="gmchk" style="color:inherit"><input type="checkbox" class="rjPk" value="'+esc(s.id)+'" '+(rjIsT(s.id)?'checked':'')+'>'+esc(s.title)+'</label>').join('')+(isMain()?'<button class="btn sm" data-x="rjPick">이번 주 대상곡 직접 정하기</button><button class="btn soft sm" data-x="rjPickAuto">자동으로</button>':'')+'</div>':'')+'<p class="muted">매주 일요일 오전 6시에 곡 목록에서 3곡씩 자동으로 돌아가요. 직접 정하면 이번 주에만 적용돼요.</p>'+
  '<p class="muted">완주 보상(하루 횟수)은 난이도와 상관없이 같아요. 주간 순위 보상은 곡별 MAXIMUM 순위 기준이고, 매주 일요일 오전 6시가 지나고 운영자가 이 사이트에 들어오면 곡마다 1·2·3위·나머지 참여자에게 우편으로 자동 발송돼요.</p>'+
  '<h3 class="serif adh3">추가 보상 횟수 지급</h3><div class="admrow"><label class="f">아이디<input id="rjXid" placeholder="유저 아이디" style="width:140px"></label><label class="f">추가 횟수<input type="number" id="rjXn" min="1" value="1" style="width:70px"></label>'+(isMain()?'<button class="btn sm" data-x="rjGrant">지급</button>':'')+'</div><p class="muted">하루 '+C.day+'회를 다 쓴 다음에 쓰이고, 날이 바뀌어도 남아요.</p>'+
  '<h3 class="serif adh3">곡 목록 · MAXIMUM 주간 순위</h3>'+(L.length?'<div class="admrow"><label class="f">곡<select id="rjSel">'+L.map(s=>'<option value="'+esc(s.id)+'" '+(s.id===sid?'selected':'')+'>'+esc(s.title)+' (N'+s.lv.n+'/H'+s.lv.h+'/M'+s.lv.m+')</option>').join('')+'</select></label><label class="f">주 (시작 날짜)<input type="date" id="rjWk" value="'+wk+'"></label><button class="btn soft sm" data-x="rjGo">보기</button></div>':'<p class="muted">곡이 없어요.</p>')+
  (!RK?'':RK.loading?'<p class="muted">불러오는 중…</p>':!RK.list.length?'<p class="muted">기록 없음</p>':'<table class="t"><tr><th>순위</th><th>닉네임</th><th>점수</th><th>정확도</th><th>최대 콤보</th><th></th></tr>'+RK.list.map((r,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(r.nick||'?')+'</td><td>'+fmt(r.score)+'</td><td>'+(r.acc/100).toFixed(2)+'%</td><td>'+(r.mc||0)+'</td><td>'+(isMain()?'<button class="btn red sm" data-x="rjDel" data-u="'+r.uid+'">삭제</button>':'')+'</td></tr>').join('')+'</table>')+'</div>';}
MAIN_ONLY.add('rjSave');MAIN_ONLY.add('rjPick');MAIN_ONLY.add('rjPickAuto');MAIN_ONLY.add('rjGrant');MAIN_ONLY.add('rjDel');
Object.assign(AD,{
 async rjSave(){const v=id=>Math.max(0,Math.floor(+document.getElementById(id).value||0));cfg.rj=Object.assign({},cfg.rj||{},{ki:v('rjKi'),day:v('rjDay'),acc:Math.min(100,v('rjAc')),wk:[v('rjW0'),v('rjW1'),v('rjW2'),v('rjW3')]});await saveGlobal('환수장단 보상 변경');render();},
 async rjPick(){const v=[...document.querySelectorAll('.rjPk:checked')].map(e=>e.value);if(!v.length)return toast('곡을 골라 주세요.');const wk=rjWk();cfg.rj=Object.assign({},cfg.rj||{});cfg.rj.pick=Object.assign({},cfg.rj.pick||{},{[wk]:v});await saveGlobal('환수장단 이번 주 대상곡 지정');render();},
 async rjPickAuto(){const wk=rjWk();cfg.rj=Object.assign({},cfg.rj||{});const P=Object.assign({},cfg.rj.pick||{});delete P[wk];cfg.rj.pick=P;await saveGlobal('환수장단 대상곡 자동');render();},
 rjGo(){AS.rjS=document.getElementById('rjSel').value;AS.rjwk=document.getElementById('rjWk').value||rjWk();render();},
 async rjGrant(){const id=(document.getElementById('rjXid').value||'').trim(),n=Math.max(1,Math.floor(+document.getElementById('rjXn').value||1));if(!id)return toast('아이디를 넣어 주세요.');
  const q=await db.collection('accounts').where('id','==',id).get();if(!q.docs.length)return toast('그 아이디를 찾을 수 없어요.');const d=q.docs[0],a=d.data(),rj=Object.assign({x:0},a.rj||{});rj.x=(rj.x||0)+n;
  await db.doc('accounts/'+d.id).update({rj,rev:(a.rev||0)+1});log('환수장단 추가 횟수 '+id+' +'+n);toast(id+'에게 추가 보상 '+n+'회를 줬어요. (지금 '+rj.x+'회)');},
 async rjDel(b){const u=b.dataset.u,wk=AS.rjwk||rjWk(),sid=AS.rjS||(RJV.songs[0]&&RJV.songs[0].id);if(!confirm('이 기록을 지울까요?'))return;await db.doc('rjweek/'+wk+'_'+sid+'/s/'+u).delete();log('환수장단 랭킹 기록 삭제 '+wk+' '+sid+' '+u);await rjRankLoad(wk,sid,1);render();}});
// 주간 순위 보상 정산 (운영자 접속 시) · spay/rj_<주>_<곡>
async function rjSettle(){if(!acc||!isAdmin()||rjSettle.run)return;rjSettle.run=1;
 try{const C=rjCfg();if(!C.wk.some(n=>n>0))return;await rjLoadSongs();const wk=wkPrev(rjWk());
  const T=rjTargets(wk);for(const s of (RJV.songs||[]).filter(x=>T.includes(x.id))){const ref=db.doc('spay/rj_'+wk+'_'+s.id),o=await ref.get();if(o.exists&&o.data().state==='done')continue;
   const q=await db.collection('rjweek/'+wk+'_'+s.id+'/s').get();const L=q.docs.map(d=>d.data()).filter(r=>r.uid&&r.score>0).sort((a,b)=>b.score-a.score||b.acc-a.acc||(a.at||0)-(b.at||0));
   const paid=(o.exists&&o.data().paid)||[];
   for(let i=0;i<L.length;i++){const r=L[i],n=C.wk[Math.min(i,3)];if(!n||paid.includes(r.uid))continue;const it={};for(let k=0;k<n;k++){const e=RJ_KI[Math.floor(Math.random()*RJ_KI.length)];it[e]=(it[e]||0)+1;}
    try{await db.doc('accounts/'+r.uid).pushMail(stampMail({from:'환수장단 주간 보상',title:'환수장단 「'+s.title+'」 주간 '+(i<3?(i+1)+'위':'참여')+' 보상',msg:spLabel('s',wk)+' MAXIMUM '+(i+1)+'위 ('+fmt(r.score)+'점) '+(i<3?'':'참여 ')+'보상이에요.',coins:0,evc:0,eggs:0,yyEggs:0,items:it,gear:[],pets:[]}));paid.push(r.uid);}catch(e){}}
   await ref.set({kind:'rj',key:wk,song:s.id,state:'done',at:Date.now(),by:acc.id,paid,top:L.slice(0,3).map(r=>({uid:r.uid,nick:r.nick,val:r.score}))});
   if(paid.length)log('환수장단 '+s.title+' '+wk+' 주간 보상 '+paid.length+'명');}}
 catch(e){console.warn('rjSettle',e);}finally{rjSettle.run=0;}}
if(/[?&](test|mock)/.test(location.search))window.__RJV=RJV;
if(/[?&](test|mock)/.test(location.search))window.__RJA={rjSettle,rjLoadSongs};
