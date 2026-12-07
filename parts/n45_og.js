/* ================= 선계온천 · 선계화원 (v296) =================
   - 중심부 4단계: 선계온천(노천 바위탕) · 선계화원 / 중심부 6단계: 선계 정자온천 (따로 한 채 더)
   - 온천: 마을 환수 1마리를 담가 두면 활동력 회복 2배(정자 2.5배) · 꺼낼 때까지 시간 제한 없음 · 담근 동안 청결이 천천히 차요
   - 화원: 화분 5개(1~3 기본, 4번 500코인 · 5번 1,500코인) · 꽃씨 하루 3개 무료(오전 6시, 최대 9개 보관)
           심는 순간 등급이 정해지고, 8시간마다 물 · 물이 떨어지고 30분 뒤: 성장 멈춤 + 등급 1단계 하락(물 줄 때까지 1번)
   - 꽃 30종(6갈래 × 5등급) · 환수 1마리당 하루 1번 선물 · 선물하면 호감도 +1
   - 그림: jm/ 폴더 (없으면 색 상자·이모지로 대신 보여요 → 파일을 올리면 코드 수정 없이 바로 바뀌어요) */
const OGI=n=>'jm/'+n+'.png?'+IMG_V;
/* ----- 그림 대신 보이는 임시 모양 (jm/ · pr/ 공통) ----- */
function phSrc(emo,w,h){w=w||64;h=h||64;const s=Math.min(w,h);return 'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><rect x="2" y="2" width="'+(w-4)+'" height="'+(h-4)+'" rx="'+Math.round(s/8)+'" fill="#3b2a1c" fill-opacity=".55" stroke="#d8b46a" stroke-width="2" stroke-dasharray="6 4"/><text x="50%" y="54%" font-size="'+Math.round(s*.5)+'" text-anchor="middle" dominant-baseline="middle">'+(emo||'?')+'</text></svg>');}
document.addEventListener('error',ev=>{const t=ev.target;if(t&&t.tagName==='IMG'&&!t.dataset.ph&&/\/(jm|pr)\/|i\/ui\/nav_pr/.test(t.src||'')){t.dataset.ph='1';t.src=phSrc(t.dataset.emo||'❔',t.naturalWidth||+t.getAttribute('width')||64,+t.getAttribute('height')||64);}},true);
const ogImg=(n,emo,cls,extra)=>'<img class="px '+(cls||'')+'" src="'+OGI(n)+'" alt="" data-emo="'+(emo||'❔')+'" draggable="false"'+(extra||'')+'>';

/* ----- 건물 ----- */
Object.assign(BLD,{
 onsen4:{n:'선계온천',img:'onsen4',src:'jm/jm_onsen_1.png',fix:3,ps:1,un:4,bt:12*H,cost:{c:1000,ki:{water:150,fire:150}},og:'on',mul:2,bg:'jm_onsen_bg1',badge:'jm_onsen_badge_1',d:'노천 바위탕. 환수 1마리를 담가 두면 활동력이 2배(시간당 10)로 차요.',bub:o=>ogBubOn(o)},
 onsen6:{n:'선계 정자온천',img:'onsen6',src:'jm/jm_onsen_2.png',fix:3,ps:1,un:6,bt:36*H,cost:{c:2400,ki:{water:300,fire:300,yy:300}},og:'on',mul:2.5,bg:'jm_onsen_bg2',badge:'jm_onsen_badge_2',d:'정자가 있는 선계 탕. 4단계 온천과 따로 지어요. 활동력이 2.5배(시간당 12.5)로 차요.',bub:o=>ogBubOn(o)},
 garden:{n:'선계화원',img:'garden',src:'jm/jm_garden.png',fix:3,un:4,bt:12*H,cost:{c:800,ki:{wood:150,earth:150}},og:'gd',d:'꽃씨를 심어 꽃을 길러요. 다 핀 꽃을 환수에게 선물하면 보상이나 일시 효과를 받아요.',bub:o=>ogBubGd(o)}});
