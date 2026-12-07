/* ===== 근두운 질주 · 화면 (그림: i/kr/) ===== */
const KRV={G:null,raf:0,pause:0,ov:'',hold:0,last:0,hudT:0,done:0,rank:{},rankT:{},banT:0,ban:'',tab:'tree'};
const KRI={};
function krI(k){let o=KRI[k];if(!o){o=KRI[k]={im:new Image(),ok:0};o.im.onload=()=>{o.ok=1;};o.im.onerror=()=>{o.ok=-1;};o.im.src='i/kr/kr_'+k+'.png?'+IMG_V;}return o.ok===1?o.im:null;}
function krSpr(k,w,h){const im=krI(k);if(!im)return null;const d=Math.min(2,devicePixelRatio||1),bw=Math.max(8,Math.ceil(w*d/8)*8),bh=Math.max(8,Math.ceil((h||w*im.height/im.width)*d/8)*8),key=k+'@'+bw+'x'+bh;let c=KRI[key];
 if(!c){c=KRI[key]=document.createElement('canvas');c.width=bw;c.height=bh;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,bw,bh);}return c;}
function krCfg(){const c=Object.assign(krDef(),(cfg&&cfg.kr)||{});['daily','perStage','dailyCap','rushT','drain','obst','wreset','carry'].forEach(k=>{c[k]=Math.max(0,+c[k]||0);});c.rushT=c.rushT||25;c.drain=c.drain||100;c.obst=c.obst||100;
 if(!Array.isArray(c.mOff))c.mOff=[];c.mForce=c.mForce||'';c.mForceWk=c.mForceWk||'';return c;}
function krOpen(){return !!(krCfg().open||(typeof TEST!=='undefined'&&TEST));}
function dgOpen(){return !!(dgCfg().open||(typeof TEST!=='undefined'&&TEST));}
function krAcc(){acc.kr=acc.kr||{};const k=acc.kr;k.tok=k.tok||0;k.tree=k.tree&&typeof k.tree==='object'?k.tree:{};if(!Array.isArray(k.eq))k.eq=[null,null,null];while(k.eq.length<3)k.eq.push(null);
 if(acc.inv&&acc.inv.kr_tok){k.tok+=acc.inv.kr_tok;delete acc.inv.kr_tok;}
 if(k.up){let s=0;const old=[10,20,40,70,110];for(const q in k.up)for(let i=0;i<(k.up[q]||0);i++)s+=old[i]||0;k.tok+=s;delete k.up;}  // 예전 강화 → 엽전으로 돌려줌
 const wk=weekKey(now()),C=krCfg();if(k.upWk!==wk){if(k.upWk&&C.wreset){const sp=krTreeSpent(k.tree),back=Math.min(sp,C.carry);k.tree={};k.tok+=back;if(sp)KRV.resetMsg=[sp,back];}k.upWk=wk;}
 const seen={};k.eq=k.eq.map(q=>{const c=krChParse(q);if(!c||!(acc.inv[q]>0)||seen[c[0]])return null;seen[c[0]]=1;return q;});
 return k;}
function krEqList(){return krAcc().eq.map(krChParse).filter(Boolean);}
function krMut(){return krMutOf(weekKey(now()),krCfg());}
function krLeft(){const d=accDaily();return Math.max(0,krCfg().daily+mgEv('krEnt')+(d.krBonus||0)-(d.kr||0));}
function krCap(){return Math.round(krCfg().dailyCap*mgM('krCoin'));}
function krCoinLeft(){const d=accDaily();return Math.max(0,krCap()-(d.krCoin||0));}
function krCloud(){let s=0;const T=krAcc().tree;for(const id in T)s+=T[id]||0;return s>=24?'cloud3':s>=10?'cloud2':'cloud1';}
function krImg(k,cls,fb){return '<img class="px '+(cls||'')+'" src="i/kr/kr_'+k+'.png?'+IMG_V+'" alt="" onerror="this.onerror=null;'+(fb?'this.src=\''+fb+'\'':'this.style.display=\'none\'')+'">';}
function krChImg(id,L,cls){return '<img class="px '+(cls||'')+'" src="i/kr/kr_c_'+id+'_'+L+'.png?'+IMG_V+'" alt="" onerror="this.onerror=null;this.src=\'i/kr/kr_c_'+id+'_0.png\'">';}
const KR_GN=['','일반','희귀','전설'];
function krChName(id,L){return KR_CH[id][0]+' <i class="krlv">'+L+'강</i>';}
function krChTxt(id,L){const d=KR_CH[id];return '<span class="krpro">▲ '+d[2](L)+'</span>'+(d[3]?'<span class="krcon">▼ '+d[3]+'</span>':'');}
function krClosed(name){return '<section class="card krclosed"><h2 class="serif">'+name+'</h2><p>지금은 열려 있지 않아요. 운영자가 열면 이곳에 나타나요.</p></section>';}
function krMutBan(){const m=krMut();if(!m)return '<div class="krmut none"><div class="krmutb">'+krImg('m_tailwind','','')+'</div><div><b>이번 주 변이 없음</b><small>평범한 하늘이에요.</small></div></div>';
 return '<div class="krmut"><div class="krmutb">'+krImg('m_'+m)+'</div><div><small>이번 주 변이</small><b>'+KR_MUT[m][0]+'</b><span>'+KR_MUT[m][1]+'</span></div></div>';}

/* --- 입장 화면 --- */
function vKr(){if(!krOpen())return krClosed('근두운 질주');const R=dgRep('kr'),p=R&&R.p,C=krCfg(),K=krAcc(),left=krLeft(),tot=C.daily+mgEv('krEnt')+(accDaily().krBonus||0),sec=acc.inv.sec_kr||0,wk=weekKey(now());
 const el=p?dgElOf(p.no):'yang',M=krMods({tree:K.tree,charms:krEqList(),mut:krMut(),el,relic:{hp:relicV('krhp'),pe:relicV('krpeach')}}),mh=p?Math.max(1,Math.min(10,krMaxHp(cp(p))+M.hpAdd)):3;
 if(KRV.resetMsg){const [sp,back]=KRV.resetMsg;KRV.resetMsg=0;setTimeout(()=>toast('새 주가 시작돼서 갈래 트리가 초기화됐어요. 트리에 쓴 엽전 '+sp+'개 중 '+back+'개를 돌려받았어요.'),200);}
 const tab=KRV.tab||'tree',tb=(k,n)=>'<button class="krtab'+(tab===k?' on':'')+'" data-kr="tab" data-t="'+k+'">'+n+'</button>';
 return '<section class="card krcard"><div class="krhero"><div class="krherot"><div class="krlogo"><h2 class="serif">근두운 질주</h2></div><p>누르고 있으면 떠오르고, 떼면 내려가요 · 천도복숭아를 모아 점수를 올려요</p></div></div><div class="krbody">'+
 (p?'<div class="krrep"><div class="krrepv"><img class="px krc" src="i/kr/kr_'+krCloud()+'.png?'+IMG_V+'" alt=""><img class="px krp" src="'+img(p.no)+'" alt=""></div><div class="dgrepi"><div class="dgrepn"><b class="serif">'+esc(NAMES[p.no])+'</b><span>'+p.st+'단계 · Lv '+p.lv+'</span></div>'+
  '<div class="dgchips"><span class="dgchip">체력 <b>'+mh+'칸</b> <small>(전투력 '+fmt(cp(p))+')</small></span><span class="dgchip">고속질주 <b>'+DG_ELN[el]+' · '+krF(Math.max(1,krRushDur(p.st)+M.rushDur))+'초</b></span></div><p class="krelfx"><b>'+DG_ELN[el]+' 속성</b> '+KR_ELFX[el]+'</p><button class="btn soft sm mgpick" data-mgpet="kr">출전 환수 바꾸기</button></div></div>':'<p class="dgwarn">출전할 환수가 없어요.</p>')+
 krMutBan()+
 '<div class="krmeta"><div><small>오늘 남은 입장</small><b>'+left+' <i>/ '+tot+'</i></b></div><div><small>보유 엽전</small><b><img class="px" src="i/kr/kr_coin.png" alt="">'+fmt(K.tok)+'</b></div><div><small>이번 주 최고</small><b>'+fmt(K.wk===wk?K.wbest||0:0)+'</b></div></div>'+
 (!left&&sec>0?'<button class="btn soft krfill" data-krfill="1"><img class="px" src="'+ITEMS.sec_kr.img+'" alt="">근두운충전비서 사용 · 입장 +1 (보유 '+sec+')</button>':'')+
 '<div class="krview"><span>모바일 화면</span><button class="btn sm '+(K.view!=='port'?'teal':'soft')+'" data-kr="view" data-v="land">가로로 보기</button><button class="btn sm '+(K.view==='port'?'teal':'soft')+'" data-kr="view" data-v="port">세로로 보기</button></div>'+'<button class="btn teal krstart" data-kr="start"'+(p&&left?'':' disabled')+'>'+(!p?'대표 환수가 필요해요':!left?'오늘 입장을 다 했어요':'출발하기')+'</button>'+
 '<p class="krnote">판 보상: 도달 스테이지 × 환수코인 '+C.perStage+(mgEv('krCoin')?' × '+mgEv('krCoin'):'')+' · 오늘 받을 수 있는 코인 <b>'+krCoinLeft()+'</b> / '+krCap()+(mgEv('krTok')?' · <b class="krevt">엽전 '+mgEv('krTok')+'배 이벤트 중</b>':'')+'</p>'+
 '<div class="krtabs">'+tb('tree','갈래 트리')+tb('charm','부적')+tb('rank','주간 랭킹')+'</div>'+
 (tab==='tree'?krTreeView(K,C):tab==='charm'?krCharmView(K):krRankView(wk))+'</div></section>';}
