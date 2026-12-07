/* ===================== 요계원정대 UI 그림 연결 =====================
   받은 UI 그림(지도·로비·로고·노드·패널·역할 아이콘·블록 틀·배지·게이지·상태 아이콘·상태 오버레이·컷인·상자·연출·재료 아이콘·배치 칸)을 화면에 붙여요.
   그림이 없으면 예전 화면 그대로. 모든 그림은 원래 비율 그대로 써요(늘리지 않음). */
const ygHas=k=>!!(YGA.atlas&&YGA.atlas[k]);
const ygUrl=k=>'yg/'+YGA.atlas[k].dir+'/'+k+'.webp?'+IMG_V;
function ygImg(k,cls,alt){return ygHas(k)?'<img class="'+(cls||'')+'" src="'+ygUrl(k)+'" alt="'+esc(alt||'')+'" draggable="false">':'';}
/* 스프라이트 시트 → CSS 애니메이션 (가로로 n칸) · loop:false면 한 번 재생 후 마지막 칸 유지 · still:true면 첫 칸만 */
function ygSprEl(k,w,o){o=o||{};if(!ygHas(k))return '';const a=YGA.atlas[k],n=a.n||1,h=Math.round(w*a.h/a.w),tot=(a.d?a.d.reduce((x,y)=>x+y,0):n*100);
 const an=n>1&&!o.still?'animation:ygsp '+tot+'ms steps('+n+',jump-none) '+(o.loop===false?'1 forwards':'infinite')+(o.delay?' '+o.delay+'ms':'')+';':'';
 return '<i class="ygspr '+(o.cls||'')+'" style="width:'+w+'px;height:'+h+'px;background-image:url('+ygUrl(k)+');background-size:'+(n*100)+'% 100%;'+an+'"></i>';}
/* 스킬 종류 배지 */
const YG_BDG={mukgap:'taunt',yeondam:'heal',hyangyeon:'single',juryeong:'debuff',bichim:'single',gwanga:'single',maek:'taunt',sanye:'buff',bihyu:'taunt',okto:'heal',cheongran:'field',gusaengnok:'shield',munyoeo:'single',pilbang:'field',guyeong:'aoe',gojo:'debuff',jegang:'buff',baektaek:'stun',yeok:'single',biryeom:'aoe',cheongu:'aoe',chakyu:'single',juyeom:'line',gyu:'line'};
const YG_BDGU=['taunt','shield','taunt','heal','heal','heal','line','field','aoe','debuff','buff','stun','single','aoe','aoe','single','aoe','aoe'];
const YG_BDGN={taunt:'도발',heal:'회복',single:'단일',debuff:'약화',buff:'강화',field:'장판',shield:'실드',aoe:'범위',line:'한 줄',stun:'기절'};
/* 상태 → 아이콘·오버레이 */
const YG_STI={stun:'stun',taunt:'taunt',defUp:'def_up',defDown:'def_down',atkUp:'atk_up',atkDown:'atk_down',spdUp:'spd_up'};
const YG_STO=['stun','taunt','shield','defDown','atkDown','defUp','atkUp','spdUp'];
/* 장 위치 (지도 1600x900 위 흰 점 실측) */
const YG_MAPP=[[831,837],[357,633],[932,659],[1309,548],[784,457],[313,387],[349,213],[874,181],[1375,201]];