BLD.onsen4.modal=u=>ogOnModal(u);BLD.onsen6.modal=u=>ogOnModal(u);BLD.garden.modal=()=>ogGdModal();
BLD_ORDER.push('onsen4','onsen6','garden');
Object.assign(SPR,{"onsen4_1":[96,130,48,105,10,84],"onsen6_1":[96,130,48,105,10,84],"garden_1":[96,130,48,105,10,84]});
const ogBld=k=>acc&&acc.vil&&acc.vil.b.find(b=>b.k===k&&b.lv>=1&&!b.bt);
/* ----- 온천 ----- */
const OG_CL=4; /* 온천에 있는 동안 청결 시간당 +4 */
function ogOnOf(p){if(!p||!p.vb||!acc||!acc.vil)return null;const b=acc.vil.b.find(x=>x.u===p.vb);return b&&BLD[b.k]&&BLD[b.k].og==='on'&&b.lv>=1&&!b.bt?b:null;}
function ogOnMul(p){const b=ogOnOf(p);return b?BLD[b.k].mul:1;}
/* 활동력 기준점: 온천에 들어가고 나올 때, 꽃 효과가 바뀔 때 지금까지의 회복을 확정해요 */
function ogCk(p){if(!p||!p.restAt)return;const t=now(),a=p.enAt||p.restAt;if(ogOnOf(p))p.cl=Math.min(100,(p.cl||0)+OG_CL*Math.max(0,t-a)/H);p.en=restEn(p);p.enAt=t;}
function ogLeave(p){ogCk(p);}
function ogOnPet(b){return bPetsOf(b)[0]||null;}
function ogBubOn(o){if(o.bt||o.lv<1||VS.visiting)return '';const p=ogOnPet(o);if(!p)return '';return '<button class="vbub ogbub" data-ogon="'+o.u+'" style="top:-6px"><img class="px" src="'+img(p.no)+'" alt=""><b>♨ '+Math.floor(restEn(p))+'</b></button>';}
function ogOnCands(){return vilPets().map((p,i)=>[p,i]).filter(([p])=>!p.vb&&!(typeof isYs==='function'&&isYs(p.no)));}
function ogOnModal(u){const b=bOf(u);if(!b)return;const D=BLD[b.k],p=ogOnPet(b),L=document.getElementById('layer');
 let info='';if(p){const en=restEn(p),r=EN_REGEN*(D.mul+gearSum(p).regen/100+flOn(p,'en')/100),full=en>=maxEn(p)?0:(maxEn(p)-en)/r;
  info='<div class="ogpet"><div><b>'+esc(NAMES[p.no])+'</b> · '+stN(p)+'</div><div class="ogen"><i style="width:'+Math.min(100,en)+'%"></i><span>활동력 '+Math.floor(en)+' / '+maxEn(p)+'</span></div><small>시간당 +'+(Math.round(r*10)/10)+' ('+D.mul+'배'+(gearSum(p).regen?' + 보조무기 '+gearSum(p).regen+'%':'')+(flOn(p,'en')?' + 꽃 '+flOn(p,'en')+'%':'')+') · '+(full?'가득 차기까지 '+durK(full*H):'가득 찼어요')+' · 청결 '+Math.floor(p.cl||0)+'</small>'+ogFlTag(p)+'</div>';}
 const cands=ogOnCands();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal ogmod" role="dialog" aria-label="'+esc(D.n)+'">'+
  '<div class="ogtitle">'+ogImg('jm_onsen_title','♨','ogtitimg')+'<b class="serif">'+esc(D.n)+'</b></div>'+
  '<div class="ogstage">'+ogImg(D.bg,'♨️','ogbg')+'<div class="ogsteam s1"></div><div class="ogsteam s2"></div>'+
   '<div class="ogslot">'+ogImg('jm_onsen_slot','◯','ogslotimg')+(p?'<img class="px ogspet" src="'+img(p.no)+'" alt="'+esc(NAMES[p.no])+'">':'<span class="ogempty">비어 있어요</span>')+'</div>'+
   ogImg(D.badge,'💧','ogbadge')+'</div>'+
  '<div class="ogbody">'+(p?info+'<button class="btn" data-ogout="'+b.u+'">'+ogImg('jm_onsen_towel','🧺','ogic')+' 꺼내기</button>':
   '<p class="muted" style="color:#c9d8d5;margin:0">마을 환수 1마리를 담가 두면 활동력이 '+D.mul+'배로 차요. 꺼낼 때까지 시간 제한 없이 둘 수 있어요. 온천에 있는 동안 청결이 천천히 차고, 수련·심부름·주막·다른 건물에는 갈 수 없어요.</p>'+
   (cands.length?'<div class="ogpick">'+cands.map(([q,i])=>'<button class="bmp" data-ogin="'+b.u+':'+q.born+'"><img class="px" src="'+img(q.no)+'" alt=""><small>'+esc(NAMES[q.no])+'<br>활동력 '+Math.floor(restEn(q))+'</small></button>').join('')+'</div>':'<p class="muted">담글 수 있는 마을 환수가 없어요. (성장 슬롯의 환수는 먼저 마을로 보내 주세요)</p>'))+
  '</div><button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function ogIn(u,born){const b=bOf(u),p=vilPets().find(q=>q.born===born);if(!b||!p||p.vb||BLD[b.k].og!=='on')return;if(ogOnPet(b))return toast('온천에는 1마리만 들어갈 수 있어요.');
 ogCk(p);b.pets=[p.born];p.vb=b.u;p.enAt=now();SFX.play('mystic');toast(NAMES[p.no]+'이(가) '+BLD[b.k].n+'에 몸을 담갔어요. ♨');commit();ogOnModal(u);}
