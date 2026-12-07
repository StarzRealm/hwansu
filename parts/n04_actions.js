/* ================= 행동 ================= */
const P=()=>acc.slots[sel];
function take(id,n=1){if((acc.inv[id]||0)<n){toast(ITEMS[id].n+'이(가) 부족해요.');return false;}acc.inv[id]-=n;return true;}
function guard(p,opt={}){if(!p)return false;if(p.errand&&!opt.errand){toast('심부름 중이에요. '+fmtDur(p.errand.end-now())+' 뒤에 돌아와요.');return false;}if(p.train&&!opt.train){toast('수련 중이에요.');return false;}if(p.sleep&&!opt.sleep){toast('자는 중이에요. 먼저 깨워 주세요.');return false;}return true;}
const TCUT={tal_time:30,sec_t60:60,sec_t180:180,sec_t300:300,sec_t480:480};
const A={
 food(k){const p=P();if(!guard(p))return;if(!ITEMS[k]||!take(k))return;const full=Math.round(p.hu)>=100,v=FOOD[+k.slice(5)].hu;
  p.hu=Math.min(100,p.hu+v);if(full)addAff(p,-3);const fx=[];const fi=+k.slice(5);
  const busy=p.fxp||p.fxm,bt='(먹이 경험치 효과는 한 번에 하나만 · 이미 '+fxTxt(p)+' 대기 중)';
  if(fi===2||fi===4){const e=foodXp(fi,p.st);if(!busy){if(e.fx)p.fxp=e.fx;else p.fxm=e.fm;fx.push('다음 수련 경험치 '+fxTxt(p)+' (1회)');}else fx.push(bt);}
  if(fi===3){const g=randG();addG(p,g,1);addAff(p,2);fx.push(ELK[g]+' 기운 +1','호감도 +2');}
  if(fi===5){addAff(p,5);fx.push('호감도 +5');if(!busy){const e=foodXp(5,p.st);if(e.fx)p.fxp=e.fx;else p.fxm=e.fm;fx.push('다음 수련 경험치 '+fxTxt(p)+' (1회)');}else fx.push(bt);}
  SFX.play('munch');toast((full?'배가 불렀는데 또 먹었어요… 호감도 -3':ITEMS[k].n+'을(를) 먹었어요! 포만감 +'+v)+(fx.length?' · '+fx.join(' · '):''));closeLayer();commit();},
 ki(v){const p=P();if(!guard(p))return;const [k,n0]=String(v).split(':'),n=+n0||1,id=KI[k];if(!id)return;const cap=gCapP(p);
  if(!cap)return toast('알은 아직 기운을 받을 수 없어요. 유체가 되면 쓸 수 있어요.');
  const room=cap-(p.g[k]||0);if(room<=0)return toast(ELK[k]+' 게이지가 이미 가득해요 ('+cap+').');
  const use=Math.min(n,room,acc.inv[id]||0);if(use<=0)return toast(ITEMS[id].n+'이(가) 없어요. 마을에서 생산해 주세요.');
  acc.inv[id]-=use;addG(p,k,use);SFX.play('magic');toast(ITEMS[id].n+' ×'+use+' · '+ELK[k]+' '+p.g[k]+'/'+cap);kiMenu();commit();},
 dew(){const p=P();if(!guard(p))return;if(p.th>=100)return toast('목마르지 않아요.');if(!take('dew'))return;SFX.play('drip');p.th=Math.min(100,p.th+40);commit();},
 soap(){const p=P();if(!guard(p))return;if(p.cl>=100)return toast('이미 깨끗해요.');if(!take('soap'))return;SFX.play('bubble');p.cl=Math.min(100,p.cl+50);commit();},
 pat(){const p=P();if(!guard(p))return;const d=daily(p);if(d.pat>=2)return toast('오늘 쓰다듬기를 다 했어요 (하루 2번).');d.pat++;addAff(p,2);SFX.play('pat');toast('기분 좋아해요! 호감도 +2');commit();},
 play(){const p=P();if(!guard(p))return;const d=daily(p);if(d.play)return toast('오늘은 이미 함께 놀았어요 (하루 1번).');if(p.sick!=null)return toast('아플 때는 놀 수 없어요.');playStart(p);},
 sleep(){const p=P();if(!p)return;if(p.sleep){p.sleep=null;SFX.play('wake');toast('깨웠어요.');return commit();}if(p.train)return toast('수련 중이에요.');if(p.errand)return toast('심부름 중이에요.');const d=daily(p);if(d.sleep>=2)return toast('오늘 재울 수 있는 횟수를 다 썼어요.');d.sleep++;p.sleep=now()+8*H;SFX.play('sleep');toast('잠들었어요. 8시간 동안 수치가 천천히 줄어요.');commit();},
 elixir(){const p=P();if(!p)return;if(p.sick==null)return toast('아프지 않아요.');if(!take('elixir'))return;if(rnd()<.5){curePet(p);SFX.play('heal');toast('나았어요!');}else{SFX.play('thud');toast('치료에 실패했어요…');}commit();},
 sus(k){const p=P();if(!guard(p))return;if(!['sus_s','sus_m','sus_l'].includes(k))return;if(!take(k))return;const mx=maxLvP(p);
  if(k==='sus_s'){if(p.lv<mx)addExp(p,100);addG(p,randG(),1);p.hu=Math.max(0,p.hu-10);}
  if(k==='sus_m'){if(p.lv<mx)addExp(p,Math.round(needP(p)*.5));addG(p,randG(),2);['hu','cl','th'].forEach(x=>{p[x]=Math.max(0,p[x]-20);});}
  if(k==='sus_l'){lvUp(p,1);addG(p,randG(),3);}
  SFX.play('magic');toast(ITEMS[k].n+' 사용!');closeLayer();commit();},
 energy(){const p=P();if(!p)return;if(!take('sec_active'))return;p.en=Math.min(maxEn(p),p.en+50);SFX.play('heal');toast('행동력 +50');commit();},
 resetKi(){const p=P();if(!p)return;confirmBox('오행 초기화',NAMES[p.no]+'의 오행 게이지를 모두 0으로 만들까요?',()=>{if(!take('reset_ki'))return;p.g=newGauge();p.gT=newGauge();SFX.play('mystic');toast('오행 게이지가 초기화됐어요.');commit();});},
 awaken(){const p=P();if(!p)return;const w=awakeOk(p);if(w)return toast(w);const c=awakeCost(p);const lack=Object.entries(c).filter(([k,n])=>(acc.inv[k]||0)<n);
  if(lack.length)return toast('기운이 부족해요: '+lack.map(([k,n])=>ITEMS[k].n+' '+(acc.inv[k]||0)+'/'+n).join(', '));
  confirmBox('각성 ★'+((p.star||0)+1),NAMES[p.no]+'을(를) 각성할까요?\n재료: '+Object.entries(c).map(([k,n])=>ITEMS[k].n+' ×'+n).join(', ')+'\n각성할 때마다 체력·공격력·방어력 +4%'+((p.star||0)+1===1?', 회피·직격·치명 +3':(p.star||0)+1===3?', 회피·직격·치명 +6 (★1 포함)':(p.star||0)+1===5?', 회피·직격·치명 +10 (★3 포함)':''),()=>{
   Object.entries(c).forEach(([k,n])=>{acc.inv[k]-=n;});p.star=(p.star||0)+1;SFX.play('fanfare');toast(NAMES[p.no]+' 각성 ★'+p.star+'!');commit();});},
 admItem(k){const p=P();if(!p)return;if(!take(k))return;
  if(TCUT[k]){const job=p.train||p.errand,nm=p.train?'수련':'심부름';if(!job){acc.inv[k]++;return toast('진행 중인 수련이나 심부름이 없어요. 건설 단축은 마을의 건물에서 써 주세요.');}const cut=TCUT[k]*MIN,left=job.end-now();SFX.play('magic');if(left<=cut){job.end=now();tickAll();toast(nm+'이 바로 끝났어요!');}else{job.end-=cut;toast('남은 '+nm+' 시간이 '+fmtDur(cut)+' 줄었어요.');}}
  if(k==='xm_seal'){const job=p.train||p.errand;if(!job){acc.inv[k]++;return toast('진행 중인 수련이나 심부름이 없어요.');}if(job.seal){acc.inv[k]++;return toast('이미 크리스마스 씰을 붙였어요.');}job.seal=1;const left=Math.max(0,job.end-now());job.end=now()+left/2;SFX.play('magic');toast((p.train?'수련':'심부름')+' 남은 시간이 절반으로 줄었어요!'+(p.train?' 경험치도 1.5배!':''));}
  if(k==='sec_fix'){if(p.fix&&p.fix>now()){acc.inv[k]++;return toast('이미 생활 수치가 고정되어 있어요. (남은 '+fmtDur(p.fix-now())+')');}p.fixS=now();p.fix=now()+8*H;SFX.play('magic');toast('8시간 동안 생활 수치가 줄지 않아요.');}
  if(k==='sec_aff'){if(p.aff>=100){acc.inv[k]++;return toast('호감도가 이미 가득해요.');}addAff(p,10);SFX.play('magic');toast('호감도가 10 올랐어요.');}
  if(k==='sec_cure'){curePet(p);SFX.play('heal');toast('나았어요!');}
  if(k==='sec_xp50'||k==='sec_xp100'){const v=k==='sec_xp50'?.5:1;if(p.train){if(p.train.xb){acc.inv[k]++;return toast('이 수련에는 이미 경험의 비서를 썼어요.');}p.train.xb=v;SFX.play('magic');toast('진행 중인 수련 경험치 +'+Math.round(v*100)+'%!');}else{if(p.xpb){acc.inv[k]++;return toast('이미 경험의 비서 효과가 기다리고 있어요 (+'+Math.round(p.xpb*100)+'%). 수련을 보내면 적용돼요.');}p.xpb=v;SFX.play('magic');toast('다음 수련 경험치 +'+Math.round(v*100)+'%! 수련을 보내면 적용돼요.');}}
  if(k==='sec_cancel'){if(!p.prev){acc.inv[k]++;return toast('되돌릴 진화가 없어요.');}Object.assign(p,p.prev);p.prev=null;SFX.play('mystic');toast('진화를 되돌렸어요.');}
  commit();},
 tcancel(i){const p=acc.slots[i==null?sel:+i];if(!p||!p.train)return;
  confirmBox('수련 취소',NAMES[p.no]+'의 '+TMAP[p.train.m].n+' 수련을 멈출까요? 경험치는 받지 못하고, 쓴 행동력과 그동안 줄어든 생활 수치는 돌아오지 않아요.',()=>{advance(p,now());if(!p.train)return render();
   const dur=Math.max(0,(now()-p.train.start)-fixOverlap(p,p.train.start,now()))/H,m=.5*(1-gearSum(p).decay/100);const ded=(k,rate)=>{p[k]=Math.max(0,p[k]-rate*dur*m);};ded('hu',huRate(p));ded('th',10);ded('cl',100/24);
   const nm=TMAP[p.train.m].n;p.train=null;SFX.play('thud');toast(nm+' 수련을 취소했어요.');commit();});},
 train(v){const p=P();if(!guard(p))return;const [m,d]=String(v).split(':').map(Number);if(p.sick!=null)return toast('아파서 수련할 수 없어요.');const mp=TMAP[m];if(!mp||TDUR[d]==null)return;
  if(p.lv>=maxLvP(p))return toast('최대 레벨이라 경험치를 더 받을 수 없어요. 먼저 진화하세요.');if(p.en<TCOST[d])return toast('행동력이 부족해요 ('+TCOST[d]+' 필요).');
  const ms=TDUR[d]*MIN*(1-trainCut(p));p.en-=TCOST[d];p.train={m,d,start:now(),end:now()+ms,cp:cp(p)};if(p.xpb){p.train.xb=p.xpb;p.xpb=0;}if(p.fxp){p.train.fx=p.fxp;p.fxp=0;}if(p.fxm){p.train.fm=p.fxm;p.fxm=0;}SFX.play('whoosh');toast(NAMES[p.no]+'이(가) '+mp.n+'(으)로 '+durTxt(TDUR[d])+' 수련을 떠났어요.');commit();},
 evolve(){const p=P();const e=evoCheck(p);if(!e.ok)return toast(e.reason);if(nlEvolve(p,e))return;if(typeof ysEvoPay==='function')ysEvoPay(p,e);{const to=evoPick(e);if(typeof ysTierToast==='function')ysTierToast(to);evoAnim(p,to);}},
 transcend(){trDo();},
 liberate(){const p=P();if(!p)return;if(isGuest(p.no))return toast(gradeOf(p.no)+' 등급 환수는 해방할 수 없어요. 선계 귀환만 가능해요.');if(isXmasNo(p.no))return toast('성탄알 환수는 이벤트 환수라 해방할 수 없어요. 선계 성탄 마을로 보내 주세요.');if(p.st<4)return toast('4단계부터 해방할 수 있어요.');if(p.sick!=null)return toast('아플 때는 해방할 수 없어요.');if(acc.dex[p.no]&&acc.dex[p.no].freed)return toast('이미 해방한 환수예요. 선계 귀환만 가능해요.');
  const lm=libMail(p.st);
  confirmBox('해방하기',NAMES[p.no]+'('+stN(p)+')을(를) 해방할까요? 되돌릴 수 없어요. 도감에 解 도장이 찍혀요.\n\n【해방 보상 · 우편으로 도착】\n'+mailParts(lm).join(', ')+'\n\n인게임 아이템(패)은 가방의 [코드화]에서 코드로 바꿔 게임에서 받아요.',()=>{const no=p.no,st=p.st;dexAdd(no);acc.dex[no].freed=true;unequipAll(p);
   acc.mail=acc.mail||[];acc.mail.push(stampMail(Object.assign(lm,{msg:NAMES[no]+'('+st+'단계)을(를) 해방한 보상이에요. 선계에서 새로운 인연을 기다려요.'})));
   acc.libs=acc.libs||[];acc.libs.push({id:'l'+Date.now().toString(36),no,st,t:Date.now(),done:true});
   acc.notice[sel]=NAMES[no]+'을(를) 해방했어요. 보상이 우편함에 도착했어요!';acc.slots[sel]=null;commit();SFX.play('mystic');toast('해방했어요! 우편함을 확인하세요.');});},
 home(){const p=P();if(!p)return;if(isGuest(p.no)&&!isBd(p.no)&&!isGFinal(p.no))return toast('스타즈렐름 알·유체는 선계 귀환할 수 없어요. 완전체가 되면 보낼 수 있어요.');if(!homeOk(p))return toast('알(1단계)은 선계로 돌려보낼 수 없어요. 2단계부터 보낼 수 있어요.');const c=homeCoin(p);
  confirmBox('선계 귀환',NAMES[p.no]+'('+stN(p)+' · '+gradeOf(p.no)+')을(를) 선계로 돌려보내고 환수코인 '+c+'개를 받을까요? 되돌릴 수 없어요.',()=>{SFX.play('mystic');SFX.play('coins');unequipAll(p);acc.coins+=c;acc.notice[sel]=NAMES[p.no]+'이(가) 선계로 돌아갔어요. (환수코인 +'+c+')';acc.slots[sel]=null;commit();});},
 toVil(){const p=P();if(!p)return;const w=moveBlock(p);if(w)return toast(w);if(vilCount()>=vilCap())return toast('마을이 가득 찼어요 ('+vilCap()+'마리). 상점에서 마을을 넓힐 수 있어요.');
  restIn(p);p.vb=null;const c=vilFreeCell(petSz(p));p.vx=c[0];p.vy=c[1];acc.vil.pets.push(p);acc.slots[sel]=null;acc.notice[sel]=null;SFX.play('equip');toast(NAMES[p.no]+'이(가) 마을로 갔어요. 마을에서는 생활 수치가 줄지 않고 행동력은 차요.');commit();},
 autoSleep(){const p=P();if(!p)return;p.autoSleep=!autoOn(p);toast(NAMES[p.no]+': 성장 후 자동 수면 (수련·심부름) '+(p.autoSleep?'켜짐':'꺼짐'));commit();},
 ack(){const p=P();if(p){p.result=null;commit();}}
};
async function commit(){render();await save();syncArena();syncVillage();}

