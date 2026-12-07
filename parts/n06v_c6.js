/* ================= 중심부 6단계 · 6단계 신규 건물 (v273) =================
   - 중심부 5→6: 환수코인 5,000 + 오행·음양 기운 각 800 · 7일 · 마을 확장(섬) 3단계 이상 · 6×6칸
   - 기존 건물은 최대 5단계 그대로. 6단계 건물은 업그레이드 없음(지으면 바로 완성)
   - 선계유람(파견) · 신수의 제단(신수의 눈물) · 조각상 5종(12단계 + 특성 일치 1마리) */
C_COIN[6]=5000;C_KI[6]=800;C_TIME[6]=168*H;B_SZ[5]=6;CRAFT_MAX_BY_C[6]=5;
const C6_ISL=3;
const KI6=(n,yy)=>{const r={};EL.forEach(e=>{r[e]=n;});if(yy)r.yy=n;return r;};
Object.assign(BLD,{
 tour:{n:'선계유람',img:'tour',fix:5,un:6,bt:24*H,cost:{c:1000,ki:KI6(150,1)},d:'마을 환수들을 선계 유람에 보내요. 합산 전투력이 높을수록 더 좋은 유람지로 가요.'},
 altar:{n:'신수의 제단',img:'altar',fix:4,un:6,bt:24*H,cost:{c:1500,ki:KI6(200,1)},d:'신수의 눈물을 만들어요. 조각상을 세울 때 필요해요.'},
 st_hwang:{n:'황룡 조각상',img:'st_hwangryong',src:'v/st_hwangryong.webp',fix:2,st:1,tr:'gong',un:6,bt:12*H,cost:{c:5000,ki:KI6(200),it:{sinsu_tear:10}},eff:'개인전·단체전 전투력 +5%'},
 st_girin:{n:'기린 조각상',img:'st_girin',src:'v/st_girin.webp',fix:2,st:1,tr:'jeong',un:6,bt:12*H,cost:{c:500,ki:KI6(60),it:{sinsu_tear:2}},eff:'마을 생산·제작 시간 -5% (배치 환수 상한과 별도)'},
 st_samjok:{n:'삼족오 조각상',img:'st_samjokoh',src:'v/st_samjokoh.webp',fix:2,st:1,tr:'do',un:6,bt:12*H,cost:{c:500,ki:KI6(60),it:{sinsu_tear:2}},eff:'수련·심부름 시간 -5%'},
 st_haetae:{n:'해태 조각상',img:'st_haetae',src:'v/st_haetae.webp',fix:2,st:1,tr:'seup',un:6,bt:12*H,cost:{c:500,ki:KI6(60),it:{sinsu_tear:2}},eff:'기운·환수코인 수확 때 10% 확률로 50% 더 (최소 1개)'},
 st_gumiho:{n:'구미호 조각상',img:'st_gumiho',src:'v/st_gumiho.webp',fix:2,st:1,tr:'yeong',un:6,bt:12*H,cost:{c:500,ki:KI6(60),it:{sinsu_tear:2}},eff:'선계유람 시간 16시간 → 14시간'}});
const BLD6=['tour','altar','st_hwang','st_girin','st_samjok','st_haetae','st_gumiho'];
BLD_ORDER.push(...BLD6);
Object.assign(SPR,{"center_6":[192,259,95.5,209,14,170],"tour_1":[160,216,79.5,175,47,140],"altar_1":[128,172,64,138,23,112],
 "st_hwangryong_1":[64,86,32,69,2,56],"st_girin_1":[64,86,32,69,2,56],"st_samjokoh_1":[64,86,32,69,2,56],"st_haetae_1":[64,86,32,69,2,56],"st_gumiho_1":[64,86,32,69,2,56]});