/* ---------- 전투 ---------- */
function ygDrawImg(x,k,fi,dx,dy,dw){const s=ygSpr(k);if(!s)return false;const a=s.a,dh=dw*a.h/a.w;x.drawImage(s.im,fi*a.w,0,a.w,a.h,dx,dy,dw,dh);return dh;}
yqDraw=function(){const cv=document.getElementById('ybcv');if(!cv)return;const x=cv.getContext('2d');x.imageSmoothingEnabled=false;const c=ygCh(YQ.stage);
 const bg=ygSpr('bg_'+c+'_'+(ygBoss(YQ.stage)?'boss':'normal'));
 if(bg){/* 비율 유지: 가로 꽉 채우고 세로는 잘라서 (아래쪽 땅 위주) */const sh=bg.a.w*YQ_H/YQ_W,sy=Math.max(0,(bg.a.h-sh)*.7);x.drawImage(bg.im,0,sy,bg.a.w,Math.min(sh,bg.a.h),0,0,YQ_W,YQ_H);}
 else{const g=x.createLinearGradient(0,0,0,YQ_H);g.addColorStop(0,'#0e0b16');g.addColorStop(1,YG_CHC[c-1]);x.fillStyle=g;x.fillRect(0,0,YQ_W,YQ_H);}
 for(let s=0;s<2;s++)for(let cc=0;cc<3;cc++)for(let r=0;r<3;r++){x.fillStyle=s?'rgba(120,20,40,.16)':'rgba(255,220,140,.10)';x.beginPath();x.ellipse(YQ_CX[s][cc],YQ_RY[r]+12,36,10,0,0,7);x.fill();}
 const all=YQ.allies.concat(YQ.enemies).sort((a,b)=>yqPos(a)[1]-yqPos(b)[1]);const tms=performance.now();
 all.forEach(u=>{const [px,py]=yqPos(u);let ox=u.act>0?(u.side?-14:14):0;if(u.hit>0)ox+=u.side?6:-6;x.globalAlpha=u.alive?1:.25;
  const key=u.side?'mon_'+String(u.mi).padStart(3,'0'):'ys_'+YS_ID[u.no],mot=!u.alive?'hit':u.hit>0?'hit':u.act>0?'attack':'idle',sp=ygSpr(key+'_'+mot)||ygSpr(key+'_idle');
  if(sp&&u.side===0&&u.p){const wu=ygAcc().ywear[u.p.born],w=wu&&ywOf(wu);if(w){const form=FORMS[u.no].st>=9?'h':'b',gk=w.g>=6?'div':w.g>=5?'myth':w.g>=4?'leg':'base',ws=ygSpr('wing_'+YS_ROLE[w.r]+'_'+gk+'_'+form);if(ws){const wf=ygFi(ws.a,tms),fi0=ygFi(sp.a,tms),A=YGA.anc||{},an=A[(form==='h'?'human':'beast')+'_'+mot],ai=A[(form==='h'?'human':'beast')+'_idle'];let dx=0,dy=0;if(an&&ai&&an[fi0]&&ai[wf%8]){dx=an[fi0][0]-ai[wf%8][0];dy=an[fi0][1]-ai[wf%8][1];}const sz=140,k2=sz/160;x.drawImage(ws.im,wf*ws.a.w,0,ws.a.w,ws.a.h,px-sz/2+ox+dx*k2,py+16-sz*.9+dy*k2,sz,sz);}}}
  if(sp){const sz=u.boss?220:140,fi=ygFi(sp.a,tms);x.drawImage(sp.im,fi*sp.a.w,0,sp.a.w,sp.a.h,px-sz/2+ox,py+16-sz*.9,sz,sz);}
  else{const R=u.boss?44:26;x.fillStyle=u.side?(u.boss?'#7a2a3a':'#4a3456'):YS_RC[u.r];x.beginPath();x.arc(px+ox,py-14,R,0,7);x.fill();x.fillStyle='#fff';x.font='bold '+(u.boss?22:15)+'px sans-serif';x.textAlign='center';x.fillText(u.nm.slice(0,u.boss?3:2),px+ox,py-9);}
  if(u.alive){/* 상태 오버레이 하나 (우선순위) */const ov=YG_STO.find(k=>k==='shield'?u.sh>0:u.st[k]&&u.st[k].t>0);if(ov){const ok='st_'+(ov==='shield'?'shield':YG_STI[ov]),os=ygSpr(ok);if(os){const z=u.boss?150:96;x.globalAlpha=.85;x.drawImage(os.im,ygFi(os.a,tms)*os.a.w,0,os.a.w,os.a.h,px-z/2,py+10-z*(u.boss?1.05:.95),z,z);x.globalAlpha=1;}}
   const bw=u.boss?110:70,by=py+(u.boss?30:22),hk=u.side?'bar_hp_enemy':'bar_hp_ally',hs=ygSpr(hk),bh=hs?Math.round(bw*hs.a.h/hs.a.w):7;
   x.fillStyle='#000b';x.fillRect(px-bw/2-1,by-1,bw+2,bh+2);const r=Math.max(0,u.hp/u.hpM);
   if(hs)x.drawImage(hs.im,0,0,hs.a.w*r,hs.a.h,px-bw/2,by,bw*r,bh);else{x.fillStyle=u.side?'#e04848':'#5fd36a';x.fillRect(px-bw/2,by,bw*r,bh);}
   if(u.sh>0){x.fillStyle='#d8f6ff';x.fillRect(px-bw/2,by-4,Math.min(bw,bw*u.sh/u.hpM),3);}
   let yy=by+bh+2;if(u.side===0&&u.ult){const rs=ygSpr('bar_rampage_fill'),rh=rs?Math.max(3,Math.round(bw*rs.a.h/rs.a.w)):4,rr=Math.min(1,u.rage/100);x.fillStyle='#000b';x.fillRect(px-bw/2-1,yy-1,bw+2,rh+2);if(rs)x.drawImage(rs.im,0,0,rs.a.w*rr,rs.a.h,px-bw/2,yy,bw*rr,rh);else{x.fillStyle=u.rage>=100?'#e0b0ff':'#9b5cd6';x.fillRect(px-bw/2,yy,bw*rr,rh);}if(u.rage>=100&&Math.floor(tms/250)%2){x.strokeStyle='#f3d0ff';x.strokeRect(px-bw/2-1,yy-1,bw+2,rh+2);}yy+=rh+3;}
   const ic=[['taunt','도','#ff6060'],['stun','절','#ffe060'],['defDown','방↓','#c06070'],['atkDown','공↓','#a070c0'],['defUp','방↑','#ffd36e'],['atkUp','공↑','#ff9f5a'],['spdUp','속↑','#7fe0e0'],['inv','무','#fff'],['dot','화','#ff7a3a'],['hot','회','#7cf0a0'],['spdDown','둔','#8fd8ff'],['resDown','막↓','#b07fe0'],['evaDown','환↓','#9fe0c0'],['refl','반','#e8e4f0'],['cover','호','#ffd36e'],['imm','면','#fff']].filter(([k])=>u.st[k]&&u.st[k].t>0);
   if(u.sh>0)ic.unshift(['_sh','실','#d8f6ff']);
   if(u.side&&u.tr&&u.tr.length){x.font=(u.boss?18:14)+'px sans-serif';x.textAlign='center';x.fillText(u.tr.map(t=>YG_TRN[t][1]).join(''),px,py-(u.boss?95:62));}
   let ix=px-bw/2;x.font='bold 11px sans-serif';x.textAlign='left';ic.slice(0,6).forEach(([k,t,cl])=>{const ik=k==='_sh'?'ico_st_shield':YG_STI[k]?'ico_st_'+YG_STI[k]:null,is=ik&&ygSpr(ik);if(is){x.drawImage(is.im,0,0,is.a.w,is.a.h,ix,yy,14,14);ix+=15;}else{x.lineWidth=3;x.strokeStyle='#000c';x.strokeText(t,ix,yy+11);x.fillStyle=cl;x.fillText(t,ix,yy+11);ix+=x.measureText(t).width+3;}});}
  x.globalAlpha=1;});
 YQ.fx.forEach(f=>{const fs=f.img&&ygSpr(f.img);if(fs){const fi=ygFi(fs.a,f.t*1000,1),sc=f.sc||Math.max(1,f.r*2.2/Math.max(fs.a.w,fs.a.h));x.drawImage(fs.im,fi*fs.a.w,0,fs.a.w,fs.a.h,f.x-fs.a.w*sc/2,f.y-14-fs.a.h*sc/2,fs.a.w*sc,fs.a.h*sc);return;}const k=f.t/(f.k==='ult'?.9:.5);x.globalAlpha=Math.max(0,1-k);x.strokeStyle=f.c;x.lineWidth=f.k==='ult'?8:4;x.beginPath();if(f.k==='field'){x.ellipse(f.x,f.y+14,f.r,f.r*.3,0,0,7);}else x.arc(f.x,f.y-14,f.r*(.4+k*.8),0,7);x.stroke();x.globalAlpha=1;});
 /* 폭주 컷인 (960x240 · 캔버스 가로와 같아서 그대로) */
 if(YQ.cut){const t=(tms-YQ.cut.t0)/1000,cs=ygSpr(YQ.cut.k);if(t>1.1)YQ.cut=null;else if(cs){const inT=Math.min(1,t/.18),outT=t>.85?(t-.85)/.25:0,dx=(1-inT)*YQ_W-outT*YQ_W;x.globalAlpha=Math.min(1,inT*1.2)*(1-outT*.6);x.fillStyle='rgba(10,0,20,.45)';x.fillRect(0,0,YQ_W,YQ_H);x.drawImage(cs.im,0,0,cs.a.w,cs.a.h,dx,(YQ_H-240)/2,960,240);x.globalAlpha=1;}}
 YQ.txt.forEach(t=>{x.globalAlpha=Math.min(1,t.a);x.font='bold '+t.sz+'px sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#000c';x.strokeText(t.t,t.x,t.y);x.fillStyle=t.c;x.fillText(t.t,t.x,t.y);x.globalAlpha=1;});
 const hud=document.getElementById('ybhud');if(hud)hud.innerHTML='<b>'+YQ.stage+'</b>스테이지 · '+(YQ.wave+1)+' / '+YQ.W+' 웨이브 · '+Math.floor(YQ.t)+'초';};
