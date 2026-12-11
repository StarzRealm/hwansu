/* ----- 세시 풍속 행사 13가지 -----
   - 행사 날 앞뒤 3일(7일) 동안 열려요 · 겹치면 날짜가 가까운 행사
   - 관청 「세시 행사」 칸에서 단계를 보고, 섬에서 할 일을 해요 · 보상은 꾸밈용만 · 해마다 한 번
   - 단계 종류: cnt(할 일 횟수) · have(가방에 모으기) · find(떨어진 물건 찾기) · craft(관청에서 만들기) · npc(관청에서 받기/하기)
     · gift(주민·NPC에게 건네기, 3일 안에 n명) · give3(주민 3명에게 하나씩) · obj(섬의 행사 물건 앞에서 Space) · visit(그 자리·시간에 머물기) · wait(실제 날짜 기다리기) */
const IS_SSDATE={seol:['2026-02-17','2027-02-07','2028-01-27','2029-02-13','2030-02-03','2031-01-23'],boreum:['2026-03-03','2027-02-21','2028-02-10','2029-02-27','2030-02-17','2031-02-06'],junghwa:['2026-03-19','2027-03-08','2028-02-25','2029-03-15','2030-03-04','2031-02-22'],
 samjit:['2026-04-19','2027-04-09','2028-03-28','2029-04-16','2030-04-05','2031-03-25'],chopail:['2026-05-24','2027-05-13','2028-05-02','2029-05-20','2030-05-09','2031-05-28'],dano:['2026-06-19','2027-06-09','2028-05-28','2029-06-16','2030-06-05','2031-06-24'],
 yudu:['2026-07-28','2027-07-18','2028-08-05','2029-07-26','2030-07-15','2031-08-02'],chilseok:['2026-08-19','2027-08-08','2028-08-26','2029-08-16','2030-08-05','2031-08-24'],chuseok:['2026-09-25','2027-09-15','2028-10-03','2029-09-22','2030-09-12','2031-10-01'],
 jungyang:['2026-10-19','2027-10-08','2028-10-26','2029-10-16','2030-10-05','2031-10-24'],kimjang:['2026-11-09','2027-10-29','2028-11-16','2029-11-06','2030-10-27','2031-11-15'],dongji:['2026-12-22','2027-12-22','2028-12-21','2029-12-21','2030-12-22','2031-12-22'],
 geumeum:['2027-02-06','2028-01-26','2029-02-12','2030-02-02','2031-01-22','2032-02-10']};