function krRankView(wk){krRankLoad(wk);const RK=KRV.rank[wk],me=RK&&RK.list.findIndex(r=>r.uid===acc.uid);
 const rows=RK?(RK.list.length?RK.list.slice(0,10).map((r,i)=>krRow(r,i,r.uid===acc.uid)).join('')+(me>=10?krRow(RK.list[me],me,1):''):'<p class="krmuted">이번 주 기록이 아직 없어요. 첫 기록의 주인공이 되어 보세요!</p>'):'<p class="krmuted">순위를 불러오는 중…</p>';
 return '<h3 class="krh3 serif">주간 랭킹 <small>'+wk+' 주 · 일요일 오전 6시 정산</small></h3><div class="krrank">'+rows+'</div>'+
 '<details class="krrules"><summary>주간 랭킹 보상</summary><ul>'+krTiers().map(t=>'<li><b>'+t[0]+'</b> '+krTierTxt(t)+'</li>').join('')+'</ul></details>';}
function krRow(r,i,me){return '<div class="krrow'+(me?' me':'')+'"><span class="krno">'+(i<3?'<img class="px" src="i/kr/kr_crown'+(i+1)+'.png" alt="'+(i+1)+'위">':'<b>'+(i+1)+'</b>')+'</span><span class="krnm">'+esc(r.nick||'?')+'</span><span class="krsc">'+fmt(r.score)+'<small>'+r.stage+'스테이지</small></span></div>';}
const KR_TN=[['1위',1,1],['2~3위',2,3],['4~10위',4,10],['11~30위',11,30],['참여',31,99999]];
function krTiers(){const C=krCfg(),g=(a,i)=>Math.max(0,+(C[a]||[])[i]||0);return KR_TN.map((t,i)=>[t[0],t[1],t[2],{c:g('tc',i),ki:g('tk',i),yy:g('ty',i),tok:g('tt',i),ch:g('tch',i),cl:Math.min(5,g('tcl',i))}]);}
function krTierTxt(t){const r=t[3];return ['환수코인 '+r.c,r.ki?'기운세트 '+r.ki:'',r.yy?'음양알 '+r.yy:'',r.tok?'엽전 '+r.tok:'',r.ch?'무작위 부적 '+r.cl+'강 ×'+r.ch:''].filter(Boolean).join(' + ');}
async function krRankLoad(wk,force){if(!force&&(KRV.rankT[wk]&&Date.now()-KRV.rankT[wk]<60000))return;KRV.rankT[wk]=Date.now();
 try{const r=await db.collection('krweek/'+wk+'/s').orderBy('score','desc').limit(100).get();let st=0;try{const m=await db.doc('krweek/'+wk).get();st=m.exists&&m.data().settled?1:0;}catch(x){}KRV.rank[wk]={list:r.docs.map(d=>d.data()),settled:st};}catch(e){KRV.rank[wk]={list:[],err:1};}
 if(MODE==='player'&&view==='kr'&&!KRV.G&&(KRV.tab==='rank'))render();}

/* --- 갈래 트리 --- */
function krNodeSt(T,id){const n=KR_TREE[id],lv=T[id]||0;return lv>=n.mx?'full':krTreeOk(T,id)?'open':'lock';}
function krTreeView(K,C){const T=K.tree,sp=krTreeSpent(T);
 const br=KR_BR.map(([b,bn,col])=>{const ids=Object.keys(KR_TREE).filter(id=>KR_TREE[id].b===b);let used=0;ids.forEach(id=>{const n=KR_TREE[id];for(let i=0;i<(T[id]||0);i++)used+=n.cost[i];});
  const cx=n=>50+100*n.c,cy=n=>50+100*n.r;let lines='';ids.forEach(id=>{const n=KR_TREE[id];if(!n.req)return;(Array.isArray(n.req)?n.req:[n.req]).forEach(q=>{const a=KR_TREE[q],on=(T[q]||0)>=1;lines+='<line x1="'+cx(a)+'" y1="'+cy(a)+'" x2="'+cx(n)+'" y2="'+cy(n)+'" class="'+(on?'on':'')+'"/>';});});
  const nodes=ids.map(id=>{const n=KR_TREE[id],lv=T[id]||0,s=krNodeSt(T,id);return '<button class="krnode '+s+(lv?' has':'')+'" data-kr="node" data-k="'+id+'" style="left:'+(n.c*2+1)/6*100+'%;top:'+(n.r*2+1)/8*100+'%" aria-label="'+n.n+'">'+krImg('n_'+id,'kricon')+'<i>'+lv+'/'+n.mx+'</i></button>';}).join('');
  return '<div class="krbr" style="--bc:'+col+'"><div class="krbrh">'+krImg('b_'+b)+'<b>'+bn+'</b><small>'+used+'</small></div><div class="krbrg"><svg viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg>'+nodes+'</div></div>';}).join('');
 return '<h3 class="krh3 serif">갈래 트리 <small>엽전으로 배워요 · 아래 칸은 위 칸을 배워야 열려요</small></h3>'+
  '<div class="krtree"><img class="px krcrest" src="i/kr/kr_tree_crest.png?'+IMG_V+'" alt="" onerror="this.remove()"><div class="krbrs">'+br+'</div></div>'+
  '<p class="krnote">이번 주 트리에 쓴 엽전 <b>'+sp+'</b>'+(C.wreset?' · 매주 일요일 오전 6시에 트리가 초기화돼요. 남은 엽전은 그대로 두고, 트리에 쓴 엽전은 최대 <b>'+C.carry+'개</b>까지 돌려받아요.':'')+'</p>';}
function krNodePop(id){const n=KR_TREE[id],K=krAcc(),T=K.tree,lv=T[id]||0,s=krNodeSt(T,id),cost=n.cost[lv],br=KR_BR.find(b=>b[0]===n.b);
 const req=n.req?(Array.isArray(n.req)?n.req:[n.req]).map(q=>KR_TREE[q].n).join(' 또는 '):'';
 krPop('<div class="krpopn" style="--bc:'+br[2]+'"><div class="krpopi krnode '+s+'">'+krImg('n_'+id,'kricon')+'</div><div><small>'+br[1]+' 갈래</small><b class="serif">'+n.n+'</b><span>Lv '+lv+' / '+n.mx+'</span></div></div>'+
  '<ul class="krpopl">'+(lv?'<li><small>지금</small>'+n.d(lv)+'</li>':'')+(lv<n.mx?'<li class="nx"><small>'+(lv?'다음 단계':'배우면')+'</small>'+n.d(lv+1)+'</li>':'<li><small>다 배웠어요</small></li>')+'</ul>'+
  (s==='lock'?'<p class="krwarn">먼저 '+req+'을(를) 배워야 해요.</p>':'')+
  '<div class="dgbtns">'+(lv<n.mx?'<button class="btn teal" data-kr="learn" data-k="'+id+'"'+(s!=='open'||K.tok<cost?' disabled':'')+'><img class="px" src="i/kr/kr_coin.png" alt="">'+cost+' 배우기</button>':'')+'<button class="btn soft" data-close="1">닫기</button></div><p class="krnote">보유 엽전 '+fmt(K.tok)+'</p>');}