function ogOut(u){const b=bOf(u),p=b&&ogOnPet(b);if(!p)return;ogCk(p);b.pets=[];p.vb=null;const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];SFX.play('tap');toast(NAMES[p.no]+'을(를) 온천에서 꺼냈어요.');commit();ogOnModal(u);}

/* ----- 꽃 ----- */
/* 갈래: xp 경험치 · ki 기운 · coin 코인 (바로) / en 행동력 · tr 수련 경험치 · lf 생활 수치 감소 (지속) — 배열은 5등급→1등급 */
const OG_CAT=[
 {k:'xp',n:'경험치',v:[150,300,500,1000,3000],f:[['dandelion','민들레'],['azalea','진달래'],['camellia','동백'],['cloudplum','구름매화'],['bandoflower','천년 반도화']]},
 {k:'ki',n:'기운',v:[3,5,7,10,15],f:[['violet','제비꽃'],['hydrangea','수국'],['lotus','연꽃'],['bellcloud','은방울 운화'],['fivelotus','오색 선련']]},
 {k:'coin',n:'환수코인',v:[5,10,15,30,50],f:[['forsythia','개나리'],['sunflower','해바라기'],['bleedingheart','금낭화'],['goldosmanthus','황금 목서'],['fortuneflower','복록 금화초']]},
 {k:'en',n:'행동력 회복',v:[10,30,50,75,100],f:[['wildchrysanthemum','들국화'],['royalazalea','철쭉'],['peony','모란'],['nightqueen','월하미인'],['goldlotus','선계 금련']]},
 {k:'tr',n:'수련 경험치',v:[10,30,50,75,100],f:[['morningglory','나팔꽃'],['bellflowerbloom','도라지꽃'],['herbpeony','작약'],['blueorchid','청학란'],['dragonlily','용린 백합']]},
 {k:'lf',n:'생활 수치 감소',v:[30,45,60,80,100],f:[['mossrose','채송화'],['balsam','봉선화'],['daffodil','수선화'],['mistherb','안개 운초'],['moonosmanthus','월궁 계화']]}];