const bMax=b=>BLD[b.k].fix?1:b.k==='center'?6:5;
/* ----- 조각상 ----- */
/* 조각상에 배치된 환수: 대전(개인전·단체전)에 못 나가요 */
function stLock(p){if(!p||!p.vb||!acc||!acc.vil)return false;const b=acc.vil.b.find(x=>x.u===p.vb);return !!(b&&BLD[b.k]&&BLD[b.k].st);}
const stOk=(k,p)=>!!p&&(p.st||0)>=12&&TRAIT[p.no]===BLD[k].tr;
function statueOn(k){const b=acc&&acc.vil&&acc.vil.b&&acc.vil.b.find(x=>x.k===k);if(!b||b.lv<1||b.bt)return false;return stOk(k,bPetsOf(b)[0]);}
const girinCut=()=>statueOn('st_girin')?.05:0;
const samjokCut=()=>statueOn('st_samjok')?.05:0;
const pvMul=()=>statueOn('st_hwang')?1.05:1;
/* 대전(개인전·단체전) 전용 스냅샷: 황룡 조각상 +5% (다른 콘텐츠의 petSnap은 그대로) */
function pvSnap(p){const s=petSnap(p),m=pvMul();if(m===1)return s;const bs={};for(const k in s.bs)bs[k]=Math.round(s.bs[k]*m);return Object.assign({},s,{bs,cp:powerOf(bs)});}
/* 해태: 기운·환수코인 수확마다 10% 확률로 +50% (최소 1) · 환수코인 장터 상한과 별도 */
function haetaeBonus(k,n){if(!(n>0)||!(k==='coins'||String(k).startsWith('ki_'))||!statueOn('st_haetae'))return 0;return rnd()<.1?Math.max(1,Math.floor(n*.5)):0;}
/* ----- 신수의 제단 ----- */
const ALTAR={out:'sinsu_tear',ms:12*H,cost:{c:30,ki:KI6(20)}};
/* ----- 선계유람 ----- */
const TOUR={n0:3,slotP:{4:800,5:2000},dur:16*H,durG:14*H,cd:4*H,
 cut:[8500,13000,20000,29000,43000,65000],
 dest:['운해 계곡','천도 복숭아 과수원','옥류 폭포 호수','봉래산','월궁 계수나무 정원','옥황 천궁'],
 rw:[{c:[10,15],k:[10,15],pae:[['ig_dpp',4,8,1]],sec:[.1,'tal_time']},
  {c:[10,20],k:[15,20],pae:[['ig_dpp',6,12,70],['ig_dp',1,1,30]],sec:[.2,'sec_t60']},
  {c:[15,20],k:[20,30],pae:[['ig_dpp',8,16,50],['ig_dp',1,2,45],['ig_ep',1,1,5]],sec:[.3,'sec_t180']},
  {c:[15,25],k:[25,35],pae:[['ig_dp',2,4,70],['ig_ep',1,2,30]],sec:[.4,'sec_t180']},
  {c:[20,30],k:[30,40],pae:[['ig_dp',2,4,60],['ig_ep',1,3,40]],sec:[.5,'sec_t300']},
  {c:[20,30],k:[40,50],pae:[['ig_ep',2,3,98],['ig_gp',1,1,2]],sec:[.6,'sec_t480'],jack:[.05,100]}]};
function tourSt(){const v=acc.vil;if(!v.tour||typeof v.tour!=='object')v.tour={n:TOUR.n0,run:null,cd:0};v.tour.n=Math.max(TOUR.n0,Math.min(5,v.tour.n||TOUR.n0));return v.tour;}
function tourPets(){const t=acc&&acc.vil&&acc.vil.tour;return (t&&t.run&&t.run.pets)||[];}
const vilCount=()=>vilPets().length+tourPets().length;
const tourB=()=>acc.vil&&acc.vil.b.find(b=>b.k==='tour'&&b.lv>=1&&!b.bt);
function tourBand(c){let k=-1;TOUR.cut.forEach((x,i)=>{if(c>=x)k=i;});return k;}
function tourLinked(){const s=new Set();try{(acc.pvLine||[]).forEach(b=>s.add(b));if(acc.arenaRep!=null)s.add(acc.arenaRep);}catch(e){}try{tmTeam().b.forEach(b=>{if(b!=null)s.add(b);});}catch(e){}return s;}
function tourCan(p){return !!p&&!p.vb&&(p.st||1)>=2&&!tourLinked().has(p.born);}
const tourCp=L=>L.reduce((a,p)=>a+cp(p),0);
const r2=([a,b],R)=>a+Math.floor(R()*(b-a+1));
function tourRoll(band,R){R=R||rnd;const T=TOUR.rw[band],out={coins:r2(T.c,R),ki:{},it:{}};
 if(T.jack&&R()<T.jack[0])out.coins=T.jack[1];
 out.ki[EL[Math.floor(R()*EL.length)]]=r2(T.k,R);
 const tw=T.pae.reduce((a,x)=>a+x[3],0);let v=R()*tw,pk=T.pae[0];for(const x of T.pae){v-=x[3];if(v<0){pk=x;break;}}out.it[pk[0]]=r2([pk[1],pk[2]],R);
 if(R()<T.sec[0])out.it[T.sec[1]]=(out.it[T.sec[1]]||0)+1;const rl=typeof rlTourRoll==='function'?rlTourRoll(band,R):null;if(rl)out.rl=rl;return out;}