function krLearn(id){const n=KR_TREE[id],K=krAcc(),lv=K.tree[id]||0;if(!n||lv>=n.mx||!krTreeOk(K.tree,id))return;const cost=n.cost[lv];if(K.tok<cost)return toast('엽전이 부족해요.');
 K.tok-=cost;K.tree[id]=lv+1;save();SFX.play('up');toast(n.n+' Lv '+(lv+1)+'!');render();krNodePop(id);}

/* --- 부적 --- */
function krOwned(){const L=[];for(const k in acc.inv){const c=krChParse(k);if(c&&acc.inv[k]>0)L.push([c[0],c[1],acc.inv[k],k]);}const ord=Object.keys(KR_CH);return L.sort((a,b)=>b[1]-a[1]||ord.indexOf(a[0])-ord.indexOf(b[0]));}
function krCharmView(K){const eq=K.eq;
 const slots=eq.map((q,i)=>{const c=krChParse(q);return '<button class="krcs'+(c?' on':'')+'" data-kr="slot" data-i="'+i+'">'+(c?krChImg(c[0],c[1])+'<b>'+krChName(c[0],c[1])+'</b>':'<span>'+(i+1)+'번 칸<br><small>비어 있어요</small></span>')+'</button>';}).join('');
 const own=krOwned(),owned=own.length?own.map(([id,L,n,k])=>'<button class="krch g'+KR_CH[id][1]+(eq.includes(k)?' eq':'')+'" data-kr="ch" data-k="'+k+'">'+krChImg(id,L)+'<b>'+KR_CH[id][0]+'</b><i class="krlv">'+L+'강</i>'+(n>1?'<em>×'+n+'</em>':'')+(eq.includes(k)?'<u>장착</u>':'')+'</button>').join(''):'<p class="krmuted">아직 부적이 없어요. 아래 상점에서 0강 부적을 사 보세요.</p>';
 const shop=Object.keys(KR_CH).map(id=>{const d=KR_CH[id],pr=KR_CHP[d[1]];return '<div class="krshop g'+d[1]+'">'+krChImg(id,0)+'<div><b>'+d[0]+' <small>'+KR_GN[d[1]]+'</small></b>'+krChTxt(id,0)+'</div><button class="btn sm teal" data-kr="buy" data-k="'+id+'"'+(K.tok<pr?' disabled':'')+'><img class="px" src="i/kr/kr_coin.png" alt="">'+pr+'</button></div>';}).join('');
 return '<h3 class="krh3 serif">장착한 부적 <small>3칸까지 · 같은 종류는 하나만</small></h3><div class="krcslots">'+slots+'</div>'+
  '<h3 class="krh3 serif">내 부적 <small>눌러서 끼우기 · 합성 · 영구 보관</small></h3><div class="krchs">'+owned+'</div>'+
  '<details class="krrules"><summary>합성 규칙</summary><p>같은 종류 · 같은 단계 부적 2개 + 엽전으로 합성해요. 성공하면 한 단계 높은 부적 1개, 실패하면 엽전만 사라지고, 대실패하면 부적 1개가 깨져요.</p><ul>'+[0,1,2,3,4].map(L=>{const o=krMergeOdds(L,mgEv('krMerge'));return '<li><b>'+L+'강→'+(L+1)+'강</b> 엽전 '+o.cost+' · 성공 '+o.ok+'% · 실패 '+o.fail+'% · 대실패 '+o.big+'%</li>';}).join('')+'</ul>'+(mgEv('krMerge')?'<p class="krevt">합성 축복 이벤트 중: 성공률 +'+mgEv('krMerge')+'%p, 대실패 절반</p>':'')+'</details>'+
  '<h3 class="krh3 serif">부적 상점 <small>0강 부적 · 보유 엽전 '+fmt(K.tok)+'</small></h3><div class="krshops">'+shop+'</div>';}
function krChPop(k){const c=krChParse(k);if(!c)return;const [id,L]=c,K=krAcc(),n=acc.inv[k]||0,d=KR_CH[id],si=K.eq.indexOf(k),other=K.eq.findIndex(q=>q&&q!==k&&krChParse(q)[0]===id),free=K.eq.indexOf(null);
 let eqb='';if(si>=0)eqb='<button class="btn soft" data-kr="uneq" data-i="'+si+'">빼기</button>';else if(other>=0)eqb='<button class="btn teal" data-kr="eq" data-k="'+k+'" data-i="'+other+'">'+(other+1)+'번 칸과 바꾸기</button>';
 else if(free>=0)eqb='<button class="btn teal" data-kr="eq" data-k="'+k+'" data-i="'+free+'">끼우기</button>';else eqb=K.eq.map((q,i)=>'<button class="btn teal sm" data-kr="eq" data-k="'+k+'" data-i="'+i+'">'+(i+1)+'번 칸과 바꾸기</button>').join('');
 krPop('<div class="krpopn g'+d[1]+'"><div class="krpopi krcsi">'+krChImg(id,L)+'</div><div><small>'+KR_GN[d[1]]+' 부적 · 보유 '+n+'개</small><b class="serif">'+krChName(id,L)+'</b></div></div>'+
  '<div class="krpopl">'+krChTxt(id,L)+'</div>'+(L<5?'<p class="krnote">'+(L+1)+'강: '+d[2](L+1)+'</p>':'<p class="krnote">최고 단계예요!</p>')+
  '<div class="dgbtns">'+eqb+(L<5?'<button class="btn soft" data-kr="mergep" data-k="'+k+'"'+(n<2?' disabled':'')+'>합성'+(n<2?' (2개 필요)':'')+'</button>':'')+'<button class="btn soft" data-close="1">닫기</button></div>');}
function krEquip(k,i){const K=krAcc();if(!(acc.inv[k]>0))return;const c=krChParse(k);K.eq=K.eq.map(q=>q&&krChParse(q)&&krChParse(q)[0]===c[0]?null:q);K.eq[i]=k;save();SFX.play('ok');closeLayer();render();}
function krUnequip(i){const K=krAcc();K.eq[i]=null;save();SFX.play('tap');closeLayer();render();}
function krBuy(id){const d=KR_CH[id],K=krAcc();if(!d)return;const pr=KR_CHP[d[1]];if(K.tok<pr)return toast('엽전이 부족해요.');K.tok-=pr;const k=krChKey(id,0);acc.inv[k]=(acc.inv[k]||0)+1;save();SFX.play('coins');toast(d[0]+' 0강을 샀어요!');render();}
function krMergePop(k,res){const c=krChParse(k);if(!c)return;const [id,L]=c,K=krAcc(),n=acc.inv[k]||0,o=krMergeOdds(L,mgEv('krMerge')),d=KR_CH[id];
 const fx=res?'<div class="krmfx '+(res==='ok'?'ok':'no')+'"></div>':'';
 const rTxt=res==='ok'?'<p class="krmres ok">합성 성공! '+d[0]+' '+(L+1)+'강을 얻었어요.</p>':res==='fail'?'<p class="krmres">아쉬워요, 실패했어요. 부적은 그대로예요.</p>':res==='big'?'<p class="krmres bad">대실패! 부적 1개가 깨졌어요.</p>':'';
 krPop('<b class="serif krpopt">부적 합성</b><div class="krmerge"><div class="krms kma">'+(n>=1?krChImg(id,L):'')+'</div><div class="krms kmb">'+(n>=2?krChImg(id,L):'')+'</div><div class="krms kmc'+(res==='ok'?' kgot':'')+'">'+krChImg(id,Math.min(5,L+1))+'</div>'+fx+'</div>'+rTxt+
  '<p class="krmodds"><b>'+d[0]+' '+L+'강 ×2 → '+(L+1)+'강</b><span>성공 '+o.ok+'% · 실패 '+o.fail+'% · 대실패 '+o.big+'%</span>'+(o.big?'<small>대실패하면 부적 1개가 깨져요</small>':'')+'</p>'+
  '<div class="dgbtns"><button class="btn teal" data-kr="merge" data-k="'+k+'"'+(n<2||L>=5||K.tok<o.cost?' disabled':'')+'><img class="px" src="i/kr/kr_coin.png" alt="">'+o.cost+' 합성</button><button class="btn soft" data-close="1">닫기</button></div><p class="krnote">보유 '+n+'개 · 엽전 '+fmt(K.tok)+'</p>','krpopm');}
