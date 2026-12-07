/* ===== 도깨비 야행 · 화면 (그림은 i/dg/ 에 올리면 바로 적용, 없으면 임시 도트) ===== */
const DGV={G:null,raf:0,pause:0,ov:'',keys:{},stick:null,last:0,hudT:0,warnT:0,warnN:'',pet:null,petImg:null,sim:null};
const DGI={};
function dgSpr(k,sz){const im=dgI(k);if(!im)return null;const b=Math.max(16,Math.ceil(sz/16)*16)*(Math.min(2,devicePixelRatio||1)),key=k+'@'+b;let c=DGI[key];if(!c){c=DGI[key]=document.createElement('canvas');c.width=c.height=b;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,0,0,b,b);}return c;}
/* 새 그림이 아직 없으면 비슷한 기존 그림으로 대신 (그림 오면 자동으로 바뀜) */
const DG_IFB={m15:'m4',m16:'m8',m17:'m7',m18:'m13',m19:'m14',m20:'m7',g5:'b4',k5:'bx',x5:'h5',m21:'pk_soul3',bs_m15:'bs_m9',bs_m17:'bs_b4',bs_m18:'bs_h1',bs_m19:'bs_b2',bs_m20:'bs_m9',bs_g5:'bs_b4',bs_k5:'bs_bx',bs_x5:'bs_h5'};
function dgI(k){let o=DGI[k];if(!o){o=DGI[k]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1;};o.im.onerror=()=>{if(DG_IFB[k]&&!o.fb){o.fb=1;o.im.src='i/dg/dg_'+DG_IFB[k]+'.png?'+IMG_V;}else o.ok=-1;};o.im.src='i/dg/dg_'+k+'.png?'+IMG_V;}return o.ok===1?o.im:null;}
function dgCfg(){const c=Object.assign(dgDef(),(cfg&&cfg.dg)||{});['daily','en','hp','dmg','spawn','cMin','cClear','cMax','k5','kRank','kMax'].forEach(k=>{c[k]=Math.max(0,+c[k]||0);});c.hp=c.hp||100;c.dmg=c.dmg||100;c.spawn=c.spawn||100;if(c.cMax===40&&!(cfg&&cfg.dg&&cfg.dg.cMaxV2))c.cMax=100;return c;}
/* 입장 이용권: 최대 3장 보관, 화·목·토·일 오전 6시에 1장씩 충전 (이벤트·충전비서 입장은 그날만) */
const DG_TK_MAX=3,DG_TK_WD=[0,2,4,6];
function dgTk(){const g=acc.dg=acc.dg||{},dk=dayKey(now());if(g.tkDay==null){g.tk=Math.max(0,1-(accDaily().dg||0));g.tkDay=dk;return g.tk;}if(g.tkDay<dk){const d=new Date(g.tkDay+'T00:00:00Z');for(let i=0;i<60;i++){d.setUTCDate(d.getUTCDate()+1);if(d.toISOString().slice(0,10)>dk)break;if(DG_TK_WD.includes(d.getUTCDay()))g.tk=Math.min(DG_TK_MAX,(g.tk||0)+1);}g.tkDay=dk;}return Math.max(0,g.tk||0);}
function dgExtra(){const d=accDaily();return Math.max(0,mgEv('dgEnt')+(d.dgBonus||0)-(d.dgx||0));}
function dgLeft(){return dgTk()+dgExtra();}
function dgNextTk(){const dk=dayKey(now()),d=new Date(dk+'T00:00:00Z');for(let i=1;i<8;i++){d.setUTCDate(d.getUTCDate()+1);if(DG_TK_WD.includes(d.getUTCDay()))return '일월화수목금토'[d.getUTCDay()];}return '';}
function dgElOf(no){const e=String(ELOF[no]||'yang').split('|')[0];return DG_EL[e]?e:'yang';}
function dgImgTag(k,alt,cls,fb){if(DGI[k]&&DGI[k].ok===-1&&!fb)return '<img class="px '+(cls||'')+'" alt="" style="display:none">';return '<img class="px '+(cls||'')+'" src="i/dg/dg_'+k+'.png?'+IMG_V+'" alt="'+esc(alt||'')+'" onerror="this.onerror=null;'+(fb?'this.src=\''+fb+'\'':'this.style.display=\'none\'')+'">';}
const DG_ICF={coins:'i/ui/icon_coin.png',ki:'i/ui/icon_ki_fire.png'};

// 난이도: 이전 난이도를 완주하면 다음 난이도가 열려요
function dgClr(){const d=acc.dg||{};return d.clr!=null?d.clr:(d.clears>0?0:-1);}
function dgDfSel(){const d=acc.dg||{},v=d.dfSel|0;return Math.max(0,Math.min(v,dgClr()+1,DG_DF.length-1));}
function dgDfView(){const sel=dgDfSel(),clr=dgClr(),mu=dgMuOf(dayKey(now()),sel);
 return '<div class="dgdf"><h3 class="dgh3 serif">난이도</h3><div class="dgdfl">'+DG_DF.map((D,i)=>{const lock=i>clr+1;return '<button class="dgdfb'+(i===sel?' on':'')+(lock?' lock':'')+'" data-dgdf="'+i+'"'+(lock?' disabled':'')+'>'+dgImgTag('df_'+i,'')+'<b>'+D.n+'</b><small>'+(lock?'🔒 '+DG_DF[i-1].n+' 완주':i?'코인 ×'+D.coin:'기본')+'</small></button>';}).join('')+'</div>'+
  (sel?'<p class="dgdfd">적 체력 ×'+DG_DF[sel].hp+' · 적 공격 ×'+DG_DF[sel].dmg+' · 탄막 피해 ×'+(DG_DF[sel].sb||1)+' · 탄 개수·공격 빈도 ×'+(DG_DF[sel].bn||1)+' · 몬스터 수 ×'+(DG_DF[sel].sp||1)+' · 환수코인 최대 ×'+DG_DF[sel].coin+' (20분 이상 버티거나 완주해야 전부 받아요)'+' · 꿀떡이 드물고 15초 뒤 사라져요'+' · 보스 상자 행운 +'+DG_DF[sel].box+'%'+(DG_DF[sel].bt?' · 보스 제한시간 '+DG_DF[sel].bt+'초':'')+' · 새로운 도깨비와 강한 보스가 나와요</p>'+
   '<div class="dgmul"><small>오늘의 돌연변이</small>'+mu.map(k=>'<span class="dgmu">'+dgImgTag('mu_'+k,'')+'<b>'+DG_MU[k][0]+'</b><i>'+DG_MU[k][1]+'</i></span>').join('')+'</div>':'<p class="dgdfd">지금까지의 도깨비 야행이에요. 완주하면 그믐 야행이 열려요.</p>')+'</div>';}
function vDgn(){if(!dgOpen())return krClosed('도깨비 야행');dgSettle();const R=dgRep('dg'),p=R&&R.p,C=dgCfg(),left=dgLeft(),best=acc.dg&&acc.dg.best||0,tk=dgTk(),ex=dgExtra();
 const el=p?dgElOf(p.no):'yang',sec=acc.inv.sec_dg||0,canGo=p&&left&&enNow(p)>=C.en;
 const row=(ic,t,d)=>'<li><span class="dgri">'+ic+'</span><span><b>'+t+'</b>'+d+'</span></li>';
 return '<section class="card dgcard"><div class="dghero"><div class="dgherot"><div class="dglogo"><h2 class="serif">도깨비 야행</h2></div><small>30분 서바이벌 사냥터</small><p>영혼을 모아 강해지고, 5분마다 나타나는 보스를 쓰러뜨려 보세요</p></div></div>'+
 '<div class="dgbody">'+
 (p?'<div class="dgrep"><img class="px" src="'+img(p.no)+'" alt=""><div class="dgrepi"><div class="dgrepn"><b class="serif">'+esc(NAMES[p.no])+'</b><span>'+p.st+'단계 · Lv '+p.lv+'</span></div>'+
   '<div class="dgchips"><span class="dgchip">전투력 <b>'+fmt(cp(p))+'</b></span><span class="dgchip">기본 탄막 <b>'+DG_ELN[el]+' · '+DG_EL[el]+'</b></span><span class="dgchip'+(enNow(p)<C.en?' bad':'')+'">활동력 <b>'+Math.floor(enNow(p))+'</b> / '+C.en+' 필요</span></div><button class="btn soft sm mgpick" data-mgpet="dg">출전 환수 바꾸기</button></div></div>'
  :'<p class="dgwarn">출전할 환수가 없어요. 성장 화면에서 환수를 키워 주세요.</p>')+
 dgDfView()+'<div class="dgmeta"><div><small>입장 이용권</small><b>'+tk+' <i>/ '+DG_TK_MAX+'</i>'+(ex?' <i>+'+ex+'</i>':'')+'</b></div><div><small>최고 기록</small><b>'+dgClock(best)+'</b></div><div><small>충전비서</small><b>'+sec+'</b></div></div>'+
 (!left&&sec>0?'<button class="btn soft dgfill" data-dgfill="1"><img class="px" src="'+ITEMS.sec_dg.img+'" alt="">야행충전비서 사용 · 입장 +1</button>':'')+
 '<button class="btn teal dgstart" data-dg="start"'+(canGo?'':' disabled')+'>'+(!p?'출전 환수가 필요해요':!left?'이용권이 없어요':enNow(p)<C.en?'활동력이 부족해요':'입장하기')+'</button>'+
 '<h3 class="dgh3 serif">보상</h3><ul class="dglist">'+
 row('<img class="px" src="i/ui/icon_coin.png" alt="">','환수코인','1분 버틸 때마다 '+C.cMin+'개 · 완주하면 +'+C.cClear+' · 상자·꾸러미 포함 최대 '+C.cMax)+
 row('<img class="px" src="i/ui/icon_ki_fire.png" alt="">','기운세트','6가지 기운 1개씩이 1세트 · 5분마다 '+C.k5+'세트 · 경지마다 '+C.kRank+'세트 · 최대 '+C.kMax)+
 row('<img class="px" src="eq/2_w.gif" alt="">','장비','5종 중 하나 무작위 · 15분 일반~고급 · 25분 고급~희귀 · 완주 희귀~영웅(영웅 15%)')+
 row('<img class="px" src="'+ITEMS.egg_dk.img+'" alt="">','알',(()=>{const E=(DG_DF[(acc.dg&&acc.dg.dfSel)|0]||DG_DF[0]).egg;return '15분 버티면 환수알 '+E[0]+'% · 25분 버티면 음양알 '+E[1]+'% · 클리어하면 도깨비알 '+E[2]+'% <small>(선택한 난이도 기준)</small>';})())+
 row('<img class="px" src="i/dg/dg_chest_gold.png" alt="">','보스 상자','5분 정예(일반 상자) · 10·15·20·25분 중간보스(황금 상자) · 27분 도깨비 대왕(신비 상자)')+'</ul>'+
 '<h3 class="dgh3 serif">규칙</h3><ul class="dglist sm">'+
 row('🎮','조작','PC는 WASD·방향키, 모바일은 화면을 누른 채 끌기 · 공격은 자동, 환수 옆 화살표 방향으로 나가요')+
 row('🎟️','입장','이용권 1장으로 1번 · 최대 '+DG_TK_MAX+'장 보관 · 화·목·토·일 오전 6시에 1장씩 충전'+(tk<DG_TK_MAX?' (다음 충전: '+dgNextTk()+'요일)':'')+' · 다 쓰면 야행충전비서로 그날 1번씩 더 들어갈 수 있어요')+
 row('🏳️','끝나면','쓰러지거나 포기해도 그때까지 쌓인 보상을 받아요 · 1분마다 기록이 저장돼서 창이 꺼져도 다음 접속 때 받아요')+'</ul></div></section>';}