const IS_SS={
 seol:{n:'설날',sp:{},st:[{t:'gift',n:5,win:3,lab:'떡국이나 세뱃돈을 주민·NPC 5명에게 돌리기 (3일 안에) · 떡국은 오늘의 할 일을 끝낼 때마다 1그릇'}],rw:{rand:'kite'}},
 boreum:{n:'정월대보름',sp:{},st:[{t:'visit',spot:'hill',h:[20,24],hold:5,moon:1,lab:'밤 8시~12시에 섬 북쪽 끝 언덕에서 보름달 보기'}],rw:{rand:'pw'}},
 junghwa:{n:'중화절',sp:{},st:[{t:'cnt',keys:['weed','rock'],n:20,lab:'섬 대청소: 잡초 뽑기·바위 치기 20번'},{t:'find',it:['ss_yeon','ss_neol','ss_jegi'],lab:'주민들이 잃어버린 연·널·제기 찾기 (섬 어딘가에 떨어져 있어요)'},{t:'give3',it:['ss_yeon','ss_neol','ss_jegi'],lab:'주민 3명에게 하나씩 돌려주기 (말 걸어서)'}],rw:{cos:'ssaribi'}},
 samjit:{n:'삼짇날',sp:{ss_jindallae:4},st:[{t:'npc',btn:'나비채 받기',give:{ss_nabichae:1},lab:'관청에서 나비채 받기'},{t:'obj',obj:'nabi',n:10,lab:'섬을 날아다니는 나비 10마리 잡기 (나비 앞에서 Space)'},{t:'have',it:{ss_jindallae:3},lab:'진달래꽃 3송이 줍기'},{t:'craft',need:{ss_jindallae:3},out:{ss_hwajeon:1},btn:'화전 부치기',lab:'관청에서 진달래 화전 부치기'}],rw:{cos:'pipe_willow'}},
 chopail:{n:'초파일',sp:{},st:[{t:'obj',obj:'post',n:4,lab:'관청 근처 연등 걸이 4곳에 연등 달기 (걸이 앞에서 Space)'}],rw:{rand:'lt'}},
 dano:{n:'단오',sp:{},st:[{t:'obj',obj:'changpo',n:5,gain:{ss_changpo:1,ss_changpo_root:1},lab:'강가에 핀 창포 5포기 캐기 (Space)'},{t:'craft',need:{ss_changpo:3},out:{ss_changpomul:1},btn:'창포물 만들기',lab:'관청에서 창포물 만들기'},{t:'npc',need:{ss_changpomul:1},btn:'머리 감기',fx:'shine',lab:'창포물로 머리 감기 (오늘 하루 머리가 반짝여요)'},{t:'craft',need:{ss_changpo_root:5},out:{},btn:'비녀 만들기',lab:'창포뿌리 5개로 비녀 만들기'}],rw:{cos:'binyeo',fur:['geune']}},
 yudu:{n:'유두',sp:{ss_rice:2,ss_millet:2,c_bean:2,c_barley:2},st:[{t:'have',it:{ss_rice:1,ss_millet:1,c_bean:1,c_barley:1},lab:'곡식 4가지(벼·조·콩·보리) 줍기'},{t:'visit',spot:'river',hold:3,lab:'강물에 몸 씻기 (강가에 잠시 서 있기)'},{t:'craft',need:{ss_rice:1,ss_millet:1,c_bean:1,c_barley:1},out:{ss_yudumyeon:1},btn:'유두면 만들기',lab:'관청에서 유두면 만들기'},{t:'npc',need:{ss_yudumyeon:1},btn:'고사 지내기',lab:'관청에서 유두면으로 고사 지내기'}],rw:{fur:['ss_gosa']}},
 chilseok:{n:'칠석',sp:{ss_hobak:2},st:[{t:'have',it:{f_carp:1,ss_hobak:1},lab:'잉어 1마리 낚고 애호박 줍기'},{t:'craft',need:{f_carp:1,ss_hobak:1},out:{ss_carp_grill:1,ss_hobakjeon:1},btn:'잉어구이·호박부침 만들기',lab:'관청에서 잉어구이·호박부침 만들기'},{t:'visit',spot:'pier',h:[19,24],hold:4,fx:'magpie',need:{ss_carp_grill:1,ss_hobakjeon:1},lab:'밤 7시~12시에 부두에서 오작교 보기 (음식을 가지고)'}],rw:{cos:'wing'}},
 chuseok:{n:'추석',sp:{ss_hobak:2},st:[{t:'cnt',keys:['weed'],n:15,lab:'벌초: 잡초 15번 뽑기'},{t:'npc',btn:'송편 재료 받기',give:{ss_ricepowder:3,ss_sesame:1,ss_chestnut:1},lab:'관청에서 송편 재료 받기'},{t:'craft',need:{ss_ricepowder:3,ss_sesame:1,ss_chestnut:1,ss_hobak:1},out:{ss_sp_bam:1,ss_sp_kkae:1,ss_sp_hobak:1},btn:'송편 빚기',lab:'송편 3가지 빚기 (애호박은 섬에서 줍기)'},{t:'give3',it:['ss_sp_bam','ss_sp_kkae','ss_sp_hobak'],lab:'주민 3명에게 송편 나눠 주기'}],rw:{fur:['ss_olgesimni','ss_songpyeon']}},
 jungyang:{n:'중양절',sp:{},st:[{t:'obj',obj:'gukhwa',n:3,gain:{ss_gukhwa:1},lab:'섬에 핀 국화 3송이 꺾기 (Space)'},{t:'craft',need:{ss_gukhwa:3},out:{ss_gukhwaju:1},btn:'국화주 담그기',lab:'관청에서 국화주 담그기'},{t:'obj',obj:'yaksu',n:1,gain:{ss_yaksu:1},lab:'섬 북쪽 꼭대기 약수터에서 약수 마시기 (Space)'}],rw:{cos:'gourd'}},
 kimjang:{n:'김장철',sp:{c_cabbage:2,c_radish:2,c_pepper:1},st:[{t:'have',it:{c_cabbage:2,c_radish:2,c_pepper:1},lab:'배추 2·무 2·고추 1 모으기 (섬에서 줍거나 밭에서)'},{t:'craft',need:{c_pepper:1},out:{ss_gochu:1},btn:'고춧가루 빻기',lab:'관청에서 고추를 빻아 고춧가루 만들기'},{t:'craft',need:{c_cabbage:2,c_radish:2,ss_gochu:1},out:{},btn:'김치 담그기',wait:1,lab:'김장독에 김치 담그기'},{t:'wait',days:2,btn:'김치 꺼내기',out:{ss_kimchi:1},lab:'이틀 동안 숙성 (실제 날짜) 뒤 꺼내기'}],rw:{fur:['ss_kimjang']}},
 dongji:{n:'동지',sp:{ss_pat:4},st:[{t:'have',it:{ss_pat:4},lab:'섬에 떨어진 팥 4줌 줍기'},{t:'craft',need:{ss_pat:4},out:{ss_patjuk:1},btn:'팥죽 쑤기',lab:'관청에서 팥죽 쑤기'},{t:'obj',obj:'dokkaebi',n:5,h:[19,24],need:{ss_patjuk:1},lab:'밤 7시~12시에 집 둘레 도깨비불 5개에 팥죽 뿌리기 (Space)'}],rw:{cos:'cheongsa'}},
 geumeum:{n:'섣달그믐',sp:{},st:[{t:'npc',btn:'새해 선물 받기',give:{ss_gotgam:1,ss_yeot:1,ss_chaengnyeok:1},lab:'관청에서 새해 선물 꾸러미 받기'},{t:'give3',it:['ss_gotgam','ss_yeot','ss_chaengnyeok'],lab:'주민 3명에게 선물 하나씩 전하기'},{t:'visit',spot:'any',h:[23,26],hold:10,lab:'밤 11시가 넘도록 섬에서 잠들지 않기 (수세)'}],rw:{fur:['ss_bokjori']}}};
