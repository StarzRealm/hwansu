/* ================= 운영자 설정 (상점 · 제작 · 인게임 아이템 · 컬렉션 · 이벤트) ================= */
// 인게임 아이템 (코드로 바꿔 마인크래프트에서 받는 아이템) · 번호(no)는 코드에 들어가니 바꾸지 마세요
const IG_DEF=[{no:1,k:'ig_dpp',n:'동패조각',c:'gold',m:'b25',img:'i/ig_b25.png'},{no:2,k:'ig_epp',n:'은패조각',c:'light_purple',m:'b26',img:'i/ig_b26.png'},{no:3,k:'ig_dp',n:'동패',c:'gold',m:'b27',img:'i/ig_b27.png'},{no:4,k:'ig_ep',n:'은패',c:'light_purple',m:'b28',img:'i/ig_b28.png'},{no:5,k:'ig_gp',n:'금패',c:'yellow',m:'b29',img:'i/ig_b29.png'},{no:6,k:'ig_kp',n:'금강패',c:'aqua',m:'b30',img:'i/ig_b30.png'}]
 .map(x=>Object.assign(x,{give:'give @p book[item_name={"color":"'+x.c+'","text":"'+x.n+'"},custom_model_data={strings:["'+x.m+'"]}] 1'}));
const RCP_DEF={r1:{out:'elixir',n:1,lv:1,min:60,ki:{water:5,wood:5}},r2:{out:'ig_dpp',n:1,lv:1,min:180,ki:{fire:6,metal:6}},r3:{out:'ig_epp',n:1,lv:2,min:360,ki:{water:10,metal:10}},r4:{out:'ig_dp',n:1,lv:3,min:360,ki:{wood:20,metal:20}},r5:{out:'ig_ep',n:1,lv:4,min:720,ki:{wood:35,yy:25}},
 /* 기운 → 환수코인 */
 /* 모든 기운(6종) X개씩 → 환수코인 · 할 게 없을 때 쓰는 용도라 교환비는 낮게 (기운 60개→5 ~ 150개→50) */
 ...Object.fromEntries([[1,10,5,30],[2,10,10,60],[3,15,20,120],[4,20,35,180],[5,25,50,240]].map(([lv,x,n,min])=>['cn'+lv,{out:'coins',n,lv,min,ki:{wood:x,fire:x,earth:x,metal:x,water:x,yy:x}}]))};
