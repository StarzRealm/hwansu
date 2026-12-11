/* ================= 아랫마을 섬살이 · 시제품 (v313 · PC 웹 전용) =================
   - 본 게임 마을 중심부 3단계부터 (테스트 모드는 바로) · 섬 기록은 accounts와 따로 isle/{uid} 문서 하나에 저장
   - 저장: 바뀐 게 있을 때만 5분마다 1번 + 섬에서 나갈 때 + 창을 숨길 때 (서버 쓰기 아끼기) · 2차원 배열 저장 금지
   - 3D(Three.js)는 섬에 들어갈 때만 jsdelivr에서 불러와요 · 그림은 is/ 폴더 */
const ISLE={doc:null,loading:0,dirty:0,saveAt:0,timer:0,open:0,err:null};
const IS_DIR='is/',IS_V='1';
const isImg=f=>IS_DIR+f+'.png?v='+IS_V;
/* 주민 100종: 번호|동물|이름|성별|성격 (85번부터 레어) */
const IS_RO='001|쥐|콩알|m|한량;002|쥐|쌀순|f|재잘;003|쥐|날쌘|m|장사;004|소|누렁이|m|한량;005|소|순덕|f|다정;006|소|뚝심|m|대쪽;007|호랑이|범돌|m|장사;008|호랑이|줄비|f|왈가닥;009|호랑이|호령|m|풍류;010|토끼|깡총|m|장사;011|토끼|달래|f|재잘;012|토끼|옥토|f|도도;013|용|미르|m|풍류;014|용|구름비|f|도도;015|용|여의|m|대쪽;016|뱀|스르|m|한량;017|뱀|비단|f|도도;018|뱀|똬리|f|다정;019|말|갈기|m|장사;020|말|바람결|f|왈가닥;021|말|적토|m|풍류;022|양|몽실|f|다정;023|양|뭉게|m|한량;024|양|보들|f|재잘;025|원숭이|재주|m|장사;026|원숭이|꼬리별|f|재잘;027|원숭이|산돌|m|대쪽;028|닭|홰치|m|대쪽;029|닭|삐약|f|재잘;030|닭|볏님|f|도도;031|개|누리|m|장사;032|개|복슬|f|다정;033|개|삽살|m|한량;034|돼지|넉살|m|한량;035|돼지|도담|f|왈가닥;036|돼지|통통|f|재잘;037|담비|재빛|m|장사;038|담비|윤기|f|도도;039|담비|담순|f|재잘;040|고양이|나비|f|도도;041|고양이|고등|m|풍류;042|고양이|얼룩|m|한량;043|까치|반가|f|재잘;044|까치|소식|m|다정;045|까치|깍쇠|m|대쪽;046|사슴|녹각|m|풍류;047|사슴|이슬|f|다정;048|사슴|꽃뿔|f|도도;049|거북이|느림|m|한량;050|거북이|등딱|m|대쪽;051|거북이|모래알|f|다정;052|여우|홍매|f|도도;053|여우|꾀돌|m|풍류;054|여우|불씨|f|왈가닥;055|수달|물방울|f|재잘;056|수달|수돌|m|장사;057|수달|매끈|m|한량;058|두꺼비|떡두|m|대쪽;059|두꺼비|복덩이|m|한량;060|두꺼비|두실|f|왈가닥;061|두루미|학선|m|풍류;062|두루미|단정|f|도도;063|두루미|백설|f|다정;064|곰|웅이|m|한량;065|곰|우직|m|장사;066|곰|곰실|f|다정;067|참새|짹돌|m|장사;068|참새|조잘|f|재잘;069|참새|방앗|f|왈가닥;070|까마귀|까망|m|대쪽;071|까마귀|흑단|f|도도;072|까마귀|오작|m|풍류;073|삵|살쾡|m|장사;074|삵|점박|m|대쪽;075|삵|들녘|f|왈가닥;076|다람쥐|도토|m|한량;077|다람쥐|알밤|f|재잘;078|다람쥐|볼우물|f|다정;079|부엉이|부엉|m|대쪽;080|부엉이|밤별|f|다정;081|부엉이|졸음|m|한량;082|고슴도치|밤송이|f|재잘;083|고슴도치|가시|m|장사;084|고슴도치|도치|m|다정;085|주작|적휘|m|풍류;086|주작|홍란|f|도도;087|청룡|청운|m|대쪽;088|청룡|벽하|f|다정;089|현무|묵산|m|한량;090|현무|흑비|f|도도;091|백호|설백|m|장사;092|백호|은월|f|왈가닥;093|기린|인후|m|다정;094|기린|서린|f|재잘;095|해태|정의|m|대쪽;096|해태|해랑|f|왈가닥;097|삼족오|금오|m|풍류;098|삼족오|햇살|f|재잘;099|황룡|황보|m|한량;100|황룡|금비|f|도도'.split(';').map(s=>{const [n,sp,nm,g,p]=s.split('|');return{id:'v'+n,sp,nm,g,p,rare:+n>84};});
const isRes=id=>IS_RO.find(r=>r.id===id)||IS_RO[0];
/* 성격별 대사 ({나} = 플레이어 이름, {섬} = 섬 이름) */
const IS_LINES={
 한량:['오늘은 바람이 딱 낮잠 자기 좋은 날이야. 너도 한숨 자 둬.','{나}, 서두를 거 없어. 섬은 어디 안 도망가.','바닷가에 누워 구름 세다가 서른까지 세고 잠들었지 뭐야.','배고프다… 누가 감 하나 툭 떨어뜨려 주면 좋겠다.'],
 재잘:['있잖아 있잖아, 어제 바닷가에서 엄청 큰 조개 봤어!','{나}! 오늘 머리 모양 바꿨지? 아니라고? 그럼 내가 착각했나 봐!','{섬} 소문 들었어? 아, 아직 소문이 없구나. 우리가 만들자!','나 오늘 벌써 세 명이랑 수다 떨었어. 너가 네 번째야!'],
 장사:['{나}, 나뭇가지 모으면 쓸 데가 많아. 버리지 말고 챙겨 둬.','엽전은 한 푼 두 푼 모으는 거야. 티끌 모아 태산!','이 섬에 장이 서면 내가 제일 먼저 좌판 펼 거야.','좋은 물건은 보는 눈이 있어야 알아보는 법이지.'],
 다정:['{나}, 오늘 밥은 잘 챙겨 먹었어? 꼭 먹어야 해.','바람이 차다. 따뜻하게 입고 다녀.','{섬}에 와 줘서 고마워. 덕분에 하루가 즐거워.','힘든 일 있으면 언제든 나한테 말해.'],
 대쪽:['아침에 일찍 일어나 섬을 한 바퀴 돌았지. 하루의 시작은 그래야 해.','{나}, 잡초는 보이는 대로 뽑는 게 도리야.','약속은 꼭 지키는 거다. 알겠지?','바르게 걷고 바르게 먹으면 몸도 바르게 된다.'],
 풍류:['파도 소리에 맞춰 장단을 쳐 보면 시가 절로 나와.','달 뜨는 밤에 바닷가에 가 봐. 그 풍경은 그림이야.','{나}, 오늘 하늘빛은 쪽빛이 아니라 옥빛이구나.','이 섬엔 노래가 있어. 귀 기울이면 들려.'],
 도도:['흥, 오늘 내 옷 어때? 당연히 예쁘지?','{나}, 그 꽃은 내 쪽이 더 잘 어울려.','{섬}도 이제 나 덕분에 좀 품위가 생겼지.','먼지 묻히고 다니지 마. 섬 체면이 있지.'],
 왈가닥:['달리기 시합할래? 저기 바위까지! 땅!','{나}! 나 방금 나무에 매달렸다가 떨어졌어! 하나도 안 아파!','심심해! 뭐 재밌는 거 없어?','바다에 뛰어들고 싶은데 아직 너무 차갑대.']};
