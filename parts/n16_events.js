/* ================= 이벤트 ================= */
document.addEventListener('submit',async ev=>{const f=ev.target;ev.preventDefault();const fd=new FormData(f),k=f.dataset.form;if(busy)return;busy=true;try{
 if(k==='login'){const id=String(fd.get('id')).trim();if(!/^[A-Za-z0-9_-]{1,40}$/.test(id)){S.loginMsg='아이디 또는 비밀번호가 틀렸어요.';return render();}
  let uid;try{uid=await HS.signIn(id,String(fd.get('pw')));}catch(e){S.loginMsg='아이디 또는 비밀번호가 틀렸어요.';return render();}
  await loadAccount(uid);}
 if(k==='boot'){const id=String(fd.get('id')).trim(),pw=String(fd.get('pw')),nick=String(fd.get('nick')||'').trim();if(!/^[A-Za-z0-9_-]{3,20}$/.test(id))return toast('아이디는 영문·숫자 3~20자로 해 주세요.');
  let uid;try{uid=await HS.register(id,pw);}catch(e){return toast('만들지 못했어요: '+(e&&e.code||e));}
  await db.doc('accounts/'+uid).set(blankAcc(id,uid,'main',nick||id));await db.doc('config/bootstrap').set({by:id,t:Date.now()});S.needBoot=false;toast('메인 운영자를 만들었어요!');await loadAccount(uid);}
 if(!acc)return;
 if(k==='gift'){await giftSubmit(fd);return;}
 if(k==='egg'){const code=String(fd.get('code')).trim().toUpperCase();if(!/^EGG-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code))return toast('알 코드 형식이 아니에요.');const d=await db.doc('eggcodes/'+code).get();if(!d.exists)return toast('없는 알 코드예요.');const e=d.data();if(e.used)return toast('이미 사용한 알 코드예요.');if(e.target&&e.target!==acc.id)return toast('다른 사람 전용 알 코드예요.');
  try{await db.doc('eggcodes/'+code).set(Object.assign({},e,{used:true,by:acc.id,byUid:acc.uid,usedT:Date.now()}));}catch(er){return toast('알 코드를 쓰지 못했어요.');}
  giveEgg(e.kind==='yy'?146:0);SFX.play('egg');toast('알을 받았어요! 가방에 보관했어요. 가방에서 원하는 슬롯에 부화시켜 주세요.');await commit();}
 if(k==='coin'){const m=String(fd.get('code')).trim().match(/^(\d+)-(\d+)-(\d+)-(\d+)$/);if(!m)return toast('코드 형식이 아니에요. 예: 3-7-10-4821');const [id,n,c,chk]=m.slice(1).map(Number);if((id*37+n*53+c*71+1234)%9973!==chk)return toast('잘못된 코드예요.');if(acc.playerNo&&acc.playerNo!==id)return toast('본인 플레이어 번호의 코드가 아니에요.');if(n<=(acc.lastNonce||0))return toast('이미 사용한 코드예요.');acc.playerNo=id;acc.lastNonce=n;acc.coins+=c;const dk=dayKey(now()),bo=acc.coinDay!==dk?COIN_DAY_BONUS:0;if(bo){acc.coinDay=dk;acc.coins+=bo;}SFX.play('coins');toast('환수코인 '+c+'개가 들어왔어요!'+(bo?' (오늘 첫 교환 보너스 +'+bo+')':''));await commit();}
}finally{busy=false;}});
document.addEventListener('error',ev=>{const t=ev.target;if(t&&t.tagName==='IMG'&&!t.dataset.fb&&/\/(h|b)\//.test(t.src)){t.dataset.fb='1';t.src='i/q.png';}},true);
document.addEventListener('change',ev=>{if(ev.target&&ev.target.dataset&&ev.target.dataset.deco&&MODE==='player'&&acc){acc.deco=acc.deco||{};acc.deco[ev.target.dataset.deco]=ev.target.value;commit();setTimeout(decoMount,0);return;}if(ev.target&&ev.target.id==='bNo'&&MODE==='admin'){AS.bossNo=+ev.target.value;render();}});
document.addEventListener('click',async ev=>{const t=ev.target.closest('button,[data-close],input[type=checkbox],[data-vo],[data-vpet]');if(!t)return;const ds=t.dataset;if(t.tagName==='BUTTON'&&!ds.a2)SFX.play('tap');
 if(ds.close&&ev.target===t)return closeLayer();
 if(ds.view){view=ds.view.startsWith('g_')?navGo(ds.view.slice(2)):ds.view;if(view==='mail'||view==='code'){GF.last=0;if(view==='code')GF.hist=null;setTimeout(giftCheck,0);}if(ds.tm2)S.tmode=ds.tm2;S.forgeSel=[];if(ds.visl){VS.isl=ds.visl;GEO=null;}if(ds.bagtab2)S.bag=ds.bagtab2;if(ds.shop)S.shop=ds.shop;if(view!=='village')setTimeout(islBgm,0);if(VS.place&&view!=='village')placeCancel();if(view==='pvp')PV.loaded=false;if(view==='boss')BV.loaded=false;if(view==='tower')TV.loaded=false;return render();}
 if(ds.batk!=null){BV.atk=+ds.batk;return render();}
 if(ds.bossgo)return bossAttack();
 if(ds.bossclaim)return bossClaim();
 if(ds.bossretry)return bossRetry();
 if(ds.tmode){S.tmode=ds.tmode;return render();}
 if(ds.errand!=null)return sendErrand(+ds.errand);
 if(ds.errfill)return errRefill();
 if(ds.bagopen!=null)return bagOpen(t);
 if(ds.bagall)return bagAll();
 if(ds.errack!=null){const q=acc.slots[+ds.errack];if(q){errClaim(q);S.resShow=null;SFX.play('coins');toast('심부름 보상을 받았어요!');return commit();}}
 if(ds.showres){const [k,i]=ds.showres.split(':');S.resShow={k,i:+i};SFX.play('click');return render();}
 if(ds.hatch)return hatch(ds.hatch);
 if(ds.atk!=null){PV.atk=ds.atk==='rep'?'rep':+ds.atk;return render();}
 if(ds.refight)return fight(ds.refight,true);if(ds.fight)return fight(ds.fight);
 if(ds.replay)return replay(ds.replay);
 if(ds.pvprefresh){PV.list=null;SO.users=null;render();loadUsers();return loadArena();}
 if(ds.sel!=null){sel=+ds.sel;selSpot=null;S.forgeSel=[];const q=acc.slots[sel];if(q&&(q.errandResult||q.result))S.resShow={k:q.errandResult?'err':'tr',i:sel};return render();}
 if(ds.spot!=null){selSpot=+ds.spot;return render();}
 if(ds.a){const a=ds.a;if(a==='feed'&&!ds.v)return feedMenu();if(a==='kimenu')return kiMenu();if(a==='susm')return susMenu();if(A[a])return A[a](ds.v);}
 if(ds.ack!=null){const q=acc.slots[+ds.ack];if(q){q.result=null;S.resShow=null;return commit();}}
 if(ds.a2==='att')return attModal(false);
 if(ds.a2==='msave')return msaveModal();
 if(ds.a2==='sfx'||ds.a2==='bgm'){SFX.toggle(ds.a2);return render();}
 if(ds.mclaim)return claimMail(ds.mclaim);
 if(ds.a2==='logout')return logout();
 if(ds.buy){const k=ds.buy,n=+ds.n,it=ITEMS[k],ad=accDaily();if(!it||!(it.p>0))return toast('상점에서 살 수 없는 아이템이에요.');if(it.daily&&(ad[k]||0)+n>it.daily)return toast('오늘은 더 살 수 없어요 (하루 '+it.daily+'개).');const wk=accWeekly();if(it.weekly&&(wk[k]||0)+n>it.weekly)return toast('이번 주에는 더 살 수 없어요 (주 '+it.weekly+'개).');if(acc.coins<it.p*n)return toast('환수코인이 부족해요.');acc.coins-=it.p*n;acc.inv[k]=(acc.inv[k]||0)+n;if(it.daily)ad[k]=(ad[k]||0)+n;if(it.weekly)wk[k]=(wk[k]||0)+n;SFX.play('buy');toast(it.n+' ×'+n+' 구매!');return commit();}
 if(ds.xmin!=null)return xmEnter(+ds.xmin);
 if(ds.xmgo!=null)return xmFight(+ds.xmgo);
 if(ds.xmpick)return twPick(ds.xmpick,xmState().run);
 if(ds.xmret)return xmRetreat();
 if(ds.xmbuy)return xmBuyTicket();
 if(ds.xmshop)return xmBuy(ds.xmshop);
 if(ds.xmtab){XV.tab=ds.xmtab;if(ds.xmtab==='rank')XV.rank=null;return render();}
 if(ds.xmreload){XV.rank=null;render();return xmLoadRank();}
 if(ds.decoopen)return decoModal();
 if(ds.fpsel){const [p2,i2]=ds.fpsel.split(':');return fpToggle(p2,+i2);}
 if(ds.fpok)return fpConfirm(ds.fpok);
 if(ds.twclaw2ok){const t=twState();if(t.claw2)t.claw2.seen=1;return commit();}
 if(ds.twclawok){const t=twState();if(t.claw)t.claw.seen=1;return commit();}
 if(ds.twstart)return twStart();
 if(ds.twgo!=null)return twFight(+ds.twgo);
 if(ds.twpick)return twPick(ds.twpick);
 if(ds.twret)return twRetreat();
 if(ds.twticket)return twTicketUse();
 if(ds.twtab){TV.tab=ds.twtab;if(ds.twtab==='rank')loadTower();return render();}
 if(ds.twreload){TV.rank=null;render();return loadTower();}
 if(ds.gsr){S.gsr=ds.gsr;return render();}
 if(ds.garr){S.gArr=!S.gArr;if(!S.gArr)save();return render();}
 if(ds.greset)return confirmBox('자리 초기화','이 공간 환수들의 자리를 처음처럼 되돌릴까요?',()=>{closeLayer();gspReset(ds.greset);});
 if(ds.gsp){if(S.gArr)return;const [sr,k]=ds.gsp.split(':');return gspModal(sr,+k);}
 if(ds.gmv){const [sr,k,i]=ds.gmv.split(':');return gspMove(sr,+k,+i);}
 if(ds.gsend!=null)return gspSend(+ds.gsend);
 if(ds.buyslot||ds.slotadd){if(acc.slots.length>=MAX_SLOTS)return toast('슬롯은 최대 '+MAX_SLOTS+'칸이에요.');
  if(ds.slotadd&&(acc.inv.sec_slot||0)>0){acc.inv.sec_slot--;addSlot();slotFx();sel=acc.slots.length-1;return commit();}
  const pr=slotPrice();if(acc.coins<pr)return toast('환수코인이 부족해요. ('+(acc.slots.length+1)+'번째 슬롯 '+pr+'환수코인)');
  return confirmBox('슬롯 추가',(acc.slots.length+1)+'번째 환수 슬롯을 '+pr+'환수코인에 열까요?',()=>{if(acc.coins<pr||acc.slots.length>=MAX_SLOTS)return;acc.coins-=pr;addSlot();SFX.play('buy');slotFx();commit();});}
 if(ds.gacha)return gcGo();
 if(ds.trl)return trlAct(ds.trl);
 if(ds.trlpet!=null)return trlAct('pet',ds.trlpet);
 if(ds.sjfuse!=null)return sjFuseDo(ds.sjfuse);
 if(ds.sjguess)return sjGuessDo(ds.sjguess);
 if(ds.buyegg){const wk=accWeekly();if(wk.egg>=SHOPX.eggWeek)return toast('이번 주에는 더 살 수 없어요 (주 '+SHOPX.eggWeek+'개).');if(acc.coins<SHOPX.egg)return toast('환수코인이 부족해요.');
  acc.coins-=SHOPX.egg;wk.egg++;giveEgg(0);SFX.play('egg');toast('환수 알을 샀어요! 가방에 보관했어요.');return commit();}
 if(ds.shop){S.shop=ds.shop;return render();}
 if(ds.shopcat){S.shopCat=ds.shopcat;return render();}
 if(ds.bagcat){S.bagCat=ds.bagcat;return render();}
 if(ds.bagtab){S.bag=ds.bagtab;view='bag';return render();}
 if(ds.gft){S.gft=ds.gft;return render();}
 if(ds.buyvil){vilInit();const vc=vilCap();if(vc>=VIL_CAPMAX)return toast('마을 한도가 최대예요.');const pr=VIL_EXP[Math.round((vc-VIL_CAP0)/5)];if(acc.coins<pr)return toast('환수코인이 부족해요 ('+pr+'환수코인).');
  return confirmBox('마을 확장','마을 환수 한도를 '+vc+' → '+(vc+5)+'마리로 늘릴까요? ('+pr+'환수코인)',()=>{if(acc.coins<pr)return;acc.coins-=pr;acc.vil.cap=vc+5;SFX.play('fanfare');toast('마을이 넓어졌어요! '+acc.vil.cap+'마리까지 머물 수 있어요.');commit();});}
 if(view==='visit'&&(ds.vo||ds.vpet!=null))return;
if(ds.repmodal)return repModal();
if(ds.mgpet)return mgPetModal(ds.mgpet);
if(ds.setmg)return setMgPet(ds.k,ds.setmg);
if(ds.setrep)return setRep(ds.setrep);if(ds.pvpick)return pvPick(ds.pvpick);if(ds.pvsave)return pvSave();
if(ds.dtab){SO.tab=ds.dtab;return render();}
if(ds.visit)return visitOpen(ds.visit);
if(ds.visitisl){SO.visitIsl=ds.visitisl;render();setTimeout(vCenter,0);return;}
if(ds.heart)return sendHeart(ds.heart);
if(ds.gbopen)return gbOpen(ds.gbopen);
if(ds.gbsend)return gbSend(ds.gbsend);
if(ds.gbdel)return gbDel(ds.gbdel);
if(ds.vtitle)return titleModal();
if(ds.vshow)return showRepModal();
if(ds.setshow)return setShowRep(ds.setshow);
if(ds.tequip!=null)return titleEquip(ds.tequip);
if(ds.vgb)return gbOpen(acc.uid);
if(ds.useisl){const k=ds.useisl;if(!THEMES[k])return;vilInit();if((acc.vil.isls||[]).includes(k))return toast('이미 열린 섬이에요.');if(!take('isl_'+k))return;islOpen(k);SFX.play('fanfare');toast(THEMES[k].n+'이(가) 열렸어요!');return commit();}
if(ds.buyisl)return islBuy(ds.buyisl);
if(ds.buytp)return tpBuy(ds.buytp);
if(ds.usevil){vilInit();if(vilCap()>=VIL_CAPMAX)return toast('마을 한도가 최대예요.');if(!take('sec_vil'))return;acc.vil.cap=vilCap()+5;SFX.play('fanfare');toast('마을이 넓어졌어요! '+acc.vil.cap+'마리');return commit();}
 if(ds.buyskin){vilInit();const k=ds.buyskin,S2=SKINS[k];if(!S2||!skinSale(S2)||acc.vil.skins.includes(k))return;const C={c:S2.shop.c,ki:S2.shop.ki||{}},lk=costLack(C);if(lk.length)return toast(lk.join(', ')+'이(가) 부족해요.');return confirmBox('마을 스킨',S2.n+' 스킨을 '+costTxt(C)+'(으)로 살까요?',()=>{if(costLack(C).length)return;payCost(C);acc.vil.skins.push(k);acc.vil.skin=k;SFX.play('fanfare');toast(S2.n+' 스킨을 적용했어요! 전용 소품도 꾸미기에서 살 수 있어요.');commit();});}
 if(ds.useskin){vilInit();const k=ds.useskin;if(!acc.vil.skins.includes(k))return;acc.vil.skin=k;SFX.play('mystic');toast(SKINS[k].n+' 스킨을 적용했어요.');return commit();}
 if(ds.buydeco){vilInit();const d=DECO_SHOP_N().find(x=>x.k===ds.buydeco);if(!d)return;{const pi=d.k.startsWith('deco:')?PROPS[+d.k.slice(5)]:null;if(pi&&pi.el&&kdOwned(d.k)>=1)return toast(pi.n+'은(는) 하나만 가질 수 있어요.');}if(acc.coins<d.p)return toast('환수코인이 부족해요.');acc.coins-=d.p;acc.vil.store[d.k]=(acc.vil.store[d.k]||0)+1;SFX.play('buy');toast(d.n+'을(를) 마을 보관함에 넣었어요.');return commit();}
 if(ds.kix){const [a,b]=ds.kix.split(':');if(!KI[a]||!KI[b]||a==='yy'||b==='yy'||a===b)return;if((acc.inv[KI[a]]||0)<3)return toast(ITEMS[KI[a]].n+'이(가) 3개 필요해요.');acc.inv[KI[a]]-=3;acc.inv[KI[b]]=(acc.inv[KI[b]]||0)+1;SFX.play('buy');toast(ITEMS[KI[a]].n+' 3개 → '+ITEMS[KI[b]].n+' 1개');return commit();}
 if(ds.igs){const [k,v]=ds.igs.split(':');S.igSel=S.igSel||{};const have=acc.inv[k]||0;S.igSel[k]=v==='all'?Math.min(99,have):Math.max(0,Math.min(have,99,(S.igSel[k]||0)+(+v)));return render();}
 if(ds.igmake)return igMake();
 if(ds.copy){try{await navigator.clipboard.writeText(ds.copy);toast('복사했어요!');}catch(e){toast('복사하지 못했어요. 길게 눌러 직접 복사해 주세요.');}return;}
 if(rlClick(ds))return;
 if(jpClick(ds))return;
 if(typeof ogClick==='function'&&ogClick(ds))return;
 if(typeof jmClick==='function'&&jmClick(ds))return;
 if(typeof prClick==='function'&&prClick(ds))return;
 if(ds.dextab){S.dex=ds.dextab;return render();}
 if(ds.colclaim)return colClaim(ds.colclaim);
 if(ds.wishgo)return doWish();
 if(ds.wishnote)return doWish(true);
 if(['vzoom','vharvall','vharv','vact','visl','vbgm','vroam','vroamgo','vroamback','vo','vpet','vbuildmenu','vplace','vcancel','vdone','vstore','vskin','vskinset','vtake','vput','vdel','vnew','vbuildgo','vup','bcut','craft','cvs','cvt','cvgo','vassign','vas','vunassign','vtoslot','vtogsp','rcptab','tsel','tsend','tclaim','tcancel','tslot','altgo','tourgo'].some(k=>ds[k]!=null)){vilInit();return vClick(ds);}
 if(ds.gpick){const u=ds.gpick;if(S.synA){if(u===S.synA){S.synA=null;return render();}const a=gearOf(S.synA),b=gearOf(u);if(!synOk(a,b))return toast(b&&equippedBy(b.u)!=null?'장착 중인 장비는 합성할 수 없어요.':'같은 종류·같은 등급이고 최대 강화된 장비만 합성할 수 있어요.');S.forgeSel=[a.u,b.u];return synthModal();}return gearModal(u);}
 if(ds.synpick){const a=gearOf(ds.synpick);closeLayer();S.gm=null;if(!acc.gear.some(x=>synOk(a,x)))return toast('같이 합성할 수 있는 장비가 없어요. 같은 종류·같은 등급의 최대 강화 장비가 하나 더 필요해요.');S.synA=a.u;S.forgeSel=[];return render();}
 if(ds.syncancel){S.forgeSel=[];closeLayer();if(ds.syncancel==='all')S.synA=null;return render();}
 if(t.matches('[data-bless]')){S.bless=t.checked;if(S.gm)return gearModal(S.gm);return render();}
 if(t.matches('[data-protect]')){S.protect=t.checked;if(S.forgeSel.length===2)return synthModal();return render();}
 if(ds.aff){const g=gearOf(S.gm);if(!g)return;g.aff=ds.aff;commit();return gearModal(g.u);}
 if(ds.equip){const p=P(),g=gearOf(ds.equip);if(!p)return;const o=equippedBy(g.u);if(p.train||p.errand)return toast((p.train?'수련':'심부름')+' 중인 환수는 장비를 바꿀 수 없어요. 끝난 뒤 바꿔 주세요.');if(o!=null&&petAt(o)&&(petAt(o).train||petAt(o).errand))return toast('이 장비를 낀 환수가 '+(petAt(o).train?'수련':'심부름')+' 중이라 뺄 수 없어요.');if(o!=null)petAt(o).eq[g.t]=null;p.eq=Object.assign({w:null,a:null,s:null,n:null,b:null},p.eq);p.eq[g.t]=g.u;SFX.play('equip');toast('장착했어요.');closeLayer();S.gm=null;return commit();}
 if(ds.unequip){const g=gearOf(ds.unequip),o=equippedBy(g&&g.u);if(!g||o==null)return;const p=petAt(o);if(p.train||p.errand)return toast((p.train?'수련':'심부름')+' 중인 환수는 장비를 뺄 수 없어요. 끝난 뒤 바꿔 주세요.');p.eq[g.t]=null;SFX.play('clank');toast(NAMES[p.no]+'에게서 해제했어요.');closeLayer();S.gm=null;return commit();}
 if(ds.enh){const g=gearOf(ds.enh);if(g.p>=MAXP[g.g])return;if(acc.coins<ECOST[g.g])return toast('환수코인이 부족해요.');let r=RATE[g.p+1];if(S.bless){if(!take('sec_bless'))return;r+=.1;}acc.coins-=ECOST[g.g];
  const ok=rnd()<r,from=g.p;if(ok)g.p++;S.gm=null;S.forgeSel=[];save();const im=gearImg(g),nm=gearName(g);
  forgeAnim({kind:'enh',title:nm+' +'+from+' → +'+(from+1)+' 강화',imgs:[im],rate:Math.min(1,r),extra:S.bless?'강화축복비서 사용':'',out:ok?'success':'fail',head:ok?'+'+g.p+' 강화 성공!':'강화 실패…',sub:ok?nm+' +'+g.p:'단계는 +'+g.p+' 그대로예요.'});return;}
 if(ds.synth){const [a,b]=S.forgeSel.map(gearOf);const sy=SYN[a.g];if(acc.coins<SFEE[a.g])return toast('환수코인이 부족해요.');let prot=false;if(sy.x&&S.protect){if(!take('sec_protect'))return;prot=true;}acc.coins-=SFEE[a.g];const r=rnd();
  const imA=gearImg(a),imB=gearImg(b),nm=gearName(a),o={kind:'synth',title:nm+' 합성 → '+(a.g+1===DV_G&&DV[a.t]?DV[a.t].k+': '+DV[a.t].n:GN[a.g+1]),imgs:[imA,imB],rate:sy.s,extra:(sy.d?'하락 '+Math.round(sy.d*100)+'%':'')+(sy.x?' 파괴 '+Math.round(sy.x*100)+'%'+(prot?' (방지)':''):'')};
  if(r<sy.s){acc.gear=acc.gear.filter(x=>x.u!==a.u&&x.u!==b.u);const ng=a.t==='n'?ngFill({u:'n'+Date.now().toString(36),t:'n',g:a.g+1,p:0,o:a.o,r:rnd(),subs:(a.subs||[]).map(x=>({o:x.o,r:rnd()}))}):a.t==='b'?{u:uid36('b'),t:'b',g:a.g+1,p:0,k:a.k,r:rnd()}:{u:uid36('g'),t:a.t,g:a.g+1,p:0};acc.gear.push(ng);Object.assign(o,{out:'success',resImg:gearImg(ng),head:'합성 성공!',sub:gearName(ng)+' 획득!'+(ng.t==='n'&&(ng.subs||[]).length>(a.subs||[]).length?' 추가 옵션이 열렸어요!':'')});}
  else if(r<sy.s+sy.d){b.g--;b.p=0;if(b.t==='n')ngFill(b);Object.assign(o,{out:'down',resImg:gearImg(b),head:'합성 실패… 등급 하락',sub:'장비 하나가 '+GN[b.g]+'(으)로 내려갔어요.'});}
  else if(r<sy.s+sy.d+sy.x){if(prot)Object.assign(o,{out:'protect',head:'파괴 방지!',sub:'파괴될 뻔했지만 파괴방지비서가 막았어요.'});else{acc.gear=acc.gear.filter(x=>x.u!==b.u);Object.assign(o,{out:'destroy',head:'합성 실패… 파괴',sub:'장비 하나가 부서졌어요.'});}}
  else Object.assign(o,{out:'fail',head:'합성 실패…',sub:'환수코인만 사라지고 장비는 그대로예요.'});
  S.forgeSel=[];S.synA=null;S.gm=null;save();forgeAnim(o);return;}
 // 운영자
 if(MODE!=='admin'||!isAdmin())return;
 if(ds.xdtab){AS.dtab=ds.xdtab;return render();}
 if(ds.xtab){AS.tab=ds.xtab;if(ds.xtab==='eggs'&&!AS.eggs)AD.loadEggs();if(ds.xtab==='logs'&&!AS.logs)AD.loadLogs();return render();}
 if(ds.xpick){const a=(AS.list||[]).find(x=>x.uid===ds.xpick);AS.tgt=a?normT(a):null;AS.base=CL(AS.tgt);AS.slot=0;AS.tgtArena=undefined;render();if(a)db.doc('accounts/'+a.uid).get().then(s0=>{if(!s0.exists||!AS.tgt||AS.tgt.uid!==a.uid)return;const f=Object.assign({uid:a.uid},s0.data());const i=(AS.list||[]).findIndex(x=>x.uid===a.uid);if(i>=0)AS.list[i]=f;AS.tgt=normT(f);AS.base=CL(AS.tgt);render();}).catch(()=>{});return AD.loadArenaT();}
 if(ds.x&&ds.uid)AS.twUid=ds.uid;if(ds.x&&ds.lid)AS.libId=ds.lid;
 if(ds.x&&AD[ds.x]){if(MAIN_ONLY.has(ds.x)&&!isMain())return toast('메인 운영자만 할 수 있어요.');try{return await AD[ds.x](t);}catch(e){toast('실패했어요: '+(e&&e.message||e));}}
 if(ds.xslot!=null){AS.slot=+ds.xslot;return render();}
 if(ds.xgdel&&isMain()){const u=ds.xgdel;AS.tgt.slots.forEach(p=>{if(p)GT.forEach(k=>{if(p.eq&&p.eq[k]===u)p.eq[k]=null;});});AS.tgt.gear=AS.tgt.gear.filter(g=>g.u!==u);return saveTgt('장비 회수');}
 if(ds.xpmode){AS.pmode=ds.xpmode;AS.vpet=null;AS.gs=null;AS.gk=null;return render();}
 if(ds.xigre){const [aid,code]=ds.xigre.split('|');return igReissue(aid,code);}
 if(ds.xpsel){AS.psel=AS.psel||{};if(t.checked)AS.psel[ds.xpsel]=1;else delete AS.psel[ds.xpsel];return;}
 if(ds.xsupdel!=null){supRead();AS.sup.items.splice(+ds.xsupdel,1);return render();}
 if(ds.xgsp){const [sr,k]=ds.xgsp.split(':');AS.gs=sr;AS.gk=+k;return render();}
 if(ds.xgp&&isMain()){const t=AS.tgt,L=((t.gsp||{})[AS.gs])||[],p=L[AS.gk];if(!p)return toast('전용 공간 환수를 먼저 골라 주세요.');
  if(ds.xgp==='toslot'){const fi=t.slots.findIndex(x=>!x);if(fi<0)return toast('빈 성장 슬롯이 없어요.');L.splice(AS.gk,1);restOut(p,true);t.slots[fi]=p;t.notice[fi]=null;AS.gk=null;return saveTgt('전용 공간 → 성장 슬롯: '+NAMES[p.no]);}
  if(ds.xgp==='del')return confirmBox('삭제',NAMES[p.no]+'을(를) 전용 공간에서 지울까요?',async()=>{L.splice(AS.gk,1);AS.gk=null;await saveTgt('전용 공간 환수 삭제: '+NAMES[p.no]);});}
 if(ds.xvpet!=null){AS.vpet=+ds.xvpet;return render();}
 if(ds.xgbdel&&isMain()){try{await db.doc('guestbook/'+ds.xgbdel).delete();}catch(e2){}try{await db.doc('gblog/'+ds.xgbdel).delete();}catch(e2){}log('방명록 글 삭제 '+ds.xgbdel);return AD.gbLoad();}
 if(ds.xvp&&isMain()){const t=AS.tgt,k=ds.xvp;t.vil=t.vil||{b:[],o:[],pets:[]};t.vil.pets=t.vil.pets||[];const p=t.vil.pets[AS.vpet];
  if(k==='restore'){const no=+document.getElementById('xVRestore').value,lv=+document.getElementById('xVRLv').value||1,q=tPet(no);q.no=no;q.st=FORMS[no].st;q.lv=Math.max(1,Math.min(maxLvP(q),lv));q.restAt=Date.now();q.vx=24;q.vy=24;t.vil.pets.push(q);tDex(no);return saveTgt('마을 환수 복구: '+NAMES[no]);}
  if(!p)return toast('마을 환수를 먼저 골라 주세요.');
  const unb=()=>{if(p.vb){const b=t.vil.b.find(x=>x.u===p.vb);if(b){b.pets=(b.pets||[]).filter(x=>x!==p.born);}}p.vb=null;delete p.isl;};
  if(k==='free'){unb();return saveTgt('마을 환수 배치 해제: '+NAMES[p.no]);}
  if(k==='toslot'){const fi=t.slots.findIndex(x=>!x);if(fi<0)return toast('빈 성장 슬롯이 없어요.');unb();t.vil.pets.splice(AS.vpet,1);delete p.vx;delete p.vy;t.slots[fi]=p;t.notice[fi]=null;AS.vpet=null;return saveTgt('마을 환수 → 성장 슬롯 '+(fi+1)+': '+NAMES[p.no]);}
  if(k==='del')return confirmBox('삭제',NAMES[p.no]+'을(를) 마을에서 지울까요?',async()=>{unb();t.vil.pets.splice(AS.vpet,1);AS.vpet=null;await saveTgt('마을 환수 삭제: '+NAMES[p.no]);});}
 if(ds.xp&&isMain()&&(AS.pmode==='vil'||AS.pmode==='gsp')){const t=AS.tgt,p=aSelPet(),k=ds.xp,tn=Date.now()+(t.offset||0),gm=AS.pmode==='gsp';if(!p)return;if(k==='del'||k==='egg'||k==='yyegg')return toast(gm?'전용 공간 환수는 아래 [전용 공간에서 삭제]를 써 주세요.':'마을 환수는 아래 [마을에서 삭제]를 써 주세요.');if(k==='finish'&&p.train)p.train.end=tn;if(k==='wake')p.sleep=null;if(k==='cure')curePet(p);if(k==='unlock'){p.g=newGauge();p.gT=newGauge();}if(k==='daily')p.daily={d:'',pat:0,play:0,sleep:0};return saveTgt((gm?'전용 공간':'마을')+' 환수 '+k+': '+NAMES[p.no]);}
 if(ds.xp&&isMain()){const t=AS.tgt,i=AS.slot,p=t.slots[i],k=ds.xp,tn=Date.now()+(t.offset||0);
  if(k==='egg'||k==='yyegg'){const n0=k==='yyegg'?146:0;t.slots[i]=tPet(n0);t.notice[i]=null;tDex(n0);}
  else if(p){if(k==='finish'&&p.train)p.train.end=tn;if(k==='finish'&&p.errand)p.errand.end=tn;if(k==='wake')p.sleep=null;if(k==='cure'){curePet(p);}if(k==='unlock'){p.g=newGauge();p.gT=newGauge();}if(k==='daily'){p.daily={d:'',pat:0,play:0,sleep:0};t.daily=null;}if(k==='del')t.slots[i]=null;}
  return saveTgt({egg:'알 넣기',yyegg:'음양알 넣기',finish:'수련·심부름 즉시 완료',wake:'깨우기',cure:'병 치료',unlock:'오행 게이지 초기화',daily:'오늘 횟수 초기화',del:'환수 삭제'}[k]+' (슬롯 '+(i+1)+')');}
 if(ds.xegdel){await db.doc('eggcodes/'+ds.xegdel).delete();log('알 코드 취소 '+ds.xegdel);return AD.loadEggs();}
});
setInterval(()=>{if(MODE!=='player'||!acc||S.kicked||document.getElementById('layer').innerHTML)return;if((acc.att&&acc.att.last!==dayKey(now()))||(S.pass&&acc.passLast!==dayKey(now())&&passDay(S.pass))){const st=attCheck(),pg=passCheck();if(st||pg){save();render();attModal(!!st,pg);return;}}const ch=tickAll();const a=document.activeElement;const typing=a&&(a.tagName==='INPUT'||a.tagName==='SELECT');if(!typing&&!VDRAG&&!VS.place&&(view==='home'||view==='train'||view==='village')&&!document.querySelector('.errres')){const sc=document.getElementById('vview'),keep=sc?[sc.scrollLeft,sc.scrollTop]:null;render();const s2=document.getElementById('vview');if(s2&&keep){s2.scrollLeft=keep[0];s2.scrollTop=keep[1];}}if(ch)save();},2000);