// 미니게임 출전 환수 (도깨비 야행 dg · 근두운 질주 kr) — 따로 고르지 않으면 대전 대표 환수
function mgFind(born){if(born==null)return null;const i=acc.slots.findIndex(q=>q&&q.born===born);if(i>=0)return{i,p:acc.slots[i]};const p=vilPets().find(q=>q.born===born);return p?{i:-1,p}:null;}
function dgRep(k){const id=k&&acc.mgPet&&acc.mgPet[k],r=mgFind(id);if(r&&!noArena(r.p.no))return r;try{autoRep();}catch(e){}return repPet();}
const MG_GN={dg:'도깨비 야행',kr:'근두운 질주'};
function mgPetModal(k){const L=document.getElementById('layer'),R=dgRep(k),cur=R&&R.p.born,rep=acc.arenaRep,
  all=acc.slots.map((p,i)=>p?{p,w:'성장 슬롯 '+(i+1)}:null).filter(Boolean).concat(vilPets().map(p=>({p,w:p.vb?(BLD[(bOf(p.vb)||{}).k]||{n:'건물'}).n+'에서 일하는 중':'마을'})));
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal pickm" role="dialog" aria-label="출전 환수 고르기"><b class="serif" style="font-size:20px">'+MG_GN[k]+' 출전 환수</b><p class="muted" style="margin:0">'+MG_GN[k]+'에 데리고 나갈 환수를 골라요. 대전 대표 환수와 따로 정할 수 있어요. 스타즈렐름·게스트 등급은 고를 수 없어요.</p><div class="bmlist">'+
  all.map(({p,w})=>{if(!p.born)p.born=Date.now()+Math.floor(Math.random()*1e6);const no=noArena(p.no),on=p.born===cur;return '<button class="btn '+(on?'teal':'soft')+' bmrow" data-setmg="'+p.born+'" data-k="'+k+'" '+(no?'disabled':'')+'><img class="px" src="'+img(p.no)+'" alt=""><span><b>'+esc(NAMES[p.no])+'</b> · '+stN(p)+' · 전투력 '+fmt(cp(p))+(k==='dg'?' · 활동력 '+Math.floor(enNow(p)||0):'')+'<small>'+(on?'★ 지금 출전 · ':'')+(p.born===rep?'대전 대표 · ':'')+w+(no?' · 고를 수 없는 등급':'')+'</small></span></button>';}).join('')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
async function setMgPet(k,born){const all=acc.slots.filter(Boolean).concat(vilPets()),q=all.find(p=>String(p.born)===String(born));if(!q||noArena(q.no))return;acc.mgPet=Object.assign({},acc.mgPet||{},{[k]:q.born});closeLayer();SFX.play('equip');toast(NAMES[q.no]+'을(를) '+MG_GN[k]+' 출전 환수로 정했어요.');await commit();render();}
function dgClock(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}

/* --- 시작 --- */
function dgEvC(){return{evRew:mgM('dgRew'),evBox:mgEv('dgBox'),evEgg:mgM('dgEgg'),evXp:mgM('dgXp')};}
function dgStart(){const R=dgRep('dg'),p=R&&R.p,C=Object.assign({},dgCfg(),dgEvC());
 if(!p)return toast('출전 환수가 없어요.');if(!dgLeft())return toast('입장 이용권이 없어요. 화·목·토·일 오전 6시에 1장씩 충전돼요.');if(enNow(p)<C.en)return toast('활동력이 부족해요. ('+C.en+' 필요)');
 enUse(p,C.en);const d=accDaily();d.dg=(d.dg||0)+1;if(dgExtra()>0)d.dgx=(d.dgx||0)+1;else{acc.dg=acc.dg||{};acc.dg.tk=Math.max(0,dgTk()-1);}acc.dg=acc.dg||{};acc.dg.runs=(acc.dg.runs||0)+1;save();
 const df=dgDfSel(),G=dgNew({cp:cp(p),el:dgElOf(p.no),cfg:C,df,mu:dgMuOf(dayKey(now()),df),rlHp:relicV('dghp'),rlSpd:relicV('dgspd')});acc.dg.run=dgSnap(G);save();DGV.G=G;DGV.ckT=60;DGV.pet=p;DGV.petImg=new Image();DGV.petImg.src=img(p.no);DGV.pause=0;DGV.ov='';DGV.keys={};DGV.stick=null;DGV.warnT=0;DGV.done=0;
 Object.keys(DG_MT).forEach(k=>dgI(k));['rank1','rank2','rank3','rank4','rank5','rank6','timer','ic_kill','ic_soul','ic_pause','boss_warn','arrow','ground','hpbar'].forEach(k=>dgI(k));
 const L=document.getElementById('layer');
 L.innerHTML='<div class="dgw" id="dgw"><canvas id="dgc"></canvas><div class="dghud" id="dghud">'+
  '<div class="dgtop"><div class="dgtime">'+dgImgTag('timer','','dgbg')+'<b id="dgT">30:00</b></div><div class="dgkill">'+dgImgTag('ic_kill','','dgic')+'<b id="dgK">0</b></div><div class="dgkill dgsoul">'+dgImgTag('ic_soul','','dgic')+'<b id="dgSo">0</b></div>'+
  '<div class="dgrank"><span id="dgRk"></span><b id="dgLv">Lv 1</b></div><button class="dgpbtn" data-dg="pause" aria-label="일시정지">'+dgImgTag('ic_pause','')+'<span class="fb">Ⅱ</span></button></div>'+
  '<div class="dgxp"><div><i id="dgX"></i></div></div><div class="dgboss" id="dgB" hidden><div class="dgbb"><i id="dgBh"></i><small id="dgBn"></small></div></div><div class="dgwarnb" id="dgW" hidden></div><div class="dgkit" id="dgKit"></div></div><div id="dgov"></div></div>';
 const w=document.getElementById('dgw');w.addEventListener('click',dgClick);
 const c=document.getElementById('dgc');c.addEventListener('pointerdown',dgPD);addEventListener('pointermove',dgPM);addEventListener('pointerup',dgPU);addEventListener('pointercancel',dgPU);
 addEventListener('keydown',dgKD);addEventListener('keyup',dgKU);document.addEventListener('visibilitychange',dgVis);addEventListener('blur',dgBlur);
 document.documentElement.classList.add('dgon');SFX.play('whoosh');DGV.last=performance.now();DGV.raf=requestAnimationFrame(dgLoop);}
function dgUnbind(){document.documentElement.classList.remove('dgon');removeEventListener('pointermove',dgPM);removeEventListener('pointerup',dgPU);removeEventListener('pointercancel',dgPU);removeEventListener('keydown',dgKD);removeEventListener('keyup',dgKU);document.removeEventListener('visibilitychange',dgVis);removeEventListener('blur',dgBlur);cancelAnimationFrame(DGV.raf);}
function dgVis(){if(document.hidden)dgPauseMenu();}
function dgBlur(){dgPauseMenu();}
const DG_KM={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};
function dgKD(e){const k=e.key.toLowerCase();if(DG_KM[k]){DGV.keys[k]=1;e.preventDefault();}if(k==='escape'||k==='p'){if(DGV.ov==='pause')dgResume();else dgPauseMenu();}}
function dgKU(e){delete DGV.keys[e.key.toLowerCase()];}
function dgPD(e){if(DGV.pause)return;DGV.stick={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};e.preventDefault();}
function dgPM(e){const s=DGV.stick;if(!s||s.id!==e.pointerId)return;let dx=e.clientX-s.x,dy=e.clientY-s.y;const L=Math.hypot(dx,dy),M=56;if(L>M){dx=dx/L*M;dy=dy/L*M;}s.dx=dx;s.dy=dy;}
function dgPU(e){if(DGV.stick&&DGV.stick.id===e.pointerId)DGV.stick=null;}
function dgInput(){let x=0,y=0;for(const k in DGV.keys){const v=DG_KM[k];if(v){x+=v[0];y+=v[1];}}const L=Math.hypot(x,y);if(L){x/=L;y/=L;}
 const s=DGV.stick;if(s){const L2=Math.hypot(s.dx,s.dy);if(L2>8){x=s.dx/56;y=s.dy/56;}}return[x,y];}

/* --- 루프 --- */
function dgLoop(now){const G=DGV.G;if(!G||!document.getElementById('dgc'))return dgUnbind();DGV.raf=requestAnimationFrame(dgLoop);
 let dt=(now-DGV.last)/1000;DGV.last=now;if(dt>.25)dt=.25;
 if(!DGV.pause&&!DGV.done){let left=dt;while(left>0){const s=Math.min(.033,left);left-=s;const [x,y]=dgInput();dgStep(G,s,x,y);if(G.ev.length||G.pend||G.dead||G.clear)break;}dgEvents();}
 if(DGV.warnT>0)DGV.warnT-=dt;
 if(!DGV.done&&G.t>=DGV.ckT){DGV.ckT=Math.floor(G.t/60+1)*60;acc.dg.run=dgSnap(G);save();}
 dgDraw(now/1000);DGV.hudT-=dt;if(DGV.hudT<=0){DGV.hudT=.1;dgHud();}}
function dgEvents(){const G=DGV.G;let end=0;for(const e of G.ev.splice(0)){
  if(e.k==='boss'){DGV.warnN=DG_MT[e.e.k].n||'보스';DGV.warnT=8;DGV.cntOn=0;const w=document.getElementById('dgW');if(w){w.hidden=false;w.innerHTML='<b>'+esc(DGV.warnN)+' 출현!</b>'+((G.C.bossT||0)>0?'<small class="dgwt">'+(function(){const l=Math.round(dgBossLim(G,e.e));return Math.floor(l/60)+'분'+(l%60?' '+(l%60)+'초':'');})()+' 안에 잡지 못하면 실패예요</small>':'');w.classList.remove('wave');}SFX.play('thud');}
  else if(e.k==='bossdown')SFX.play('ok');
  else if(e.k==='evo'){SFX.play('fanfare');const w=document.getElementById('dgW');if(w){w.hidden=false;w.innerHTML='<b>무기 조합! '+esc(DG_EVO[e.id].n)+'</b>';w.classList.remove('wave');DGV.warnT=2.4;}}
  else if(e.k==='wave'){DGV.warnN='도깨비 떼가 몰려와요!';DGV.warnT=1.6;const w=document.getElementById('dgW');if(w){w.hidden=false;w.innerHTML='<b>'+DGV.warnN+'</b>';w.classList.add('wave');}}
  else if(e.k==='end')end=1;}
 if(end||G.dead||G.clear)return dgFinish();
 if(G.chests.length)return dgChestOpen(G.chests[0]);
 if(G.pend>0)dgLvUp();}
/* --- HUD --- */
function dgSet(id,v,prop){const e=document.getElementById(id);if(!e)return;prop=prop||'textContent';const k='_'+prop;if(e[k]===v)return;e[k]=v;if(prop==='width')e.style.width=v;else e.textContent=v;}
function dgHud(){const G=DGV.G,$=id=>document.getElementById(id);if(!$('dgT'))return;
 dgSet('dgT',dgClock(DG_DUR-G.t));dgSet('dgK',fmt(G.kills));dgSet('dgSo',fmt(G.souls||0));dgSet('dgLv','Lv '+G.lv);
 const rk=dgRank(G),rb=$('dgRk');if(rb.dataset.r!=String(rk)){rb.dataset.r=rk;rb.innerHTML=dgImgTag('rank'+(rk+1),'')+'<small>'+DG_RANKS[rk]+'</small>';}
 {const kb=$('dgKit'),sg=JSON.stringify(G.W)+JSON.stringify(G.P);if(kb&&kb._s!==sg){kb._s=sg;kb.innerHTML=dgKitHud(G);}}
 dgSet('dgX',Math.min(100,Math.round(G.xp/G.need*200)/2)+'%','width');
 const b=G.E.filter(e=>e.boss).sort((a,c)=>c.boss-a.boss)[0],B=$('dgB');
 if(b){if(B.hidden)B.hidden=false;{const lim=(G.C.bossT||0)>0?dgBossLim(G,b):0,lf=lim>0?Math.max(0,Math.ceil(lim-(G.t-(b.bt||0)))):-1;dgSet('dgBn',DG_MT[b.k].n+(lf>=0?' · 남은 시간 '+Math.floor(lf/60)+':'+String(lf%60).padStart(2,'0'):''));B.classList.toggle('hurry',lf>=0&&lf<=20);if(!(lf>=0&&lf<=10))DGV.cntOn=0;if(lf>=0&&lf<=10&&(DGV.warnT<=0||DGV.cntOn)){DGV.cntOn=1;DGV.warnT=.2;const w=$('dgW');if(w){w.hidden=false;w.classList.remove('wave');const t='<b class="dgcnt">'+lf+'초 안에 '+esc(DG_MT[b.k].n)+((DG_MT[b.k].n.charCodeAt(DG_MT[b.k].n.length-1)-44032)%28?'을':'를')+' 쓰러뜨리세요!</b>';if(w._t!==t){w._t=t;w.innerHTML=t;}}}}{const e=document.getElementById('dgBh'),v=Math.max(0,Math.round(b.hp/b.mhp*200)/200);if(e&&e._p!==v){e._p=v;e.style.setProperty('--p',v);}}}else if(!B.hidden)B.hidden=true;
 if(DGV.warnT<=0&&!$('dgW').hidden)$('dgW').hidden=true;}
/* --- 그리기 --- */
const DG_COL={m1:'#5b8cff',m2:'#4fc06a',m3:'#e5484d',m4:'#9b6ad8',m5:'#f0c040',m6:'#ff8a3d',m7:'#7c8cff',m8:'#3a2a4a',e1:'#c8781e',e2:'#d84aa0',b1:'#e5482d',b2:'#2f7fd8',b3:'#8a96a8',b4:'#3f7a4a',bx:'#6a4ad0',m15:'#c9a35a',m16:'#2a2240',m17:'#ffb347',m18:'#e8e4f0',m19:'#d8504a',m20:'#7fe0c0',g5:'#3a2a5a',k5:'#8a3a3a',x5:'#2a0a3a',m21:'#b06aff'};
const DG_BC={fire:'#ff7a2a',water:'#5ab4ff',wood:'#5ad06a',metal:'#dfe6f0',earth:'#c8964a',yin:'#a57cff',yang:'#ffd36e',bat:'#c8964a',orb:'#e8f0ff',bujeok:'#ffe27a',bell:'#ffd36e',satgat:'#d8b878',dfire:'#8a7cff'};
function dgSheet(k,t,x,y,w,h,rot,flip){const im=dgI(k);if(!im)return false;const n=8,fw=im.width/n,f=Math.floor(t*14)%n;const c=DGV.ctx;c.save();c.translate(x,y);if(rot)c.rotate(rot);if(flip)c.scale(-1,1);c.drawImage(im,f*fw,0,fw,im.height,-w/2,-h/2,w,h);c.restore();return true;}
function dgSheetOnce(k,prog,x,y,w,h,rot){const im=dgI(k);if(!im)return false;const n=8,fw=im.width/n,f=Math.min(n-1,Math.floor(prog*n));const c=DGV.ctx;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.drawImage(im,f*fw,0,fw,im.height,-w/2,-h/2,w,h);c.restore();return true;}
function dgHash(a,b){let h=(a*374761393+b*668265263)|0;h=(h^(h>>13))*1274126177|0;return ((h^(h>>16))>>>0)/4294967296;}
const DG_ZA=.42; // 내 장판 투명도
function dgDraw(T){const cv=document.getElementById('dgc');if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 const c=cv.getContext('2d');DGV.ctx=c;c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingEnabled=false;const G=DGV.G,p=G.p;
 const z=Math.max(.72,Math.min(1.15,Math.min(W,H)/680));G.vr=Math.hypot(W,H)/2/z;DGV.z=z;
 c.fillStyle='#1b2236';c.fillRect(0,0,W,H);
 c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-p.x,-p.y);
 const vx0=p.x-W/2/z,vy0=p.y-H/2/z,vx1=p.x+W/2/z,vy1=p.y+H/2/z;
 const gi=dgI('ground');
 if(gi){const S=256,x0=Math.floor(vx0/S)*S,y0=Math.floor(vy0/S)*S;for(let x=x0;x<vx1;x+=S)for(let y=y0;y<vy1;y+=S)c.drawImage(gi,x,y,S+1,S+1);}
 else{const S=64,x0=Math.floor(vx0/S)*S,y0=Math.floor(vy0/S)*S;for(let x=x0;x<vx1;x+=S)for(let y=y0;y<vy1;y+=S){const h=dgHash(x/S,y/S);c.fillStyle=h<.5?'#1f2a3c':'#1c2638';c.fillRect(x,y,S,S);if(h>.82){c.fillStyle='#2f4a3a';c.fillRect(x+h*40,y+20,6,6);c.fillRect(x+h*40+8,y+24,4,4);}}}
 // 장식
 const DS=300,DK=['lantern','pine','rock','jangseung','grass','grave'];for(let gx=Math.floor(vx0/DS)-1;gx<=vx1/DS+1;gx++)for(let gy=Math.floor(vy0/DS)-1;gy<=vy1/DS+1;gy++){const h=dgHash(gx+999,gy-777);if(h>.45)continue;const k=DK[Math.floor(h/.45*6)%6],x=gx*DS+dgHash(gx,gy)*DS,y=gy*DS+dgHash(gy,gx)*DS,im=dgI('d_'+k);
  if(im)c.drawImage(im,x-40,y-60,80,80);else{c.fillStyle=k==='pine'?'#24402c':k==='lantern'?'#6a6a72':k==='grass'?'#2a4a30':'#3a3f4a';c.beginPath();c.ellipse(x,y,k==='pine'?22:14,k==='pine'?30:10,0,0,7);c.fill();if(k==='lantern'){c.fillStyle='#ffcf6a';c.fillRect(x-3,y-6,6,6);}}}
 // 바닥 장판
 // 내 장판(바닥 기술)은 반투명하게 먼저 그리고, 적 장판·경고는 그 위에 그려서 가려지지 않게
 for(const b of G.B){if(b.k==='earth'||b.k==='fire'){if(b.sk){c.globalAlpha=DG_ZA;const okk=dgSheet(b.sk,T+b.id*.1,b.x,b.y,b.r*2.5,b.r*2.5);c.globalAlpha=1;if(okk)continue;}const pr=b.age||0;if(b.k==='earth'){c.globalAlpha=DG_ZA;const ok=dgSheet('fx_earth',T,b.x,b.y,b.r*2.4,b.r*2.4);c.globalAlpha=1;if(!ok){c.fillStyle='rgba(200,150,74,.28)';c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill();c.strokeStyle='rgba(120,80,30,.8)';c.lineWidth=3;c.stroke();}}
   else{c.globalAlpha=DG_ZA;const okf=dgSheet('fx_fire',T+b.id,b.x,b.y,b.r*2.5,b.r*2.5);c.globalAlpha=1;if(!okf){c.fillStyle='rgba(255,110,40,.35)';c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill();c.fillStyle='rgba(255,210,90,.7)';c.beginPath();c.arc(b.x+Math.cos(T*9)*b.r*.4,b.y+Math.sin(T*9)*b.r*.4,b.r*.35,0,7);c.fill();}}}}
 if(G.W.yang){const R=(88+8*G.W.yang)*dgSz(G);c.globalAlpha=DG_ZA;const oky=dgSheet('fx_yang',T,p.x,p.y,R*2.3,R*2.3);c.globalAlpha=1;if(!oky){c.fillStyle='rgba(255,211,110,.13)';c.beginPath();c.arc(p.x,p.y,R,0,7);c.fill();c.strokeStyle='rgba(255,220,130,.5)';c.lineWidth=2;c.stroke();}}
 for(const b of G.B){if(b.k==='hori'){c.globalAlpha=DG_ZA;const ok=dgSheet('cw_hori',T,b.x,b.y,b.r*2.4,b.r*2.4);c.globalAlpha=1;if(!ok){c.fillStyle='rgba(120,60,200,.3)';c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill();}}}
 if(G.W.ev_sinryeong&&G.snR){c.globalAlpha=DG_ZA*.85;const okS=dgSheet('cw_ev_sinryeong',T,p.x,p.y,G.snR*2.25,G.snR*2.25);c.globalAlpha=1;if(!okS){c.strokeStyle='rgba(255,240,190,.7)';c.lineWidth=5;c.beginPath();c.arc(p.x,p.y,G.snR,0,7);c.stroke();}}
 if(G.W.geumjul&&G.gjR){c.globalAlpha=Math.min(1,DG_ZA+.15);const okg=dgSheet('cw_geumjul',T,p.x,p.y,G.gjR*2.2,G.gjR*2.2);c.globalAlpha=1;if(!okg){c.setLineDash([10,8]);c.strokeStyle='rgba(230,210,150,.7)';c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,G.gjR,0,7);c.stroke();c.setLineDash([]);}}
 for(const z of (G.PZ||[])){const a=Math.min(1,z.life/1.2);c.globalAlpha=.85*a;const ok=!z.dark&&!z.lava&&dgSheet(z.sk||'bs_m10',T+z.x*.01,z.x,z.y,z.r*2.35,z.r*2.35);if(!ok){c.fillStyle=z.lava?'rgba(255,110,30,.45)':z.dark?'rgba(20,10,30,.6)':'rgba(120,200,90,.35)';c.beginPath();c.arc(z.x,z.y,z.r,0,7);c.fill();c.strokeStyle=z.lava?'rgba(255,190,80,.8)':z.dark?'rgba(150,90,220,.7)':'rgba(90,160,60,.8)';c.lineWidth=3;c.stroke();}c.globalAlpha=1;}
 for(const f of G.FX)if(f.k==='warn'){if(!dgSheetOnce('warn_circle',f.t/f.life,f.x,f.y,f.r*2.4,f.r*2.4)){c.fillStyle='rgba(229,72,77,'+(.15+.3*f.t/f.life)+')';c.beginPath();c.arc(f.x,f.y,f.r,0,7);c.fill();}}
 // 아이템
 for(const q of G.K){if(q.x<vx0-40||q.x>vx1+40||q.y<vy0-40||q.y>vy1+40)continue;if(q.born!=null&&G.t-q.born>12&&Math.floor(T*8)%2)continue;/* 꿀떡이 사라지기 3초 전 깜빡임 */const k=q.k==='chest'?'chest_'+q.ch:'pk_'+q.k,im=dgI(k),s=q.k==='chest'?64:q.k==='soul3'?26:q.k==='soul2'?20:q.v?15:28,bob=Math.sin(T*4+q.x)*2;
  if(im)c.drawImage(im,q.x-s/2,q.y-s/2+bob,s,s);else{c.fillStyle={soul1:'#5ab4ff',soul2:'#5ad06a',soul3:'#e0408a',heal:'#ffb0c0',magnet:'#ffd36e',bomb:'#e5484d',gold:'#ffd36e'}[q.k]||'#c8781e';
   if(q.k==='chest'){c.fillRect(q.x-22,q.y-16,44,32);c.fillStyle='#ffd36e';c.fillRect(q.x-22,q.y-4,44,5);}else{c.beginPath();c.moveTo(q.x,q.y-s/2+bob);c.lineTo(q.x+s/2.6,q.y+bob);c.lineTo(q.x,q.y+s/2+bob);c.lineTo(q.x-s/2.6,q.y+bob);c.fill();}}}
 // 몬스터
 for(const e of G.E){if(e.x<vx0-120||e.x>vx1+120||e.y<vy0-120||e.y>vy1+120)continue;const s=e.r*(e.boss?2.8:2.7),im=dgSpr(e.k,s*DGV.z),fl=p.x>e.x,bob=Math.abs(Math.sin(T*8+e.id))*3;
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(e.x,e.y+e.r*.85,e.r*.8,e.r*.3,0,0,7);c.fill();
  if(e.dash>.5){c.globalAlpha=.6+.4*Math.sin(T*30);}
  if(im){c.save();c.translate(e.x,e.y-bob);if(fl)c.scale(-1,1);c.drawImage(im,-s/2,-s/2,s,s);c.restore();}
  else{c.fillStyle=DG_COL[e.k]||'#5b8cff';c.beginPath();c.arc(e.x,e.y-bob,e.r,0,7);c.fill();c.fillStyle='#f4e6c8';c.beginPath();c.moveTo(e.x-e.r*.3,e.y-bob-e.r*.8);c.lineTo(e.x-e.r*.1,e.y-bob-e.r*1.35);c.lineTo(e.x+e.r*.1,e.y-bob-e.r*.85);c.fill();
   c.fillStyle='#fff';const ex=fl?.3:-.3;c.fillRect(e.x+e.r*(ex-.2),e.y-bob-e.r*.2,e.r*.22,e.r*.28);c.fillRect(e.x+e.r*(ex+.1),e.y-bob-e.r*.2,e.r*.22,e.r*.28);if(e.boss){c.strokeStyle='#ffd36e';c.lineWidth=3;c.stroke();}}
  c.globalAlpha=1;
  if(e.boss&&e.sh>0){c.strokeStyle='rgba(255,230,150,'+(.35+.25*Math.sin(T*12))+')';c.lineWidth=4;c.beginPath();c.arc(e.x,e.y,e.r*1.25,0,7);c.stroke();}
  if(e.boss){c.fillStyle='#000a';c.fillRect(e.x-e.r,e.y-e.r-14,e.r*2,6);c.fillStyle='#e5484d';c.fillRect(e.x-e.r,e.y-e.r-14,e.r*2*Math.max(0,e.hp/e.mhp),6);}}
 // 환수
 const pi=DGV.petImg,ps=78,fl=(p.fx>0)!==FACE_R.has(DGV.pet.no),bob=Math.sin(T*10)*2;
 c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(p.x,p.y+30,24,8,0,0,7);c.fill();
 if(pi&&pi.complete&&pi.naturalWidth){c.save();c.translate(p.x,p.y+bob);if(fl)c.scale(-1,1);if(p.inv>0)c.globalAlpha=.6;c.drawImage(pi,-ps/2,-ps/2-6,ps,ps);c.restore();}
 else{c.fillStyle='#fff2c8';c.beginPath();c.arc(p.x,p.y,22,0,7);c.fill();}
 // 방향 화살표
 const fa=Math.atan2(p.fy,p.fx),ax=p.x+Math.cos(fa)*52,ay=p.y+Math.sin(fa)*52,aim=dgI('arrow');
 if(aim){c.save();c.translate(ax,ay);c.rotate(fa);c.drawImage(aim,-16,-16,32,32);c.restore();}else{c.save();c.translate(ax,ay);c.rotate(fa);c.fillStyle='rgba(165,124,255,.9)';c.beginPath();c.moveTo(12,0);c.lineTo(-6,-9);c.lineTo(-2,0);c.lineTo(-6,9);c.fill();c.restore();}
 {const hb=dgI('hpbar'),hr=Math.max(0,p.hp/p.mhp);if(hb){c.fillStyle='#120c18';c.fillRect(p.x-26,p.y-56,52,8);c.fillStyle=hr>.3?'#5fd068':'#e5484d';c.fillRect(p.x-26,p.y-56,52*hr,8);c.drawImage(hb,p.x-32,p.y-58,64,12);}else{c.fillStyle='#000a';c.fillRect(p.x-26,p.y-56,52,7);c.fillStyle=hr>.3?'#4caf50':'#e5484d';c.fillRect(p.x-26,p.y-56,52*hr,7);}}
 // 혼불 저주: 타는 적 위에 작은 도깨비불
 for(const e of G.E){if(!(e.burn>0)||e.x<vx0-60||e.x>vx1+60||e.y<vy0-60||e.y>vy1+60)continue;const s=Math.max(26,e.r*1.4);if(!dgSheet('cw_ev_honbul_b',T+e.id*.1,e.x,e.y-e.r*.9,s,s)&&!dgSheet('cw_fire',T+e.id*.1,e.x,e.y-e.r*.9,s,s)){c.fillStyle='rgba(140,110,255,.75)';c.beginPath();c.arc(e.x,e.y-e.r*.9,s*.25,0,7);c.fill();}}
 // 탄막
 for(const b of G.B){const k=b.k,col=DG_BC[k]||'#fff',ang=b.a!=null?b.a:Math.atan2(b.vy||0,b.vx||1);if(k==='earth'||k==='fire'||k==='hori')continue;c.globalAlpha=(b.ring||((b.follow||(!b.vx&&!b.vy))&&(b.r||0)>=50))?.55:1;
  if(b.sk&&dgSheet(b.sk,T+b.id*.1,b.x,b.y,b.r*(b.ring?2.35:({cw_ev_hwaryun:4,cw_ev_honbul:4,cw_ev_baekho:3.2}[b.sk]||2.8)),b.r*(b.ring?2.35:({cw_ev_hwaryun:4,cw_ev_honbul:4,cw_ev_baekho:3.2}[b.sk]||2.8)),({water:1,wood:1,yin:1,bujeok:1,baekho:1,mwave:1})[k]?ang:0))continue;
  if(k==='baekho'){if(!dgSheet('fx_metal',T,b.x,b.y,b.r*2.6,b.r*2.6,ang)){c.save();c.translate(b.x,b.y);c.rotate(ang);c.fillStyle='rgba(235,240,250,.9)';c.beginPath();c.moveTo(b.r,0);c.lineTo(-b.r*.6,-b.r*.7);c.lineTo(-b.r*.2,0);c.lineTo(-b.r*.6,b.r*.7);c.fill();c.restore();}continue;}
  if(k==='sinmok'){if(!dgSheet('cw_ev_sinmok',T+b.id*.13,b.x,b.y-44,84,126)){c.fillStyle='#4a3a2a';c.fillRect(b.x-8,b.y-80,16,80);c.fillStyle='rgba(110,190,90,.9)';c.beginPath();c.arc(b.x,b.y-88,30,0,7);c.fill();c.strokeStyle='#ffe66e';c.lineWidth=3;c.beginPath();c.moveTo(b.x-6,b.y-112);c.lineTo(b.x+5,b.y-92);c.lineTo(b.x-3,b.y-72);c.stroke();}continue;}
  if(k==='jang'){if(!dgSheet('cw_jang',T+b.id*.13,b.x,b.y-38,72,108)){c.fillStyle='#7a4a2a';c.fillRect(b.x-10,b.y-70,20,70);c.fillStyle='#e5484d';c.fillRect(b.x-6,b.y-60,4,4);c.fillRect(b.x+2,b.y-60,4,4);}continue;}
  if(k==='ev_daejang'){const h=b.slamR*1.7,w=h*2/3;if(!dgSheetOnce('cw_ev_daejang',Math.min(.999,b.age/1.7),b.x,b.y-h*.36,w,h)){c.fillStyle='rgba(150,80,220,.35)';c.beginPath();c.arc(b.x,b.y,b.pr*(b.slam?1:.6),0,7);c.fill();}if(!b.slam){c.strokeStyle='rgba(190,130,255,.45)';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.arc(b.x,b.y,b.pr*(1-b.age/1.15*.6),0,7);c.stroke();c.setLineDash([]);}continue;}
  if(k==='water'){if(!dgSheet('fx_water',T,b.x,b.y,b.r*2.6,b.r*2.6,ang)){c.save();c.translate(b.x,b.y);c.rotate(ang);c.fillStyle='rgba(90,180,255,.8)';c.beginPath();c.arc(0,0,b.r,-1.2,1.2);c.lineTo(-b.r*.3,0);c.fill();c.restore();}}
  else if(k==='wood'){if(!dgSheet('fx_wood',T+b.id,b.x,b.y,34,34,ang)){c.save();c.translate(b.x,b.y);c.rotate(ang);c.fillStyle=col;c.beginPath();c.ellipse(0,0,13,5,0,0,7);c.fill();c.restore();}}
  else if(k==='metal'){const pr=1-b.life/.25;if(!dgSheetOnce('fx_metal',pr,b.x+Math.cos(b.a)*b.r*.55,b.y+Math.sin(b.a)*b.r*.55,b.r*1.4,b.r*1.4,b.a)){c.strokeStyle='rgba(235,240,250,'+(1-pr)+')';c.lineWidth=5;for(let i=-1;i<=1;i++){c.beginPath();c.arc(b.x,b.y,b.r*(.75+i*.12),b.a-.8,b.a+.8);c.stroke();}}}
  else if(k==='yin'){if(!dgSheet('fx_yin',T,b.x,b.y,40,40,ang)){c.fillStyle=col;c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,b.r*.4,0,7);c.fill();}}
  else if(k==='bell'){if(!dgSheet('cw_bell',b.age*1.6,b.x,b.y,b.r*2.2,b.r*2.2)){c.strokeStyle='rgba(255,211,110,'+Math.max(0,b.life*2)+')';c.lineWidth=6;c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.stroke();}}
  else{const sk={bat:'cw_bat',orb:'cw_orb',bujeok:'cw_bujeok',satgat:'cw_satgat',dfire:'cw_fire',fan:'cw_fan',yeop:'cw_yeop',jangshot:'cw_jangshot',ev_yeoui:'cw_ev_yeoui',ev_gwihwa:'cw_ev_gwihwa',ev_noepung:'cw_ev_noepung',ev_cheonnyang:'cw_ev_cheonnyang'}[k],sz=b.r*({yeop:4.2,jangshot:4,ev_yeoui:3.2,ev_cheonnyang:2.9,ev_gwihwa:3.2,fan:2.8,ev_noepung:2.8}[k]||2.6),rot={bujeok:1,fan:1,jangshot:1,ev_gwihwa:1,ev_noepung:1}[k]?ang:0;if(!sk||!dgSheet(sk,T+b.id*.1,b.x,b.y,sz,sz,rot)){c.fillStyle=col;c.beginPath();if(k==='bujeok'){c.save();c.translate(b.x,b.y);c.rotate(ang);c.fillRect(-10,-6,20,12);c.fillStyle='#c8281e';c.fillRect(-3,-3,6,6);c.restore();}else if(k==='satgat'){c.save();c.translate(b.x,b.y);c.rotate(T*14);c.beginPath();c.moveTo(-b.r,0);c.lineTo(0,-b.r*.4);c.lineTo(b.r,0);c.closePath();c.fill();c.restore();}else{c.arc(b.x,b.y,b.r,0,7);c.fill();}}}}
 c.globalAlpha=1;for(const s of G.S){c.fillStyle='rgba(10,0,20,.45)';c.beginPath();c.arc(s.x,s.y,s.r*1.35,0,7);c.fill();c.strokeStyle='rgba(255,90,150,.85)';c.lineWidth=2;c.beginPath();c.arc(s.x,s.y,s.r*1.35,0,7);c.stroke();if(s.sk&&dgSheet(s.sk,T+s.x*.003,s.x,s.y,s.r*3.6,s.r*3.6,Math.atan2(s.vy,s.vx)))continue;if(!dgSheet('eshot',T,s.x,s.y,s.r*3,s.r*3)){c.fillStyle='#e0408a';c.beginPath();c.arc(s.x,s.y,s.r,0,7);c.fill();c.fillStyle='#ffd0e0';c.beginPath();c.arc(s.x,s.y,s.r*.45,0,7);c.fill();}}
 // 효과
 for(const f of G.FX){const pr=f.t/f.life;
  if(f.k==='hit'){if(!dgSheetOnce('hit',pr,f.x,f.y,40,40)){c.fillStyle='rgba(255,240,180,'+(1-pr)+')';c.fillRect(f.x-4,f.y-4,8,8);}if(f.c){c.font='bold 16px sans-serif';c.fillStyle='#ffd36e';c.textAlign='center';c.fillText(fmt(f.v),f.x,f.y-14-pr*16);}}
  else if(f.k==='die'){if(!dgSheetOnce('die',pr,f.x,f.y,f.r*3,f.r*3)){c.fillStyle='rgba(165,124,255,'+(1-pr)*.6+')';c.beginPath();c.arc(f.x,f.y,f.r*(1+pr),0,7);c.fill();}}
  else if(f.k==='evo'){if(!dgSheetOnce('evo_fx',pr,p.x,p.y,320,320)){c.strokeStyle='rgba(255,215,120,'+(1-pr)+')';c.lineWidth=6;c.beginPath();c.arc(p.x,p.y,40+pr*160,0,7);c.stroke();}}
  else if(f.k==='bolt'){if(!dgSheet('fx_sinmok_bolt',T,(f.x+f.x2)/2,(f.y+f.y2)/2,Math.hypot(f.x2-f.x,f.y2-f.y),30,Math.atan2(f.y2-f.y,f.x2-f.x))){c.strokeStyle='rgba(255,236,120,'+(1-pr)+')';c.lineWidth=3;c.beginPath();c.moveTo(f.x,f.y);c.lineTo((f.x+f.x2)/2+(Math.random()-.5)*20,(f.y+f.y2)/2+(Math.random()-.5)*20);c.lineTo(f.x2,f.y2);c.stroke();}}
  else if(f.k==='bico'){const im=dgI('k5o_'+f.ico),sz=56*(pr<.2?pr/.2:1);c.globalAlpha=pr>.75?(1-pr)/.25:1;if(im)c.drawImage(im,f.x-sz/2,f.y-sz/2-pr*10,sz,sz);else{c.font='bold 20px sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#000';const t={bat:'방망이',fan:'부채',janggu:'장구',sot:'솥',mirror:'거울',broom:'빗자루'}[f.ico]||'';c.strokeText(t,f.x,f.y-pr*10);c.fillStyle='#ffe28a';c.fillText(t,f.x,f.y-pr*10);}c.globalAlpha=1;}
  else if(f.k==='cnf'){c.font='bold 18px sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#1a0a2a';c.strokeText('혼란!',p.x,p.y-46);c.fillStyle='#d9a8ff';c.fillText('혼란!',p.x,p.y-46);c.strokeStyle='rgba(200,140,255,'+(1-pr)+')';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y-30,12+6*Math.sin(pr*12),0,7);c.stroke();}
  else if(f.k==='drum'){c.strokeStyle='rgba(255,170,70,'+(1-pr)*.7+')';c.lineWidth=4;c.beginPath();c.arc(f.x,f.y,f.r*(.3+pr*.7),0,7);c.stroke();}
  else if(f.k==='quake'){c.strokeStyle='rgba(200,150,255,'+(1-pr)*.8+')';c.lineWidth=10*(1-pr)+2;c.beginPath();c.arc(f.x,f.y,f.r*(.4+pr*.8),0,7);c.stroke();}
  else if(f.k==='boom'){c.fillStyle='rgba(255,150,60,'+(1-pr)*.6+')';c.beginPath();c.arc(f.x,f.y,f.r*(.5+pr*.6),0,7);c.fill();}
  else if(f.k==='chain'){if(!dgSheet('fx_yinchain',T,(f.x+f.x2)/2,(f.y+f.y2)/2,Math.hypot(f.x2-f.x,f.y2-f.y),28,Math.atan2(f.y2-f.y,f.x2-f.x))){c.strokeStyle='rgba(190,150,255,'+(1-pr)+')';c.lineWidth=3;c.beginPath();c.moveTo(f.x,f.y);c.lineTo((f.x+f.x2)/2+(Math.random()-.5)*16,(f.y+f.y2)/2+(Math.random()-.5)*16);c.lineTo(f.x2,f.y2);c.stroke();}}
  else if(f.k==='thunder'){if(!dgSheetOnce('cw_thunder',pr,f.x,f.y-40,90,140)){c.strokeStyle='rgba(255,240,120,'+(1-pr)+')';c.lineWidth=4;c.beginPath();c.moveTo(f.x,f.y-160);c.lineTo(f.x+10,f.y-90);c.lineTo(f.x-8,f.y-50);c.lineTo(f.x,f.y);c.stroke();}}
  else if(f.k==='lvup'){if(!dgSheetOnce('lvup',pr,p.x,p.y-10,150,150)){c.strokeStyle='rgba(124,216,255,'+(1-pr)+')';c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,30+pr*70,0,7);c.stroke();}}
  else if(f.k==='bomb'){c.fillStyle='rgba(255,255,255,'+(1-pr)*.5+')';c.fillRect(vx0,vy0,vx1-vx0,vy1-vy0);}}
 c.restore();
 // 흑월 일식: 잠깐 화면이 어두워지고 내 주변만 보임
 if(G.ecl>0){const k=Math.min(1,G.ecl/1,(6-Math.min(6,G.ecl))/.6+.2),R=Math.min(W,H)*.3,gr=c.createRadialGradient(W/2,H/2,R*.5,W/2,H/2,Math.max(W,H)*.6);gr.addColorStop(0,'rgba(10,0,16,0)');gr.addColorStop(.3,'rgba(20,0,20,'+(.8*k)+')');gr.addColorStop(1,'rgba(6,0,10,'+(.97*k)+')');c.fillStyle=gr;c.fillRect(0,0,W,H);}
 // 돌연변이: 저주 안개 (시야 좁아짐)
 if(G.mu&&G.mu.fog){const R=Math.min(W,H)*.34,gr=c.createRadialGradient(W/2,H/2,R*.55,W/2,H/2,Math.max(W,H)*.62);gr.addColorStop(0,'rgba(20,8,30,0)');gr.addColorStop(.45,'rgba(20,8,30,.55)');gr.addColorStop(1,'rgba(12,4,20,.93)');c.fillStyle=gr;c.fillRect(0,0,W,H);}
 // 스틱
 const s=DGV.stick;if(s){const r=cv.getBoundingClientRect(),bx=s.x-r.left,by=s.y-r.top,bi=dgI('stick_base'),ki=dgI('stick_knob');
  if(bi)c.drawImage(bi,bx-64,by-64,128,128);else{c.fillStyle='rgba(20,24,40,.45)';c.beginPath();c.arc(bx,by,60,0,7);c.fill();c.strokeStyle='rgba(255,211,110,.6)';c.lineWidth=2;c.stroke();}
  if(ki)c.drawImage(ki,bx+s.dx-30,by+s.dy-30,60,60);else{c.fillStyle='rgba(165,124,255,.85)';c.beginPath();c.arc(bx+s.dx,by+s.dy,26,0,7);c.fill();}}}