const OG_DUR=[3,5,7,9,12]; /* 지속 꽃 시간(5등급→1등급) */
const OG_GP=[50,30,14,5,1],OG_GT=[6,12,18,24,36]; /* 등급 확률 · 자라는 시간(시간) 5등급→1등급 */
const OG_EMO={xp:'🌼',ki:'🪷',coin:'🌻',en:'🌺',tr:'🌸',lf:'💮'};
const OG_FL={}; /* key → {c,g(1~5),n,k,v,dur} */
OG_CAT.forEach((C,c)=>C.f.forEach(([k,n],i)=>{const g=5-i;OG_FL[k]={c,g,n,k:C.k,v:C.v[i],dur:['en','tr','lf'].includes(C.k)?OG_DUR[i]:0};}));
const ogFlKey=(c,g)=>OG_CAT[c].f[5-g][0];
function ogFlDesc(k){const F=OG_FL[k];if(!F)return '';const s=F.k==='xp'?'경험치 +'+fmt(F.v):F.k==='ki'?'그 환수 속성 기운 +'+F.v:F.k==='coin'?'환수코인 +'+F.v:F.k==='lf'?'생활 수치 감소 −'+F.v+'% · '+F.dur+'시간':(F.k==='en'?'행동력 회복':'수련 경험치')+' +'+F.v+'% · '+F.dur+'시간';return F.g+'등급 · '+s+' · 호감도 +1';}
Object.keys(OG_FL).forEach(k=>{ITEMS['fl_'+k]={n:OG_FL[k].n,img:'jm/jm_fl_'+k+'.png',d:'선계화원 꽃 · '+ogFlDesc(k)+' (화원에서 환수에게 선물)',cat:'꽃'};});
if(!BAG_CATS.includes('꽃'))BAG_CATS.splice(BAG_CATS.indexOf('기타'),0,'꽃');
/* 꽃 효과 배지 (환수 카드) */
const OG_BADGE={en:'jm_flower_badge_en',tr:'jm_flower_badge_tr',lf:'jm_flower_badge_lf'};
function ogFlTag(p){const f=p&&p.fl;if(!f||now()>=f.e)return '';return '<i class="ogfl" title="'+esc((OG_FL[f.f]||{}).n||'꽃')+' · '+esc(OG_CAT.find(c=>c.k===f.k).n)+' '+(f.k==='lf'?'−':'+')+f.v+'%">'+ogImg(OG_BADGE[f.k],OG_EMO[f.k],'ogflic')+'<span>'+durK(f.e-now())+'</span></i>';}

/* ----- 화원 상태 ----- */
const OG_POT_P={4:500,5:1500},OG_SEED_DAY=3,OG_SEED_MAX=9,OG_WATER=8*H,OG_GRACE=30*MIN;
function ogSt(){if(!acc.og||typeof acc.og!=='object')acc.og={pots:[null,null,null,null,null],open:3,seeds:0,sd:'',gift:{}};const o=acc.og;o.pots=o.pots||[null,null,null,null,null];while(o.pots.length<5)o.pots.push(null);o.open=Math.max(3,Math.min(5,o.open||3));o.gift=o.gift||{};o.seeds=Math.max(0,Math.min(OG_SEED_MAX,o.seeds||0));return o;}
/* 꽃씨: 화원이 있으면 매일 오전 6시에 3개 (최대 9개까지 모아 둘 수 있어요) */
function ogDaily(){if(!acc||!ogBld('garden'))return false;const o=ogSt(),dk=dayKey(now());if(o.sd===dk)return false;o.sd=dk;o.seeds=Math.min(OG_SEED_MAX,o.seeds+OG_SEED_DAY);const g={};Object.keys(o.gift).forEach(k=>{if(o.gift[k]===dk)g[k]=dk;});o.gift=g;return true;}
const ogNeed=pt=>OG_GT[5-pt.g]*H;
function ogPotTick(pt,t){if(!pt||pt.done)return;const a=pt.lt||t,ge=pt.wu+OG_GRACE,end=Math.min(t,ge);
 if(end>a)pt.gr=Math.min(ogNeed(pt),(pt.gr||0)+(end-a));
 if(pt.gr>=ogNeed(pt)){pt.done=1;pt.lt=t;return;}
 if(t>ge&&!pt.pen){pt.pen=1;if(pt.g<5)pt.g++;if(pt.gr>=ogNeed(pt))pt.done=1;}
 pt.lt=t;}