function tourRwTxt(r){const L=[];if(r.coins)L.push('환수코인 '+r.coins);Object.entries(r.ki||{}).forEach(([e,n])=>L.push(ITEMS[KI[e]].n+' '+n));Object.entries(r.it||{}).forEach(([k,n])=>L.push(outInfo(k).n+' ×'+n));return L.join(' · ');}
function tourBack(t){const pets=(t.run&&t.run.pets)||[];const k0=VS.isl;VS.isl='main';GEO=null;
 pets.forEach(p=>{delete p.isl;p.vb=null;acc.vil.pets.push(p);const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];});VS.isl=k0;GEO=null;t.run=null;t.cd=now()+TOUR.cd;}
function tourSend(){const t=tourSt();if(!tourB())return;if(t.run)return toast('이미 유람 중이에요.');if(now()<(t.cd||0))return toast('다음 유람까지 '+fmtDur(t.cd-now())+' 남았어요.');
 const sel=(S.tourSel||[]).slice(0,t.n),L=sel.map(b=>vilPets().find(p=>p.born===b)).filter(tourCan);if(!L.length)return toast('유람 보낼 환수를 골라 주세요.');
 const c=tourCp(L),band=tourBand(c);if(band<0)return toast('합산 전투력이 '+fmt(TOUR.cut[0])+' 이상이어야 떠날 수 있어요.');
 const dur=statueOn('st_gumiho')?TOUR.durG:TOUR.dur,rw=tourRoll(band);
 confirmBox(TOUR.dest[band]+'(으)로 유람','환수 '+L.length+'마리 · 합산 전투력 '+fmt(c)+'\n'+durMs(dur)+' 뒤에 돌아와요. 보상은 떠날 때 정해져요.\n중간에 돌아오게 하면 보상은 없어요. 돌아온 뒤 4시간 동안은 다시 보낼 수 없어요.\n유람 중인 환수는 마을·대전·수련 등 다른 곳에 쓸 수 없어요.',()=>{
  if(t.run)return;const L2=L.filter(p=>vilPets().includes(p)&&tourCan(p));if(L2.length!==L.length)return toast('고른 환수가 바뀌었어요. 다시 골라 주세요.');
  acc.vil.pets=vilPets().filter(p=>!L2.includes(p));L2.forEach(p=>{delete p.isl;});t.run={pets:L2,band,cp:c,s:now(),e:now()+dur,rw};S.tourSel=[];SFX.play('whoosh');toast(TOUR.dest[band]+'(으)로 유람을 떠났어요!');commit();tourModal();});}