/* --- 겹창 (레벨업 · 상자 · 일시정지 · 결과) --- */
function dgOv(h,cls){const o=document.getElementById('dgov');if(o)o.innerHTML=h?'<div class="dgovb '+(cls||'')+'">'+h+'</div>':'';}
function dgIcon(ic,fb){return '<span class="dgici">'+dgImgTag(ic,'')+'<span class="fb">'+fb+'</span></span>';}
const DG_FB={fire:'🔥',water:'🌊',wood:'🍃',metal:'🐾',earth:'🪨',yin:'💜',yang:'☀️',bat:'🏏',bujeok:'📜',bell:'🔔',orb:'🔮',thunder:'⚡',satgat:'👒',geumjul:'🪢',dfire:'👻',fan:'🪭',yeop:'🪙',hori:'🏺',jang:'🗿',hwaryun:'🔥',manpa:'🌊',baekho:'🐯',jisin:'🪢',sinmok:'🌳',honbul:'👻',haeullim:'🌞',spd:'👟',mag:'🧲',heal:'🍵',cd:'⏳',size:'⭕',crit:'💥',hp:'❤️',arm:'🛡️'};
function dgLvUp(){const G=DGV.G;G.FX.push({k:'lvup',x:G.p.x,y:G.p.y,t:0,life:.8});DGV.pause=1;DGV.ov='lv';DGV.cards=dgCards(G,3);SFX.play('up');
 const wn=Object.keys(G.W).length,pn=Object.keys(G.P).filter(k=>G.P[k]>0).length;dgOv('<h3 class="serif">레벨 '+G.lv+'! 강화를 하나 고르세요</h3><p class="dgslots">탄막 '+wn+' / '+(DG_CWMAX+1)+' · 보조 능력 '+pn+' / '+DG_PCMAX+'</p><div class="dgcards">'+DGV.cards.map((c,i)=>{const f=dgCardInfo(c);return '<button class="dgcd'+(f.evo?' evo':f.nw||f.el?' rare':'')+'" data-dg="card" data-i="'+i+'">'+dgIcon(f.ic,DG_FB[c.k]||'🍡')+'<span class="dgct"><b>'+esc(f.n)+'</b><small>'+esc(f.d)+'</small></span></button>';}).join('')+'</div>','lv');}