function ogTick(){if(!acc||!acc.og)return false;const t=now();let ch=ogDaily();acc.og.pots.forEach(pt=>{if(pt&&!pt.done){const d0=pt.done,g0=pt.g;ogPotTick(pt,t);if(pt.done!==d0||pt.g!==g0)ch=true;}});return ch;}
function ogPotState(pt){if(!pt)return 'empty';if(pt.done)return 'done';if(now()>pt.wu)return 'dry';const f=(pt.gr||0)/ogNeed(pt);return f<1/3?'seed':f<2/3?'sprout':'bud';}
function ogRollG(){let r=rnd()*100;for(let i=0;i<5;i++){r-=OG_GP[i];if(r<0)return 5-i;}return 5;} /* OG_GP는 5등급부터 */
function ogPlant(i){ogTick();const o=ogSt();if(i>=o.open)return;if(o.pots[i])return;if(o.seeds<1)return toast('꽃씨가 없어요. 매일 오전 6시에 3개씩 받아요.');
 const t=now();o.seeds--;o.pots[i]={c:Math.floor(rnd()*6),g:ogRollG(),pl:t,lt:t,gr:0,wu:t+OG_WATER,pen:0};SFX.play('equip');toast((i+1)+'번 화분에 꽃씨를 심고 물을 줬어요! 다음 물은 8시간 뒤예요.');commit();ogGdModal();}
function ogWater(i){ogTick();const o=ogSt(),pt=o.pots[i];if(!pt||pt.done)return;const t=now();ogPotTick(pt,t);pt.wu=t+OG_WATER;pt.pen=0;pt.lt=t;SFX.play('tap');}
function ogWaterAll(){const o=ogSt();let n=0;o.pots.forEach((pt,i)=>{if(pt&&!pt.done&&i<o.open){ogWater(i);n++;}});if(!n)return toast('물을 줄 화분이 없어요.');toast('화분 '+n+'개에 물을 줬어요. 💧 다음 물은 8시간 뒤예요.');commit();ogGdModal();}
function ogHarvest(i){ogTick();const o=ogSt(),pt=o.pots[i];if(!pt||!pt.done)return;const k=ogFlKey(pt.c,pt.g);acc.inv['fl_'+k]=(acc.inv['fl_'+k]||0)+1;o.pots[i]=null;SFX.play('fanfare');commit();ogGdModal();ogHarvPop(k);}
function ogHarvPop(k){const L=document.getElementById('layer'),F=OG_FL[k];const d=document.createElement('div');d.className='overlay ogpop';d.dataset.close='1';
 d.innerHTML='<div class="oghp" role="dialog" aria-label="꽃 수확">'+ogImg('jm_harvest_panel','','ogpanel')+'<b class="serif oghpt">꽃 수확</b><div class="oghpin">'+ogImg('jm_bloom_fx','✨','ogbloom')+ogImg('jm_fl_'+k,OG_EMO[F.k],'oghfl')+'<b class="serif">'+esc(F.n)+'</b><small>'+esc(ogFlDesc(k))+'</small><button class="btn teal sm" data-close="1">좋아요</button></div></div>';L.appendChild(d);}
function ogUnlock(n){const o=ogSt(),pr=OG_POT_P[n];if(n!==o.open+1||!pr)return;if(acc.coins<pr)return toast('환수코인이 부족해요 ('+fmt(pr)+'환수코인).');
 confirmBox('화분 늘리기',fmt(pr)+'환수코인으로 '+n+'번 화분을 열까요?',()=>{const o2=ogSt();if(o2.open!==n-1||acc.coins<pr)return;acc.coins-=pr;o2.open=n;SFX.play('fanfare');toast(n+'번 화분이 열렸어요!');commit();ogGdModal();});}