/* ---- 날짜 ---- */
const isDayN=s=>Math.round(Date.parse(s+'T00:00:00Z')/864e5);
function isSsNow(){const q=TEST&&/[?&]isleSs=(\w+)/.exec(location.search),t=isDayN(isDay());if(q&&IS_SS[q[1]])return{k:q[1],id:q[1]+'@test',dd:0};let b=null;
 for(const k in IS_SSDATE)for(const s of IS_SSDATE[k]){const dd=t-isDayN(s);if(Math.abs(dd)<=3&&(!b||Math.abs(dd)<Math.abs(b.dd)))b={k,id:k+'@'+s,dd,date:s};}return b;}
function isSsNext(){const t=isDayN(isDay());let b=null;for(const k in IS_SSDATE)for(const s of IS_SSDATE[k]){const dd=isDayN(s)-3-t;if(dd>0&&(!b||dd<b.dd))b={k,dd,date:s};}return b;}
/* ---- 상태: d.ev = {id, s 단계, c 횟수, gv 건넨 기록, od 끝낸 물건, w 기다리기 시작 날} ---- */
function isSsCur(){const d=ISLE.doc,a=isSsNow();if(!a)return null;if(!d.ev||d.ev.id!==a.id)d.ev={id:a.id,s:0,c:{},gv:[],od:[]};const E=IS_SS[a.k];return{a,E,ev:d.ev,st:E.st[d.ev.s],done:(d.evDone||[]).includes(a.id)};}
function isSsDayRoll(doc){const a=isSsNow();if(!a)return;if(!(doc.evDone||[]).includes(a.id)&&(!doc.ev||doc.ev.id!==a.id||doc.evNews!==isDay())){doc.evNews=isDay();if(typeof isNews==='function')isNews('세시 행사 「'+IS_SS[a.k].n+'」 기간이에요! 관청 「세시 행사」에서 할 일을 확인해 보세요.');}}
const isInH=h=>{if(!h)return true;const x=isHour();return h[1]>24?(x>=h[0]||x<h[1]-24):(x>=h[0]&&x<h[1]);};
function isSsCheck(){const C=isSsCur();if(!C||C.done)return;let {ev,E}=C,moved=false;
 for(;;){const s=E.st[ev.s];if(!s)break;let ok=false;
  if(s.t==='cnt')ok=(ev.c.cnt||0)>=s.n;else if(s.t==='have')ok=isHas(s.it);else if(s.t==='find')ok=s.it.every(k=>((ISLE.doc.pk||{})[k]||0)>0||(ev.gv||[]).some(g=>g.startsWith(k+'>')));
  else if(s.t==='gift'){const t=isDayN(isDay());ok=(ev.gv||[]).filter(g=>t-isDayN(g.split('@')[1])<s.win).length>=isSsGiftN(s);}else if(s.t==='give3')ok=(ev.gv||[]).filter(g=>s.it.some(k=>g.startsWith(k+'>'))).length>=3;
  else if(s.t==='obj')ok=(ev.od||[]).length>=s.n;
  if(!ok)break;ev.s++;ev.c={};ev.od=[];if(s.t!=='find')ev.gv=[];moved=true;}
 ISLE.dirty=1;if(ev.s>=E.st.length)isSsReward(C);else if(moved){isleToast('「'+E.n+'」 다음 단계: '+E.st[ev.s].lab);isSsObjs();}}