function dgChestOpen(ch){const G=DGV.G,i=G.chests.indexOf(ch);if(i>=0)G.chests.splice(i,1);DGV.pause=1;DGV.ov='chest';const r=dgChestRoll(G,ch);acc.dg.run=dgSnap(G);save();SFX.play('fanfare');
 const nm={wood:'일반 상자',gold:'황금 상자',myth:'신비 상자'}[ch];
 const rw=r.out.map(([k,v])=>k==='coins'?'<li><img class="px" src="i/ui/icon_coin.png" alt="">환수코인 +'+v+'</li>':k==='ki'?'<li><img class="px" src="i/ui/icon_ki_fire.png" alt="">기운세트 +'+v+'</li>':k==='gear'?'<li><img class="px" src="eq/'+v+'_w.gif" alt="">장비 ('+GN[v]+') 1개</li>':'<li><img class="px" src="'+(ITEMS[v]?ITEMS[v].img:'h/00.gif')+'" alt="">'+esc(ITEMS[v]?ITEMS[v].n:v)+'</li>').join('');
 dgOv('<div class="dgchest"><i class="dgsh dgchfx"></i><span class="dgch">'+dgImgTag('chest_'+ch,'')+'<span class="fb">🎁</span></span><h3 class="serif">'+nm+'를 열었어요!</h3><ul class="dgrw">'+rw+'</ul><p class="dglab">던전 강화 '+r.up.length+'개를 바로 받았어요</p><ul class="dgup">'+r.up.map(c=>'<li>'+esc(dgCardInfo(c).n)+'</li>').join('')+'</ul><button class="btn teal" data-dg="resume">계속하기</button></div>','chest');
 dgI('chest_'+ch+'_o');setTimeout(()=>{const im=document.querySelector('.dgch img'),o=dgI('chest_'+ch+'_o');if(im&&o)im.src=o.src;},650);}