/* 3연결 · 폭주 · 웨이브 연출 */
const _ygTapU=yqTap;yqTap=function(i){const b=YQ.blocks[i];let u=null,n=0;if(b&&YQ.on&&!YQ.end){u=YQ.allies[b.u];n=b.ult?0:yqGroup(i).length;}_ygTapU(i);if(u&&n>=3&&ygHas('fx_chain')){const [px,py]=yqPos(u);YQ.fx.push({x:px,y:py-40,c:'#fff',r:60,t:0,k:'ring',img:'fx_chain',sc:1.2});}};
const _ygUlt=yqUlt;yqUlt=function(u){if(u&&u.sp!=null&&ygHas('cutin_'+YS_SPC[u.sp][0]))YQ.cut={k:'cutin_'+YS_SPC[u.sp][0],t0:performance.now()};return _ygUlt.apply(this,arguments);};
const _ygWave=yqWave;yqWave=function(){const r=_ygWave.apply(this,arguments);if(!YQ.tut&&ygHas('fx_wave')&&YQ.W>1)YQ.fx.push({x:YQ_W/2,y:YQ_H/2+14,c:'#fff',r:100,t:0,k:'ring',img:'fx_wave',sc:1});return r;};
/* 블록: 역할별 틀 + 스킬 종류 배지 */
yqBar=function(){const el=document.getElementById('ybbar');if(!el)return;if(YQ.end){el.innerHTML='';return yqResult();}
 const B=YQ.blocks;let h='';for(let i=0;i<B.length;){const g=B[i].ult?[i]:yqGroup(i),b=B[i],u=YQ.allies[b.u],sk=b.ult?null:u.sk,n=g.length,icon=b.ult?'blk_ult_'+YS_SPC[u.sp][0]:u.sp!=null?'blk_'+YS_SPC[u.sp][0]:'blk_icon_'+({taunt:'taunt',healall:'heal_burst',msingle:'magic_single',defdown:'debuff_cast',snipe:'snipe',dash:'dash'})[sk];
  const fr=b.ult?'blk_frame_ult':'blk_frame_'+YS_ROLE[u.r],bd=b.ult?YG_BDGU[u.sp]:YG_BDG[yqId(u)],glow=YQ.tut&&YQ.tutGlow&&YQ.tutGlow(b,u,n);
  h+='<button class="ybb'+(b.ult?' ult':'')+(ygHas(fr)?' hasfr':'')+(glow?' ytglow':'')+' n'+n+'" style="--rc:'+YS_RC[u.r]+(ygHas(fr)?';background-image:url('+ygUrl(fr)+')':'')+'" data-yqt="'+i+'" title="'+esc(u.nm+' · '+(b.ult?YS_ULT[u.sp]+' (폭주)':YS_SKN[sk])+(bd?' · '+YG_BDGN[bd]:''))+'">'
   +(ygHas(icon)?'<img class="ybic" src="'+ygUrl(icon)+'" alt="">':'<b>'+esc(b.ult?'폭주':(YS_SKT[yqId(u)]||[YS_SKN[sk]])[0])+'</b>')+(bd&&ygHas('badge_'+bd)?'<img class="ybbd" src="'+ygUrl('badge_'+bd)+'" alt="">':'')+'<small>'+esc(u.nm)+'</small>'+(n>1?'<i>×'+n+'</i>':'')+'</button>';i+=g.length;}
 el.innerHTML=h||'<span class="muted">블록이 곧 나와요…</span>';};