const IS_HELLO=['안녕, {나}!','어, {나} 왔구나!','{나}, 좋은 하루!'];
/* 주머니 아이템 (아이콘 시트 · 칸 번호) */
const IS_ITEM={weed:{n:'잡초',s:'is_icon_mat2',i:0},branch:{n:'나뭇가지',s:'is_icon_mat1',i:3},clam:{n:'바지락 껍데기',s:'is_icon_mat2',i:2},conch:{n:'소라 껍데기',s:'is_icon_mat2',i:3},scallop:{n:'가리비 껍데기',s:'is_icon_mat2',i:4}};
function isleOpen(){return MODE==='player'&&!!acc&&(TEST||(typeof centerLv==='function'&&centerLv()>=(typeof isCfg==='function'?isCfg().open:3)));}
function isleResN(){const c=typeof centerLv==='function'?centerLv():3;return c>=6?10:c>=5?6:c>=4?4:2;}
function isHash(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
function isRng(seed){let a=seed>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/* 처음 섬: 주민 2명은 서로 다른 동물(레어 제외) */
function isleFresh(){const seed=isHash((acc.uid||'x')+'isle'),r=isRng(seed),pool=IS_RO.filter(x=>!x.rare),res=[];
 while(res.length<2){const p=pool[Math.floor(r()*pool.length)];if(!res.some(id=>isRes(id).sp===p.sp))res.push(p.id);}
 return{v:1,uid:acc.uid,name:'',suf:'섬',pl:'',seed,lay:0,res,day:'',got:[],pk:{},pun:0,merit:0,loanM:5000,loan:0,hs:0,own:['base'],dex:'',cdex:'',farm:[],obj:[],room:[],npc:{},wgot:[],px:null,pz:null,t:0};}
function isleDay(){const d=ISLE.doc,k=dayKey(now());if(d.day!==k){d.day=k;d.got=[];ISLE.dirty=1;}return k;}
async function isleLoad(){if(ISLE.doc)return ISLE.doc;if(!db||!acc)throw new Error('no db');
 const s=await db.doc('isle/'+acc.uid).get();ISLE.doc=s.exists?Object.assign(isleFresh(),s.data()):isleFresh();
 if(!Array.isArray(ISLE.doc.got))ISLE.doc.got=[];if(!ISLE.doc.pk||typeof ISLE.doc.pk!=='object')ISLE.doc.pk={};isleDay();return ISLE.doc;}
/* 저장: 바뀐 게 있을 때만 · force=나갈 때·창 숨길 때 */
async function isleSave(force){const d=ISLE.doc;if(!d||!db||MODE!=='player'||ISLE.lost||(typeof S!=='undefined'&&S.kicked))return;
 if(!ISLE.dirty)return;if(!force&&Date.now()-ISLE.saveAt<5*MIN)return;
 ISLE.dirty=0;ISLE.saveAt=Date.now();d.t=Date.now();
 try{await db.doc('isle/'+acc.uid).set(JSON.parse(JSON.stringify(d)));ISLE.err=null;}catch(e){ISLE.dirty=1;ISLE.err=(e&&(e.code||e.message))||'error';console.warn('isleSave',e);}}
const isPun=p=>{p=Math.max(0,Math.floor(p||0));const n=Math.floor(p/100),j=Math.floor(p%100/10),u=p%10;return (n?n.toLocaleString('ko-KR')+'냥 ':'')+(j?j+'전 ':'')+(u||(!n&&!j)?u+'푼':'').trim();};
const isleName=()=>{const d=ISLE.doc;return d&&d.name?d.name+d.suf:'이름 없는 섬';};
/* ----- 화면 ----- */
function vIsle(){
 if(!isleOpen())return '<section class="card"><h2>아랫마을 섬살이</h2><p class="muted">마을 중심부를 3단계로 올리면 섬으로 건너갈 수 있어요.</p><button class="btn" data-view="village">마을로</button></section>';
 if(JM_MOBILE())return '<section class="card"><h2>아랫마을 섬살이</h2><p class="warn">섬살이는 PC 웹에서만 할 수 있어요. 키보드로 걸어 다니는 3D 화면이라 모바일은 아직 지원하지 않아요.</p><button class="btn" data-view="village">마을로</button></section>';
 if(!ISLE.open&&!ISLE.err)setTimeout(isleEnter,0);
 return '<section class="card"><h2>아랫마을 섬살이</h2><p class="muted">'+(ISLE.err?'섬을 여는 중 문제가 생겼어요: '+esc(ISLE.err):'섬으로 건너가는 중이에요…')+'</p>'+(ISLE.err?'<button class="btn" data-isretry="1">다시 시도</button> ':'')+'<button class="btn" data-view="village">마을로</button></section>';}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-isretry]')){ISLE.err=null;render();}});
function isleCss(){if(document.getElementById('isleCss'))return;const st=document.createElement('style');st.id='isleCss';st.textContent=
 '#isleOv{position:fixed;inset:0;z-index:950;background:#0b0d10;overflow:hidden;font-family:inherit;color:#f4ead2;user-select:none;-webkit-user-select:none}'+
 '#isleOv canvas.cv{position:absolute;inset:0;width:100%;height:100%;display:block;outline:none}'+
 '#isleOv .ui{position:absolute;text-shadow:0 1px 2px #000,0 0 6px rgba(0,0,0,.6);font-weight:700}'+
 '#isleOv .clk{top:16px;left:20px;font-size:14px;line-height:1.5}#isleOv .clk b{font-size:clamp(20px,2.4vw,28px);letter-spacing:1px}#isleOv .clk small{display:block;font-weight:400;opacity:.85}'+
 '#isleOv .mon{top:16px;right:20px;text-align:right;font-size:16px;line-height:1.7}#isleOv .mon .btns{display:flex;gap:6px;justify-content:flex-end;margin-top:6px}'+
 '#isleOv .ib{background:rgba(30,22,14,.78);border:2px solid #c9a76a;color:#f4ead2;border-radius:8px;padding:5px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}#isleOv .ib:hover{border-color:#ffd36e}'+
 '#isleOv .coin{display:inline-block;width:15px;height:15px;border-radius:50%;background:#c9a23a;border:2px solid #6b4f10;position:relative;vertical-align:-3px;margin-right:6px}#isleOv .coin:after{content:"";position:absolute;left:4px;top:4px;width:5px;height:5px;background:#2a2a2a}'+
 '#isleOv .pk{left:16px;bottom:16px;display:flex;gap:6px;flex-wrap:wrap;max-width:46vw}#isleOv .pk .sl{width:48px;height:48px;border:2px solid #c9a76a;background:rgba(30,22,14,.72);border-radius:7px;position:relative;background-repeat:no-repeat;image-rendering:pixelated}#isleOv .pk .sl i{position:absolute;right:3px;bottom:0;font-style:normal;font-size:12px}'+
 '#isleOv .hint{left:50%;bottom:18px;transform:translateX(-50%);font-size:14px;background:rgba(20,14,8,.55);padding:6px 14px;border-radius:20px;white-space:nowrap}'+
 '#isleOv .mm{right:16px;bottom:16px;width:min(17vw,170px);aspect-ratio:80/64;border:3px solid #c9a76a;border-radius:10px;overflow:hidden;box-shadow:0 0 0 2px #3b2a1a}#isleOv .mm canvas{width:100%;height:100%;image-rendering:pixelated;display:block}'+
 '#isleOv .talk{left:50%;bottom:20px;transform:translateX(-50%);width:min(720px,92vw);min-height:104px;background:rgba(246,236,212,.97);border:3px solid #6b4a2b;border-radius:14px;box-shadow:0 0 0 3px #e8d3a5,0 6px 16px rgba(0,0,0,.55);color:#3b2614;text-shadow:none;display:flex;align-items:center;gap:16px;padding:10px 22px;box-sizing:border-box}'+
 '#isleOv .talk img{width:84px;height:84px;image-rendering:pixelated;background:#e9d6ad;border-radius:10px;border:2px solid #b08a5a;flex:none}#isleOv .talk .nm{display:inline-block;background:#a3432b;color:#fff3dd;font-size:14px;padding:2px 12px;border-radius:10px;margin-bottom:6px}#isleOv .talk .tx{font-size:clamp(15px,1.6vw,19px);font-weight:500;line-height:1.5}'+
 '#isleOv .load{inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;background:#0b0d10;font-size:18px}#isleOv .load small{font-weight:400;opacity:.7}'+
 '#isleOv .modal{left:50%;top:50%;transform:translate(-50%,-50%);width:min(420px,90vw);background:rgba(246,236,212,.98);border:3px solid #6b4a2b;border-radius:14px;color:#3b2614;text-shadow:none;padding:20px;display:flex;flex-direction:column;gap:12px}'+
 '#isleOv .modal input,#isleOv .modal select{font:inherit;padding:6px 8px;border:2px solid #b08a5a;border-radius:8px;background:#fffaf0}#isleOv .modal .row{display:flex;gap:8px;align-items:center}#isleOv .modal .row input{flex:1;min-width:0}'+
 '#isleOv .toast{left:50%;top:18%;transform:translateX(-50%);background:rgba(20,14,8,.75);padding:8px 16px;border-radius:20px;font-size:15px;pointer-events:none;transition:opacity .4s}'+
 '#isleOv .ward{width:min(760px,94vw);max-height:92vh;overflow:auto}#isleOv .wb{display:flex;gap:16px;flex-wrap:wrap}#isleOv .wl{display:flex;flex-direction:column;gap:8px;align-items:center}#isleOv .wl canvas{width:144px;height:192px;image-rendering:pixelated;background:#e9d6ad;border:2px solid #b08a5a;border-radius:10px}#isleOv .wr{flex:1;min-width:260px;display:flex;flex-direction:column;gap:6px}#isleOv .sws{display:grid;grid-template-columns:repeat(12,1fr);gap:4px}#isleOv .sw{aspect-ratio:1;border:2px solid #6b4a2b;border-radius:6px;cursor:pointer;padding:0;min-width:18px}#isleOv .sw.on{outline:3px solid #ffd36e;outline-offset:1px}#isleOv .ows{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}#isleOv .ow{display:flex;flex-direction:column;align-items:center;gap:2px;background:#fffaf0;border:2px solid #d8c09a;border-radius:8px;padding:4px 2px;cursor:pointer;font:inherit;font-size:11px;color:#3b2614}#isleOv .ow canvas{width:48px;height:64px;image-rendering:pixelated}#isleOv .ow.on{border-color:#a3432b;background:#f7e2c8}#isleOv .ow.lock{opacity:.45}#isleOv .ib.on{background:#a3432b}#isleOv .cosr{display:flex;flex-direction:column;gap:3px}#isleOv .cosr b{font-size:12px}#isleOv .ow canvas[data-ck]{image-rendering:pixelated}#isleOv .vb{position:absolute;transform:translate(-50%,-100%);background:#fffaf0;border:2px solid #6b4a2b;border-radius:10px;padding:3px 8px;font-size:12px;color:#3b2614;max-width:180px;pointer-events:none;white-space:normal;text-align:center;box-shadow:0 2px 4px #0003}#isleOv .vb[hidden]{display:none}'+
 '#isleOv .tb{left:16px;bottom:16px;display:flex;gap:5px}#isleOv .tb .sl{width:48px;height:48px;border:2px solid #c9a76a;background-color:rgba(30,22,14,.78);border-radius:8px;position:relative;cursor:pointer;background-repeat:no-repeat;background-position:center;image-rendering:pixelated;color:#f4ead2;font:inherit;padding:0}#isleOv .tb .sl.on{border-color:#ffd36e;box-shadow:0 0 10px #ffd36e}#isleOv .tb .sl b{position:absolute;left:3px;top:1px;font-size:11px}#isleOv .tb .sl span{font-size:13px}#isleOv .tb .sl i{position:absolute;right:3px;bottom:0;font-style:normal;font-size:11px}'+
 '#isleOv .merv{font-size:12px;font-weight:400;opacity:.9}#isleOv .pan{width:min(720px,94vw);max-height:88vh;display:flex;flex-direction:column;padding:16px}#isleOv .pan .ph{display:flex;justify-content:space-between;align-items:center;font-size:19px}#isleOv .pan .pb{overflow:auto;display:flex;flex-direction:column;gap:10px;padding-right:4px}'+
 '#isleOv .tabs{display:flex;gap:6px;flex-wrap:wrap}#isleOv .npc{display:flex;gap:12px;align-items:center;background:#fffaf0;border:2px solid #d8c09a;border-radius:10px;padding:8px}#isleOv .npc img{width:72px;height:72px;image-rendering:pixelated;border-radius:8px;background:#e9d6ad;flex:none}#isleOv .npc p{margin:4px 0 0;line-height:1.5}#isleOv .npc .nm{background:#a3432b;color:#fff3dd;font-size:13px;padding:1px 10px;border-radius:9px}'+
 '#isleOv .rows{display:flex;flex-direction:column;gap:4px}#isleOv .rw{display:flex;gap:8px;align-items:center;justify-content:space-between;background:#fffaf0;border:1px solid #e0cfae;border-radius:8px;padding:5px 8px;font-size:14px}#isleOv .rw.ok{background:#eef6e2}#isleOv .rw .nm2{flex:1}#isleOv .rw .ib{color:#f4ead2}#isleOv .fc{width:28px;height:28px;image-rendering:pixelated;vertical-align:middle;margin-right:6px}'+
 '#isleOv .ico{display:inline-block;image-rendering:pixelated;flex:none}#isleOv .bag{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:6px}#isleOv .bi{position:relative;height:56px;border:2px solid #d8c09a;background:#fffaf0;border-radius:8px;cursor:pointer;display:flex;align-items:center;justify-content:center}#isleOv .bi i{position:absolute;right:3px;bottom:1px;font-style:normal;font-size:11px;color:#3b2614}'+
 '#isleOv .hearts{font-size:14px;letter-spacing:1px}#isleOv .hf{color:#e0506a}#isleOv .he{color:#d8c8b0}#isleOv .stars{font-size:30px;color:#e0a82a;text-align:center}#isleOv .stars span{color:#d8c8b0}#isleOv .muted{opacity:.7;margin:0}'+
 '#isleOv .dex{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:5px}#isleOv .dx{background:#fffaf0;border:1px solid #e0cfae;border-radius:8px;text-align:center;padding:4px;font-size:11px}#isleOv .dx img{width:64px;height:32px;image-rendering:pixelated;filter:brightness(0);opacity:.25}#isleOv .dx.half img{filter:none;opacity:.45}#isleOv .dx.on img{filter:none;opacity:1}#isleOv .dx small{display:block}'+
 '#isleOv .catch{left:50%;top:30%;transform:translateX(-50%);background:rgba(246,236,212,.97);border:3px solid #6b4a2b;border-radius:14px;color:#3b2614;text-shadow:none;padding:12px 24px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:18px}#isleOv .catch img{width:192px;height:96px;image-rendering:pixelated}#isleOv .catch small{font-weight:400;font-size:13px}'+
 '#isleOv.talking .tb{display:none}'+
 '#isleOv .tut{left:50%;top:14px;transform:translateX(-50%);background:rgba(163,67,43,.92);padding:6px 16px;border-radius:18px;font-size:14px;max-width:60vw;text-align:center}#isleOv .phb{display:none;position:absolute;right:16px;bottom:16px;gap:6px}#isleOv.photo .ui{display:none!important}#isleOv.photo .phb{display:flex}'+
 '#isleOv [hidden]{display:none!important}#isleOv.talking .mm,#isleOv.talking .pk{display:none}'+
 '@media (max-width:900px){#isleOv .mm{display:none}#isleOv .hint{font-size:12px}}';document.head.appendChild(st);}
function isleHud(){const d=ISLE.doc;if(!d)return;const m=document.querySelector('#isleOv .monv');if(m)m.textContent=isPun(d.pun);
 const mv=document.querySelector('#isleOv .merv');if(mv&&typeof isDD==='function'){const dd=isDD(),T=typeof isTasks==='function'?isTasks():[];mv.textContent='공덕 '+(d.merit||0).toLocaleString()+' · 오늘의 할 일 '+dd.done.length+'/'+T.length;}
 const tb=document.querySelector('#isleOv .tb');if(tb&&typeof IS_TOOL!=='undefined')tb.innerHTML=IS_TOOL.map(([n,ic],i)=>{if(i===7&&!(typeof isPathOk==='function'&&isPathOk()))return '';let bg='';if(i===6&&ISP.seed){const c=IS_CROP.find(q=>q.k===ISP.seed);bg='background-image:url('+isImg('is_icon_seeds')+');background-size:440px 44px;background-position:-'+(c.i*44)+'px 0';}else if(ic)bg='background-image:url('+isImg(ic[0])+');background-size:352px 44px;background-position:-'+(ic[1]*44)+'px 0';
  return '<button class="sl'+(ISP.tool===i?' on':'')+'" data-is="tool" data-i="'+i+'" title="'+n+'" style="'+bg+'"><b>'+(i+1)+'</b>'+(i===0?'<span>손</span>':'')+(i===6&&ISP.seed?'<i>'+(d.pk['s_'+ISP.seed]||0)+'</i>':'')+(i===7?'<i>'+IS_PATHS[ISP.path|0][1].slice(0,2)+'</i>':'')+'</button>';}).join('');}
function isleClock(){const e=document.querySelector('#isleOv .clk');if(!e)return;const t=new Date(now()+9*H),h=t.getUTCHours(),mi=t.getUTCMinutes(),W='일월화수목금토'[t.getUTCDay()];
 e.innerHTML=(t.getUTCMonth()+1)+'월 '+t.getUTCDate()+'일 ('+W+') · '+esc(isleName())+'<br><b>'+(h<12?'오전 ':'오후 ')+((h+11)%12+1)+':'+String(mi).padStart(2,'0')+'</b><small>'+['봄','여름','가을','겨울'][typeof isSeason==='function'?isSeason():0]+'</small>';}
let IS_TT=0;function isleToast(m){const e=document.querySelector('#isleOv .toast');if(!e)return;e.textContent=m;e.style.opacity=1;clearTimeout(IS_TT);IS_TT=setTimeout(()=>{e.style.opacity=0;},1800);}
async function isleEnter(){if(ISLE.open||view!=='isle')return;ISLE.open=1;ISLE.err=null;isleCss();
 const ov=document.createElement('div');ov.id='isleOv';ov.innerHTML='<canvas class="cv" tabindex="0"></canvas><div class="ui clk"></div><div class="ui mon"><span class="coin"></span><span class="monv">0푼</span><br><small class="merv"></small><div class="btns"><button class="ib" data-is="photo">사진</button><button class="ib" data-is="bag">가방</button><button class="ib" data-is="ward">옷장</button><button class="ib" data-is="lamp" hidden>불 끄기</button><button class="ib" data-is="bgm">♪ 소리</button><button class="ib" data-is="exit">나가기</button></div></div><div class="ui tb"></div><div class="ui mm"><canvas width="80" height="64"></canvas></div><div class="ui hint"></div><div class="ui talk" hidden></div><div class="ui toast" style="opacity:0"></div><div class="phb"><button class="ib" data-is="snap">사진 저장</button><button class="ib" data-is="photox">닫기</button></div><div class="ui load">섬으로 건너가는 중…<small>처음엔 그림을 불러오느라 조금 걸려요</small></div>';
 document.body.appendChild(ov);ov.addEventListener('click',isleClick);ISLE.bgmOver='title';isleBgm();
 try{await isleLoad();isleClock();isleHud();if(!ISLE.doc.name||!ISLE.doc.pl){ov.querySelector('.load').hidden=true;await isleSetup();}
  isleGuard();isleBackup();
  ov.querySelector('.load').hidden=false;await IS3.start(ov.querySelector('canvas.cv'),ISLE.doc);ov.querySelector('.load').hidden=true;
  ISLE.bgmOver=null;isleBgm();ISLE.timer=setInterval(()=>{isleClock();isleBgm();isleSave(false);if(view!=='isle')isleExit(1);},20000);
  document.addEventListener('visibilitychange',isleVis);addEventListener('beforeunload',isleVis);}
 catch(e){console.error(e);ISLE.err=(e&&e.message)||String(e);isleExit(1);if(view==='isle')render();}}
function isleVis(e){if(document.hidden||(e&&e.type==='beforeunload'))isleSave(true);}
/* 두 기기 동시 접속 막기: 들어갈 때 섬에 내 표시(sess)를 남기고, 다른 기기가 표시를 바꾸면 이쪽은 저장을 멈추고 나가요 */
function isleGuard(){const d=ISLE.doc;ISLE.lost=0;ISLE.sess=Math.random().toString(36).slice(2,10);d.sess=ISLE.sess;ISLE.dirty=1;isleSave(true);
 try{if(ISLE.unsub)ISLE.unsub();ISLE.unsub=db.doc('isle/'+acc.uid).onSnapshot(s=>{if(!s||!s.exists||(s.metadata&&s.metadata.hasPendingWrites)||!ISLE.open)return;const r=s.data();if(r&&r.sess&&r.sess!==ISLE.sess){ISLE.lost=1;
  const ov=document.getElementById('isleOv');if(ov&&!ov.querySelector('.lostm')){const m=document.createElement('div');m.className='ui modal lostm';m.innerHTML='<b style="font-size:19px">다른 기기에서 섬을 열었어요</b><p style="margin:0">섬 기록이 서로 덮어써지지 않도록 이 화면은 저장을 멈췄어요. 이 기기에서 계속하려면 나갔다가 다시 들어와 주세요.</p><button class="ib" data-is="exit">나가기</button>';ov.appendChild(m);}}});}catch(e){console.warn('isleGuard',e);}}
/* 하루 한 번 자동 백업: islebk/{uid}_{요일 0~6} (7일치를 돌려 써요 · 하루 쓰기 1번) */
async function isleBackup(){const d=ISLE.doc,day=dayKey(now());if(d.bkDay===day||!db)return;d.bkDay=day;ISLE.dirty=1;try{await db.doc('islebk/'+acc.uid+'_'+new Date(Date.parse(day)).getUTCDay()).set({uid:acc.uid,day,t:Date.now(),data:JSON.stringify(d)});}catch(e){console.warn('isleBackup',e);}}
/* 처음 들어올 때: 섬 이름(자유) + 섬/도 · 플레이어 성별 */
function isleSetup(){return new Promise(res=>{const ov=document.getElementById('isleOv'),d=ISLE.doc,m=document.createElement('div');m.className='ui modal';
 m.innerHTML='<b style="font-size:20px">섬에 처음 왔어요</b><label>섬 이름<div class="row"><input maxlength="8" placeholder="예: 아랫마을" value="'+esc(d.name||'')+'"><select><option'+(d.suf==='섬'?' selected':'')+'>섬</option><option'+(d.suf==='도'?' selected':'')+'>도</option></select></div></label><label>내 모습<div class="row"><select class="pl"><option value="f_base">여자</option><option value="m_base"'+(d.pl==='m_base'?' selected':'')+'>남자</option></select></div></label><small style="opacity:.75">섬 이름은 한글·영문·숫자 1~8자예요. 나중에 관청에서 바꿀 수 있게 할 예정이에요.</small><button class="ib" style="background:#a3432b">이대로 시작</button>';
 ov.appendChild(m);const inp=m.querySelector('input');inp.focus();
 m.querySelector('button').onclick=()=>{const n=inp.value.trim().replace(/[^가-힣a-zA-Z0-9 ]/g,'').slice(0,8);if(!n){inp.focus();return;}
  d.name=n;d.suf=m.querySelector('select').value==='도'?'도':'섬';d.pl=m.querySelector('select.pl').value==='m_base'?'m_base':'f_base';ISLE.dirty=1;isleSave(true);m.remove();isleClock();res();};});}
function isleClick(e){const mo=e.target.closest('[data-mo]'),cv=e.target.closest('[data-cv]');const d=ISLE.doc;
 if(mo&&d.mo&&ISP.talk){if(mo.dataset.mo==='stay'){d.mo=null;d.moCool=dayKey(now()+5*864e5);isleTalkSay(ISP.talk.r,'그래… 네가 그렇게 말해 주니 조금 더 있어 볼게. 고마워!');}else{d.mo.go=1;isleTalkSay(ISP.talk.r,'고마워. 내일 짐을 싸서 떠날게.');}ISLE.dirty=1;isleSave(true);return;}
 const rqb=e.target.closest('[data-rq]');if(rqb&&ISP.talk){const rq=isReq(),v=ISP.talk;if(rq&&!rq.done&&(d.pk[rq.k]||0)>=rq.n){isBag(rq.k,-rq.n);rq.done=1;const n=(d.npc=d.npc||{})[v.id]||(d.npc[v.id]={f:0,lt:'',gd:''});n.f=Math.min(200,n.f+3);d.pun=(d.pun||0)+1000;d.merit=(d.merit||0)+30;ISLE.dirty=1;isleHud();v.emoN=1;v.emoT2=2.4;isleTalkSay(v.r,'정말 고마워! 이건 내 마음이야. (엽전 10냥 · 공덕 30)',n);}return;}
 if(cv&&d.cv&&d.mv&&!d.mvId){d.mvId=d.cv.id;ISLE.dirty=1;isleSave(true);isleTalkSay(isRes(d.cv.id),'정말? 좋아! 내일 그 집터로 이사 갈게!');return;}
 const b=e.target.closest('[data-is]');if(!b)return;const k=b.dataset.is;
 if(k==='exit'){view='village';isleExit();render();}
 if(k==='ward'){isleWardrobe();return;}
 if(k==='lamp'){const dd=ISLE.doc;dd.dark=!dd.dark;ISLE.dirty=1;isRoomLight();return;}
 if(k==='photo'){document.getElementById('isleOv').classList.add('photo');return;}
 if(k==='photox'){document.getElementById('isleOv').classList.remove('photo');return;}
 if(k==='snap'){if(IS3.W)IS3.W.snap=1;return;}
 if(k==='bag'){if(typeof isBagPanel==='function')isBagPanel();return;}
 if(k==='tool'){ISP.tool=+b.dataset.i;if(ISP.tool===6&&!ISP.seed)isSeedNext();isleHud();return;}
 if(k==='bgm'){if(typeof SFX!=='undefined')SFX.toggle('bgm');if(typeof SFX!=='undefined')SFX.bgmHold(1);isleBgm();isleToast(typeof SFX==='undefined'||SFX.st.bgm?'배경음을 켰어요.':'배경음을 껐어요.');}}
function isleExit(quiet){if(!ISLE.open)return;ISLE.open=0;if(ISLE.unsub){try{ISLE.unsub();}catch(e){}ISLE.unsub=null;}clearInterval(ISLE.timer);document.removeEventListener('visibilitychange',isleVis);removeEventListener('beforeunload',isleVis);
 try{IS3.stop();}catch(e){}if(ISLE.lost){ISLE.doc=null;ISLE.dirty=0;}else isleSave(true);if(IBG){IBG.a.pause();IBG=null;}if(typeof SFX!=='undefined')SFX.bgmHold(0);const ov=document.getElementById('isleOv');if(ov)ov.remove();if(!quiet&&typeof islBgm==='function')setTimeout(islBgm,0);}
/* 배경음: 새벽 04~09 · 낮 09~16 · 저녁 16~21 · 밤 21~04 (내 집 실내는 집에 들어가는 기능이 생기면 bgm_home) */
let IBG=null;
/* 고르는 순서: 가게·NPC 창(상점·옷가게·박물관·관청·캠핑장 손님) → 내 집 안 → 비·눈 → 시간대 */
function isleBgmKey(){if(ISLE.bgmOver)return ISLE.bgmOver;const W=typeof IS3!=='undefined'&&IS3.W;if(W&&W.S&&W.S===W.in)return 'home';const wx=typeof isWeather==='function'?isWeather():'';if(wx==='rain'||wx==='snow')return wx;
 const h=new Date(now()+9*H).getUTCHours();return h>=4&&h<9?'dawn':h<16&&h>=9?'day':h>=16&&h<21?'evening':'night';}
function isleBgmSet(k){ISLE.bgmOver=k||null;isleBgm();}
function isleBgm(){const on=typeof SFX==='undefined'||SFX.st.bgm;if(typeof SFX!=='undefined')SFX.bgmHold(1);const k=isleBgmKey();
 if(!on){if(IBG){IBG.a.pause();IBG=null;}return;}if(IBG&&IBG.k===k)return;
 const old=IBG,a=new Audio(IS_DIR+'bgm/bgm_'+k+'.mp3');a.loop=true;a.volume=0;a.play().catch(()=>{});IBG={k,a};
 let t=0;const fade=setInterval(()=>{t+=.1;a.volume=Math.min(.45,t*.45);if(old)old.a.volume=Math.max(0,.45*(1-t));if(t>=1){clearInterval(fade);if(old)old.a.pause();}},150);}
/* 줍기 · 말 걸기 (3D 쪽에서 불러요) */
function isleLine(r){const me=(acc.nick||acc.id||'이웃'),L=IS_LINES[r.p]||IS_LINES.다정,h=isHash(r.id+dayKey(now())+(ISLE.talkN=(ISLE.talkN||0)+1)),cp=typeof IS_CP!=='undefined'&&IS_CP[r.nm];
 let s=(h%4===0?IS_HELLO[h%IS_HELLO.length]:L[h%L.length]).replace(/\{나\}/g,me).replace(/\{섬\}/g,isleName());if(cp&&h%3===0)s=s.replace(/[.!?]?$/,', '+cp+'!');return s;}
function isleTalk(r,n){const e=document.querySelector('#isleOv .talk'),ov=document.getElementById('isleOv');if(!e)return;if(ov)ov.classList.toggle('talking',!!r);if(!r){e.hidden=true;return;}isleTalkSay(r,isleLine(r),n);}
function isleTalkSay(r,tx,n,extra){const e=document.querySelector('#isleOv .talk');if(!e)return;n=n||((ISLE.doc.npc||{})[r.id])||{f:0};
 e.innerHTML='<img src="'+isImg('is_vil_'+r.id+'_face')+'" alt=""><div><div class="nm">'+esc(r.nm)+'</div> <span class="hearts">'+(typeof isHearts==='function'?isHearts(n.f):'')+'</span><div class="tx">'+esc(tx)+'</div>'+(extra?'<div style="margin-top:6px;gap:6px;display:flex">'+extra+'</div>':'')+'</div>';e.hidden=false;const ov=document.getElementById('isleOv');if(ov)ov.classList.add('talking');}
function isleHint(t){const e=document.querySelector('#isleOv .hint');if(!e)return;if(e.textContent!==t)e.textContent=t;e.hidden=!t;}
/* ----- 커마: 의상 20벌 · 머리색 12 · 옷 색 12 (그림의 초록 머리·자홍 옷감을 게임에서 바꿔 칠해요) ----- */
const IS_OUTFIT=[['base','기본옷'],['doryeong','도령옷'],['seonbi','선비옷'],['nobi','노비옷'],['assi','아씨옷'],['pojol','포졸옷'],['jumo','주모옷'],['hunter','사냥꾼옷'],['fisher','어부옷'],['farmer','농부옷'],
 ['musa','무사옷'],['gungnyeo','궁녀옷'],['uiwon','의원옷'],['bobusang','보부상옷'],['hwawon','화원옷'],['namsadang','남사당옷'],['mudang','무당옷'],['eosa','어사옷'],['seolbim','설빔'],['winter','겨울 솜옷']];
const IS_HAIR=[['흑단','#2a2230'],['먹색','#3b3640'],['밤색','#5a3a28'],['갈색','#7a4e2e'],['적갈','#8a3a2a'],['황토','#b08a3e'],['은회색','#a8a8b0'],['백발','#e8e4dc'],['쪽빛','#2e4a7a'],['자주','#6a2e5a'],['솔잎','#3e5e3a'],['홍시','#c8562e']];
const IS_CLOTH=[['홍색','#b8323a'],['분홍','#e48aa0'],['다홍','#d85a2e'],['치자','#e0b23a'],['연두','#8fb04a'],['초록','#3e7a4a'],['옥색','#7ac0b0'],['하늘','#6a9ed8'],['쪽빛','#2e4a8a'],['보라','#6a4a9a'],['흰색','#ece6d8'],['먹색','#3a3a42']];
/* 시제품 동안은 의상 20벌을 모두 입을 수 있어요 (선녀 옷가게가 생기면 산 옷만) */
const IS_OUTFIT_FREE=false;
const isOwnOutfit=k=>IS_OUTFIT_FREE||k==='base'||((ISLE.doc&&ISLE.doc.own)||[]).includes(k);
const isLook=d=>{const p=String(d.pl||'f_base').split('_');return{g:p[0]==='m'?'m':'f',o:IS_OUTFIT.some(x=>x[0]===p[1])?p[1]:'base',hc:Math.max(0,Math.min(11,d.hc|0)),cc:Math.max(0,Math.min(11+(typeof IS_DYE!=='undefined'?IS_DYE.length:0),d.cc|0))};};
/* 초록(머리)·자홍(옷감) 픽셀만 골라 명암은 살리고 색만 바꿔요 */
function isRecolor(img,hc,cc,sx,sy,sw,sh,mo){sx=sx||0;sy=sy||0;sw=sw||img.width;sh=sh||img.height;const c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,sx,sy,sw,sh,0,0,sw,sh);
 const D=g.getImageData(0,0,sw,sh),a=D.data,n=sw*sh,kind=new Uint8Array(n),V=new Float32Array(n),hist=[new Uint32Array(256),new Uint32Array(256)];let y0=1e9,y1=-1;
 for(let i=0;i<n;i++){const j=i*4;if(a[j+3]<128)continue;const r=a[j]/255,gg=a[j+1]/255,b=a[j+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),d=mx-mn;if(mx<.1||d<1e-6)continue;
  let h=mx===r?((gg-b)/d)%6:mx===gg?(b-r)/d+2:(r-gg)/d+4;h=(h<0?h+6:h)/6;const s=d/mx;
  if(h>.2&&h<.47&&s>.3)kind[i]=1;else if(h>.77&&h<.96&&s>.28){kind[i]=2;const yy=Math.floor(i/sw);if(yy<y0)y0=yy;if(yy>y1)y1=yy;}else continue;V[i]=mx;hist[kind[i]-1][Math.round(mx*255)]++;}
 const ref=hist.map(H=>{let tot=0;for(const x of H)tot+=x;let acc=0;for(let v=0;v<256;v++){acc+=H[v];if(acc>=tot*.6)return Math.max(.2,v/255);}return .7;});
 const tg=[IS_HAIR[hc][1],(IS_CLOTH[cc]||IS_CLOTH[0])[1]].map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255));
 for(let i=0;i<n;i++){const k=kind[i];if(!k)continue;const t=k===2&&cc>=12&&typeof isDyeColor==='function'?isDyeColor(cc,(Math.floor(i/sw)-y0)/Math.max(1,y1-y0)):tg[k-1],f=V[i]/ref[k-1],hi=Math.min(1,Math.max(0,f-1))*.35,j=i*4;
  for(let q=0;q<3;q++)a[j+q]=Math.round(255*(Math.min(1,t[q]*f)*(1-hi)+hi));}
 g.putImageData(D,0,0);if(mo){const m=document.createElement('canvas');m.width=sw;m.height=sh;const mg=m.getContext('2d'),M=mg.createImageData(sw,sh);for(let q=0;q<n;q++)if(kind[q]===2){const j=q*4;M.data[j]=a[j];M.data[j+1]=a[j+1];M.data[j+2]=a[j+2];M.data[j+3]=255;}mg.putImageData(M,0,0);mo.c=m;}return c;}