function ogBubGd(o){if(o.bt||o.lv<1||VS.visiting||!acc.og)return '';ogTick();const P=acc.og.pots.slice(0,acc.og.open),dn=P.filter(pt=>pt&&pt.done).length,dry=P.filter(pt=>pt&&!pt.done&&now()>pt.wu).length;
 if(dn)return '<button class="vbub full" data-oggd="1" style="top:-6px">'+ogImg('jm_bloom_fx','🌸')+'<b>'+dn+'</b></button>';if(dry)return '<button class="vbub ogdry" data-oggd="1" style="top:-6px">'+ogImg('jm_water_drop','💧')+'<b>물</b></button>';return '';}
/* 화분 받침 자리 (jm_garden_bg 1280×720 기준 %, 받침 윗면 가운데) */
const OG_STAND=[[14.8,64.4],[32.5,58.9],[49.7,57.5],[67.2,58.9],[83.9,65.5]];
const OG_POTIMG={empty:'jm_pot_empty',seed:'jm_pot_seed',sprout:'jm_pot_sprout',bud:'jm_pot_bud',dry:'jm_pot_dry',done:'jm_pot_empty'};
function ogGdModal(){if(!ogBld('garden'))return;ogTick();const o=ogSt(),L=document.getElementById('layer'),t=now();
 const pots=o.pots.map((pt,i)=>{const [x,y]=OG_STAND[i];let inner,lab,act;
  if(i>=o.open){inner=ogImg('jm_pot_lock','🔒','ogpotimg');lab='<b>'+fmt(OG_POT_P[i+1])+'코인</b>';act=i===o.open?'data-ogunlock="'+(i+1)+'"':'disabled';}
  else{const s=ogPotState(pt);inner=ogImg(OG_POTIMG[s],s==='dry'?'🥀':'🪴','ogpotimg')+(s==='done'?ogImg('jm_fl_'+ogFlKey(pt.c,pt.g),'🌸','ogpotfl'):'')+(s==='dry'?ogImg('jm_water_drop','💧','ogdrop'):'');
   if(s==='empty'){lab='<b>심기</b>';act='data-ogplant="'+i+'"';}
   else if(s==='done'){lab='<b>수확!</b>';act='data-ogharv="'+i+'"';}
   else{const left=Math.max(0,ogNeed(pt)-(pt.gr||0)),wl=pt.wu-t;lab='<b>'+durK(left)+'</b><span class="ogwb"><i style="width:'+Math.max(0,Math.min(100,wl/OG_WATER*100))+'%"></i></span>'+(s==='dry'?'<em>물이 말랐어요!</em>':'');act='data-ogwater="'+i+'"';}}
  return '<button class="ogpot ogp'+i+'" style="left:'+x+'%;top:'+y+'%" '+act+' aria-label="'+(i+1)+'번 화분">'+inner+'<span class="ogpl">'+lab+'</span></button>';}).join('');
 const fl=Object.keys(OG_FL).filter(k=>(acc.inv['fl_'+k]||0)>0);
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal ogmod" role="dialog" aria-label="선계화원">'+
  '<div class="ogtitle">'+ogImg('jm_garden_title','🌸','ogtitimg')+'<b class="serif">선계화원</b></div>'+
  '<div class="ogstage gd">'+ogImg('jm_garden_bg','🌸','ogbg')+pots+'</div>'+
  '<div class="ogbar"><span class="ogseed">'+ogImg('jm_seed_32','🌱','ogic')+' 꽃씨 <b>'+o.seeds+'</b>/'+OG_SEED_MAX+'</span><button class="btn soft" data-ogwall="1">'+ogImg('jm_water_can','🪣','ogic')+' 모두 물 주기</button><button class="btn teal" data-oggift="1" '+(fl.length?'':'disabled')+'>'+ogImg('jm_gift','💐','ogic')+' 꽃 선물</button></div>'+
  '<p class="muted ogtip">꽃씨는 매일 오전 6시에 3개씩 받아요(최대 9개). 심는 순간 등급이 정해지고, 등급이 높을수록 오래 자라요(5등급 6시간 ~ 1등급 36시간). 8시간마다 물을 주세요 — 물이 떨어지고 30분이 지나면 자라지 않고 <b>등급이 1단계 내려가요</b>.</p>'+
  (fl.length?'<div class="ogbag">'+fl.map(k=>'<span class="ogchip" title="'+esc(ogFlDesc(k))+'">'+ogImg('jm_fl_'+k,OG_EMO[OG_FL[k].k])+'<b>'+esc(OG_FL[k].n)+'</b>×'+acc.inv['fl_'+k]+'</span>').join('')+'</div>':'')+
  '<details class="ogtbl"><summary>꽃 30종 보기</summary><table><tr><th>등급</th>'+OG_CAT.map(C=>'<th>'+C.n+'</th>').join('')+'</tr>'+[0,1,2,3,4].map(i=>'<tr><td>'+(5-i)+'등급<br><small>'+OG_GP[i]+'% · '+OG_GT[i]+'시간</small></td>'+OG_CAT.map(C=>'<td>'+esc(C.f[i][1])+'<br><small>'+(C.k==='xp'?'+'+fmt(C.v[i]):C.k==='ki'||C.k==='coin'?'+'+C.v[i]:(C.k==='lf'?'−':'+')+C.v[i]+'% '+OG_DUR[i]+'h')+'</small></td>').join('')+'</tr>').join('')+'</table></details>'+
  '<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
/* ----- 선물 ----- */
function ogPets(){return acc.slots.filter(Boolean).concat(vilPets());}
function ogGiftModal(){const o=ogSt(),L=document.getElementById('layer'),dk=dayKey(now()),fl=Object.keys(OG_FL).filter(k=>(acc.inv['fl_'+k]||0)>0).sort((a,b)=>OG_FL[a].g-OG_FL[b].g);
 if(!fl.length)return toast('선물할 꽃이 없어요.');if(!S.ogF||!fl.includes(S.ogF))S.ogF=fl[0];const F=OG_FL[S.ogF];
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal ogmod oggift" role="dialog" aria-label="꽃 선물">'+
  '<div class="ogtitle">'+ogImg('jm_garden_title','💐','ogtitimg')+'<b class="serif">꽃 선물</b></div>'+
  '<div class="oggrid"><div class="ogsel">'+ogImg('jm_fl_'+S.ogF,OG_EMO[F.k],'ogbig')+'<b class="serif">'+esc(F.n)+'</b><small>'+esc(ogFlDesc(S.ogF))+'</small><div class="ogfls">'+fl.map(k=>'<button class="ogfb'+(k===S.ogF?' on':'')+'" data-ogf="'+k+'" title="'+esc(OG_FL[k].n)+'">'+ogImg('jm_fl_'+k,OG_EMO[OG_FL[k].k])+'<i>'+acc.inv['fl_'+k]+'</i></button>').join('')+'</div></div>'+
  '<div class="ogplist">'+ogPets().map(p=>{const done=o.gift[p.born]===dk;return '<button class="bmp'+(done?' off':'')+'" data-oggive="'+p.born+'" '+(done?'disabled':'')+'><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'<br>'+(done?'오늘 받았어요':stN(p))+'</small>'+ogFlTag(p)+'</button>';}).join('')+'</div></div>'+
  '<p class="muted ogtip">환수 1마리당 하루 1번(오전 6시 초기화) · 어떤 꽃이든 호감도 +1 · 효과가 이어지는 꽃은 1개만 걸려요(새로 주면 덮어써요).</p><button class="btn ghost" data-oggd="1" style="width:100%">화원으로</button></div></div>';}
function ogGive(born,k0){const o=ogSt(),dk=dayKey(now()),k=k0||S.ogF,F=OG_FL[k],p=ogPets().find(q=>q.born===born);if(!p||!F||!(acc.inv['fl_'+k]>0))return;if(o.gift[born]===dk)return toast('오늘은 이미 꽃을 받았어요.');
 const go=()=>{tickAll();if(p.restAt)ogCk(p);acc.inv['fl_'+k]--;o.gift[born]=dk;addAff(p,1);let msg='';
  if(F.k==='xp'){const mx=p.lv>=maxLvP(p);addExp(p,F.v);msg=mx?'최대 레벨이라 경험치는 사라졌어요':'경험치 +'+fmt(F.v);}
  else if(F.k==='ki'){const e=String(ELOF[p.no]||'').split('|')[0],g=EL.includes(e)?e:(e==='yin'||e==='yang')?'yy':EL[Math.floor(rnd()*5)];acc.inv[KI[g]]=(acc.inv[KI[g]]||0)+F.v;msg=ITEMS[KI[g]].n+' +'+F.v;}
  else if(F.k==='coin'){acc.coins+=F.v;msg='환수코인 +'+F.v;}
  else{const t=now();p.fl={k:F.k,v:F.v,s:t,e:t+F.dur*H,f:k};msg=OG_CAT[F.c].n+' '+(F.k==='lf'?'−':'+')+F.v+'% · '+F.dur+'시간';}
  SFX.play('fanfare');toast(NAMES[p.no]+'에게 '+F.n+'을(를) 선물했어요! 호감도 +1 · '+msg);commit();if((acc.inv['fl_'+k]||0)<1)S.ogF=null;if(Object.keys(OG_FL).some(x=>acc.inv['fl_'+x]>0))ogGiftModal();else ogGdModal();};
 const cur=p.fl&&now()<p.fl.e&&['en','tr','lf'].includes(F.k);if(cur)return confirmBox('꽃 효과 덮어쓰기',NAMES[p.no]+'에게 이미 '+((OG_FL[p.fl.f]||{}).n||'꽃')+' 효과가 '+durK(p.fl.e-now())+' 남아 있어요. 새 꽃으로 덮어쓸까요?',go);go();}
function ogClick(ds){
 if(ds.ogon){bModal(ds.ogon);return true;}
 if(ds.ogin){const [u,b]=ds.ogin.split(':');ogIn(u,+b);return true;}
 if(ds.ogout){ogOut(ds.ogout);return true;}
 if(ds.oggd){ogGdModal();return true;}
 if(ds.ogplant!=null){ogPlant(+ds.ogplant);return true;}
 if(ds.ogwater!=null){ogWater(+ds.ogwater);toast((+ds.ogwater+1)+'번 화분에 물을 줬어요. 💧');commit();ogGdModal();return true;}
 if(ds.ogwall){ogWaterAll();return true;}
 if(ds.ogharv!=null){ogHarvest(+ds.ogharv);return true;}
 if(ds.ogunlock){ogUnlock(+ds.ogunlock);return true;}
 if(ds.oggift){ogGiftModal();return true;}
 if(ds.ogf){S.ogF=ds.ogf;ogGiftModal();return true;}
 if(ds.oggive){ogGive(+ds.oggive);return true;}
 return false;}
setInterval(()=>{if(!acc||MODE!=='player')return;if(ogTick()){save();if(view==='village')render();}},60000);
if(/[?&](test|mock)/.test(location.search))window.__OG={OG_FL,OG_CAT,ogSt,ogTick,ogPotTick,ogPotState,ogNeed,ogPlant,ogWater,ogHarvest,ogGive,ogIn,ogOut,ogCk,ogOnMul,restEn,enGain,flFrac,flOn,ogGdModal,ogOnModal,ogGiftModal,ogDaily,phSrc};