function dgPauseMenu(){if(!DGV.G||DGV.done||DGV.ov)return;DGV.pause=1;DGV.ov='pause';DGV.stick=null;DGV.keys={};
 dgOv('<div class="dgpanel"><h3 class="serif">잠시 멈춤</h3><div class="dgpst"><span>버틴 시간<b>'+dgClock(DGV.G.t)+'</b></span><span>레벨<b>'+DGV.G.lv+'</b></span><span>경지<b>'+DG_RANKS[dgRank(DGV.G)]+'</b></span><span>처치<b>'+fmt(DGV.G.kills)+'</b></span></div><div class="dgbtns"><button class="btn teal" data-dg="resume">계속하기</button><button class="btn soft dgq" data-dg="quit">'+dgImgTag('ic_giveup','')+'포기하기</button></div></div>','pause');}
// 화면 옆 반투명 목록: 지금 가진 탄막 · 보조 능력 (조합식은 알려 주지 않아요)
function dgKitHud(G){const W=G.W,P=G.P,pip=(n,m)=>'<em>'+(n>=m?'MAX':'Lv'+n)+'</em>';
 const ic=(k,fb)=>'<span class="dgki">'+dgImgTag(k,'')+'<span class="fb">'+(fb||'')+'</span></span>';
 const w=Object.keys(W).map(k=>{const ev=k.slice(0,3)==='ev_',id=ev?k.slice(3):k;return '<li class="'+(ev?'kev':'')+'" title="'+esc(ev?DG_EVO[id].n:dgWName(k))+'">'+ic(ev?'w_ev_'+id:DG_EL[k]?'e_'+k:'w_'+(k==='dfire'?'fire':k),DG_FB[ev?id:k]||'✦')+(ev?'<em>★</em>':pip(W[k],DG_WMAX))+'</li>';}).join('');
 const p=Object.keys(P).filter(k=>P[k]>0).map(k=>'<li title="'+esc(DG_PS[k][0])+'">'+ic('p_'+k,DG_FB[k])+pip(P[k],DG_PMAX)+'</li>').join('');
 const dm=G.df?'<ul class="dgkd"><li title="'+esc(DG_DF[G.df].n)+'">'+ic('df_'+G.df,'')+'</li>'+Object.keys(G.mu||{}).map(k=>'<li title="'+esc(DG_MU[k][0])+'">'+ic('mu_'+k,'')+'</li>').join('')+'</ul>':'';
 return dm+'<ul class="dgkw">'+w+'</ul>'+(p?'<ul class="dgkp">'+p+'</ul>':'');}