// 장비 제작: 제작소 1단계 일반 · 2단계 고급 · 3단계 희귀 · 4단계 영웅 · 5단계 전설 (5종류)
// 재료 컨셉: 무기 불+쇠 · 방어구 땅+쇠 · 보조무기 나무+물 · 노리개 음양+물 · 방울 쇠+나무
const GEAR_RCP_KI={w:['fire','metal'],a:['earth','metal'],s:['wood','water'],n:['yy','water'],b:['metal','wood']};
const GEAR_RCP_N=[[8,6],[20,15],[50,40],[120,90],[300,220]],GEAR_RCP_C=[0,20,60,150,400],GEAR_RCP_MIN=[60,180,480,960,2160];
GT.forEach(t=>[0,1,2,3,4].forEach(g=>{const [a,b]=GEAR_RCP_KI[t],ki={};ki[a]=GEAR_RCP_N[g][0];ki[b]=GEAR_RCP_N[g][1];RCP_DEF['g_'+t+g]={out:'gear:'+t+':'+g,n:1,lv:g+1,min:GEAR_RCP_MIN[g],c:GEAR_RCP_C[g],ki};}));
function outInfo(k){k=String(k||'');if(k==='coins')return{ok:true,coin:1,n:'환수코인',img:'i/ui/icon_coin.png'};if(k.startsWith('gear:')){const [,t,g]=k.split(':');const gg=+g;if(!TN[t]||!(gg>=0&&gg<=5))return{ok:false,n:k,img:'i/q.png'};const f={t,g:gg,o:t==='n'?'def':undefined,k:t==='b'?'prod':undefined};return{ok:true,gear:1,n:GN[gg]+' '+TN[t]+(t==='n'?' (옵션 무작위)':t==='b'?' (종류 무작위)':''),img:t==='n'?'eq/n.gif':t==='b'?'eq/b_prod_'+gg+'.gif':gearImg(f)};}const it=ITEMS[k];return it?{ok:true,n:it.n,img:it.img,ig:it.ig}:{ok:false,n:k,img:'i/q.png'};}
function outGive(k,n){k=String(k);if(k==='coins'){acc.coins=(acc.coins||0)+n;return;}if(k.startsWith('gear:')){const [,t,g]=k.split(':');for(let i=0;i<n;i++)acc.gear.push(gearNew(t,+g));return;}acc.inv[k]=(acc.inv[k]||0)+n;}
const RCP={};
const SHOPX={egg:50,eggWeek:1};
const DEF_SNAP={items:JSON.stringify(ITEMS),tiles:TILES.map(t=>t.p),props:PROPS.map(t=>t.p),slot:Object.assign({},SLOT_PRICE),vil:VIL_EXP.slice()};
let IG=[];
function applyCfg(){const c=cfg||{};
 const base=JSON.parse(DEF_SNAP.items);Object.keys(ITEMS).forEach(k=>{if(!base[k])delete ITEMS[k];});Object.assign(ITEMS,base);
 IG=(c.ig&&c.ig.length?c.ig:IG_DEF).map(x=>Object.assign({},x));
 IG.forEach(x=>{ITEMS[x.k]={n:x.n,p:0,img:x.img||'i/q.png',cat:'인게임',d:'마인크래프트 인게임 아이템 · 가방의 [코드화]에서 코드로 바꿔 게임에서 받아요',ig:x.no,give:x.give};});
 Object.entries(c.shop||{}).forEach(([k,o])=>{const it=ITEMS[k];if(!it||!o)return;if(o.p!=null)it.p=+o.p;if(o.off)it.p=0;if(o.d!=null)it.daily=+o.d||undefined;if(o.w!=null)it.weekly=+o.w||undefined;});
 TILES.forEach((t,i)=>{t.p=c.deco&&c.deco['tile:'+i]!=null?+c.deco['tile:'+i]:DEF_SNAP.tiles[i];});PROPS.forEach((t,i)=>{t.p=c.deco&&c.deco['deco:'+i]!=null?+c.deco['deco:'+i]:DEF_SNAP.props[i];});
 Object.assign(SLOT_PRICE,DEF_SNAP.slot,c.slotP||{});VIL_EXP.splice(0,VIL_EXP.length,...(c.vilP&&c.vilP.length===5?c.vilP:DEF_SNAP.vil));
 SHOPX.egg=c.eggP!=null?+c.eggP:50;SHOPX.eggWeek=c.eggW!=null?+c.eggW:1;
 Object.keys(RCP).forEach(k=>delete RCP[k]);Object.assign(RCP,JSON.parse(JSON.stringify(c.rcp&&Object.keys(c.rcp).length?c.rcp:RCP_DEF)));if(c.rcp&&c.rcpV!==2)Object.keys(RCP_DEF).filter(k=>k.startsWith('g_')&&!RCP[k]).forEach(k=>{RCP[k]=JSON.parse(JSON.stringify(RCP_DEF[k]));});
 /* 환수코인 레시피는 운영자가 레시피를 한 번 저장하기 전까지 기본값으로 붙여 줌 (저장 후엔 운영자 설정 그대로) */
 if(c.rcp&&c.rcpCn!==2)Object.keys(RCP_DEF).filter(k=>k.startsWith('cn')).forEach(k=>{RCP[k]=JSON.parse(JSON.stringify(RCP_DEF[k]));});
 }