/* ================= 진화 연출 ================= */
/* 진화 연출 2종 중 랜덤: 기존(실루엣 깜빡임) / 기운 공명(데이터 스캔 오마주) */
function evoAnim(p,target){return (Math.random()<.5?evoAnimA:evoAnimB)(p,target);}
function evoFinish(p,target,box,a,say){
 p.prev=JSON.parse(JSON.stringify(Object.assign({},p,{prev:null})));
 const oldName=NAMES[p.no],same=target===p.no,oldSt=p.st;p.no=target;p.st=same?p.st+1:FORMS[target].st;p.lv=1;p.exp=0;p.en=maxEn(p);p.g=newGauge();p.gT=newGauge();p.star=0;dexAdd(target);
 SFX.play('fanfare');say.style.cssText='';say.className='say';say.innerHTML='축하합니다!<br>'+(same?esc(oldName)+'이(가) <b>'+p.st+'단계</b>로 성장했다!':esc(oldName)+'은(는) <b>'+esc(NAMES[target])+'</b>(으)로 진화했다!')+'<br><small style="color:#2b5a5e">행동력이 가득 찼어요! 오행 게이지는 0부터 다시 채워요.</small><div style="margin-top:10px;text-align:right"><button class="btn" id="evoOk">확인</button></div>';
 document.getElementById('evoOk').onclick=closeLayer;commit();}