function dgResume(){if(DGV.done)return;DGV.ov='';DGV.pause=0;dgOv('');DGV.last=performance.now();if(DGV.G.pend>0)dgLvUp();else if(DGV.G.chests.length)dgChestOpen(DGV.G.chests[0]);}
function dgClick(e){const t=e.target.closest('[data-dg]');e.stopPropagation();if(!t)return;const a=t.dataset.dg,G=DGV.G;if(!G)return;SFX.play('tap');
 if(a==='pause')return dgPauseMenu();
 if(a==='resume')return dgResume();
 if(a==='quit'){DGV.ov='quitc';return dgOv('<div class="dgpanel"><h3 class="serif">정말 포기할까요?</h3><p>지금까지 버틴 <b>'+dgClock(G.t)+'</b>만큼의 보상을 받고 끝나요.<br>포기한 판은 다시 이어서 할 수 없어요.</p><div class="dgbtns"><button class="btn teal" data-dg="resume">계속하기</button><button class="btn soft" data-dg="quitok">포기하고 보상 받기</button></div></div>','pause');}
 if(a==='quitok'){G.quit=1;return dgFinish();}
 if(a==='card'){const c=DGV.cards&&DGV.cards[+t.dataset.i];if(!c)return;dgApply(G,c);G.pend--;DGV.cards=null;DGV.ov='';if(G.pend>0)return dgLvUp();DGV.pause=0;dgOv('');DGV.last=performance.now();if(G.chests.length)dgChestOpen(G.chests[0]);return;}
 if(a==='close'){dgUnbind();DGV.G=null;closeLayer();render();}}