const IG_KEYS_NOW=()=>IG.map(x=>x.k);
/* ----- 이벤트 ----- */
function evOn(e){if(!e||!e.on)return false;const t=now();return (!e.s||t>=Date.parse(e.s))&&(!e.e||t<Date.parse(e.e));}
/* 미니게임 이벤트 (운영자 이벤트 화면에서 켜고 끔) */
const MG_EV=[['krTok','근두운 질주 · 엽전 획득','배율',2,'m','근두운 엽전 {v}배'],['krEnt','근두운 질주 · 하루 입장 추가','추가 횟수',1,'n','근두운 입장 +{v}'],['krCoin','근두운 질주 · 환수코인 보상','배율',1.5,'m','근두운 코인 보상 {v}배'],['krMerge','근두운 질주 · 부적 합성 축복','성공률 +%p',10,'n','부적 합성 성공률 +{v}%p'],
 ['dgRew','도깨비 야행 · 보상(코인·기운)','배율',2,'m','도깨비 야행 보상 {v}배'],['dgEnt','도깨비 야행 · 하루 입장 추가','추가 횟수',1,'n','도깨비 야행 입장 +{v}'],['dgBox','도깨비 야행 · 상자 행운','장비 등급↑ 확률 %',20,'n','도깨비 상자 행운 +{v}%'],['dgEgg','도깨비 야행 · 알 출현','배율',2,'m','도깨비 야행 알 {v}배'],['dgXp','도깨비 야행 · 경험치 보석','배율',1.5,'m','도깨비 야행 성장 {v}배']];
function mgEv(k){const e=cfg&&cfg.ev&&cfg.ev[k];if(!evOn(e))return 0;const r=MG_EV.find(x=>x[0]===k);if(r&&r[0].startsWith('kr')&&typeof krOpen==='function'&&!krOpen())return 0;if(r&&r[0].startsWith('dg')&&typeof dgOpen==='function'&&!dgOpen())return 0;return Math.max(0,+e.v||0);}
function mgM(k){return mgEv(k)||1;}
// 주간 속성 이벤트: 매주(일 06시) 목→화→토→금→수→양→음 순환 · 주 속성(이중 속성은 앞쪽)이 맞는 환수만 혜택
const WEL_ORD=['wood','fire','earth','metal','water','yang','yin'];
function welCfg(){return Object.assign({on:1,anc:'2026-11-29',st:'earth',xp:10,ki:30},cfg&&cfg.wel||{});}
function welNow(){const C=welCfg();if(!C.on)return null;const wk=weekKey(now()),n=Math.round((Date.parse(wk+'T00:00:00Z')-Date.parse(C.anc+'T00:00:00Z'))/(7*864e5)),i0=Math.max(0,WEL_ORD.indexOf(C.st));return WEL_ORD[((i0+n)%7+7)%7];}
const welMain=no=>String(ELOF[no]||'').split('|')[0];
function welHit(p){const e=p&&welNow();return !!e&&welMain(p.no)===e;}
function welXpK(p){return welHit(p)?1+Math.max(0,+welCfg().xp||0)/100:1;}
function welKiK(p){return welHit(p)?Math.max(.1,1-Math.max(0,+welCfg().ki||0)/100):1;}
const WEL_IC={wood:'🌿',fire:'🔥',earth:'⛰️',metal:'⚔️',water:'💧',yang:'☀️',yin:'🌙'};
function welTxt(){const e=welNow(),C=welCfg();if(!e)return '';return WEL_IC[e]+' 이번 주는 '+ELK[e]+'의 가호! '+ELK[e]+' 속성 환수 수련 경험치 +'+(+C.xp||0)+'% · 진화 기운 -'+(+C.ki||0)+'%';}
function welChip(){const e=welNow();return e?WEL_IC[e]+' '+ELK[e]+'의 가호':'';}
function expM(){const e=cfg.ev&&cfg.ev.exp;return (cfg.expMult||1)*(evOn(e)?(+e.m||1):1)*(1+titleEff('xp')/100);}
function prodCut(){const e=cfg.ev&&cfg.ev.prod;return Math.min(.9,(evOn(e)?Math.max(0,(+e.pct||0)/100):0)+titleEff('prod')/100);}
function hotNow(){const e=cfg.ev&&cfg.ev.hot;if(!evOn(e)||!e.from||!e.to)return false;const d=new Date(now()),m=d.getHours()*60+d.getMinutes(),f=e.from.split(':'),t=e.to.split(':'),a=+f[0]*60+ +f[1],b=+t[0]*60+ +t[1];return a<=b?m>=a&&m<b:m>=a||m<b;}
function hotCheck(){if(MODE!=='player'||!acc||!hotNow())return false;const e=cfg.ev.hot,d=new Date(now()),key=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(acc.hot===key)return false;acc.hot=key;
 const rw=Object.assign({},e.rw||{});acc.mail=acc.mail||[];acc.mail.push(stampMail(Object.assign({title:'핫타임 보상',from:'선계 관리소',msg:(e.msg||'핫타임에 접속해 줘서 고마워요!')},rw)));SFX.play('fanfare');toast('핫타임 보상이 우편함에 도착했어요!');return true;}