function evoAnimA(p,target){
 const L=document.getElementById('layer');const oldS=img(p.no),newS=img(target);let cancelled=false;
 L.innerHTML='<div class="overlay"><div class="evo stage" id="evo"><div style="position:absolute;inset:0;background:rgba(8,16,20,.55)" id="evoDim"></div><img class="m px" id="evoA" src="'+oldS+'" alt=""><div class="say" id="evoSay">어라…?<br>'+esc(NAMES[p.no])+'의 모습이…!</div></div></div>';
 const box=document.getElementById('evo'),a=document.getElementById('evoA'),say=document.getElementById('evoSay');SFX.play('huh');
 setTimeout(()=>{if(cancelled)return;box.style.background='radial-gradient(circle at 50% 45%,#2a3f52,#070d12 70%)';box.classList.remove('stage');document.getElementById('evoDim').remove();a.classList.add('sil');
  say.innerHTML='';say.style.background='transparent';say.style.border='none';say.style.textAlign='center';
  let iv=420,flip=false,t=0;
  const loop=()=>{if(cancelled)return;flip=!flip;a.src=flip?newS:oldS;SFX.evoBlip(t);t+=iv;iv=Math.max(55,iv*.86);if(t<3400)setTimeout(loop,iv);else boom();};loop();},1600);
 function boom(){if(cancelled)return;const el=gEls(target)[0]||'metal';const c=ELC[el];say.innerHTML='';a.src=newS;SFX.play('boom');
  const b=document.createElement('div');b.className='burst';b.style.background='radial-gradient(circle,#fff 0%,#fff6d6 15%,'+c+' 40%,rgba(0,0,0,0) 70%)';box.insertBefore(b,a);
  setTimeout(()=>{if(cancelled)return;
   a.classList.remove('sil');b.remove();box.classList.add('stage');box.style.background='';
   evoFinish(p,target,box,a,say);},1100);}
}
/* 기운 공명 진화: 오행 데이터 흐름 → 기운 고리가 위에서 아래로 훑으며 새 모습으로 바뀜 → 섬광 → 이름판 */
function evoAnimB(p,target){
 const L=document.getElementById('layer'),oldS=img(p.no),newS=img(target),el=gEls(target)[0]||'metal',c=ELC[el];let cancelled=false,raf=0;
 const RING=['wood','fire','earth','metal','water'];
 L.innerHTML='<div class="overlay"><div class="evo stage dv" id="evo" style="--dvc:'+c+'"><div class="dvdim" id="evoDim"></div><canvas class="dvcv" id="dvcv"></canvas><div class="dvgrid"></div>'
  +'<div class="dvpet" id="dvpet"><img class="px dvold" id="dvold" src="'+oldS+'" alt=""><img class="px dvnew" id="dvnew" src="'+newS+'" alt=""></div>'
  +RING.map((k,i)=>'<img class="dvring" src="i/evo2/dv_ring_'+k+'.png" alt="" style="--rd:'+(i*.16)+'s">').join('')+'<img class="dvflash" src="i/evo2/dv_flash.png" alt="">'
  +'<div class="say" id="evoSay">어라…?<br>'+esc(NAMES[p.no])+'의 기운이 공명하고 있어…!</div></div></div>';
 const box=document.getElementById('evo'),say=document.getElementById('evoSay'),pet=document.getElementById('dvpet'),nw=document.getElementById('dvnew'),cv=document.getElementById('dvcv');
 SFX.play('huh');
 const stop=()=>{cancelled=true;cancelAnimationFrame(raf);};
 /* 배경 흐름은 CSS(dv_bg_loop), 캔버스는 빛 조각만: dv_shards 4종을 오행 5색으로 미리 물들임 */
 const x=cv.getContext('2d'),R=Math.min(2,window.devicePixelRatio||1);let W=0,H=0;const GC=RING.map(k=>ELC[k]),SH=[];
 const sheet=new Image();sheet.onload=()=>{for(let f=0;f<4;f++)GC.forEach(col=>{const o=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d');g.drawImage(sheet,f*64,0,64,64,0,0,64,64);g.globalCompositeOperation='source-atop';g.globalAlpha=.75;g.fillStyle=col;g.fillRect(0,0,64,64);SH.push(o);});};sheet.src='i/evo2/dv_shards.png';
 function size(){W=box.clientWidth;H=box.clientHeight;cv.width=W*R;cv.height=H*R;x.setTransform(R,0,0,R,0,0);}
 const shards=[];let scanY=-1,last=performance.now();
 function frame(t){if(cancelled||!box.isConnected)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  x.clearRect(0,0,W,H);
  if(scanY>=0){const pr=pet.getBoundingClientRect(),br=box.getBoundingClientRect(),y=pr.top-br.top+scanY*pr.height;for(let k=0;k<3;k++)shards.push({x:pr.left-br.left+pr.width*(.2+Math.random()*.6),y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,l:1,s:8+Math.random()*10,c:GC[(Math.random()*5)|0],im:SH.length?SH[(Math.random()*SH.length)|0]:null,r:Math.random()*6});}
  for(let i=shards.length-1;i>=0;i--){const q=shards[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt*1.4;if(q.l<=0){shards.splice(i,1);continue;}x.globalAlpha=q.l;if(q.im){q.r+=dt*4;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.drawImage(q.im,-q.s/2,-q.s/2,q.s,q.s);x.restore();}else{x.fillStyle=q.c;x.fillRect(q.x,q.y,q.s/3,q.s/3);}}
  x.globalAlpha=1;raf=requestAnimationFrame(frame);}
 setTimeout(()=>{if(cancelled)return;
  box.classList.remove('stage');box.classList.add('on');document.getElementById('evoDim').remove();size();raf=requestAnimationFrame(frame);SFX.play('mystic');
  say.className='say dvsay';say.innerHTML='';
  /* 고리가 위→아래로 훑으면 그 부분부터 새 모습 */
  setTimeout(()=>{if(cancelled)return;box.classList.add('scan');const T0=performance.now(),D=2600;let bl=0;
   const step=()=>{if(cancelled)return;const k=Math.min(1,(performance.now()-T0)/D);scanY=k;nw.style.clipPath='inset(0 0 '+((1-k)*100).toFixed(1)+'% 0)';box.style.setProperty('--ry',(pet.offsetTop+k*pet.offsetHeight).toFixed(1)+'px');
    if(performance.now()-bl>120){bl=performance.now();SFX.evoBlip(k*3400);}
    if(k<1)requestAnimationFrame(step);else{scanY=-1;flash();}};step();},1400);
 },1500);
 function flash(){if(cancelled)return;SFX.play('boom');box.classList.add('flash');say.innerHTML='';
  setTimeout(()=>{if(cancelled)return;box.classList.remove('scan','flash');box.classList.add('done');
   const nb=document.createElement('div');nb.className='dvname';nb.innerHTML='<small>진화</small><b>'+esc(NAMES[target])+'</b>';box.appendChild(nb);
   setTimeout(()=>{if(cancelled)return;stop();evoFinish(p,target,box,nw,say);},1500);},700);}
}
function closeLayer(){document.getElementById('layer').innerHTML='';}
function confirmBox(title,msg,yes){const L=document.getElementById('layer');L.innerHTML='<div class="overlay"><div class="modal" role="dialog" aria-label="'+esc(title)+'"><b class="serif" style="font-size:22px;color:#ffd36e">'+esc(title)+'</b><p style="margin:0;white-space:pre-line">'+esc(msg)+'</p><div style="display:flex;gap:8px;margin-top:6px"><button class="btn" id="cfY">확인</button><button class="btn ghost" id="cfN">취소</button></div></div></div>';document.getElementById('cfY').onclick=()=>{closeLayer();yes();};document.getElementById('cfN').onclick=closeLayer;}
function feedMenu(){const L=document.getElementById('layer'),p=P();
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="먹이 주기"><b class="serif" style="font-size:20px">무엇을 먹일까요?</b><small style="color:#c9d8d5;word-break:keep-all;text-align:center">포만감 '+Math.round(p?p.hu:0)+' / 100 · 가득 찬 상태에서 먹이면 호감도 -3</small><div class="feedl">'+[1,2,3,4,5].map(k=>{const id='food_'+k,n=acc.inv[id]||0;return '<button class="feedr" data-a="food" data-v="'+id+'" '+(n?'':'disabled')+'><img class="px" src="'+ITEMS[id].img+'" alt=""><span class="fn"><b>'+ITEMS[id].n+'</b><small>'+foodFx(k,p)+'</small></span><span class="fq"><em>포만감 +'+FOOD[k].hu+'</em><small>보유 '+n+'</small></span></button>';}).join('')+'</div><p class="muted" style="color:#c9d8d5;margin:0">먹이는 상점이나 마을의 [환수 음식]에서 얻어요.</p><button class="btn ghost" data-close="1">닫기</button></div></div>';}
/* 먹이 효과 한 줄 (현재 단계 기준) */
function foodFx(k,p){const st=p?p.st:1,xp=e=>e.fx?'+'+fmt(e.fx):'+'+Math.round(e.fm*100)+'%';
 if(k===1)return '배고픔 해결';if(k===3)return '오행 기운 +1 · 호감도 +2';
 const t='다음 수련 경험치 '+xp(foodXp(k,st));return k===5?'호감도 +5 · '+t:t;}
function kiMenu(){const L=document.getElementById('layer'),p=P();if(!p)return;const cap=gCapP(p);
 L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="기운 먹이기"><b class="serif" style="font-size:20px">기운 먹이기</b><small style="color:#c9d8d5">'+stN(p)+' 게이지 최대 '+cap+' · 기운 1개 = 게이지 +1</small><div class="kigrid">'+GAUGES.map(k=>{const id=KI[k],have=acc.inv[id]||0,v=p.g[k]||0,full=v>=cap;
  return '<div class="kirow"><img class="px" src="'+ITEMS[id].img+'" alt=""><div class="kib"><b style="color:'+ELC[k]+'">'+ELK[k]+'</b> <small>'+v+' / '+cap+' · 보유 '+have+'</small><div class="trk"><i style="width:'+(cap?v/cap*100:0)+'%;background:linear-gradient(90deg,'+ELG[k]+')"></i></div></div>'+[1,5,10].map(n=>'<button class="btn sm '+(full||!have?'soft':'')+'" data-a="ki" data-v="'+k+':'+n+'" '+(full||!have||!cap?'disabled':'')+'>×'+n+'</button>').join('')+'</div>';}).join('')+'</div><button class="btn ghost" data-close="1">닫기</button></div></div>';}
function susMenu(){const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="modal" role="dialog" aria-label="수상한 기운"><b class="serif" style="font-size:20px">수상한 기운</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%">'+['sus_s','sus_m','sus_l'].map((k,i)=>'<button class="act" data-a="sus" data-v="'+k+'" '+((acc.inv[k]||0)?'':'disabled')+'><img class="px" src="'+ITEMS[k].img+'" alt=""><b>'+['소','중','대'][i]+'</b><small>보유 '+(acc.inv[k]||0)+'</small></button>').join('')+'</div><p class="muted" style="color:#c9d8d5">빨리 크는 대신 오행 게이지가 무작위로 오르고 부작용이 있어요.<br>소: 포만감 -10 · 중: 포만감·청결·목마름 -20 · 대: 무작위 오행 +3</p><button class="btn ghost" data-close="1">닫기</button></div></div>';}