/* --- 끝 · 보상 지급 --- */
function dgSnap(G){return{df:G.df|0,t:Math.floor(G.t),lv:G.lv,kills:G.kills,coinB:G.coinB,kiB:G.kiB,gear:G.gear.slice(),eggs:G.eggs.slice(),day:dayKey(now())};}
function dgSettle(){const s=acc.dg&&acc.dg.run;if(!s||DGV.G)return;acc.dg.run=null;const G={df:s.df|0,C:Object.assign({},dgCfg(),dgEvC()),t:s.t||0,lv:s.lv||1,kills:s.kills||0,clear:0,coinB:s.coinB||0,kiB:s.kiB||0,gear:s.gear||[],eggs:s.eggs||[],rnd:Math.random};
 const r=dgReward(G);dgGrant(r);setTimeout(()=>toast('지난 도깨비 야행('+dgClock(r.t)+')이 중간에 끊겨서 그때까지 보상을 받았어요. 코인 +'+r.coins+(r.ki?' · 기운세트 +'+r.ki:'')+(r.gear.length?' · 장비 '+r.gear.length:'')+(r.eggs.length?' · 알 '+r.eggs.length:'')),300);}
function dgGrant(r){if(acc.dg)acc.dg.run=null;acc.coins=(acc.coins||0)+r.coins;for(const k in KI)acc.inv[KI[k]]=(acc.inv[KI[k]]||0)+r.ki;
 r.gearObj=r.gear.map(g=>{const n=gearNew(GT[Math.floor(Math.random()*GT.length)],g);acc.gear.push(n);return n;});
 r.eggs.forEach(k=>{acc.inv[k]=(acc.inv[k]||0)+1;});
 acc.dg=acc.dg||{};acc.dg.best=Math.max(acc.dg.best||0,r.t);if(r.clear){acc.dg.clears=(acc.dg.clears||0)+1;const c0=dgClr();if((r.df|0)>c0){acc.dg.clr=r.df|0;r.unlock=r.df<DG_DF.length-1?DG_DF[r.df+1].n:'';}}save();}