function isSsReward(C){const d=ISLE.doc,R=C.E.rw;d.evDone=(d.evDone||[]).concat([C.a.id]);const got=[];
 if(R.rand){let k;if(R.rand==='lt'){const L=IS_COS.filter(c=>c.grp==='lt');k=L[Math.floor(Math.random()*L.length)].k;}else k=isCosRand(R.rand);isCosGive(k);got.push(isCos(k).n);}
 if(R.cos){isCosGive(R.cos);got.push(isCos(R.cos).n);}(R.fur||[]).forEach(k=>{isBag('u_'+k,1);const u=IS_FUR.find(x=>x.k===k);got.push(u?u.n:k);});
 isSfx('jingle_rare',.55);isleSave(true);setTimeout(()=>isPanel('「'+C.E.n+'」 완료!',isNpcLine('is_npc_sansin_face','산신령','허허, 「'+C.E.n+'」을(를) 잘 지냈구먼. 이건 내 작은 선물일세.')+'<p><b>받은 것:</b> '+got.map(esc).join(', ')+'</p><p class="muted">치장은 옷장에서, 가구는 가방에서 꺼내 놓을 수 있어요.</p>'),400);isSsObjs();}
/* 할 일·오늘의 할 일 기록 */
function isSsCnt(k){const C=isSsCur();if(!C||C.done)return;if(C.a.k==='seol'&&k==='daily'){isBag('ss_tteokguk',1);isleToast('설날 떡국 1그릇을 받았어요! 주민이나 NPC에게 건네 보세요.');}
 const s=C.st;if(s&&s.t==='cnt'&&s.keys.includes(k)){C.ev.c.cnt=(C.ev.c.cnt||0)+1;isSsCheck();}}
/* ---- 건네기 ---- */
function isSsGiveKinds(C,who){const s=C.st,d=ISLE.doc,L=[];if(!s)return L;const given=(C.ev.gv||[]).some(g=>g.split('>')[1].split('@')[0]===who);if(given)return L;
 if(s.t==='gift'){if(isHas({ss_tteokguk:1}))L.push(['ss_tteokguk','떡국 건네기']);if((d.pun||0)>=1000)L.push(['pun','세뱃돈 10냥 건네기']);}
 if(s.t==='give3')s.it.forEach(k=>{if(isHas({[k]:1})&&!(C.ev.gv||[]).some(g=>g.startsWith(k+'>')))L.push([k,isItem(k).n+' 건네기']);});return L;}
function isSsGive(k,who,whoN){const C=isSsCur();if(!C)return;const d=ISLE.doc;if(k==='pun'){if((d.pun||0)<1000)return;d.pun-=1000;}else{if(!isHas({[k]:1}))return;isBag(k,-1);}
 C.ev.gv=(C.ev.gv||[]).concat([k+'>'+who+'@'+isDay()]);const n=(d.npc||{})[who];if(n)n.f=Math.min(200,(n.f||0)+2);isSfx('sfx_emote');isleToast(whoN+'에게 건넸어요.');isSsCheck();}