function krMergeDo(k){const c=krChParse(k);if(!c)return;const [id,L]=c,K=krAcc();if(L>=5||(acc.inv[k]||0)<2)return;const o=krMergeOdds(L,mgEv('krMerge'));if(K.tok<o.cost)return toast('엽전이 부족해요.');
 const go=()=>{K.tok-=o.cost;const r=Math.random()*100;let res;
  if(r<o.ok){res='ok';acc.inv[k]-=2;const nk=krChKey(id,L+1);acc.inv[nk]=(acc.inv[nk]||0)+1;K.eq=K.eq.map(q=>q===k&&!(acc.inv[k]>0)?nk:q);}
  else if(r<o.ok+o.fail)res='fail';else{res='big';acc.inv[k]-=1;}
  if(!(acc.inv[k]>0)){delete acc.inv[k];K.eq=K.eq.map(q=>q===k?null:q);}
  K.merges=(K.merges||0)+1;save();SFX.play(res==='ok'?'fanfare':res==='big'?'sad':'thud');render();krMergePop(res==='ok'&&!(acc.inv[k]>=2)?krChKey(id,L+1):k,res);};
 if(o.big>0)confirmBox('부적 합성','대실패('+o.big+'%)하면 '+KR_CH[id][0]+' '+L+'강 1개가 깨져요. 합성할까요?',go);else go();}
function krPop(h,cls){const L=document.getElementById('layer');L.innerHTML='<div class="overlay" data-close="1"><div class="krpop '+(cls||'')+'" role="dialog">'+h+'</div></div>';}

/* --- 시작 --- */
function krStart(){if(!krOpen())return;const R=dgRep('kr'),p=R&&R.p,C=krCfg(),K=krAcc();if(!p)return toast('출전 환수가 없어요.');if(!krLeft())return toast('오늘 입장 횟수를 다 썼어요.');
 const d=accDaily();d.kr=(d.kr||0)+1;K.runs=(K.runs||0)+1;save();
 const mut=krMut(),G=krNew({cp:cp(p),st:p.st,el:dgElOf(p.no),cfg:C,tree:K.tree,charms:krEqList(),mut,relic:{hp:relicV('krhp'),pe:relicV('krpeach')}});KRV.G=G;KRV.pet=p;KRV.petImg=new Image();KRV.petImg.src=img(p.no);KRV.pause=0;KRV.ov='';KRV.hold=0;KRV.done=0;KRV.banT=0;KRV.tip=3;
 ['bg1','bg2','bg3','bg4','bg5','floor',krCloud(),'trail','peach','peach_big','heart','coin','pearl','rush_'+G.el+(p.st>=10?'2':''),'ascend','get','hit','heal','bolt','warn','o_goblin','o_kite','o_talisman','o_whirl','o_thunder','o_meteor','o_wisp','o_pillar','heart_full','heart_empty','tap'].forEach(k=>krI(k));
 const L=document.getElementById('layer');
 L.innerHTML='<div class="dgw krw" id="krw"><canvas id="krc"></canvas><div class="krhud"><div class="krtop"><div class="krscore"><b id="krS">0</b></div><div class="krstage"><b id="krSt">1</b><small id="krZn">'+KR_ZONES[0]+'</small></div>'+
  '<button class="dgpbtn" data-krb="pause" aria-label="일시정지">'+krImg('ic_pause')+'<span class="fb">Ⅱ</span></button></div><div class="krhp" id="krH"></div><div class="krsub" id="krSub"></div><div class="krrush"><div><i id="krR"></i></div></div><div class="krban" id="krB" hidden></div></div><div id="krov"></div></div>';
 const w=document.getElementById('krw');krOrient();w.addEventListener('click',krClick);
 const c=document.getElementById('krc');c.addEventListener('pointerdown',krPD);addEventListener('pointerup',krPU);addEventListener('pointercancel',krPU);
 addEventListener('keydown',krKD);addEventListener('keyup',krKU);document.addEventListener('visibilitychange',krVis);addEventListener('blur',krBlur);
 document.documentElement.classList.add('dgon');SFX.play('whoosh');KRV.last=performance.now();KRV.raf=requestAnimationFrame(krLoop);
 if(mut)setTimeout(()=>{if(KRV.G===G&&G.t<3)krBanner(KR_MUT[mut][0],KR_MUT[mut][1]);},300);}
function krUnbind(){document.documentElement.classList.remove('dgon');removeEventListener('pointerup',krPU);removeEventListener('pointercancel',krPU);removeEventListener('keydown',krKD);removeEventListener('keyup',krKU);document.removeEventListener('visibilitychange',krVis);removeEventListener('blur',krBlur);cancelAnimationFrame(KRV.raf);}
function krVis(){if(document.hidden)krPauseMenu();}
function krBlur(){krPauseMenu();}
function krPD(e){if(KRV.pause)return;KRV.hold=1;KRV.tip=0;e.preventDefault();}
function krPU(){KRV.hold=0;}
const KR_KEYS={' ':1,arrowup:1,w:1,spacebar:1};
function krKD(e){const k=e.key.toLowerCase();if(KR_KEYS[k]){KRV.hold=1;KRV.tip=0;e.preventDefault();}if(k==='escape'||k==='p'){if(KRV.ov==='pause')krResume();else krPauseMenu();}}
function krKU(e){if(KR_KEYS[e.key.toLowerCase()])KRV.hold=0;}

function krOrient(){const w=document.getElementById('krw');if(!w)return;const on=krAcc().view!=='port'&&innerHeight>innerWidth;if(w.classList.contains('krrot')!==on)w.classList.toggle('krrot',on);}
function krLoop(now){const G=KRV.G;if(!G||!document.getElementById('krc'))return krUnbind();krOrient();KRV.raf=requestAnimationFrame(krLoop);
 let dt=(now-KRV.last)/1000;KRV.last=now;if(dt>.25)dt=.25;
 if(!KRV.pause&&!KRV.done){let left=dt;while(left>0){const s=Math.min(.033,left);left-=s;krStep(G,s,KRV.hold);if(G.dead)break;}krEvents();}
 if(KRV.banT>0)KRV.banT-=dt;krDraw(now/1000);KRV.hudT-=dt;if(KRV.hudT<=0){KRV.hudT=.1;krHud();}}
function krBanner(t,s){const b=document.getElementById('krB');if(!b)return;b.hidden=false;b.innerHTML='<b>'+t+'</b>'+(s?'<small>'+s+'</small>':'');KRV.banT=2.4;}
function krEvents(){const G=KRV.G;for(const e of G.ev.splice(0)){
  if(e.k==='stage'){krBanner(e.st+' 스테이지',KR_ZONES[(e.st-1)%5]+((e.st-1)%5===0&&e.st>1?' · 더 빨라져요!':''));SFX.play('up');}
  else if(e.k==='rush'){SFX.play('magic');}else if(e.k==='ascstart'){krBanner('승천 타임!','천도복숭아가 쏟아져요');SFX.play('fanfare');}
  else if(e.k==='hurt'){SFX.play('thud');if(navigator.vibrate)try{navigator.vibrate(40);}catch(x){}}
  else if(e.k==='block'){SFX.play('tap');}else if(e.k==='shield'){SFX.play('ok');}
  else if(e.k==='revive'){krBanner('기사회생!','다시 날아올라요');SFX.play('fanfare');}
  else if(e.k==='golden'){SFX.play('coins');}
  else if(e.k==='day'){krBanner('낮','복숭아 점수 +30%');}else if(e.k==='night'){krBanner('밤','부수기 점수 +50%');}
  else if(e.k==='heal'){SFX.play('ok');}
  else if(e.k==='end'){return krFinish();}}}