function dgFinish(){const G=DGV.G;if(!G||DGV.done)return;DGV.done=1;DGV.pause=1;DGV.ov='end';const r=dgReward(G);dgGrant(r);SFX.play(G.clear?'fanfare':'sad');
 const dfn=G.df?DG_DF[G.df].n+' · ':'',ttl=dfn+(G.clear?'완주했어요!':G.quit?'포기했어요':G.tout?'보스를 제때 잡지 못했어요…':'쓰러졌어요…'),gs=r.gearObj||[];
 const L=[];gs.forEach(g=>L.push('<li><img class="px" src="'+gearImg(g)+'" alt="">'+GN[g.g]+' '+TN[g.t]+'</li>'));
 r.eggs.forEach(k=>L.push('<li><img class="px" src="'+(ITEMS[k]?ITEMS[k].img:'h/00.gif')+'" alt="">'+esc(ITEMS[k]?ITEMS[k].n:k)+'</li>'));
 if(r.ki)L.unshift('<li><img class="px" src="i/ui/icon_ki_fire.png" alt="">기운세트 +'+r.ki+' <small class="muted">· 6가지 각 '+r.ki+'개</small></li>');L.unshift('<li><img class="px" src="i/ui/icon_coin.png" alt="">환수코인 +'+r.coins+'</li>');
 const sl=(src,t)=>'<span class="dgslot">'+(src?'<img class="px" src="'+src+'" alt="">'+t:'')+'</span>';
 const slots=sl('i/ui/icon_coin.png','+'+r.coins)+sl(r.ki?'i/ui/icon_ki_fire.png':'','+'+r.ki)+sl(gs.length?gearImg(gs[0]):'','×'+gs.length)+sl(r.eggs.length?(ITEMS[r.eggs[0]]?ITEMS[r.eggs[0]].img:'h/00.gif'):'','×'+r.eggs.length);
 dgOv('<div class="dgres">'+dgImgTag('result','','dgbg')+(G.clear?'<i class="dgsh dgclr"></i>':'')+'<div class="dgrt"><h3 class="serif">'+ttl+'</h3>'+(r.unlock?'<p class="dgunl">새 난이도 「'+r.unlock+'」'+((r.unlock.charCodeAt(r.unlock.length-1)-44032)%28?'이':'가')+' 열렸어요!</p>':'')+'</div><div class="dgstat"><span>버틴 시간<b>'+dgClock(r.t)+'</b></span><span>경지<b>'+DG_RANKS[r.rk]+'</b></span><span>레벨<b>'+r.lv+'</b></span><span>처치<b>'+fmt(r.kills)+'</b></span></div><ul class="dgrw">'+L.join('')+'</ul><div class="dgslots">'+slots+'</div><button class="btn teal" data-dg="close">확인</button></div>','end');}

/* --- 운영자 설정 + 시뮬레이터 --- */
function aDgCfg(){const C=dgCfg(),main=isMain();
 return '<div class="card adm"><h2>도깨비 야행</h2>'+admOpenRow('dg',C.open)+'<p class="muted">설정은 유저가 다음에 입장할 때부터 적용돼요.</p>'+
 '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end"><label class="f" title="이용권 방식으로 바뀌어 지금은 쓰지 않아요">(미사용) 하루 입장<input type="number" id="dgD" value="'+C.daily+'" min="0" style="width:70px"></label><label class="f">입장 활동력<input type="number" id="dgE" value="'+C.en+'" min="0" style="width:70px"></label>'+
 '<label class="f">적 체력 %<input type="number" id="dgH" value="'+C.hp+'" min="10" style="width:80px"></label><label class="f">적 공격 %<input type="number" id="dgA" value="'+C.dmg+'" min="10" style="width:80px"></label><label class="f">몰려오는 양 %<input type="number" id="dgS" value="'+C.spawn+'" min="10" style="width:80px"></label><label class="f">보스 제한시간(초 · 0=없음)<input type="number" id="dgBT" value="'+(C.bossT==null?120:C.bossT)+'" min="0" style="width:80px"></label></div>'+
 '<h3 class="serif adh3">보상</h3><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">'+[['dgCm','1분당 코인','cMin'],['dgCc','완주 코인','cClear'],['dgCx','최대 코인','cMax'],['dgK5','5분당 기운세트','k5'],['dgKr','경지당 기운세트','kRank'],['dgKx','최대 기운세트','kMax']].map(a=>'<label class="f">'+a[1]+'<input type="number" id="'+a[0]+'" value="'+C[a[2]]+'" min="0" style="width:80px"></label>').join('')+'</div>'+
 (main?'<div style="display:flex;gap:8px;margin-top:8px"><button class="btn soft sm" data-x="dgDef">기본값</button><button class="btn teal sm" data-x="dgSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+
 '<h3 class="serif" style="margin:14px 0 6px">예상 생존 시간 계산기</h3><p class="muted">자동 조종 환수가 위 수치로 직접 플레이해 본 결과예요 (전투력마다 3번씩, 가운데 값). 실제 유저는 카드를 잘 고르면 조금 더 오래 버텨요.</p>'+
 '<label class="f">전투력 (쉼표로 구분)<input id="dgCps" value="'+esc(DGV.simCps||'960,1500,2500,3500,4500')+'" style="width:260px"></label> <button class="btn teal sm" data-x="dgSim">계산하기</button><div id="dgSimOut" style="margin-top:8px">'+(DGV.simOut||'')+'</div></div>';}
MAIN_ONLY.add('dgSave');
Object.assign(AD,{
 dgDef(){cfg.dg={open:(cfg.dg&&cfg.dg.open)||0};render();toast('기본값을 불러왔어요. [저장]을 눌러야 적용돼요.');},
 async dgSave(){const g=id=>Math.max(0,+document.getElementById(id).value||0);cfg.dg={open:(cfg.dg&&cfg.dg.open)||0,cMin:g('dgCm'),cClear:g('dgCc'),cMax:g('dgCx'),cMaxV2:1,k5:g('dgK5'),kRank:g('dgKr'),kMax:g('dgKx'),daily:g('dgD'),en:g('dgE'),hp:Math.max(10,g('dgH')),dmg:Math.max(10,g('dgA')),spawn:Math.max(10,g('dgS')),bossT:g('dgBT')};await saveGlobal('도깨비 야행 설정 변경');},
 dgSim(){const v=document.getElementById('dgCps').value;DGV.simCps=v;const cps=v.split(/[,\s]+/).map(Number).filter(x=>x>0).slice(0,8);if(!cps.length)return;
  const C={daily:1,en:0,hp:Math.max(10,+document.getElementById('dgH').value||100),dmg:Math.max(10,+document.getElementById('dgA').value||100),spawn:Math.max(10,+document.getElementById('dgS').value||100)};
  const jobs=[];cps.forEach(cp=>{for(let i=0;i<3;i++)jobs.push({cp,el:['fire','water','metal'][i]});});const res={};let j=0,G=null;const out=document.getElementById('dgSimOut');
  const show=()=>{const h='<table class="t"><tr><th>전투력</th><th>예상 생존</th><th>도달 레벨</th></tr>'+cps.map(cp=>{const r=(res[cp]||[]).slice().sort((a,b)=>a.t-b.t),m=r[r.length>>1];return '<tr><td>'+fmt(cp)+'</td><td>'+(m?(m.clear?'<b>완주</b>':dgClock(m.t)):'계산 중…')+'</td><td>'+(m?m.lv:'')+'</td></tr>';}).join('')+'</table>';DGV.simOut=h;const o=document.getElementById('dgSimOut');if(o)o.innerHTML=h;};
  show();
  const run=()=>{if(!document.getElementById('dgSimOut'))return;const t0=performance.now();while(performance.now()-t0<30){if(!G){if(j>=jobs.length)return show();G=dgNew({cp:jobs[j].cp,el:jobs[j].el,cfg:C});}
    for(let n=0;n<200&&G&&!G.dead&&!G.clear;n++){const [x,y]=dgBot(G);dgStep(G,1/15,x,y);G.ev.length=0;while(G.pend>0){G.pend--;const cs=dgCards(G,3);cs.sort((a,b)=>dgCardRank(G,b)-dgCardRank(G,a));dgApply(G,cs[0]);}while(G.chests.length)dgChestRoll(G,G.chests.shift());}
    if(G.dead||G.clear){(res[jobs[j].cp]=res[jobs[j].cp]||[]).push({t:G.t,lv:G.lv,clear:G.clear});G=null;j++;show();}}
   setTimeout(run,0);};run();}});
function dgRefill(){if(dgLeft()>0)return toast('아직 입장 이용권이 남아 있어요.');if(!take('sec_dg'))return;const d=accDaily();d.dgBonus=(d.dgBonus||0)+1;save();SFX.play('magic');toast('도깨비 야행 입장이 1번 늘었어요!');render();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-dgdf]');if(!t||t.disabled)return;e.stopPropagation();acc.dg=acc.dg||{};acc.dg.dfSel=+t.dataset.dgdf;save();SFX.play('tap');render();});
document.addEventListener('click',e=>{const t=e.target.closest('[data-dg="start"],[data-dgfill]');if(!t||t.disabled)return;e.stopPropagation();if(t.dataset.dgfill)dgRefill();else dgStart();},true);
if(/[?&](test|mock)/.test(location.search))window.__DG={dgCards,dgApply,dgNew,dgChestRoll,dgStep,get V(){return DGV;},DGV,dgStart,dgFinish,dgLeft,dgTk,dgExtra,dgCfg,dgReward,dgChestOpen,dgSpawn,acc:()=>acc,go:v=>{view=v;render();},cfg:()=>cfg};
if(/[?&](test|mock)/.test(location.search))Object.assign(window,{__step:dgStep,__cards:dgCards,__apply:dgApply,__chest:dgChestRoll});