/* 결과: 승리/패배 연출 + 보물상자 */
yqResult=function(){const R=YQ.result,el=document.getElementById('ybres');if(!el||!R)return;
 const fx=ygSprEl(R.win?'fx_victory':'fx_defeat',Math.min(340,window.innerWidth-80),{loop:false,cls:'ybvfx'});
 const chest=R.wing?ygSprEl('chest_'+(R.wing.g+1),ygHas('result_panel')?64:104,{loop:false,cls:'ybchest'}):'';
 const rp=ygHas('result_panel');el.innerHTML='<div class="ybrc'+(fx?' hasfx':'')+(rp?' haspn':'')+'">'+fx+(rp?'<div class="ybpn" style="background-image:url('+ygUrl('result_panel')+')"><h2 class="serif">'+(R.win?'정화 성공!':'원정 실패…')+'</h2><div class="ybpc">':'<h2 class="serif">'+(R.win?'정화 성공!':'원정 실패…')+'</h2>')+(R.win?(R.first?'<p>첫 클리어 보상 · '+ygImg('ticket_expedition','ygic','')+'환수코인 <b>'+fmt(R.coins)+'</b></p>':'')+(Object.keys(R.mats).length?'<p class="ybmats">'+Object.entries(R.mats).map(([k,v])=>'<span><img class="ygic" src="'+ITEMS[k].img+'" alt="">'+ITEMS[k].n+' ×'+v+'</span>').join('')+'</p>':'')
  +(R.wing?'<div class="ywget g'+R.wing.g+'">'+chest+'<p>보물상자에서 <b class="c'+R.wing.g+'">'+YW_GN[R.wing.g]+' '+YW_NM[R.wing.r]+'</b>을(를) 얻었어요!</p></div>':''):'<p class="muted">요수의 성장·편성·날개를 다시 살펴보세요.</p>')
  +(rp?'</div></div>':'')+'<div class="ybbtns"><button class="btn teal" data-yg="exit">돌아가기</button>'+(R.win&&YQ.stage<108&&YQ.stage+1<=ygAcc().clr+1?'<button class="btn" data-yg="go" data-s="'+(YQ.stage+1)+'">다음 스테이지</button>':'')+'</div></div>';el.style.display='flex';};

/* ---------- 메인 화면 ---------- */
function ygLogo(){if(!ygHas('logo_yogye'))return '<div class="pgtitle serif">요계원정대</div>';
 /* 로고 960x400 · 빈 칸 실측 x132~828 · y127~278 → 글씨는 칸 정중앙 */
 return '<div class="yglogo"><img src="'+ygUrl('logo_yogye')+'" alt="" draggable="false"><b class="serif">요계원정대</b></div>';}