/* 주민에게 말 걸 때 */
function isSsTalk(v,n){const C=isSsCur();if(!C||C.done||v.camp)return false;const L=isSsGiveKinds(C,v.id);if(!L.length)return false;
 const T={gift:'새해 복 많이 받아! 뭐 가져온 거야?',give3:C.a.k==='junghwa'?'어? 그거… 내가 잃어버린 거랑 닮았다!':C.a.k==='chuseok'?'송편 냄새가 나는데? 헤헤.':'그거 나 주는 거야?'};
 isleTalkSay(v.r,T[C.st.t]||'무슨 일이야?',n,L.map(([k,lab])=>'<button class="ib" data-ssg="'+k+'">'+esc(lab)+'</button>').join(' '));return true;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#isleOv [data-ssg]');if(!b||!ISP.talk)return;const v=ISP.talk;isSsGive(b.dataset.ssg,v.id,v.r.nm);isleTalkSay(v.r,C_SSTHX[Math.floor(Math.random()*C_SSTHX.length)]+(IS_CP[v.r.nm]?' '+IS_CP[v.r.nm]+'!':''));});
const C_SSTHX=['고마워! 정말 기뻐!','이걸 나한테? 잘 받을게!','와아, 덕분에 행복한 날이야!','고마워, 너도 좋은 날 보내!'];
/* ---- 섬 위 행사 물건 (나비·연등 걸이·창포·국화·약수터·도깨비불) ---- */
const SSO={L:[],S:null,ft:0,hold:0,fx:null};
function isSsObjPos(kind,n){const W=IS3.W,G=W.out.G,S=isSpots(),r=isRng(isHash(kind+isDay()+(ISLE.doc.seed||0))),out=[],ok=(x,z)=>x>0&&z>0&&x<G.W-1&&z<G.D-1&&isWalk(G,x,z,isGroundY(G,x,z))&&!out.some(p=>Math.hypot(p[0]-x,p[1]-z)<1.5);
 const near=(cx,cz,R)=>{for(let i=0;i<60&&out.length<n;i++){const x=Math.round(cx+(r()*2-1)*R),z=Math.round(cz+(r()*2-1)*R);if(ok(x,z))out.push([x,z]);}};
 if(kind==='post'&&S.office){for(const [dx,dz] of [[-2,1],[2,1],[-3,3],[3,3],[-4,1],[4,1]]){const x=Math.round(S.office[0]+dx),z=Math.round(S.office[1]+dz);if(out.length<n&&ok(x,z))out.push([x,z]);}near(S.office[0],S.office[1]+2,5);}
 else if(kind==='changpo'){const L=[];for(let z=1;z<G.D-1;z++)for(let x=1;x<G.W-1;x++)if(G.ty[z*G.W+x]===IST.GRASS&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>G.ty[(z+b)*G.W+x+a]===IST.RIVER))L.push([x,z]);for(let i=0;i<200&&out.length<n&&L.length;i++){const p=L[Math.floor(r()*L.length)];if(ok(p[0],p[1]))out.push(p);}}
 else if(kind==='yaksu'){const h=isStarHill(G);near(h.x,h.z+1,2);}else if(kind==='dokkaebi'){near(G.hut.x,G.hut.z+1,5);}else near(G.W/2,G.D/2,G.W/2-4);return out;}
function isSsObjClear(){const S=SSO.S;SSO.L.forEach(o=>o.m&&S&&isUnspr(S,o.m));SSO.L=[];}
async function isSsObjs(){const W=IS3.W;if(!W||!W.out)return;isSsObjClear();const C=isSsCur();if(!C||C.done||!C.st||C.st.t!=='obj')return;const s=C.st,F={nabi:['is_obj_nabi',4],post:['is_obj_lanternpost',2],changpo:['is_obj_changpo',1],gukhwa:['is_obj_gukhwa',1],yaksu:['is_obj_yaksu',1],dokkaebi:['is_obj_dokkaebi',4]}[s.obj];
 const tex=await isTex(F[0]);if(!tex)return;SSO.S=W.out;const P=isSsObjPos(s.obj,s.obj==='nabi'?s.n+2:s.obj==='post'?s.n:s.obj==='yaksu'?1:s.n+1);
 P.forEach((p,i)=>{const done=(C.ev.od||[]).includes(i);if(done&&s.obj!=='post')return;const m=isSpr(W.out,tex,p[0],p[1],{n:F[1],f:s.obj==='post'&&done?1:0,shadow:false,s:s.obj==='yaksu'?1:.9,dy:s.obj==='nabi'||s.obj==='dokkaebi'?.6:0});if(m)SSO.L.push({i,x:p[0],z:p[1],hx:p[0],hz:p[1],m,k:s.obj,n:F[1],tex,done,a:Math.random()*6});});}