function evBanner(){const L=[];{const w=welTxt();if(w)L.push(w);}if((cfg.expMult||1)>1)L.push('경험치 '+cfg.expMult+'배');const ev=cfg.ev||{};const till=e=>e.e?' (~'+new Date(Date.parse(e.e)).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})+')':'';
 if(evOn(ev.exp)&&(+ev.exp.m||1)>1)L.push('경험치 이벤트 '+ev.exp.m+'배'+till(ev.exp));if(evOn(ev.prod)&&prodCut()>0)L.push('마을 생산·제작 시간 -'+Math.round(prodCut()*100)+'%'+till(ev.prod));
 MG_EV.forEach(r=>{const v=mgEv(r[0]);if(v&&(r[4]==='n'||v!==1))L.push(r[5].replace('{v}',v)+till(ev[r[0]]));});
 if(evOn(ev.hot))L.push('핫타임 매일 '+ev.hot.from+'~'+ev.hot.to+' 접속 시 보상'+(hotNow()?' · 지금 진행 중!':''));return L;}
/* ----- 소원을 비는 탑 (하루 1번) ----- */
function wishReady(){const b=acc.vil&&acc.vil.b.find(x=>x.k==='wish');return !!(b&&b.lv>0&&!b.bt&&acc.wishDay!==dayKey(now()));}
function doWish(note){if(note){if(!take('wish_note'))return;}else{if(!wishReady())return toast('오늘은 이미 소원을 빌었어요. 내일 다시 빌 수 있어요.');acc.wishDay=dayKey(now());}const r=rnd()*100;let got;
 if(r<50){const c=5+Math.floor(rnd()*6);acc.coins+=c;got='환수코인 '+c;}
 else if(r<80){const k=GAUGES[Math.floor(rnd()*6)],n=1+Math.floor(rnd()*10);acc.inv[KI[k]]=(acc.inv[KI[k]]||0)+n;got=ITEMS[KI[k]].n+' ×'+n;}
 else if(r<90){acc.inv.egg_n=(acc.inv.egg_n||0)+1;got='환수 알';}
 else if(r<95){acc.inv.egg_yy=(acc.inv.egg_yy||0)+1;got='음양알';}
 else if(r<96){acc.inv.egg_g1=(acc.inv.egg_g1||0)+1;got='우주비행사알';}
 else if(r<97){acc.inv.egg_g2=(acc.inv.egg_g2||0)+1;got='치이카와알';}
 else{acc.inv.ig_gp=(acc.inv.ig_gp||0)+1;got='금패 (코드화 가능)';}
 SFX.play('fanfare');const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="소원"><b class="serif" style="font-size:22px;color:#ffd36e">소원이 이루어졌어요!</b><img class="px" src="'+(note||!acc.vil.b.find(x=>x.k==='wish')?ITEMS.wish_note.img:bSrc(acc.vil.b.find(x=>x.k==='wish')))+'" alt="" style="width:120px;height:120px;object-fit:contain"><b style="font-size:20px">'+esc(got)+'</b><button class="btn" data-close="1">확인</button></div></div>';commit();}
/* ----- 컬렉션 ----- */
function colDefaults(){const L=[],path=(a,b)=>colPath(a,b).filter(i=>FORMS[i].st>=4);
 [[3,5,'해태의 수호'],[6,8,'여우불의 길'],[9,18,'태양의 삼족오'],[9,24,'남방 주작'],[25,34,'중앙 황룡'],[25,40,'동방 청룡'],[41,50,'뇌명의 신귀'],[41,56,'북방 현무'],[57,66,'상서로운 기린'],[57,72,'서방 백호'],[73,76,'달빛 곰의 숲']].forEach(([a,b,n])=>L.push({n,m:path(a,b)}));
 L.push({n:'흉풍의 궁기',m:path(149,160)},{n:'탐식의 도철',m:path(149,166)},{n:'심연의 혼돈',m:path(168,179)},{n:'패악의 도올',m:path(168,185)},{n:'십이지신',m:[210,213,154,206,173,196,217,199,203,189,192,220]});
 L.push({n:'눈사람 산타의 길',m:path(221,235)},{n:'서리 장난꾼 잭 프로스트',m:path(221,241)},{n:'산타클로스의 길',m:path(221,254)},{n:'심술쟁이 크람푸스',m:path(221,260)});
 L.push({n:'우주비행사 크루',m:[3,5,7,9,11,13,15,17,19].map(n=>gno('s1-'+String(n).padStart(2,'0')))},{n:'우주 컴패니언',m:[4,6,8,10,12,14,16,18,20].map(n=>gno('s1-'+String(n).padStart(2,'0')))},{n:'말랑 친구들',m:[2,3,4,5,6,7,8,9,10,11].map(n=>gno('s2-'+String(n).padStart(2,'0')))});
 return L.map((c,i)=>Object.assign(c,{id:'c'+(i+1),m:c.m.slice(0,12),rw:{coins:30}}));}
function colsNow(){const L=cfg.cols&&cfg.cols.length?cfg.cols:colDefaults();return L.map(c=>Object.assign({},c,{m:(c.m||[]).filter(i=>canFree(i)||isEvt(i))})).filter(c=>c.m.length);}
// 불이 들어오는 조건: 해방한 환수 · 해방할 수 없는 환수(1~3단계, 스타즈렐름)는 획득만 해도 켜져요
const canFree=i=>!isGuest(i)&&FORMS[i]&&FORMS[i].st>=4;
const isEvt=i=>isXmasNo(i);
/* 10단계 이상(진·극·멸 포함)은 획득만 해도 도감·컬렉션에 불이 들어와요 (해방은 따로 가능) */
const autoLit=i=>!!(FORMS[i]&&FORMS[i].st>=10&&!isGuest(i));
const dexLit=i=>canFree(i)&&!isEvt(i)&&!autoLit(i)?!!(acc.dex[i]&&acc.dex[i].freed):!!acc.dex[i];
const colLit=i=>isEvt(i)||autoLit(i)?!!acc.dex[i]:canFree(i)&&!!(acc.dex[i]&&acc.dex[i].freed);
function colCard(c){const m=c.m||[],fr=m.filter(colLit).length,full=m.length>0&&fr===m.length,got=acc.colDone&&acc.colDone[c.id];const rw=mailParts(Object.assign({title:''},c.rw||{}));
 return {full,h:'<div class="col'+(full?' full':'')+'">'+(full?'<img class="coldone px" src="i/dex/col_done.png" alt="완성">':'')+'<div class="colh"><b class="serif">'+esc(c.n)+'</b><span class="colp">'+(full?'<b class="colok">完成</b>':'등록 '+fr+'/'+m.length)+'</span></div><div class="colm">'+
  m.map(i=>{if(!NAMES[i])return '';const d=acc.dex[i],no=dexNo(i),lit=colLit(i);if(!d)return '<div class="cm no" data-tip="?'+i+'"><span>'+no+'</span><b>?</b></div>';
   return '<div class="cm'+(lit?' lit':' dim')+'" data-tip="'+i+'">'+(lit?'<img class="px" src="'+img(i)+'" alt="">':silTag(i))+'<span>'+no+'</span></div>';}).join('')+'</div>'+
  (rw.length?'<div class="colrw"><span class="muted">완성 보상: '+esc(rw.join(', '))+'</span>'+(got?'<b class="colok" style="font-size:13px">받음</b>':'<button class="btn sm" data-colclaim="'+c.id+'" '+(full?'':'disabled')+'>보상 받기</button>')+'</div>':'')+'</div>'};}
function colClaim(id){const c=colsNow().find(x=>x.id===id);if(!c)return;acc.colDone=acc.colDone||{};if(acc.colDone[id])return toast('이미 받은 보상이에요.');if(!(c.m||[]).every(colLit))return toast('아직 컬렉션을 완성하지 않았어요.');
 acc.colDone[id]=1;acc.mail=acc.mail||[];acc.mail.push(stampMail(Object.assign({title:'컬렉션 「'+c.n+'」 완성 보상',from:'선계 도감관',msg:'컬렉션을 완성했어요! 축하해요.'},c.rw||{})));SFX.play('fanfare');toast('완성 보상이 우편함에 도착했어요!');commit();}
function vDex(){const tab=S.dex||'all',dk=Object.keys(acc.dex).filter(k=>!(typeof isYs==='function'&&isYs(+k))),own=dk.length,freed=dk.filter(k=>acc.dex[k].freed).length;
 let h='<div class="dexhead"><div class="dextitle serif">환수 도감</div><div style="display:flex;align-items:center;gap:10px;flex:1 1 280px;max-width:420px"><div class="stat" style="flex:1;margin:0"><div class="tr"><i style="width:'+own/dexN()*100+'%;background:linear-gradient(90deg,#c9a24a,#f0d78a)"></i></div></div><b>'+own+' / '+dexN()+'</b><span class="muted">해방 '+freed+'</span></div></div><div class="tmode">'+[['all','전체 도감'],['col','컬렉션'],['ys','요수 (스페셜)']].concat(rlOn()?[['relic','<img class="px rltabi" src="i/ui/nav_relic.png" alt="" onerror="this.remove()">유물']]:[]).map(([k,n])=>'<button class="'+(tab===k?'on':'')+'" data-dextab="'+k+'">'+n+'</button>').join('')+'</div>';
 if(tab==='relic'&&rlOn())return h+vRelic();
 if(tab==='ys'&&typeof ysDexV==='function')return h+ysDexV();
 if(typeof skyBanner==='function')h+=skyBanner();
 if(tab==='col'){const cs=colsNow().map(colCard),done=cs.filter(c=>c.full).length;return h+'<div class="colhead"><span class="muted">완성 '+done+' / '+cs.length+' · 해방한 환수에만 불이 들어와요 (10단계 이상 환수와 이벤트 성탄알 환수는 획득만 해도 켜져요 · 해방할 수 없는 1~3단계·스타즈렐름은 컬렉션에 넣지 않아요)</span></div><div class="colgrid">'+cs.map(c=>c.h).join('')+'</div>';}
 return h+'<p class="muted pgdesc" style="margin:4px 0 8px">획득하면 실루엣이 보이고, 해방하면 불이 들어와요. 10단계 이상 환수와 해방할 수 없는 1~3단계, 스타즈렐름 환수, 이벤트 성탄알 환수는 획득만 해도 불이 들어와요.</p><div class="dex dexnum">'+dexOrder().map(i=>{const n=NAMES[i],d=acc.dex[i],no=dexNo(i);
  if(!d)return '<div class="dc no" data-tip="?'+i+'"><span class="dno">'+no+'</span><b class="q">?</b><span class="n">???</span></div>';
  const lit=dexLit(i);return '<div class="dc g-'+tipKey(i)+(lit?' lit':' got')+'" data-tip="'+i+'"><span class="dno">'+no+'</span>'+(lit?'<img class="px" src="'+img(i)+'" alt="">':silTag(i))+'<span class="n">'+esc(n)+'</span>'+(lit?gradeTag(i,'sm'):'')+(d.freed?'<span class="seal" aria-label="해방함">解</span>':'')+'</div>';}).join('')+'</div>';}
/* ----- 코드화 (인게임 아이템 → 코드) ----- */
// 코드: 플레이어-회차-(번호-개수)×최대6-확인숫자 · 확인숫자=(P×41+N×43+Σ(번호×97+개수×61)×순서+2468) mod 9973
function igChk(P0,N,pairs){let s=P0*41+N*43+2468;pairs.forEach(([a,b],j)=>{s+=(a*97+b*61)*(j+1);});return s%9973;}
/* 코드 회차(N)는 플레이어 번호별 서버 카운터(igctr/{번호})에서 받아요.
   계정 복구·되돌림·같은 번호를 쓰는 계정이 있어도 회차가 겹치지 않게 (게임은 번호_회차로 '이미 받은 코드'를 판단) */
const igMaxN=(L,P0)=>Math.max(0,...(L||[]).map(c=>{const m=igParse(c.code);return m&&m.P0===P0?m.N:0;}));
async function igNextN(P0,localN,hist){const ref=db.doc('igctr/'+P0),s=await ref.get();
 const cur=s.exists?(+s.data().n||0):Math.max(localN||0,igMaxN(hist,P0))+100;/* 카운터가 처음이면 예전 회차와 겹치지 않게 +100 건너뛰기 */
 const n=Math.max(cur,localN||0)+1;await ref.set({p:P0,n,t:Date.now()});return n;}
function igParse(code){const m=String(code).trim().split('-').map(Number);if(m.length<5||m.length%2===0||m.some(isNaN))return null;const P0=m[0],N=m[1],pairs=[];for(let i=2;i<m.length-1;i+=2)pairs.push([m[i],m[i+1]]);return{P0,N,pairs,k:m[m.length-1],ok:igChk(P0,N,pairs)===m[m.length-1]};}
function vCodify(){S.igSel=S.igSel||{};const P0=acc.playerNo,keys=IG_KEYS_NOW(),nsel=keys.filter(k=>S.igSel[k]>0).length;
 let h='<div class="card"><h2>인게임 아이템 코드화</h2><p class="muted">제작소·해방 보상·소원탑에서 얻은 인게임 아이템을 한 번에 코드로 바꿔요 (한 코드에 최대 6종류). 코드로 바꾼 아이템은 가방에서 빠져요.</p><p class="muted" style="margin:0 0 8px"><b>게임에서 받는 법:</b> 책과 깃펜 첫 장에 코드를 적고, 손에 든 채로 <b>/trigger hwansu_get</b></p>'+(P0?'':'<p class="warn">먼저 [코드] 메뉴에서 게임 → 웹 환수 코드를 한 번 입력해 플레이어 번호를 연결해 주세요.</p>')+
 '<div class="igl">'+keys.map(k=>{const have=acc.inv[k]||0,v=Math.min(have,S.igSel[k]||0);S.igSel[k]=v;const blk=!v&&nsel>=6;return '<div class="igr"><img class="px" src="'+ITEMS[k].img+'" alt=""><b>'+esc(ITEMS[k].n)+'</b><small>보유 '+have+'</small><div class="igc"><button class="btn sm soft" data-igs="'+k+':-1" '+(v>0?'':'disabled')+'>－</button><b>'+v+'</b><button class="btn sm soft" data-igs="'+k+':1" '+(v<have&&v<99&&!blk?'':'disabled')+'>＋</button><button class="btn sm ghost" data-igs="'+k+':all" '+(have&&!blk?'':'disabled')+'>전부</button></div></div>';}).join('')+'</div>'+
 '<button class="btn teal" data-igmake="1" style="width:100%;min-height:48px" '+(P0&&nsel?'':'disabled')+'>코드 만들기</button></div>';
 const L=(acc.igc||[]).slice(0,30);
 h+='<div class="card"><h2>발급한 코드</h2>'+(L.length?L.map(c=>'<div class="igh"><code>'+esc(c.code)+'</code><small class="muted">'+new Date(c.t).toLocaleString('ko-KR')+' · '+esc(c.txt||'')+'</small><button class="btn sm soft" data-copy="'+esc(c.code)+'">복사</button></div>').join(''):'<p class="muted">아직 발급한 코드가 없어요.</p>')+'</div>';
 return h;}
function igMake(){if(!acc.playerNo)return toast('플레이어 번호가 연결되지 않았어요.');const sel_=IG_KEYS_NOW().map(k=>[k,Math.min(acc.inv[k]||0,S.igSel[k]||0)]).filter(x=>x[1]>0).slice(0,6);if(!sel_.length)return toast('코드로 바꿀 아이템을 골라 주세요.');
 const txt=sel_.map(([k,n])=>ITEMS[k].n+' ×'+n).join(', ');
 if(S.kicked)return toast('다른 기기에서 접속 중이라 저장이 멈춰 있어요. 이 기기에서 이어서 하기를 누른 뒤 다시 시도해 주세요.');
 confirmBox('코드 만들기',txt+'\n\n코드로 바꾸면 가방에서 빠져요. 코드를 잃어버리지 않게 꼭 복사해 두세요.',async()=>{if(S.igBusy)return;if(sel_.some(([k,n])=>(acc.inv[k]||0)<n))return toast('아이템이 부족해요.');S.igBusy=true;let N;try{N=await igNextN(acc.playerNo,acc.igN||0,acc.igc);}catch(e){S.igBusy=false;return toast('코드 번호를 받지 못했어요. 잠시 뒤 다시 해 주세요. (아이템은 그대로예요)');}
  const bk={inv:JSON.parse(JSON.stringify(acc.inv)),igN:acc.igN,igc:acc.igc};sel_.forEach(([k,n])=>{acc.inv[k]-=n;if(acc.inv[k]<=0)delete acc.inv[k];});acc.igN=N;const pairs=sel_.map(([k,n])=>[ITEMS[k].ig,n]);
  const code=[acc.playerNo,N].concat(...pairs,[igChk(acc.playerNo,N,pairs)]).join('-');
  acc.igc=[{code,txt,t:Date.now(),p:pairs.map(([i,n])=>({i,n}))}].concat(acc.igc||[]).slice(0,100);S.igSel={};S.igBusy=true;render();toast('저장 중…');const ok=await save();S.igBusy=false;
  if(!ok){acc.inv=bk.inv;acc.igN=bk.igN;acc.igc=bk.igc;render();return toast('저장이 안 돼서 코드를 만들지 않았어요. 아이템은 그대로예요. 새로고침 후 다시 해 주세요.');}
  syncArena();syncVillage();SFX.play('fanfare');
  const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="인게임 코드"><b class="serif" style="font-size:22px;color:#ffd36e">인게임 코드</b><code class="igbig">'+esc(code)+'</code><p class="muted" style="color:#c9d8d5;margin:0">'+esc(txt)+'<br>게임에서 책과 깃펜 첫 장에 이 코드를 적고 손에 든 채로 /trigger hwansu_get 을 입력하면 받아요. 가방 → 코드화에서 다시 볼 수 있어요.</p><button class="btn" data-copy="'+esc(code)+'">복사</button><button class="btn ghost" data-close="1">닫기</button></div></div>';});}
applyCfg();
if(/[?&](test|mock)/.test(location.search))window.__DX={dexLit,colLit,colsNow,isEvt};
if(/[?&](test|mock)/.test(location.search))window.__GR={gradeOf,lineN,GRADE_N,ELOF,TRAIT,isGuest};
if(/[?&](test|mock)/.test(location.search))window.__WL={welNow,welHit,welXpK,welKiK,welTxt,gCapP,gCap,condOk,weekKey};