const IS_IMGC={};
function isImgEl(f){return IS_IMGC[f]||(IS_IMGC[f]=new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>{delete IS_IMGC[f];rej(new Error('그림 없음 '+f));};im.src=isImg(f);}));}
/* 옷장 창 */
async function isleWardrobe(){const ov=document.getElementById('isleOv'),d=ISLE.doc;if(!ov||!d||ov.querySelector('.ward'))return;const L=isLook(d),cur=Object.assign({},L,{ceq:Object.assign({},d.ceq||{})});
 const m=document.createElement('div');m.className='ui modal ward';ov.appendChild(m);ISLE.ward=1;
 const sw=(arr,k)=>arr.map(([n,c],i)=>'<button class="sw'+(cur[k]===i?' on':'')+'" data-w="'+k+'" data-i="'+i+'" title="'+n+'" style="background:'+c+'"></button>').join('');
 const draw=async()=>{m.innerHTML='<b style="font-size:20px">옷장</b><div class="wb"><div class="wl"><canvas class="pv" width="96" height="128"></canvas><div class="row"><button class="ib'+(cur.g==='f'?' on':'')+'" data-w="g" data-i="f">여자</button><button class="ib'+(cur.g==='m'?' on':'')+'" data-w="g" data-i="m">남자</button></div></div>'+
  '<div class="wr"><small>머리색 · '+IS_HAIR[cur.hc][0]+'</small><div class="sws">'+sw(IS_HAIR,'hc')+'</div><small>옷 색 · '+(IS_CLOTH[cur.cc]||[isDye(cur.cc).n])[0]+'</small><div class="sws">'+sw(IS_CLOTH,'cc')+'</div>'+isDyeWardH(cur)+'<small>의상 · '+IS_OUTFIT.find(x=>x[0]===cur.o)[1]+'</small><div class="ows">'+
  IS_OUTFIT.map(([k,n])=>'<button class="ow'+(cur.o===k?' on':'')+(isOwnOutfit(k)?'':' lock')+'" data-w="o" data-i="'+k+'" title="'+n+'"><canvas width="48" height="64" data-ot="'+k+'"></canvas><span>'+n+'</span></button>').join('')+'</div>'+isCosWardH(cur.ceq)+'</div></div>'+
  '<div class="row" style="justify-content:flex-end"><button class="ib" data-w="cancel">취소</button><button class="ib" data-w="ok" style="background:#a3432b">이대로 입기</button></div>';
  const pv=m.querySelector('canvas.pv');try{const im=await isImgEl('is_pl_'+cur.g+'_'+cur.o+'_walk'),g=pv.getContext('2d');g.clearRect(0,0,96,128);await isCosDraw2D(g,isRecolor(im,cur.hc,cur.cc),im,0,cur.ceq,cur.g+'_'+cur.o,0,0,1);}catch(e){console.warn(e);}m.querySelectorAll('canvas[data-ck]').forEach(isCosIcon);
  m.querySelectorAll('canvas[data-ot]').forEach(async cv=>{try{const im=await isImgEl('is_pl_'+cur.g+'_'+cv.dataset.ot+'_walk');const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(isRecolor(im,cur.hc,cur.cc,0,0,96,128),0,0,48,64);}catch(e){}});};
 m.onclick=async e=>{const b=e.target.closest('[data-w]');if(!b)return;const k=b.dataset.w,i=b.dataset.i;
  if(k==='cancel'){m.remove();ISLE.ward=0;return;}
  if(k==='ok'){if(!isDyeUse(d,cur)){isleToast('염색약이 없어요.');return;}d.pl=cur.g+'_'+cur.o;d.hc=cur.hc;d.cc=cur.cc;d.ceq=cur.ceq;ISLE.dirty=1;m.remove();ISLE.ward=0;try{await IS3.setLook(d);}catch(err){console.warn(err);}isleToast('옷을 갈아입었어요.');return;}
  if(k==='o'&&!isOwnOutfit(i)){isleToast('선녀 옷가게에서 살 수 있는 옷이에요.');return;}
  if(k==='cos'){if(i)cur.ceq[b.dataset.s]=i;else delete cur.ceq[b.dataset.s];draw();return;}
  if(k==='g')cur.g=i==='m'?'m':'f';else if(k==='o')cur.o=i;else cur[k]=+i;draw();};
 await draw();}