function isSsNear(){const P=IS3.W.PL;let b=null,bd=1.4;for(const o of SSO.L){if(o.done||!o.m||!o.m.visible)continue;const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;b=o;}}return b;}
const IS_SSVERB={nabi:'나비 잡기',post:'연등 달기',changpo:'창포 캐기',gukhwa:'국화 꺾기',yaksu:'약수 마시기',dokkaebi:'팥죽 뿌리기'};
function isSsHint(){const W=IS3.W;if(!W||W.S!==W.out)return '';const o=isSsNear();return o?IS_SSVERB[o.k]+' [Space]':'';}
function isSsKey(k){if(k!==' ')return false;const W=IS3.W;if(!W||W.S!==W.out||ISLE.panel||ISLE.ward)return false;const o=isSsNear();if(!o)return false;const C=isSsCur();if(!C||!C.st||C.st.t!=='obj')return false;const s=C.st;
 if(o.k==='nabi'&&!isHas({ss_nabichae:1})){isleToast('관청에서 나비채를 먼저 받아요.');return true;}if(s.need&&!isHas(s.need)){isleToast(Object.keys(s.need).map(q=>isItem(q).n).join('·')+'이(가) 있어야 해요.');return true;}if(!isInH(s.h)){isleToast('정해진 시간에만 할 수 있어요.');return true;}
 o.done=1;C.ev.od=(C.ev.od||[]).concat([o.i]);ISLE.dirty=1;isFx('is_fx_sparkle',o.x,o.z);isSfx(o.k==='post'?'sfx_place':o.k==='yaksu'?'sfx_water':'sfx_pickup');
 if(s.gain)Object.keys(s.gain).forEach(q=>isBag(q,s.gain[q]));if(o.k==='post')W.setMap({m:o.m},isFrame(o.tex,2,1));else{isUnspr(W.out,o.m);o.m=null;}
 isleToast(IS_SSVERB[o.k]+' '+C.ev.od.length+'/'+s.n);isSsCheck();return true;}
/* 행사 물건 줍기(떨어진 것): 날마다 정해진 수만큼 */
function isSsSpawn(){const C=isSsCur();if(!C||C.done)return;const d=ISLE.doc,day=isDay();let sp=Object.assign({},C.E.sp);
 if(C.st&&C.st.t==='find')C.st.it.forEach(k=>{if(!isHas({[k]:1})&&!(C.ev.gv||[]).some(g=>g.startsWith(k+'>')))sp[k]=1;});if(C.ev.spd===day&&!(C.st&&C.st.t==='find'))return;C.ev.spd=day;
 Object.keys(sp).forEach(k=>{for(let i=0;i<sp[k];i++)typeof isStarDrop==='function'&&isStarDrop(k);});}