function tourClaim(){const t=tourSt();if(!t.run||now()<t.run.e)return;const r=t.run.rw||{},band=t.run.band;
 if(r.coins)acc.coins+=r.coins;Object.entries(r.ki||{}).forEach(([e,n])=>{acc.inv[KI[e]]=(acc.inv[KI[e]]||0)+n;});Object.entries(r.it||{}).forEach(([k,n])=>outGive(k,n));if(r.rl&&RL[r.rl])r.rlg=rlGain(r.rl);
 tourBack(t);SFX.play('fanfare');commit();const L=document.getElementById('layer');
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal harvsum" role="dialog" aria-label="유람 보상"><img src="m/tour'+(band+1)+'.webp" alt="" style="width:100%;border-radius:10px;aspect-ratio:16/9;object-fit:cover"><b class="serif" style="font-size:22px;color:#ffd36e">'+TOUR.dest[band]+' 유람 완료!</b><div class="bagsum" style="margin:10px 0">'+tourChips(r)+'</div><button class="btn teal" data-close="1">확인</button></div></div>';}
function tourChips(r){const L=[];if(r.coins)L.push(['i/ui/icon_coin.png','환수코인',r.coins]);Object.entries(r.ki||{}).forEach(([e,n])=>L.push([ITEMS[KI[e]].img,ITEMS[KI[e]].n,n]));Object.entries(r.it||{}).forEach(([k,n])=>L.push([outInfo(k).img,outInfo(k).n,n]));if(r.rl&&RL[r.rl])L.push([rlImg(r.rl),'유물 '+RL[r.rl].n+(r.rlg&&r.rlg.dup?' (중복 → 가루 +'+r.rlg.dup+')':r.rlg&&r.rlg.nw?' NEW!':''),1]);
 return L.map(([im,n,c])=>'<span class="bsi"><img class="px" src="'+im+'" alt=""><span>'+esc(n)+'</span><b>×'+fmt(c)+'</b></span>').join('');}
function tourCancel(){const t=tourSt();if(!t.run)return;if(now()>=t.run.e)return tourClaim();confirmBox('유람 중단','지금 돌아오게 하면 보상은 받을 수 없어요. 돌아온 뒤 4시간 동안 다시 보낼 수 없어요. 돌아오게 할까요?',()=>{if(!t.run)return;tourBack(t);SFX.play('clank');toast('환수들이 마을로 돌아왔어요.');commit();tourModal();});}
function tourModal(){const b=tourB(),t=tourSt(),L=document.getElementById('layer');if(!b)return;
 let h='<div class="overlay" data-close="1"><div class="modal bmod tourmod" role="dialog" aria-label="선계유람"><div class="bmh"><img class="px" src="'+bSrc(b)+'" alt=""><div><b class="serif" style="font-size:22px;color:#ffd36e">선계유람</b> <span class="chip">완성</span><div class="muted" style="color:#c9d8d5">'+esc(BLD.tour.d)+'</div></div></div>';
 if(t.run){const r=t.run,done=now()>=r.e;h+='<div class="tourdest"><img src="m/tour'+(r.band+1)+'.webp" alt=""><b>'+(r.band+1)+'구간 · '+TOUR.dest[r.band]+'</b></div>'+(done?'':'<div class="bmpg"><small>돌아오기까지</small>'+pgBar(r.s,r.e,'big')+'</div>')+
  '<div class="tourpets">'+r.pets.map(p=>'<span><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'</small></span>').join('')+'</div><div class="muted" style="color:#c9d8d5">합산 전투력 '+fmt(r.cp||0)+'</div>'+
  (done?'<button class="btn teal" data-tclaim="1" style="width:100%">보상 받기</button>':'<button class="btn soft" data-tcancel="1" style="width:100%">중간에 돌아오게 하기 (보상 없음)</button>');}
 else{const cd=now()<(t.cd||0),sel=(S.tourSel||[]).filter(x=>vilPets().some(p=>p.born===x&&tourCan(p))).slice(0,t.n);S.tourSel=sel;const SL=sel.map(x=>vilPets().find(p=>p.born===x)),c=tourCp(SL),band=tourBand(c),nb=TOUR.cut.find(x=>x>c);
  h+='<div class="tourdest">'+(band>=0?'<img src="m/tour'+(band+1)+'.webp" alt=""><b>'+(band+1)+'구간 · '+TOUR.dest[band]+'</b>':'<div class="tourno">합산 전투력 '+fmt(TOUR.cut[0])+' 이상이면 떠날 수 있어요</div>')+'</div>';
  h+='<div class="tourbar"><span>합산 전투력 <b>'+fmt(c)+'</b></span><small>'+(nb?'다음 구간까지 '+fmt(nb-c):'최고 구간!')+' · '+durMs(statueOn('st_gumiho')?TOUR.durG:TOUR.dur)+'</small></div>';
  h+='<div class="tourslots">'+[0,1,2,3,4].map(i=>{if(i>=t.n){const pr=TOUR.slotP[i+1];return i===t.n?'<button class="tslot lock" data-tslot="'+(i+1)+'">＋<small>'+fmt(pr)+'코인</small></button>':'<span class="tslot lock off">🔒</span>';}const p=SL[i];return p?'<button class="tslot" data-tsel="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><small>'+fmt(cp(p))+'</small></button>':'<span class="tslot"></span>';}).join('')+'</div>';
  const all=vilPets().filter(p=>(p.st||1)>=2).sort((x,y)=>cp(y)-cp(x)),lk=tourLinked();
  h+='<div class="cvlbl">마을 환수 <small>(눌러서 넣고 빼기 · 일하는 환수·대전 출전 환수는 보낼 수 없어요)</small></div><div class="tourlist">'+(all.length?all.map(p=>{const on=sel.includes(p.born),why=p.vb?'일하는 중':lk.has(p.born)?'대전 출전':'';return '<button class="tpk'+(on?' on':'')+'" data-tsel="'+p.born+'" '+(why?'disabled':'')+'><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'</small><i>'+(why||fmt(cp(p)))+'</i></button>';}).join(''):'<p class="muted">마을에 환수가 없어요.</p>')+'</div>';
  h+='<button class="btn teal" data-tsend="1" style="width:100%" '+(cd||band<0?'disabled':'')+'>'+(cd?'다음 유람까지 '+fmtDur(t.cd-now()):'유람 보내기')+'</button>';
  h+='<details class="tourinfo"><summary>구간·보상 안내</summary><table>'+TOUR.cut.map((x,i)=>{const R=TOUR.rw[i];return '<tr><td>'+(i+1)+'구간</td><td>'+TOUR.dest[i]+'<small>'+fmt(x)+'↑</small></td><td>코인 '+R.c.join('~')+(R.jack?' (드물게 '+R.jack[1]+')':'')+' · 기운 '+R.k.join('~')+' · '+R.pae.map(q=>IG_N(q[0])).join('/')+' 중 1종 · 비서 '+Math.round(R.sec[0]*100)+'%'+(typeof rlOn==='function'&&rlOn()?' · 유물(영웅 이하) '+Math.round(RL_TOUR_P[i]*100)+'%':'')+'</td></tr>';}).join('')+'</table></details>';}
 L.innerHTML=h+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
const IG_N=k=>({ig_dpp:'동패조각',ig_dp:'동패',ig_ep:'은패',ig_gp:'금패'}[k]||outInfo(k).n);
/* ----- 6단계 건물 창 (제단·조각상) ----- */
function b6Modal(u){const b=bOf(u);if(!b)return;if(b.k==='tour'&&b.lv>=1&&!b.bt)return tourModal();if(BLD[b.k].modal&&b.lv>=1&&!b.bt)return BLD[b.k].modal(u);const D=BLD[b.k],L=document.getElementById('layer'),ps=bPetsOf(b);vilTick();
 let h='<div class="overlay" data-close="1"><div class="modal bmod" role="dialog" aria-label="'+esc(D.n)+'"><div class="bmh"><img class="px" src="'+bSrc(b)+'" alt=""><div><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(D.n)+'</b> <span class="chip">'+(b.lv>0?'완성':'건설 중')+'</span><div class="muted" style="color:#c9d8d5">'+(D.st?'배치 조건: <b>12단계 · '+TRAITN[D.tr]+'</b> 환수 1마리 · 효과: <b>'+esc(D.eff)+'</b>':esc(D.d||''))+'</div></div></div>';
 if(b.bt)h+='<div class="bmrow"><img src="i/ui/ui_build.png" alt="" width="28"> <b>건설 중 · 남은 '+fmtDur(b.bt.e-now())+'</b></div><div class="bmrow">'+Object.keys(TCUT).filter(k=>acc.inv[k]>0).map(k=>'<button class="btn sm" data-bcut="'+b.u+':'+k+'"><img class="px" src="'+ITEMS[k].img+'" alt="" style="width:22px;height:22px;vertical-align:-6px"> '+durTxt(TCUT[k])+' 단축 ('+acc.inv[k]+')</button>').join('')+'</div>';
 if(b.k==='altar'&&b.lv>0&&!b.bt){const I=outInfo(ALTAR.out);h+='<div class="bmsec"><b>제작</b> <small class="muted" style="color:#c9d8d5">한 번에 1개씩 · 12시간</small>';
  if(b.job)h+='<div class="bmrow"><img class="px" src="'+I.img+'" width="40" alt=""> <b>'+esc(I.n)+' ×1</b> '+(b.job.done?'<button class="btn sm" data-vharv="'+b.u+'">받기</button>':'· 남은 '+fmtDur(b.job.e-now()))+'</div>'+(b.job.done?'':pgBar(b.job.s,b.job.e,'big'));
  else{const l=costLack(ALTAR.cost);h+='<div class="rcp"><img class="px" src="'+I.img+'" alt=""><div><b>'+esc(I.n)+'</b><small>'+costTxt(ALTAR.cost)+' · 12시간 · 가진 개수 '+fmt(acc.inv[ALTAR.out]||0)+'</small></div><button class="btn sm teal" data-altgo="'+b.u+'" '+(l.length?'disabled':'')+'>만들기</button></div>';}
  h+='</div>';}
 if(D.st&&b.lv>0&&!b.bt){const p=ps[0],on=stOk(b.k,p);h+='<div class="bmsec"><b>조각상 환수</b> <small class="muted" style="color:#c9d8d5">'+(on?'효과가 켜져 있어요':'12단계 '+TRAITN[D.tr]+' 환수를 배치하면 효과가 켜져요')+' · 배치한 환수는 다른 곳에 쓸 수 없어요</small><div class="bmpets">'+(p?'<button class="bmp" data-vunassign="'+p.born+'"><img class="px" src="'+img(p.no)+'" alt=""><small>'+esc(NAMES[p.no])+'<br>'+stN(p)+' · '+TRAITN[TRAIT[p.no]]+'</small><span>빼기</span></button>':'<button class="bmp add" data-vassign="'+b.u+'">＋<small>환수 배치</small></button>')+'</div></div>';}
 if(!b.bt&&b.lv>0)h+='<p class="muted" style="color:#ffd36e">업그레이드가 없는 건물이에요 · 이미 완성!</p>';
 L.innerHTML=h+'<button class="btn ghost" data-close="1" style="width:100%">닫기</button></div></div>';}
function v6Click(ds){
 if(ds.tsel!=null){const id=+ds.tsel,t=tourSt();let s=(S.tourSel||[]).slice();if(s.includes(id))s=s.filter(x=>x!==id);else{if(s.length>=t.n)return toast('유람 칸이 가득 찼어요 ('+t.n+'칸).'),true;s.push(id);}S.tourSel=s;SFX.play('tap');tourModal();return true;}
 if(ds.tsend){tourSend();return true;}
 if(ds.tclaim){tourClaim();return true;}
 if(ds.tcancel){tourCancel();return true;}
 if(ds.tourgo){tourModal();return true;}
 if(ds.tslot){const n=+ds.tslot,t=tourSt(),pr=TOUR.slotP[n];if(n!==t.n+1||!pr)return true;if(acc.coins<pr){toast('환수코인이 부족해요 ('+fmt(pr)+'환수코인).');return true;}
  confirmBox('유람 칸 늘리기',fmt(pr)+'환수코인으로 유람 칸을 '+n+'칸으로 늘릴까요?',()=>{const t2=tourSt();if(t2.n!==n-1||acc.coins<pr)return;acc.coins-=pr;t2.n=n;SFX.play('fanfare');toast('유람 칸이 '+n+'칸이 됐어요!');commit();tourModal();});return true;}
 if(ds.altgo){const b=bOf(ds.altgo);if(!b||b.k!=='altar'||b.job||b.bt||b.lv<1)return true;if(costLack(ALTAR.cost).length){toast('재료가 부족해요.');return true;}payCost(ALTAR.cost);b.job={r:'tear',o:ALTAR.out,n:1,s:now(),e:now()+ALTAR.ms};SFX.play('build');toast('신수의 눈물을 만들기 시작했어요!');commit();b6Modal(b.u);return true;}
 return false;}
if(/[?&](test|mock)/.test(location.search))window.__V6={vValid:o=>vValid(o),islBounds:()=>islBounds(),fpOf:o=>fpOf(o),get TRAIT(){return TRAIT;},BLD,bUpgrade,buildMenu,assignModal,petSnap,cp,TCUT,TOUR,tourRoll,tourBand,tourSt,tourPets,tourSend,tourClaim,tourCancel,tourModal,statueOn,pvSnap,girinCut,samjokCut,haetaeBonus,b6Modal,bMax,ALTAR,vilCount,tourCan};
/* 업그레이드로 넓어질 때: 돌아다니는 환수는 막지 않고 옆으로 비켜 줘요 */
function vValidB(o){const f=fpOf(o),[lo,hi]=islBounds();if(f.x<lo||f.y<lo||f.x+f.w>hi||f.y+f.h>hi)return false;return !vOcc(o.u).some(q=>overlap(q,f));}
function petsOff(b){const k0=VS.isl;VS.isl='main';GEO=null;const f=fpOf(b);vilPets().forEach(p=>{if(p.vb||p.isl)return;const z=petSz(p);if(overlap({x:p.vx,y:p.vy,w:z,h:z},f)){const c=vilFreeCell(z);p.vx=c[0];p.vy=c[1];}});VS.isl=k0;GEO=null;}