function krHud(){const G=KRV.G,$=id=>document.getElementById(id);if(!$('krS'))return;
 dgSet('krS',fmt(Math.floor(G.score)));dgSet('krSt',G.stage+'');dgSet('krZn',KR_ZONES[G.zone]);
 const H=$('krH'),n=G.p.mhp,f=G.p.hp,key=n+':'+Math.ceil(f*4);if(H._k!==key){H._k=key;let h='';for(let i=0;i<n;i++){const v=Math.max(0,Math.min(1,f-i));h+='<span class="krht"><img class="px" src="i/kr/kr_heart_empty.png" alt=""><img class="px full" src="i/kr/kr_heart_full.png" alt="" style="clip-path:inset(0 '+Math.round((1-v)*100)+'% 0 0)"></span>';}H.innerHTML=h;}
 const sb=(G.p.sh>0?'<span>보호막 ×'+G.p.sh+'</span>':'')+(G.rev>0?'<span>기사회생 ×'+G.rev+'</span>':'');const SB=$('krSub');if(SB&&SB._h!==sb){SB._h=sb;SB.innerHTML=sb;}
 const R=$('krR'),v=G.rush>0?G.rush/G.rushMax:G.rushC/(G.C.rushT*G.M.rushT);if(R){R.style.width=Math.round(Math.min(1,v)*100)+'%';R.classList.toggle('on',G.rush>0);}
 if(KRV.banT<=0&&!$('krB').hidden)$('krB').hidden=true;}