/* ---- 매 프레임: 나비·도깨비불 움직임 · 머물기 · 보름달 · 오작교 ---- */
function isSsTick(dt){const W=IS3.W;if(!W||!W.S||!W.out)return;SSO.ft+=dt;const C=isSsCur(),PL=W.PL;
 if(W.S===W.out&&!SSO.init){SSO.init=1;isSsObjs();isSsSpawn();}
 SSO.sh=(SSO.sh||0)-dt;if(SSO.sh<=0){SSO.sh=1.6;if(isDD().shine)isFx('is_fx_sparkle',PL.x,PL.z-.1);}
 const fi=Math.floor(SSO.ft*8)%4;for(const o of SSO.L){if(!o.m)continue;if(o.k==='dokkaebi')o.m.visible=C&&C.st?isInH(C.st.h):true;
  if(o.k==='nabi'||o.k==='dokkaebi'){o.a+=dt*(o.k==='nabi'?1.2:.6);o.x=o.hx+Math.sin(o.a)*1.4;o.z=o.hz+Math.sin(o.a*1.3)*1;o.m.position.x=o.x;o.m.position.z=o.z;o.m.position.y=isGroundY(W.out.G,o.hx,o.hz)+.6+Math.sin(o.a*3)*.15;if(o.n>1)W.setMap({m:o.m},isFrame(o.tex,o.n,fi));}}
 if(!C||C.done||!C.st||C.st.t!=='visit'||W.S!==W.out){SSO.hold=0;return;}const s=C.st,S=isSpots(),sp=s.spot==='hill'?(()=>{const h=isStarHill(W.out.G);return[h.x,h.z];})():s.spot==='any'?null:S[s.spot];
 const at=!sp||Math.hypot(PL.x-sp[0],PL.z-sp[1])<3;if(at&&isInH(s.h)&&(!s.need||isHas(s.need))&&!ISLE.panel){SSO.hold+=dt;if(s.fx==='magpie'&&!SSO.fx)isSsMagpie();if(SSO.hold>=s.hold){SSO.hold=0;C.ev.c.v=1;C.ev.s++;C.ev.c={};ISLE.dirty=1;
  if(s.need)Object.keys(s.need).forEach(q=>isBag(q,-s.need[q]));isleToast(s.moon?'보름달에 소원을 빌었어요!':s.fx==='magpie'?'까치들이 오작교를 놓았어요!':'다 했어요!');isSsCheck();isSsObjs();}}else SSO.hold=Math.max(0,SSO.hold-dt);}
/* 보름달: 대보름 밤 언덕에서 하늘 보기 */
function isSsMoonNight(){const C=isSsCur();return !!(C&&!C.done&&C.st&&C.st.moon&&isInH(C.st.h));}
async function isSsMoon(S,on){if(!S.moonM){if(S.moonL)return;S.moonL=1;const t=await isTex('is_fx_fullmoon');if(!t)return;const X=IS3.T,h=isStarHill(S.G),m=new X.Mesh(new X.PlaneGeometry(9,9),new X.MeshBasicMaterial({map:t,transparent:true,alphaTest:.1,fog:false,depthWrite:false}));
  m.position.copy(isStarDir(h,.15,.62,60));m.lookAt(h.x,0,h.z+4);m.visible=false;S.scene.add(m);S.moonM=m;}S.moonM.visible=on;}
/* 오작교: 까치 떼가 부두 위로 날아가요 */
async function isSsMagpie(){const W=IS3.W,t=await isTex('is_obj_magpie');SSO.fx=1;if(!t){SSO.fx=0;return;}const S=isSpots(),p=S.pier||[W.PL.x,W.PL.z],L=[];
 for(let i=0;i<10;i++){const m=isSpr(W.out,t,p[0]-8-i*.9,p[1]-2-(i%3),{n:4,shadow:false,s:.8,dy:2+(i%4)*.3});if(m)L.push(m);}let tt=0;const step=()=>{tt+=.05;L.forEach((m,i)=>{m.position.x+=.12;W.setMap({m},isFrame(t,4,Math.floor(tt*10+i)%4));});if(tt<6)setTimeout(step,50);else{L.forEach(m=>isUnspr(W.out,m));SSO.fx=0;}};step();}