const _ygV0=vYg;vYg=function(){if(!ygOpen()||ygLocked()||YQ.on||!ygAcc().tut)return _ygV0.apply(this,arguments);ygLoad();const Y=ygAcc();
 const tabs=[['stage','원정'],['form','편성'],['ys','요수'],['wing','날개'],['shop','원정 상점']];
 const chip=(ik,fb,html)=>'<span class="ygchip">'+(ygImg(ik,'ygic','')||fb)+html+'</span>';
 return '<div class="yghead"'+(ygHas('lobby_expedition')?' style="background-image:url('+ygUrl('lobby_expedition')+')"':'')+'>'+ygLogo()+'<div class="ygtop">'+chip('ticket_expedition','🎫','오늘 입장권 <b>'+ygTkLeft()+'</b>장')+chip('ico_record','🚩','최고 기록 <b>'+Y.clr+'</b> / 108')+chip('ico_yosu','🥚','요수 <b>'+ysCount()+'</b> / '+Y.cap)+'</div></div>'
  +'<div class="card yg"><div class="ygtabs">'+tabs.map(([k,n])=>'<button class="ygtab'+(YGV.tab===k?' on':'')+'" data-yg="tab" data-t="'+k+'">'+ygImg('tab_'+k,'','')+'<span>'+n+'</span></button>').join('')+'</div>'+({stage:ygStageV,form:ygFormV,ys:ygYsV,wing:ygWingV,shop:ygShopV}[YGV.tab]||ygStageV)()+'</div>';};
function ygNodeK(s,Y){return s<=Y.clr?'node_clear':s>Y.clr+1?'node_lock':s===Y.clr+1?'node_current':ygBoss(s)?'node_boss':ygLong(s)?'node_long':'node_normal';}
const _ygStage0=ygStageV;ygStageV=function(){if(!ygHas('map_yogye'))return _ygStage0();const Y=ygAcc(),c=YGV.ch;
 let h='<div class="ygmap" style="background-image:url('+ygUrl('map_yogye')+')">'+YG_CH.map((n,i)=>{const lock=(i*12)>Y.clr,done=Y.clr>=(i+1)*12,cur=!lock&&!done,k=lock?'node_lock':done?'node_clear':'node_current',[mx,my]=YG_MAPP[i];
  return '<button class="ygmk'+(c===i+1?' on':'')+(lock?' lock':'')+'" style="left:'+(mx/16).toFixed(2)+'%;top:'+(my/9).toFixed(2)+'%" data-yg="ch" data-c="'+(i+1)+'"'+(lock?' disabled':'')+'>'+(ygHas(k)?ygSprEl(k,40,{still:!cur}):'<b>'+(i+1)+'</b>')+'<span>'+(i+1)+'장 '+esc(n)+'</span></button>';}).join('')+'</div>';
 const bgk='bg_'+c+'_normal';h+='<div class="ygst2"'+(ygHas(bgk)?' style="background-image:linear-gradient(rgba(14,8,24,.55),rgba(14,8,24,.75)),url('+ygUrl(bgk)+')"':'')+'><div class="ygsth serif">'+c+'장 · '+esc(YG_CH[c-1])+'</div><div class="ygst">';
 for(let i=1;i<=12;i++){const s=(c-1)*12+i,lock=s>Y.clr+1,k=ygNodeK(s,Y),ty=ygBoss(s)?'node_boss':ygLong(s)?'node_long':null;
  h+='<button class="ygnode2'+(lock?' lock':'')+(s<=Y.clr?' clr':'')+(ygBoss(s)?' boss':'')+(YGV.sel===s?' on':'')+'" data-yg="sel" data-s="'+s+'"'+(lock?' disabled':'')+'>'+(ygHas(k)?ygSprEl(k,ygBoss(s)?52:44,{still:k!=='node_current'}):'')+(ty&&k!==ty&&!lock&&ygHas(ty)?ygImg(ty,'ygty',''):'')+'<b>'+s+'</b><small>'+esc(YG_MON[s-1])+'</small><small class="ygrp">⚔'+fmt(ygRecPow(s))+'</small></button>';}
 h+='</div></div>';const s=YGV.sel;if(s&&(s-1)/12+1>=c&&(s-1)/12+1<c+1){const W=ygWaves(s),c2=ygCh(s),dr=ygLong(s)||ygBoss(s),T=ygStageTraits(s),tk=Object.keys(T);
  h+='<div class="ygpanel"><div class="ygpt serif">'+s+'스테이지 · '+esc(YG_MON[s-1])+(ygBoss(s)?' <em>장 보스</em>':'')+'</div>'+ygPowTag(s)
   +(tk.length?'<p class="ygtr">등장 특성 '+tk.map(k=>'<span title="'+esc(YG_TRN[k][2])+'">'+YG_TRN[k][1]+YG_TRN[k][0]+(T[k]>1?'×'+T[k]:'')+'</span>').join(' ')+'</p><p class="ygtrd">'+tk.map(k=>YG_TRN[k][0]+': '+YG_TRN[k][2]).join(' · ')+'</p>':'')
   +(YG_WEAK[c2]?'<p>약점 원소 <b style="color:'+YG_ELC[YG_WEAK[c2]]+'">'+YG_ELN[YG_WEAK[c2]]+'</b> (1.3배 피해)</p>':'')+'<p>'+W+'웨이브 (체력 이어짐) · 적 '+ygWave(s,W-1).length+'마리 · 몬스터 체력 약 '+fmt(ygMonBase(s)[0])+'</p>'
   +'<p class="ygrw">'+(s>Y.clr?'첫 클리어: 환수코인 '+Math.round(20+s*2*(ygBoss(s)?3:1)):(m=>'반복 클리어: '+ygImg(m,'ygic','')+ITEMS[m].n+' '+(ygBoss(s)?3:ygLong(s)?2:1)+'개')(['yg_m1','yg_m2','yg_m3'][c2<=3?0:c2<=6?1:2]))+(dr?' · '+ygImg('chest_'+(c2<=3?1:c2<=6?2:4),'ygic','')+'보물상자 날개 '+(ygBoss(s)?'60%':'25%')+(ygBoss(s)&&s>Y.clr?' (첫 클리어 확정)':''):'')+'</p>'
   +'<button class="btn teal" data-yg="go" data-s="'+s+'"'+(ygTkLeft()?'':' disabled')+'>'+ygImg('ticket_expedition','ygic','')+'출전 (입장권 1장)</button></div>';}
 return h;};