/* --- 그리기 --- */
function krDraw(T){const cv=document.getElementById('krc');if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;
 if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
 const c=cv.getContext('2d'),G=KRV.G,p=G.p,M=G.M,z=Math.min(H/KR_VH,W/480),oy=Math.max(0,H-KR_VH*z);G.vw=W/z;c.setTransform(dpr,0,0,dpr,0,0);c.imageSmoothingEnabled=false;
 let sx=0,sy=0;if(G.shake>0){sx=(Math.random()-.5)*10;sy=(Math.random()-.5)*10;}if(M.sway)sy+=Math.sin(T*1.3)*7*z;
 // 배경 (구간별, 넘어갈 때 1.5초 섞기)
 const zt=G.t%KR_STAGE,prevZ=(G.zone+4)%5,fade=G.stage>1&&zt<1.5?zt/1.5:1;
 const drawBg=(zi,a)=>{const im=krI('bg'+(zi+1));c.globalAlpha=a;if(im){const bw=im.width*H/im.height,off=-((G.dist*.45)%bw);for(let x=off;x<W;x+=bw)c.drawImage(im,x,0,bw+1,H);}else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,['#8fd0ff','#ffb27a','#4a4466','#1b2350','#ffe7a8'][zi]);g.addColorStop(1,['#e8f6ff','#ffe1c8','#76708e','#3a3f7a','#fff6dc'][zi]);c.fillStyle=g;c.fillRect(0,0,W,H);}c.globalAlpha=1;};
 if(fade<1)drawBg(prevZ,1);drawBg(G.zone,fade);
 if(krNight(G)){const ph=(G.t%20);c.fillStyle='rgba(16,20,60,'+(.38*Math.min(1,ph/1.2,(20-ph)/1.2))+')';c.fillRect(0,0,W,H);}
 if(G.asc>0){c.fillStyle='rgba(255,230,150,'+(.18+.06*Math.sin(T*6))+')';c.fillRect(0,0,W,H);}
 if(G.rush>0&&G.st>=7){c.fillStyle=({fire:'rgba(255,90,40,.12)',water:'rgba(60,150,255,.12)',wood:'rgba(80,200,90,.12)',metal:'rgba(220,230,255,.14)',earth:'rgba(200,150,70,.14)',yin:'rgba(130,80,220,.16)',yang:'rgba(255,210,100,.16)'})[G.el];c.fillRect(0,0,W,H);}
 c.save();c.translate(sx,sy+oy);c.scale(z,z);const VW=G.vw;
 // 아래 구름 띠
 const fl=krI('floor');if(fl){const fh=110,fw=fl.width*fh/fl.height,off=-((G.dist)%fw);c.globalAlpha=.95;for(let x=off;x<VW;x+=fw)c.drawImage(fl,x,KR_VH-fh+18,fw+1,fh);c.globalAlpha=1;}
 // 속도감: 바람 줄기와 빠르게 스치는 구름 조각
 {const sp=krSpeed(G),n=G.rush>0||G.asc>0?22:10;c.strokeStyle='rgba(255,255,255,'+(G.rush>0?.7:.45)+')';c.lineWidth=2;
  for(let i=0;i<n;i++){const h=dgHash(i,7),y=30+h*(KR_VH-80),len=40+h*90*(sp/320),x=VW-((G.dist*(1.2+h*.8)+i*173)%(VW+200));c.beginPath();c.moveTo(x,y);c.lineTo(x+len,y);c.stroke();}
  for(let i=0;i<5;i++){const h=dgHash(i,31),y=KR_VH-60-h*120,x=VW-((G.dist*1.6+i*397)%(VW+260))+130,r=16+h*22;c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x,y,r*1.8,r*.7,0,0,7);c.ellipse(x+r,y-r*.35,r,r*.6,0,0,7);c.fill();}}
 // 번개
 for(const o of G.O){if(o.k!=='bolt')continue;if(o.warn>0){if(M.boltHide)continue;const wi=krI('warn');c.globalAlpha=.55+.45*Math.sin(T*20);if(wi){c.save();c.translate(o.x,KR_VH/2);c.rotate(Math.PI/2);c.drawImage(wi,-KR_VH/2,-10,KR_VH,20);c.restore();}else{c.setLineDash([10,8]);c.strokeStyle='#ffe066';c.lineWidth=3;c.beginPath();c.moveTo(o.x,0);c.lineTo(o.x,KR_VH);c.stroke();c.setLineDash([]);}c.globalAlpha=1;}
  else if(o.strike>0){const bi=krI('bolt'),pr=1-o.strike/.45;if(bi){const fw=bi.width/8,f=Math.min(7,Math.floor(pr*8));c.drawImage(bi,f*fw,0,fw,bi.height,o.x-60,0,120,KR_VH);}else{c.strokeStyle='#fff6a0';c.lineWidth=8;c.beginPath();c.moveTo(o.x,0);for(let y=0;y<KR_VH;y+=60)c.lineTo(o.x+(Math.random()-.5)*30,y);c.stroke();}}}
 // 획득물
 for(const q of G.K){const gd=q.k==='peach_gold',k=gd?'peach':q.k,s=k==='peach'?(gd?40:34):k==='peach_big'?54:k==='pearl'?56:k==='heart'?46:34,im=krSpr(k,s,s),bob=Math.sin(T*5+q.x*.05)*3;
  if(gd){c.fillStyle='rgba(255,215,80,'+(.45+.2*Math.sin(T*8+q.x))+')';c.beginPath();c.arc(q.x,q.y+bob,s*.62,0,7);c.fill();}
  if(im)c.drawImage(im,q.x-s/2,q.y-s/2+bob,s,s);else{c.fillStyle={peach:'#ffb3c6',peach_big:'#ff8fb0',heart:'#e5484d',coin:'#ffd36e',pearl:'#bfe3ff'}[k];c.beginPath();c.arc(q.x,q.y+bob,s/2.4,0,7);c.fill();}
  if(gd){c.strokeStyle='#ffd34d';c.lineWidth=3;c.beginPath();c.arc(q.x,q.y+bob,s*.55,0,7);c.stroke();}}
 // 장애물
 for(const o of G.O){if(o.k==='bolt'||o.hit)continue;
  if(o.k==='pillar'){const im=krSpr('o_pillar',o.w+30,o.h);if(im){c.save();c.translate(o.x+o.w/2,o.y+o.h/2);if(o.top)c.scale(1,-1);c.drawImage(im,-(o.w+30)/2,-o.h/2,o.w+30,o.h);c.restore();}else{c.fillStyle='#5a5470';c.fillRect(o.x,o.y,o.w,o.h);}continue;}
  const s=o.r*2.9,im=krSpr('o_'+o.k,s,s);c.save();c.translate(o.x,o.y);if(o.k==='whirl')c.rotate(Math.sin(T*8)*.15);if(o.k==='kite')c.rotate(Math.sin(T*3+o.id)*.12);
  if(im)c.drawImage(im,-s/2,-s/2,s,s);else{c.fillStyle={goblin:'#7a5cc8',kite:'#e8d8b0',talisman:'#ffd36e',whirl:'#b8e0ff',thunder:'#4a4466',meteor:'#ff7a3d',wisp:'#8a7cff'}[o.k]||'#888';c.beginPath();c.arc(0,0,o.r,0,7);c.fill();}c.restore();}
 // 환수 + 근두운
 const px=krPX(G),cl=krSpr(krCloud(),120,60),tr=krI('trail'),grd=p.y>=KR_VH-97,tilt=Math.max(-.25,Math.min(.25,p.vy/1600))+(grd?-.06+Math.sin(T*22)*.05:-.04),rb=grd?Math.abs(Math.sin(T*18))*-6:Math.sin(T*6)*3;
 if(grd&&!KRV.pause){KRV.puT=(KRV.puT||0)-1/60;if(KRV.puT<=0){KRV.puT=.08;(KRV.pu=KRV.pu||[]).push({x:px-50,y:p.y+56,t:0});}}
 for(const q of (KRV.pu||[])){q.t+=1/60;q.x-=krSpeed(G)/60;c.fillStyle='rgba(255,255,255,'+Math.max(0,.75-q.t*1.5)+')';c.beginPath();c.arc(q.x,q.y-q.t*20,8+q.t*26,0,7);c.fill();}KRV.pu=(KRV.pu||[]).filter(q=>q.t<.5);
 if(tr){const fw=tr.width/8,f=Math.floor(T*14)%8;c.globalAlpha=.85;c.drawImage(tr,f*fw,0,fw,tr.height,px-118,p.y+4,80,80);c.globalAlpha=1;}
 // 고속질주 잔상(4단계+)
 if(G.rush>0&&G.st>=4){for(let i=1;i<=3;i++){c.globalAlpha=.18/i;const pi=KRV.petImg;if(pi&&pi.complete&&pi.naturalWidth)c.drawImage(pi,px-36-i*26,p.y-58,72,72);}c.globalAlpha=1;}
 if(G.rush>0){const awk=G.st>=10,k='rush_'+G.el+(awk?'2':''),im=krI(k)||krI('rush_'+G.el),sz=(awk?280:G.st>=7?250:G.st>=4?220:200);if(im){const fw=im.width/8,f=Math.floor(T*14)%8;c.drawImage(im,f*fw,0,fw,im.height,px-sz*.62,p.y-sz/2,sz,sz);}else{c.fillStyle='rgba(255,220,120,.35)';c.beginPath();c.ellipse(px-20,p.y,120,60,0,0,7);c.fill();}}
 if(G.asc>0){const im=krI('ascend');if(im){const fw=im.width/8,f=Math.floor(T*14)%8;c.drawImage(im,f*fw,0,fw,im.height,px-200,p.y-130,300,260);}}
 c.save();c.translate(px,p.y+rb);c.rotate(tilt);if(p.inv>0&&Math.floor(T*16)%2)c.globalAlpha=.45;
 if(cl)c.drawImage(cl,-60,8,120,60);else{c.fillStyle='#fff';c.beginPath();c.ellipse(0,26,52,18,0,0,7);c.fill();}
 const pi=KRV.petImg;if(pi&&pi.complete&&pi.naturalWidth){const fl2=!FACE_R.has(KRV.pet.no);c.save();if(fl2)c.scale(-1,1);c.drawImage(pi,-38,-50,76,76);c.restore();}
 c.restore();c.globalAlpha=1;
 if(p.sh>0){c.strokeStyle='rgba(150,230,255,'+(.6+.25*Math.sin(T*5))+')';c.lineWidth=4;c.fillStyle='rgba(170,235,255,.16)';c.beginPath();c.arc(px,p.y-4,58,0,7);c.fill();c.stroke();}
 // 효과
 for(const f of G.FX){const pr=f.t/f.life;
  if(f.k==='pts'){c.globalAlpha=1-pr;c.font='bold 22px sans-serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#5a2a10';c.fillStyle='#ffe066';const ty=f.y-pr*40;c.strokeText('+'+f.v,f.x,ty);c.fillText('+'+f.v,f.x,ty);c.globalAlpha=1;continue;}
  if(f.k==='tok'){const im=krSpr('coin',30,30);c.globalAlpha=1-pr;if(im)c.drawImage(im,f.x-15,f.y-15-pr*40,30,30);c.globalAlpha=1;continue;}
  if(f.k==='shield'){c.strokeStyle='rgba(150,230,255,'+(1-pr)+')';c.lineWidth=6;c.beginPath();c.arc(f.x,f.y,50+pr*40,0,7);c.stroke();continue;}
  const k=f.k==='smash'?'hit':f.k,im=krI(k);if(im){const fw=im.width/8,fr=Math.min(7,Math.floor(pr*8)),s=f.k==='smash'?110:80;c.drawImage(im,fr*fw,0,fw,im.height,f.x-s/2,f.y-s/2,s,s);}else{c.strokeStyle='rgba(255,255,255,'+(1-pr)+')';c.lineWidth=3;c.beginPath();c.arc(f.x,f.y,20+pr*30,0,7);c.stroke();}}
 if(G.rush>0&&G.st>=10&&G.rush<.3){c.fillStyle='rgba(255,255,255,'+(.5*(1-G.rush/.3))+')';c.fillRect(0,0,VW,KR_VH);}
 c.restore();
 // 시작 안내
 if(KRV.tip>0&&!KRV.pause){KRV.tip-=1/60;const ti=krI('tap'),s=Math.min(110,H*.2);c.globalAlpha=Math.min(1,KRV.tip);if(ti)c.drawImage(ti,W*.55-s/2,H*.5-s/2+Math.sin(T*6)*6,s,s);c.font='bold '+Math.max(14,Math.round(H*.035))+'px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='#1a2a3a';c.lineWidth=4;const tx='누르고 있으면 떠올라요';c.strokeText(tx,W*.55,H*.5+s*.75);c.fillText(tx,W*.55,H*.5+s*.75);c.globalAlpha=1;}}

/* --- 겹창 --- */
function krOv(h,cls){const o=document.getElementById('krov');if(o)o.innerHTML=h?'<div class="dgovb krovb '+(cls||'')+'">'+h+'</div>':'';}
function krPauseMenu(){if(!KRV.G||KRV.done||KRV.ov)return;KRV.pause=1;KRV.ov='pause';KRV.hold=0;const G=KRV.G;
 krOv('<div class="krpanel"><h3 class="serif">잠시 멈춤</h3><div class="dgpst"><span>점수<b>'+fmt(Math.floor(G.score))+'</b></span><span>스테이지<b>'+G.stage+'</b></span><span>복숭아<b>'+(G.peach+G.big)+'</b></span><span>엽전<b>'+G.tok+'</b></span></div><div class="dgbtns"><button class="btn teal" data-krb="resume">계속하기</button><button class="btn soft" data-krb="quit">그만하기</button></div></div>','pause');}
function krResume(){if(KRV.done)return;KRV.ov='';KRV.pause=0;krOv('');KRV.last=performance.now();}
function krClick(e){const t=e.target.closest('[data-krb]');e.stopPropagation();if(!t)return;const a=t.dataset.krb,G=KRV.G;if(!G)return;SFX.play('tap');
 if(a==='pause')return krPauseMenu();if(a==='resume')return krResume();
 if(a==='quit'){KRV.ov='quitc';return krOv('<div class="krpanel"><h3 class="serif">그만할까요?</h3><p>지금까지 점수 <b>'+fmt(Math.floor(G.score))+'</b>, '+G.stage+' 스테이지 보상을 받고 끝나요.</p><div class="dgbtns"><button class="btn teal" data-krb="resume">계속하기</button><button class="btn soft" data-krb="quitok">그만하고 보상 받기</button></div></div>','pause');}
 if(a==='quitok'){G.quit=1;return krFinish();}
 if(a==='close'){krUnbind();KRV.G=null;closeLayer();render();}}
function krFinish(){const G=KRV.G;if(!G||KRV.done)return;KRV.done=1;KRV.pause=1;KRV.ov='end';KRV.hold=0;
 const K=krAcc(),d=accDaily(),r=krReward(G,krCoinLeft(),{tok:mgM('krTok'),coin:mgM('krCoin'),rlc:relicV('krcoin')}),wk=weekKey(now());
 acc.coins=(acc.coins||0)+r.coins;d.krCoin=(d.krCoin||0)+r.coins;K.tok+=r.tok;K.best=Math.max(K.best||0,r.score);
 if(K.wk!==wk){K.wk=wk;K.wbest=0;}const rec=r.score>(K.wbest||0);if(rec)K.wbest=r.score;save();
 if(rec&&krScoreOk(r.score,r.t)){const p=KRV.pet;db.doc('krweek/'+wk+'/s/'+acc.uid).set({uid:acc.uid,nick:acc.nick||acc.id,score:r.score,stage:r.stage,t:r.t,no:p?p.no:0,mut:G.mut||'',at:Date.now()}).then(()=>{KRV.rankT[wk]=0;}).catch(()=>{});}
 SFX.play(rec?'fanfare':'ok');
 krOv('<div class="krres">'+krImg('result','krbg')+'<div class="krrt"><h3 class="serif">'+(rec?'이번 주 최고 기록!':G.quit?'수고했어요':'추락했어요')+'</h3></div>'+
  '<div class="krbig"><small>점수</small><b>'+fmt(r.score)+'</b></div>'+
  '<div class="dgstat krst"><span>스테이지<b>'+r.stage+'</b></span><span>비행 시간<b>'+dgClock(r.t)+'</b></span><span>천도복숭아<b>'+r.peach+'</b></span></div>'+
  '<ul class="krrw"><li><img class="px" src="i/ui/icon_coin.png" alt="">환수코인 <b>+'+r.coins+'</b>'+(r.full?' <small>(오늘 받을 수 있는 코인을 다 받았어요)</small>':'')+'</li><li><img class="px" src="i/kr/kr_coin.png" alt="">엽전 <b>+'+r.tok+'</b> <small>'+(r.tok>r.tokBase?'이벤트 '+mgM('krTok')+'배 · ':'')+'갈래 트리·부적에 써요</small></li></ul>'+
  '<button class="btn teal" data-krb="close">확인</button></div>','end');}

/* --- 비서 · 버튼 --- */
function krRefill(){if(krLeft()>0)return toast('아직 오늘 입장 횟수가 남아 있어요.');if(!take('sec_kr'))return;const d=accDaily();d.krBonus=(d.krBonus||0)+1;save();SFX.play('magic');toast('근두운 질주 입장이 1번 늘었어요!');render();}
document.addEventListener('click',e=>{const t=e.target.closest('[data-kr],[data-krfill]');if(!t||t.disabled||t.closest('#krw'))return;e.stopPropagation();
 if(t.dataset.krfill)return krRefill();const a=t.dataset.kr,k=t.dataset.k,i=+t.dataset.i;SFX.play('tap');
 if(a==='view'){krAcc().view=t.dataset.v;save();return render();}if(a==='tab'){KRV.tab=t.dataset.t;return render();}
 if(a==='start')return krStart();if(a==='node')return krNodePop(k);if(a==='learn')return krLearn(k);
 if(a==='ch')return krChPop(k);if(a==='slot'){const q=krAcc().eq[i];if(q)return krChPop(q);KRV.tab='charm';return toast('아래 "내 부적"에서 끼울 부적을 눌러 주세요.');}
 if(a==='eq')return krEquip(k,i);if(a==='uneq')return krUnequip(i);if(a==='buy')return krBuy(k);if(a==='mergep')return krMergePop(k);if(a==='merge')return krMergeDo(k);},true);

/* --- 운영자 --- */
function aKrCfg(){const C=krCfg(),main=isMain(),wk=AS.krwk||weekKey(now()),RK=KRV.rank[wk];if(!RK)krRankLoad(wk,1).then(()=>{if(MODE==='admin'&&AS.tab==='krcfg')render();});
 const n=(id,l,v,w)=>'<label class="f">'+l+'<input type="number" id="'+id+'" value="'+v+'" min="0" style="width:'+(w||72)+'px"></label>';
 const cw=weekKey(now()),last=wkPrev(weekKey(now())),fut=[0,1,2,3,4].map(i=>weekKey(now()+i*7*86400000)),fv=C.mForceWk===cw?C.mForce:'';
 const mrow=KR_MUTS.map(k=>'<label class="krmrow"><input type="checkbox" class="krMOn" value="'+k+'"'+(C.mOff.includes(k)?'':' checked')+'>'+krImg('m_'+k)+'<span><b>'+KR_MUT[k][0]+'</b><small>'+KR_MUT[k][1]+'</small></span></label>').join('');
 return '<div class="card adm"><h2>근두운 질주</h2>'+admOpenRow('kr',C.open)+
 '<h3 class="serif adh3">설정</h3><label class="f gmchk" style="color:inherit;margin:4px 0"><input type="checkbox" id="krWr"'+(C.wreset?' checked':'')+'>매주 일요일 오전 6시에 갈래 트리 초기화 (남은 엽전은 그대로, 트리에 쓴 엽전은 아래 한도까지 돌려줌)</label><div class="admrow">'+n('krCa','돌려줄 엽전 한도',C.carry)+n('krD','하루 입장',C.daily)+n('krP','스테이지당 코인',C.perStage)+n('krM','하루 코인 상한',C.dailyCap)+n('krR','고속질주 간격(초)',C.rushT)+n('krDr','체력 감소 %',C.drain)+n('krO','장애물 양 %',C.obst)+'</div>'+
 '<h3 class="serif adh3">주간 변이</h3><p class="muted">체크한 변이 중에서 매주 하나가 정해져요 (같은 주에는 모두 같은 변이). 아래에서 이번 주만 직접 고를 수도 있어요.</p><div class="krmgrid">'+mrow+'</div>'+
 '<div class="admrow"><label class="f">이번 주('+cw+') 변이<select id="krMF"><option value="">자동 (무작위)</option><option value="none"'+(fv==='none'?' selected':'')+'>변이 없음</option>'+KR_MUTS.map(k=>'<option value="'+k+'"'+(fv===k?' selected':'')+'>'+KR_MUT[k][0]+'</option>').join('')+'</select></label></div>'+
 '<p class="muted">미리 보기: '+fut.map((w,i)=>{const m=krMutOf(w,C);return (i?w:'이번 주')+' <b>'+(m?KR_MUT[m][0]:'없음')+'</b>';}).join(' · ')+'</p>'+
 (main?'<div class="admrow"><button class="btn soft sm" data-x="krDef">기본값</button><button class="btn teal sm" data-x="krSave">저장</button></div>':'<p class="muted">보조 운영자는 볼 수만 있어요.</p>')+
 '<h3 class="serif adh3">주간 랭킹</h3><div class="admrow"><button class="btn '+(wk===cw?'teal':'soft')+' sm" data-x="krWk" data-w="'+cw+'">이번 주</button><button class="btn '+(wk===last?'teal':'soft')+' sm" data-x="krWk" data-w="'+last+'">지난주</button><span class="muted">'+wk+' 주</span>'+(RK&&RK.settled?'<b style="color:#2b6a4e">정산 완료</b>':'')+'</div>'+
 (RK?'<table class="t"><tr><th>순위</th><th>닉네임</th><th>점수</th><th>스테이지</th><th>시간</th><th></th></tr>'+RK.list.slice(0,50).map((r,i)=>'<tr'+(krScoreOk(r.score,r.t)?'':' style="background:#fde8e6"')+'><td>'+(i+1)+'</td><td>'+esc(r.nick)+'</td><td>'+fmt(r.score)+'</td><td>'+r.stage+'</td><td>'+dgClock(r.t)+'</td><td>'+(main?'<button class="btn red sm" data-x="krDel" data-u="'+r.uid+'">삭제</button>':'')+'</td></tr>').join('')+'</table>'+(RK.list.length?'':'<p class="muted">기록이 없어요.</p>'):'<p class="muted">불러오는 중…</p>')+
 '<p class="muted">빨간 줄은 플레이 시간에 비해 점수가 너무 높은 의심 기록이에요.</p>'+
 '<h3 class="serif adh3">주간 랭킹 보상</h3><div style="overflow-x:auto"><table class="t"><tr><th>순위</th><th>환수코인</th><th>기운세트</th><th>음양알</th><th>엽전</th><th>무작위 부적 수</th><th>부적 단계</th></tr>'+krTiers().map((t,i)=>{const r=t[3],c=(id,v,mx)=>'<td><input type="number" id="'+id+i+'" value="'+v+'" min="0"'+(mx!=null?' max="'+mx+'"':'')+' style="width:64px"></td>';return '<tr><td>'+t[0]+'</td>'+c('krTc',r.c)+c('krTk',r.ki)+c('krTy',r.yy,3)+c('krTt',r.tok)+c('krTh',r.ch,5)+c('krTl',r.cl,5)+'</tr>';}).join('')+'</table></div><p class="muted">보상 칸도 위 [저장]을 눌러야 적용돼요. 엽전·부적은 우편·출석·월정액 보상에서도 아이템(엽전, 부적 ○○ n강)으로 줄 수 있어요.</p>'+
 (main?'<button class="btn teal sm" data-x="krSettle"'+(wk===cw||!RK||RK.settled?' disabled':'')+'>'+wk+' 주 보상 우편 보내기</button> <span class="muted">지난주만 보낼 수 있고, 한 번만 보내져요.</span>':'')+'</div>';}
function admOpenRow(k,on){const nm=({kr:'근두운 질주',lt:'복권',dg:'도깨비 야행',sj:'삼재여의주',tm:'단체전',kb:'깐부대전',gm:'귀문방어전',oc:'원카드',rj:'환수장단',jp:'별구름 너머',yg:'요계원정대'})[k];return '<div class="admopen '+(on?'on':'')+'"><div><b>'+(on?'열려 있어요':'닫혀 있어요')+'</b><small>'+(on?'유저 메뉴에 '+nm+'이(가) 보여요.':'유저 메뉴에서 숨겨져 있어요. (테스트 모드에서는 항상 보여요)')+'</small></div>'+(isMain()?'<button class="btn '+(on?'red':'teal')+'" data-x="openTgl" data-k="'+k+'">'+(on?'닫기':'열기')+'</button>':'')+'</div>';}
MAIN_ONLY.add('krSave');MAIN_ONLY.add('krDel');MAIN_ONLY.add('krSettle');MAIN_ONLY.add('openTgl');
Object.assign(AD,{
 async openTgl(b){const k=b.dataset.k,C=k==='kr'?krCfg():k==='lt'?ltCfg():k==='sj'?sjCfg():k==='tm'?tmCfg():k==='kb'?kbCfg():k==='gm'?gmCfg():k==='oc'?ocCfg():k==='rj'?rjCfg():k==='jp'?jpCfg():k==='yg'?ygCfg():k==='pr'?prCfg():dgCfg(),on=!C.open;cfg[k]=Object.assign({},cfg[k]||{},{open:on?1:0});await saveGlobal(({kr:'근두운 질주',lt:'복권',dg:'도깨비 야행',sj:'삼재여의주',tm:'단체전',kb:'깐부대전',gm:'귀문방어전',oc:'원카드',rj:'환수장단',jp:'별구름 너머',yg:'요계원정대'})[k]+(on?' 열기':' 닫기'));render();},
 krDef(){const o=(cfg.kr&&cfg.kr.open)||0;cfg.kr={open:o};render();toast('기본값을 불러왔어요. [저장]을 눌러야 적용돼요.');},
 async krSave(){const g=id=>Math.max(0,+document.getElementById(id).value||0),T=[0,1,2,3,4],mf=document.getElementById('krMF').value;
  const off=KR_MUTS.filter(k=>!Array.from(document.querySelectorAll('.krMOn')).some(x=>x.value===k&&x.checked));
  cfg.kr=Object.assign({},cfg.kr||{},{wreset:document.getElementById('krWr').checked?1:0,carry:g('krCa'),tc:T.map(i=>g('krTc'+i)),tk:T.map(i=>g('krTk'+i)),ty:T.map(i=>Math.min(3,g('krTy'+i))),tt:T.map(i=>g('krTt'+i)),tch:T.map(i=>Math.min(5,g('krTh'+i))),tcl:T.map(i=>Math.min(5,g('krTl'+i))),
   daily:g('krD'),perStage:g('krP'),dailyCap:g('krM'),rushT:Math.max(5,g('krR')),drain:Math.max(10,g('krDr')),obst:Math.max(10,g('krO')),mOff:off,mForce:mf,mForceWk:mf?weekKey(now()):''});await saveGlobal('근두운 질주 설정 변경');},
 krWk(b){AS.krwk=b.dataset.w;krRankLoad(AS.krwk,1);render();},
 async krDel(b){const u=b.dataset.u,wk=AS.krwk||weekKey(now());if(!confirm('이 기록을 지울까요?'))return;await db.doc('krweek/'+wk+'/s/'+u).delete();log('근두운 랭킹 기록 삭제 '+wk+' '+u);await krRankLoad(wk,1);render();},
 async krSettle(){const wk=AS.krwk;if(!wk||wk===weekKey(now()))return;const meta=await db.doc('krweek/'+wk).get();if(meta.exists&&meta.data().settled)return toast('이미 정산한 주예요.');
  await krRankLoad(wk,1);const L=((KRV.rank[wk]||{}).list||[]).filter(r=>krScoreOk(r.score,r.t));const TT=krTiers(),ids=Object.keys(KR_CH);if(!confirm(wk+' 주 '+L.length+'명에게 보상 우편을 보낼까요?'))return;let ok=0;
  for(let i=0;i<L.length;i++){const r=L[i];const t=TT.find(x=>i+1>=x[1]&&i+1<=x[2]),R=t[3],items={};if(R.ki)Object.values(KI).forEach(k=>items[k]=R.ki);if(R.tok)items.kr_tok=R.tok;
   for(let j=0;j<R.ch;j++){const ck=krChKey(ids[Math.floor(Math.random()*ids.length)],R.cl);items[ck]=(items[ck]||0)+1;}
   const m=stampMail({title:'근두운 질주 주간 랭킹 보상 ('+(i+1)+'위)',msg:wk+' 주 '+(i+1)+'위 · '+fmt(r.score)+'점',coins:R.c,items,gear:[],pets:[],eggs:0,yyEggs:R.yy||0,from:'운영자'});
   try{await db.doc('accounts/'+r.uid).pushMail(m);ok++;}catch(x){}}
  await db.doc('krweek/'+wk).set({settled:1,at:Date.now(),n:ok});(KRV.rank[wk]||{}).settled=1;log('근두운 주간 정산 '+wk+' '+ok+'명');toast(ok+'명에게 보냈어요.');render();}});
if(/[?&](test|mock)/.test(location.search))window.__KR={KRV,accDaily,krStart,krFinish,krLeft,krCfg,krAcc,krRankLoad,krMods,krMergeDo,krBuy,krLearn,KR_TREE,KR_CH,KR_MUT,krMut,mgEv,go:v=>{view=v;render();},__step:krStep};
if(/[?&](test|mock)/.test(location.search))window.__DK={petStats,hitCalc,seeded,evoCheck,evoPick,dkTargets,newPet,FORMS,NAMES,GRADE_N,ELOF,DK_RULE,gCap,GAUGES,acc:()=>acc,img,skillOf,cp,hatch,DEX_N,gMigrate,isGuest,gno,go:v=>{view=v;render();}};