/* ---- 관청 「세시 행사」 ---- */
function isSsH(){const C=isSsCur();let h='';if(!C){const n=isSsNext();return isNpcLine('is_npc_sansin_face','산신령','지금은 세시 행사 기간이 아니라네.'+(n?' 다음 행사는 「'+IS_SS[n.k].n+'」, '+n.dd+'일 뒤부터라네.':''))+'<p class="muted">행사 날 앞뒤 3일씩 7일 동안 열려요. 보상은 해마다 한 번 받을 수 있어요.</p>';}
 const {E,ev,done,a}=C;h+=isNpcLine('is_npc_sansin_face','산신령',done?'올해 「'+E.n+'」은(는) 벌써 잘 지냈구먼. 내년에 또 보세.':'「'+E.n+'」이로구먼! 차근차근 해 보게나.');
 h+='<p class="muted">기간: '+(a.date?a.date+' 앞뒤 3일':'테스트')+'</p><div class="rows">';
 E.st.forEach((s,i)=>{const st=done||i<ev.s?'✓':i===ev.s?'▶':'·';let extra='';
  if(!done&&i===ev.s){if(s.t==='cnt')extra=' ('+(ev.c.cnt||0)+'/'+s.n+')';if(s.t==='obj')extra=' ('+(ev.od||[]).length+'/'+s.n+')';if(s.t==='gift'){const t=isDayN(isDay());extra=' ('+(ev.gv||[]).filter(g=>t-isDayN(g.split('@')[1])<s.win).length+'/'+isSsGiftN(s)+')';}if(s.t==='give3')extra=' ('+(ev.gv||[]).length+'/3)';
   if(s.t==='wait'&&ev.w)extra=' ('+Math.max(0,s.days-(isDayN(isDay())-isDayN(ev.w)))+'일 남음)';}
  let btn='';if(!done&&i===ev.s){if(s.t==='npc'||s.t==='craft')btn='<button class="ib" data-p="ssdo"'+(s.need&&!isHas(s.need)?' disabled':'')+'>'+esc(s.btn)+'</button>';
   if(s.t==='wait')btn='<button class="ib" data-p="ssdo"'+(ev.w&&isDayN(isDay())-isDayN(ev.w)>=s.days?'':' disabled')+'>'+esc(s.btn)+'</button>';
   if(s.t==='gift')btn=isSsNpcGive(C);}
  h+='<div class="rw"><b style="width:18px">'+st+'</b><span class="nm2">'+esc(s.lab)+extra+'</span>'+btn+'</div>';});
 const R=E.rw,rn=[R.rand==='kite'?'연 (여러 종류 중 하나)':R.rand==='pw'?'바람개비 (7색 중 하나 · 드물게 4색)':R.rand==='lt'?'연등 (모양·색 랜덤)':'',R.cos?isCos(R.cos).n:'',...(R.fur||[]).map(k=>(IS_FUR.find(x=>x.k===k)||{n:k}).n)].filter(Boolean);
 return h+'</div><p class="muted">보상: '+rn.map(esc).join(', ')+'</p>';}
/* 건넬 수 있는 수: 주민 + 문을 연 NPC 수가 5보다 적으면 그만큼만 */
function isSsGiftN(s){const d=ISLE.doc;return Math.min(s.n,(d.res||[]).length+1+(d.shopSt>=2?2:0)+(d.tl>=1?1:0)+(d.mus>=1?1:0));}
/* 설날: NPC에게 건네기 (산신령·해님·달님·선녀·거북) */
function isSsNpcGive(C){const d=ISLE.doc,N=[['sansin','산신령',1],['sun','해님',d.shopSt>=2],['moon','달님',d.shopSt>=2],['seonnyeo','선녀',d.tl>=1],['turtle','거북 할아버지',d.mus>=1]].filter(x=>x[2]);
 return N.map(([id,nm])=>{const L=isSsGiveKinds(C,'npc_'+id);return L.length?'<button class="ib" data-p="ssnpc" data-k="'+L[0][0]+'" data-id="npc_'+id+'" data-nm="'+nm+'">'+nm+'에게 '+(L[0][0]==='pun'?'세뱃돈':'떡국')+'</button>':'';}).join(' ');}
function isSsDo(p,ds){const C=isSsCur();if(!C||C.done)return;const s=C.st,ev=C.ev;
 if(p==='ssnpc')return isSsGive(ds.k,ds.id,ds.nm);if(p!=='ssdo'||!s)return;
 if(s.need&&!isHas(s.need))return isleToast('재료가 모자라요.');
 if(s.t==='wait'){if(!ev.w||isDayN(isDay())-isDayN(ev.w)<s.days)return;}
 if(s.need)Object.keys(s.need).forEach(k=>isBag(k,-s.need[k]));if(s.give)Object.keys(s.give).forEach(k=>isBag(k,s.give[k]));if(s.out)Object.keys(s.out).forEach(k=>isBag(k,s.out[k]));
 if(s.fx==='shine'){isDD().shine=1;isFx('is_fx_sparkle',IS3.W.PL.x,IS3.W.PL.z);}if(s.wait)ev.w=isDay();isSfx('sfx_place');
 ev.s++;ev.c={};ev.od=[];ISLE.dirty=1;isleToast(s.btn+' 했어요!');isSsCheck();isSsObjs();if(ev.s<C.E.st.length)isleToast('다음: '+C.E.st[ev.s].lab);}