/* 편성: 배치 칸 그림 + 역할 아이콘 */
const _ygForm0=ygFormV;ygFormV=function(){if(!ygHas('grid_tile'))return _ygForm0();const Y=ygAcc(),L=ysPets().filter(p=>FORMS[p.no].st>=3),used=Object.values(Y.form).filter(b=>L.some(p=>p.born===b)).length;
 let h='<p class="muted">칸을 고른 뒤 아래에서 요수를 누르면 배치돼요. 왼쪽이 뒷줄, 오른쪽이 앞줄이에요. 파티 <b>'+used+' / '+Y.ps+'</b> · 팀 전투력 <b>'+fmt(ygTeamPow())+'</b></p><div class="ygboard"'+(ygHas('form_board')?' style="background-image:url('+ygUrl('form_board')+')"':'')+'><div class="ygcolh"><span>뒷줄</span><span>중간</span><span>앞줄</span></div><div class="ygform2">';
 for(let r=0;r<3;r++)for(let c=0;c<3;c++){const cell=r*3+c,b=Y.form[cell],p=b&&L.find(q=>q.born===b),on=YGV.cell===cell,inf=p&&ysInfo(p.no);
  h+='<button class="ygcell2'+(on?' on':'')+(p?' has':'')+'" style="background-image:url('+ygUrl(on?'grid_tile_hl':'grid_tile')+')" data-yg="cell" data-c="'+cell+'">'+(p?'<img class="px" src="'+img(p.no)+'" alt="">'+(inf.r>=0?ygImg('role_'+YS_ROLE[inf.r],'ygrole',''):'')+'<small style="color:'+YS_RC[inf.r]+'">'+esc(NAMES[p.no])+'</small>':'')+'</button>';}
 h+='</div></div><div class="yglist">'+(L.length?L.map(p=>{const inf=ysInfo(p.no),s=ysStats(p),pl=Object.values(Y.form).includes(p.born);return '<button class="ygp'+(pl?' pl':'')+'" data-yg="place" data-b="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt="">'+(inf.r>=0?ygImg('role_'+YS_ROLE[inf.r],'ygrole2',''):'')+'<span><b>'+esc(NAMES[p.no])+'</b> <i style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+'</i>'+(inf.sp!=null?' · '+YS_TIERN[inf.t]:'')+(pl?' · <em>배치 중</em>':'')+'<small>'+FORMS[p.no].st+'단계 Lv '+p.lv+' · 전투력 '+fmt(ysPow(s))+'</small></span></button>';}).join(''):'<p class="muted">3단계 이상 요수가 없어요. 요수알은 원정 상점에서 얻을 수 있어요.</p>')+'</div>'
  +(YGV.cell!=null&&Y.form[YGV.cell]?'<button class="btn sm red" data-yg="unplace">이 칸 비우기</button>':'');return h;};
/* 요수: 역할 아이콘 · 등급 테두리 · 재료 아이콘 */
const _ygYs0=ygYsV;ygYsV=function(){const L=ysPets();if(!ygHas('card_ys_1')||!L.length)return (function(){let h=_ygYs0();return h;})();
 /* card_ys 480x160 실측: 초상 칸 16~143 (128x128) · 글씨 칸 164~452 x 13~147 */
 return '<div class="ygysl">'+L.map(p=>{const inf=ysInfo(p.no),s=ysStats(p),w=ygAcc().ywear[p.born]?ywOf(ygAcc().ywear[p.born]):null,st=FORMS[p.no].st,nx=YS_MAT[st<6?6:st<9?9:12],tier=inf.sp!=null?inf.t:0,t=YS_SKT[(YS_ID[p.no]||'').replace(/_\d+$/,'')];
  return '<div class="ygysc"><div class="ygysh" style="background-image:url('+ygUrl('card_ys_'+(tier+1))+')"><div class="ygysp"><img class="px" src="'+img(p.no)+'" alt="">'+(inf.r>=0?ygImg('role_'+YS_ROLE[inf.r],'ygrole',''):'')+'</div><div class="ygyst"><b class="serif">'+esc(NAMES[p.no])+'</b><span>'+(inf.r>=0?'<i style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+'</i>':'<i>역할 미정</i>')+(inf.sp!=null?' · '+YS_TIERN[inf.t]:'')+'</span><span>'+st+'단계 · Lv '+p.lv+'</span><span class="ygysw">전투력 <b>'+fmt(ysPow(s))+'</b></span></div></div>'
   +'<div class="ygysd">'+(inf.r>=0?'<p style="color:'+YS_RC[inf.r]+'">'+YS_RN[inf.r]+': '+YS_RADV[inf.r]+'</p>':'<p class="muted">3단계에서 오행 기운으로 역할이 정해져요</p>')+'<p>'+['hp','atk','df','mag','res','heal'].map(k=>YST[k]+' '+fmt(s[k])).join(' · ')+' · 급소 '+s.crit+'% · 환영 '+s.eva+'%</p>'
   +(t?'<p>스킬 <b>'+t[0]+'</b>'+(YG_BDG[(YS_ID[p.no]||'').replace(/_\d+$/,'')]&&ygHas('badge_'+YG_BDG[(YS_ID[p.no]||'').replace(/_\d+$/,'')])?ygImg('badge_'+YG_BDG[(YS_ID[p.no]||'').replace(/_\d+$/,'')],'ygbd',''):'')+': '+t[1]+' · <i class="yg3">3연결: '+t[2]+'</i></p>':'')
   +(inf.sp!=null?'<p>폭주 <b>'+YS_ULT[inf.sp]+'</b>'+(ygHas('badge_'+YG_BDGU[inf.sp])?ygImg('badge_'+YG_BDGU[inf.sp],'ygbd',''):'')+': '+YS_ULTD2[inf.sp]+'</p>':st>=3?'<p class="muted">6단계부터 폭주(필살기)가 생겨요</p>':'')
   +'<p>날개: '+(w?'<b class="c'+w.g+'">'+YW_GN[w.g]+' '+YW_NM[w.r]+' +'+w.p+'</b>':'없음')+'</p>'+(st<12&&nx?'<p class="muted">다음 진화 재료: '+'<img class="ygic" src="'+ITEMS[nx[0]].img+'" alt="">'+ITEMS[nx[0]].n+' '+nx[1]+'개 (보유 '+(acc.inv[nx[0]]||0)+')</p>':'')+'</div></div>';}).join('')+'</div><p class="muted">블록 연결: 1개는 위력 60% · 2개는 160%·범위 넓어짐 · 3개는 400%·최대 범위 + 3연결 효과 · 레벨업·수련·심부름·진화는 기존 성장 화면에서 해요.</p>';};
/* 날개: 날개 그림 아이콘(첫 칸) + 선택한 날개 큰 그림(움직임) */
function ywIcon(w,sz,anim){const gk=w.g>=6?'div':w.g>=5?'myth':w.g>=4?'leg':'base',k='wing_'+YS_ROLE[w.r]+'_'+gk+'_b';if(!ygHas(k))return '';/* 날개는 160칸 가운데에 작게 그려져 있어서 가운데만 확대해 보여줘요 (비율 유지) *//* 날개 그림 실측: 160칸 중 x5~80 · y16~83 (중심 42,50) */const z=1.9,big=Math.round(sz*z),ox=Math.round(42*big/160-sz/2),oy=Math.round(50*big/160-sz/2);return '<span class="ywcrop" style="width:'+sz+'px;height:'+sz+'px"><span style="margin:-'+oy+'px 0 0 -'+ox+'px;display:block;width:'+big+'px">'+ygSprEl(k,big,{still:!anim,cls:'ywimg'})+'</span></span>';}
const _ygWing0=ygWingV;ygWingV=function(){let h=_ygWing0();if(!YGA.atlas)return h;const Y=ygAcc();
 h=h.replace(/<button class="ywi g(\d)([^"]*)" data-yg="wsel" data-u="(\d+)"><span class="ywic"[^>]*>[^<]*<\/span>/g,(m,g,cls,u)=>{const w=ywOf(+u);const ic=w?ywIcon(w,64,false):'',cf=ygHas('card_wing_'+g);return '<button class="ywi g'+g+cls+(cf?' hascf':'')+'"'+(cf?' style="background-image:url('+ygUrl('card_wing_'+g)+')"':'')+' data-yg="wsel" data-u="'+u+'">'+(cf&&w?ygImg('role_'+YS_ROLE[w.r],'ywrole',''):'')+(ic||'<span class="ywic">'+(w?YW_NM[w.r][0]:'')+'</span>');});
 const sel=YGV.ws&&ywOf(YGV.ws);if(sel)h=h.replace('<div class="ywsel g'+sel.g+'">','<div class="ywsel g'+sel.g+'"><div class="ywbig">'+ywIcon(sel,128,true)+ygImg('role_'+YS_ROLE[sel.r],'ygrole','')+'</div>');return h;};
/* 상점: 요수알 배너(왼쪽 빈 칸 9,24~434,291 위에 글씨) + 아이콘 */
const _ygShop0=ygShopV;ygShopV=function(){const Y=ygAcc(),eg=YG_EGG_WEEK-Y.eg.n,cp=Y.cap<YG_CAPMAX?500*(Y.cap-2):0,pp=YG_PS_PRICE[Y.ps+1];if(!YGA.atlas)return _ygShop0();
 const ban=ygHas('gacha_banner_yosu')?'<div class="ygban"><div class="ygbimg"><img src="'+ygUrl('gacha_banner_yosu')+'" alt="" draggable="false"><i class="ygbcov"><b class="serif">요수알</b></i></div><div class="ygbant"><b class="serif">요수알</b><small>요계 출신 요수가 깨어나는 알<br>3단계에서 역할, 6단계에서 종이 정해져요</small><small>주간 <b>'+eg+'</b> / '+YG_EGG_WEEK+'회 남음 · 보유 한도 '+Y.cap+'마리</small><button class="btn teal sm" data-yg="egg"'+(eg>0?'':' disabled')+'>'+ygImg('egg_yosu_icon','ygic','')+YG_EGG_PRICE+'환수코인</button></div></div>':'';
 return '<div class="ygshop">'+(ban||'<div class="ygsi">'+(ygImg('egg_yosu_icon','ygsic','')||'<img class="px" src="yg/ys/egg.png" alt="">')+'<div><b>요수알</b><small>주간 '+eg+' / '+YG_EGG_WEEK+'회 남음 · 요수 보유 한도 '+Y.cap+'마리</small></div><button class="btn teal sm" data-yg="egg"'+(eg>0?'':' disabled')+'>'+YG_EGG_PRICE+'환수코인</button></div>')
  +'<div class="ygsi">'+(ygImg('shop_cap','ygsic','')||'<span class="ygbig">＋</span>')+'<div><b>요수 보유 한도 +1</b><small>지금 '+Y.cap+' / 최대 '+YG_CAPMAX+'</small></div>'+(cp?'<button class="btn sm" data-yg="cap">'+fmt(cp)+'환수코인</button>':'<span class="muted">최대</span>')+'</div>'
  +'<div class="ygsi">'+(ygImg('shop_party','ygsic','')||'<span class="ygbig">⚔</span>')+'<div><b>파티 칸 +1</b><small>지금 '+Y.ps+'마리 / 최대 5</small></div>'+(pp?'<button class="btn sm" data-yg="ps">'+fmt(pp)+'환수코인</button>':'<span class="muted">최대</span>')+'</div>'
  +'<div class="ygsi">'+ygImg('ticket_expedition','ygsic','')+'<div><b>원정 통행패</b><small>추가 입장권 · 보유 '+(acc.inv.yg_tk||0)+'장 (운영자 우편으로 받아요)</small></div></div></div>';};
/* 알 아이콘 · 진화 연출 */
if(typeof ITEMS!=='undefined'&&ITEMS.egg_ys)ITEMS.egg_ys.img='yg/ui/egg_yosu_icon.webp';
function ygFxPop(k,w){if(!ygHas(k))return;const d=document.createElement('div');d.className='ygpop';d.innerHTML=ygSprEl(k,w,{loop:false});document.body.appendChild(d);const a=YGA.atlas[k],t=(a.d?a.d.reduce((x,y)=>x+y,0):1000)+500;setTimeout(()=>d.remove(),t);}
const _ygTier=ysTierToast;ysTierToast=function(to){try{if(isYs(to)){const i=ysInfo(to),st=FORMS[to].st;if(st===6&&i.sp!=null)ygFxPop(['fx_evo_basic','fx_evo_rare','fx_evo_top'][i.t]||'fx_evo_basic',i.t===2?300:240);else if(st===9||st===12)ygFxPop('fx_evo_rare',240);}}catch(e){}return _ygTier.apply(this,arguments);};
document.addEventListener('click',e=>{const t=e.target.closest('[data-hatch="egg_ys"]');if(t)setTimeout(()=>ygFxPop('fx_egg_hatch',220),30);},true);
const _ygTutFin=ygTutFinish;ygTutFinish=function(){_ygTutFin.apply(this,arguments);ygFxPop('fx_purify',240);};
/* 컷인·상태·연출 그림 미리 불러오기 (처음 쓸 때 안 보이는 것 방지) */
const _ygStartP=yqStart;yqStart=function(){const r=_ygStartP.apply(this,arguments);try{(YQ.allies||[]).forEach(u=>{if(u.sp!=null){ygSpr('cutin_'+YS_SPC[u.sp][0]);ygSpr('ult_'+YS_SPC[u.sp][0]+'_'+(u.um>=1.9?12:u.um>=1.4?9:6));}});['fx_chain','fx_wave','bar_hp_ally','bar_hp_enemy','bar_rampage_fill'].concat(YG_STO.map(k=>'st_'+(k==='shield'?'shield':YG_STI[k]))).concat(Object.values(YG_STI).map(k=>'ico_st_'+k)).concat(['ico_st_shield']).forEach(k=>ygSpr(k));['fx_victory','fx_defeat'].forEach(k=>{if(ygHas(k)){const i=new Image();i.src=ygUrl(k);}});}catch(e){}return r;};
