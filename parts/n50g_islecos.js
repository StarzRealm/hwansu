/* ----- 치장: 손·머리·등·얼굴 -----
   - 걷기 그림 12칸(앞·뒤·옆 × 4)에서 손·머리 꼭대기·등·얼굴 자리를 찾아 그 자리에 물건 그림을 얹어요
   - 옷마다 조금씩 어긋나면 운영자 「치장 위치 맞추기」에서 방향별로 몇 픽셀씩 옮겨 cfg.isle.anc에 저장해요
   - 그림(is_cos_*.png)이 아직 없으면 코드로 그린 임시 그림을 써요 → 그림 파일만 올리면 바로 바뀌어요
   - 등불(빛 있는 손 치장)은 밤·저녁에 둘레 땅과 가까운 그림을 밝혀요 */
const IS_COSSLOT=[['h','손'],['hd','머리'],['b','등'],['fc','얼굴']];
const isCos=k=>k?IS_COS.find(c=>c.k===k):null;
const isOwnCos=k=>((ISLE.doc&&ISLE.doc.cos)||[]).includes(k);
/* 랜덤 보상: 가진 것인지 보지 않고 그냥 뽑아요 (바람개비는 4색이 5%) */
function isCosRand(grp){if(grp==='pw'&&Math.random()<.05)return'pw_four';const L=IS_COS.filter(c=>c.grp===grp&&c.k!=='pw_four');return L.length?L[Math.floor(Math.random()*L.length)].k:null;}
function isCosGive(k){const d=ISLE.doc,c=isCos(k);if(!d||!c)return null;d.cos=d.cos||[];const had=d.cos.includes(k);if(!had)d.cos.push(k);ISLE.dirty=1;
 isleToast(had?'「'+c.n+'」을(를) 받았어요. 이미 가지고 있는 치장이에요.':'치장 「'+c.n+'」을(를) 받았어요! 옷장 치장 칸에서 달 수 있어요.');return k;}
/* 칸마다 앞(+)·뒤(−) 순서: [앞모습, 뒷모습, 옆모습] */
const IS_COSZ={h:[.04,-.04,.04],hd:[.05,.05,.05],b:[-.05,.05,-.05],fc:[.05,0,.05]};
/* ---- 위치 찾기 ---- */
const IS_ANCC=new Map();
function isAnchors(im){if(IS_ANCC.has(im))return IS_ANCC.get(im);const W=im.width,fw=W/12,fh=im.height,cv=document.createElement('canvas');cv.width=W;cv.height=fh;const g=cv.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,W,fh).data,out=[];
 for(let i=0;i<12;i++){const P=(x,y)=>(y*W+i*fw+x)*4,al=(x,y)=>D[P(x,y)+3]>128,sk=(x,y)=>{const p=P(x,y),r=D[p],G=D[p+1],b=D[p+2];return D[p+3]>128&&r>190&&G>140&&G<215&&b>110&&b<190&&r-b>45&&r-G>15;};
  let y0=fh,y1=-1;for(let y=0;y<fh;y++)for(let x=0;x<fw;x++)if(al(x,y)){if(y<y0)y0=y;y1=y;}
  if(y1<0){out.push(null);continue;}const h=y1-y0,d=i>>2;
  let tx=0,tn=0;for(let x=0;x<fw;x++)if(al(x,y0)){tx+=x;tn++;}
  let bx=0,bn=0;for(let y=Math.floor(y0+.42*h);y<y0+.58*h;y++)for(let x=0;x<fw;x++)if(al(x,y)){bx+=x;bn++;}const cx=bn?bx/bn:fw/2;
  const S=[],F=[];for(let y=y0;y<y0+.8*h;y++)for(let x=0;x<fw;x++)if(sk(x,y))(y<y0+.45*h?F:S).push([x,y]);
  const avg=L=>[L.reduce((s,p)=>s+p[0],0)/L.length,L.reduce((s,p)=>s+p[1],0)/L.length];let hand;
  if(S.length>3){S.sort(d===2?(a,b)=>Math.abs(a[0]-cx)-Math.abs(b[0]-cx):(a,b)=>b[0]-a[0]);hand=avg(S.slice(0,6));}
  else{const r=Math.floor(y0+.62*h);let mx=fw/2,sx=0,n=0;for(let x=0;x<fw;x++)if(al(x,r)){mx=x;sx+=x;n++;}hand=[d===2&&n?sx/n:mx,r];}
  out.push({hd:[tn?tx/tn:cx,y0],b:[cx,y0+.5*h],h:hand,fc:F.length>8?avg(F):null,fw,fh});}
 /* 뒷모습은 손이 몸에 가려요 → 앞모습 손을 몸 가운데 기준으로 뒤집어 써요 */
 for(let i=4;i<8;i++){const f=out[i],a=out[i-4];if(f&&a)f.h=[f.b[0]-(a.h[0]-a.b[0]),a.h[1]];}
 IS_ANCC.set(im,out);return out;}
/* 운영자가 맞춘 만큼 옮기기: 모든 옷 공통(*) + 그 옷(f_base 등) */
function isCosPt(f,s,dir,ok){const p=f&&f[s];if(!p)return null;const A=isCfg().anc||{},a=(A['*']||{})[s+dir]||[0,0],b=(A[ok]||{})[s+dir]||[0,0];return[p[0]+a[0]+b[0],p[1]+a[1]+b[1]];}
/* ---- 그림 (없으면 임시 그림) ---- */
const IS_COSCV={};
function isHue(cv,deg){if(!deg)return;const g=cv.getContext('2d'),D=g.getImageData(0,0,cv.width,cv.height),a=D.data;
 for(let i=0;i<a.length;i+=4){if(a[i+3]<128)continue;const r=a[i]/255,G=a[i+1]/255,b=a[i+2]/255,mx=Math.max(r,G,b),mn=Math.min(r,G,b),l=(mx+mn)/2,dd=mx-mn;if(dd<.08)continue;
  const s=dd/(1-Math.abs(2*l-1));let hh=mx===r?((G-b)/dd)%6:mx===G?(b-r)/dd+2:(r-G)/dd+4;hh=(hh*60+360)%360;if(s<.25||!(hh>=290||hh<=20))continue;
  hh=(hh+deg)%360;const C=(1-Math.abs(2*l-1))*s,X=C*(1-Math.abs((hh/60)%2-1)),m=l-C/2,k=Math.floor(hh/60),rgb=[[C,X,0],[X,C,0],[0,C,X],[0,X,C],[X,0,C],[C,0,X]][k];a[i]=(rgb[0]+m)*255;a[i+1]=(rgb[1]+m)*255;a[i+2]=(rgb[2]+m)*255;}
 g.putImageData(D,0,0);}
function isCosPh(c){const [w,h]=IS_COSIMG[c.img]||[32,32],cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');g.fillStyle=c.col||'#ccc';g.strokeStyle='#3b2614';g.lineWidth=2;
 const E=(x,y,rx,ry)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.stroke();};
 if(c.fx==='kite'){g.beginPath();g.moveTo(w/2,2);g.lineTo(w-4,h*.45);g.lineTo(w/2,h*.85);g.lineTo(4,h*.45);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(w/2,h*.85);g.quadraticCurveTo(w*.3,h*.95,w/2,h-1);g.stroke();}
 else if(c.fx==='spin'){for(let k=0;k<4;k++){g.save();g.translate(w/2,h/2);g.rotate(k*Math.PI/2);g.beginPath();g.moveTo(0,0);g.lineTo(w*.45,-h*.08);g.lineTo(w*.3,-h*.42);g.closePath();g.fillStyle=c.k==='pw_four'?['#e55','#f5b52e','#3fb0e0','#8cc43c'][k]:c.col;g.fill();g.stroke();g.restore();}g.fillStyle='#fff';E(w/2,h/2,3,3);}
 else if(c.grp==='lt'||c.lt){g.fillRect(w/2-1,0,2,h*.25);g.fillStyle=c.col;g.beginPath();g.roundRect(w*.18,h*.25,w*.64,h*.68,6);g.fill();g.stroke();g.fillStyle='rgba(255,240,200,.9)';g.fillRect(w*.38,h*.4,w*.24,h*.38);}
 else if(c.fx==='wing'){g.globalAlpha=1;E(w*.27,h*.45,w*.24,h*.38);E(w*.73,h*.45,w*.24,h*.38);}
 else if(c.s==='b')E(w/2,h/2,w*.45,h*.45);
 else if(c.s==='fc'){E(w/2,h/2,w*.44,h*.46);g.fillStyle='#3b2614';E(w*.33,h*.42,2,2);E(w*.67,h*.42,2,2);}
 else if(c.s==='hd')E(w/2,h*.55,w*.45,h*.42);
 else{g.fillStyle='#6b4a2b';g.fillRect(w/2-1,h*.55,3,h*.45);g.fillStyle=c.col;E(w/2,h*.35,w*.42,h*.3);}
 return cv;}
function isCosCv(c){return IS_COSCV[c.k]||(IS_COSCV[c.k]=(async()=>{let cv;try{const im=await isImgEl('is_cos_'+c.img);cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;cv.getContext('2d').drawImage(im,0,0);}catch(e){cv=isCosPh(c);}isHue(cv,c.hue||0);return cv;})());}
/* ---- 섬 위에 얹기 ---- */
const COS3={m:{},S:null,t:0,tok:0,bt:0,boost:new Set(),kp:null};
function isCosDetach(){const S=COS3.S;if(S){for(const s in COS3.m){const o=COS3.m[s];[o.mesh,o.stick,o.line].forEach(m=>{if(!m)return;S.scene.remove(m);const i=S.bills.indexOf(m);if(i>=0)S.bills.splice(i,1);try{m.geometry.dispose();m.material.dispose();}catch(e){}});}
  COS3.boost.forEach(m=>m.material&&S.tint&&m.material.color.copy(S.tint));if(S.cosLight)S.cosLight.intensity=0;}
 COS3.m={};COS3.boost.clear();COS3.S=null;COS3.kp=null;}
function isCosMesh(S,cv,c,glow){const X=IS3.T,t=isCanTex(cv),w=cv.width/64,h=cv.height/64,geo=new X.PlaneGeometry(w,h);geo.translate(-w*(c.pv[0]-.5),-h*(.5-c.pv[1]),0);
 const m=new X.Mesh(geo,new X.MeshBasicMaterial({map:t,alphaTest:.5,side:X.DoubleSide,color:glow||!S.tint?0xffffff:S.tint.clone()}));S.scene.add(m);if(!glow)S.bills.push(m);return m;}
async function isCosAttach(S){const W=IS3.W;if(!W)return;S=S||W.S;if(!S)return;isCosDetach();const tok=++COS3.tok,X=IS3.T,eq=(ISLE.doc&&ISLE.doc.ceq)||{};
 if(S===W.out&&!S.cosLight){S.cosLight=new X.PointLight(0xffae5a,0,7,1.4);S.scene.add(S.cosLight);}
 const L=[];for(const [s] of IS_COSSLOT){const c=isCos(eq[s]);if(c&&c.s===s&&isOwnCos(c.k))L.push([s,c,await isCosCv(c)]);}
 if(tok!==COS3.tok)return;COS3.S=S;
 for(const [s,c,cv] of L){const o={c,mesh:isCosMesh(S,cv,c,!!c.lt),a:0};
  if(c.fx==='spin'){const st=document.createElement('canvas');st.width=3;st.height=26;const g=st.getContext('2d');g.fillStyle='#6b4a2b';g.fillRect(0,0,3,26);g.fillStyle='#3b2614';g.fillRect(0,0,1,26);o.stick=isCosMesh(S,st,{pv:[.5,1]});}
  if(c.fx==='kite'){const geo=new X.BufferGeometry().setFromPoints([new X.Vector3(),new X.Vector3()]);o.line=new X.Line(geo,new X.LineBasicMaterial({color:0x3b2614}));S.scene.add(o.line);}
  COS3.m[s]=o;}}
function isCosNight(S){const t=S&&S.tint;if(!t)return 0;return Math.max(0,Math.min(1,(.82-(t.r+t.g+t.b)/3)/.5));}
function isCosTick(dt,walking){if(typeof isDyeTick==='function')isDyeTick(dt);const W=IS3.W,PL=W&&W.PL,S=COS3.S;if(!PL||!PL.m||!S||S!==W.S)return;const X=IS3.T;COS3.t+=dt;const t=COS3.t,A=PL.anc,L=isLook(ISLE.doc),ok=L.g+'_'+L.o;
 const idx=PL.anim?8:PL.dir*4+(PL.fi|0),dir=PL.anim?2:PL.dir,f=A&&A[idx],sx=PL.m.scale.x,q=PL.m.quaternion,base=PL.m.position,face=sx;let lightAt=null,lightC=null;
 const W3=(lx,ly,lz)=>new X.Vector3(lx,ly,lz).applyQuaternion(q).add(base),rz=a=>q.clone().multiply(new X.Quaternion().setFromAxisAngle(new X.Vector3(0,0,1),a));
 for(const s in COS3.m){const o=COS3.m[s],c=o.c,p=isCosPt(f,s,dir,ok),hide=!p||(s==='h'&&PL.anim&&!c.lt)||(s==='fc'&&dir===1);
  o.mesh.visible=!hide;if(o.stick)o.stick.visible=!hide;if(o.line)o.line.visible=!hide;if(hide)continue;
  let lx=(p[0]-f.fw/2)/64*sx,ly=(f.fh-p[1])/64;const lz=IS_COSZ[s][dir];if(s==='b'&&dir===2)lx-=.1*face;
  /* 도구질 중 등불은 허리춤에 찬 듯이 */if(s==='h'&&PL.anim){lx=f?(f.b[0]-f.fw/2)/64*sx-.12*face:0;ly=f?(f.fh-f.b[1])/64-.15:.6;}
  const v=W3(lx,ly,lz),wk=walking?1:0;let sc=1;o.mesh.quaternion.copy(q);
  if(c.fx==='bob')v.y+=Math.abs(Math.sin(t*(walking?10:2)))*.03;
  if(c.fx==='sway')o.mesh.quaternion.copy(rz(Math.sin(t*(walking?7:2.4))*(walking?.2:.07)));
  if(c.fx==='wing'){sc=(dir===2?.45:1)*(1+(walking?.12:.05)*Math.sin(t*(walking?9:3)));}
  if(s==='fc'&&dir===2)sc=.6;
  if(c.fx==='spin'){o.stick.position.copy(v);o.stick.quaternion.copy(q);o.stick.scale.x=sx;o.a+=dt*(walking?12:1.2);const top=W3(lx,ly+26/64,lz+.01);o.mesh.position.copy(top);o.mesh.quaternion.copy(rz(o.a));o.mesh.scale.set(1,1,1);continue;}
  if(c.fx==='kite'){const tgt=W3(lx-(.7+.25*Math.sin(t*.6))*face*(dir===2?1:.4),ly+1.6+.15*Math.sin(t*1.3)+(walking?-.2:0),-.3);COS3.kp=COS3.kp?COS3.kp.lerp(tgt,Math.min(1,dt*2.5)):tgt.clone();
   o.mesh.position.copy(COS3.kp);o.mesh.quaternion.copy(rz(Math.sin(t*2.1)*.18));const P=o.line.geometry.attributes.position;P.setXYZ(0,v.x,v.y,v.z);P.setXYZ(1,COS3.kp.x,COS3.kp.y-.25,COS3.kp.z);P.needsUpdate=true;continue;}
  o.mesh.position.copy(v);o.mesh.scale.set(sx*sc,1,1);
  if(c.lt){lightAt=v.clone().add(new X.Vector3(0,-.15,.2));lightC=c.lt;}}
 /* 등불 빛 */
 const Lg=S.cosLight,nk=isCosNight(S);
 if(Lg){if(lightAt&&nk>0){Lg.color.set(lightC);Lg.position.copy(lightAt);Lg.intensity=nk*7*(1+.07*Math.sin(t*13)+.05*Math.sin(t*7.3));}else Lg.intensity=0;}
 COS3.bt-=dt;if(COS3.bt>0)return;COS3.bt=.1;
 const on=Lg&&Lg.intensity>0,R=4.5,keep=new Set(),src=(on?[{p:Lg.position,c:new X.Color(lightC||0xffae5a).lerp(new X.Color(1,1,1),.35),k:nk*.85,r:R}]:[]).concat(S.glowSrc||[]);
 if(src.length)for(const m of S.bills){if(!m.visible)continue;let bk=0,bc=null;for(const q of src){const dx=m.position.x-q.p.x,dz=m.position.z-q.p.z,d2=dx*dx+dz*dz;if(d2>=q.r*q.r)continue;const k=(1-Math.sqrt(d2)/q.r)*q.k;if(k>bk){bk=k;bc=q.c;}}if(bc){m.material.color.copy(S.tint).lerp(bc,bk);keep.add(m);}}
 COS3.boost.forEach(m=>{if(!keep.has(m)&&m.material)m.material.color.copy(S.tint);});COS3.boost=keep;}
/* ---- 2D로 그리기 (옷장 미리보기 · 운영자 위치 맞추기) ----
   g: 그릴 곳, sheet: 색 입힌 걷기 그림, raw: 원래 걷기 그림(위치 찾기용), idx: 칸, eq: {칸:치장}, ok: 'f_base', ox·oy: 그릴 자리, z: 배율 */
async function isCosDraw2D(g,sheet,raw,idx,eq,ok,ox,oy,z){z=z||1;const A=isAnchors(raw),f=A[idx],dir=idx>>2,fw=raw.width/12,fh=raw.height;
 const L=[];for(const [s] of IS_COSSLOT){const c=isCos(eq[s]);if(!c||c.s!==s||(s==='fc'&&dir===1))continue;const p=isCosPt(f,s,dir,ok);if(p)L.push([s,c,p,await isCosCv(c)]);}
 g.imageSmoothingEnabled=false;
 const put=([s,c,p,cv])=>{let x=p[0],y=p[1],w=cv.width,h=cv.height;if(s==='b'&&dir===2)x-=6;if(c.fx==='wing'&&dir===2)w*=.45;if(s==='fc'&&dir===2)w*=.6;
  if(c.fx==='spin'){g.fillStyle='#6b4a2b';g.fillRect(ox+(x-1)*z,oy+(y-26)*z,3*z,26*z);y-=26;}
  if(c.fx==='kite'){const kx=x-30,ky=y-90;g.strokeStyle='#3b2614';g.lineWidth=Math.max(1,z*.6);g.beginPath();g.moveTo(ox+x*z,oy+y*z);g.lineTo(ox+kx*z,oy+(ky+16)*z);g.stroke();x=kx;y=ky;}
  g.drawImage(cv,ox+(x-w*c.pv[0])*z,oy+(y-h*c.pv[1])*z,w*z,h*z);};
 L.filter(x=>IS_COSZ[x[0]][dir]<0).forEach(put);g.drawImage(sheet,idx*fw,0,fw,fh,ox,oy,fw*z,fh*z);L.filter(x=>IS_COSZ[x[0]][dir]>=0).forEach(put);}
/* 옷장 치장 칸 */
function isCosWardH(eq){const own=(ISLE.doc&&ISLE.doc.cos)||[];return '<small>치장 · 손·머리·등·얼굴에 하나씩</small>'+IS_COSSLOT.map(([s,n])=>{const L=IS_COS.filter(c=>c.s===s&&own.includes(c.k));
 return '<div class="cosr"><b>'+n+'</b><div class="ows">'+'<button class="ow'+(!eq[s]?' on':'')+'" data-w="cos" data-s="'+s+'" data-i=""><span style="height:40px;display:flex;align-items:center">없음</span></button>'+
  L.map(c=>'<button class="ow'+(eq[s]===c.k?' on':'')+'" data-w="cos" data-s="'+s+'" data-i="'+c.k+'" title="'+c.n+'"><canvas width="40" height="40" data-ck="'+c.k+'" style="width:40px;height:40px"></canvas><span>'+c.n+'</span></button>').join('')+(L.length?'':'<span class="muted" style="align-self:center">아직 없어요</span>')+'</div></div>';}).join('');}
async function isCosIcon(cv){const c=isCos(cv.dataset.ck);if(!c)return;const im=await isCosCv(c),g=cv.getContext('2d'),s=Math.min(cv.width/im.width,cv.height/im.height,2);g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);g.drawImage(im,(cv.width-im.width*s)/2,(cv.height-im.height*s)/2,im.width*s,im.height*s);}
/* 주민 선물: 그날 처음 말 걸 때 · 하트 3칸 10% · 6칸 20% · 9칸 30% · 섬 전체 하루 1번 · 상점 치장 60% / 가구 40% */
function isVilGift(v,n){const d=ISLE.doc,day=isDay(),hz=Math.floor((n.f||0)/20),p=hz>=9?.3:hz>=6?.2:hz>=3?.1:0;if(!p||d.vgDay===day||Math.random()>=p)return null;d.vgDay=day;ISLE.dirty=1;
 const CO=IS_COS.filter(c=>c.src==='옷가게');let nm;if(Math.random()<.6){const c=CO[Math.floor(Math.random()*CO.length)];isCosGive(c.k);nm=c.n;}else{const FU=IS_FUR.filter(x=>!x.sp),u=FU[Math.floor(Math.random()*FU.length)];isBag('u_'+u.k,1);nm=u.n;isleToast('가구 「'+u.n+'」을(를) 받았어요! 가방에 넣었어요.');}
 const L={한량:'이거 굴러다니길래 주워 왔어. '+nm+'… 너 가져.',재잘:'짜잔! '+nm+'! 보자마자 네 생각 났지 뭐야!',장사:'좋은 물건은 좋은 사람한테 가야지. '+nm+', 받아 둬.',다정:'요즘 고마운 게 많아서… '+nm+', 마음에 들면 좋겠다.',대쪽:'받은 만큼 갚는 게 도리지. '+nm+'이다.',풍류:'이 '+nm+', 네게 어울리는 운치가 있더구나.',도도:'흥, 나한텐 안 어울려서 주는 거야. '+nm+'.',왈가닥:'이거 봐! '+nm+'! 너 줄게, 받아!'};
 return (L[v.r.p]||L.다정)+(IS_CP[v.r.nm]?' '+IS_CP[v.r.nm]+'!':'');}
/* ---- 운영자: 치장 위치 맞추기 ---- */
const ISCA={g:'f',o:'base',s:'h',k:'',dir:0};
function isCosAdmH(){const k=ISCA.k||(IS_COS.find(c=>c.s===ISCA.s)||{}).k,A=isCfg().anc||{},ok=ISCA.g+'_'+ISCA.o,cur=(A[ok]||{})[ISCA.s+ISCA.dir]||[0,0],all=(A['*']||{})[ISCA.s+ISCA.dir]||[0,0];
 return '<h3>치장 위치 맞추기</h3><p class="muted">걷기 그림 12칸에 치장을 얹어 보여 줘요. 어긋난 방향만 골라 화살표로 옮기고 저장하세요. 「모든 옷」은 전체 공통, 「이 옷만」은 그 옷에만 더해져요.</p>'+
 '<div class="row" style="gap:8px;flex-wrap:wrap"><select id="isca_g"><option value="f"'+(ISCA.g==='f'?' selected':'')+'>여자</option><option value="m"'+(ISCA.g==='m'?' selected':'')+'>남자</option></select>'+
 '<select id="isca_o">'+IS_OUTFIT.map(([o,n])=>'<option value="'+o+'"'+(o===ISCA.o?' selected':'')+'>'+n+'</option>').join('')+'</select>'+
 '<select id="isca_k">'+IS_COSSLOT.map(([s,n])=>'<optgroup label="'+n+'">'+IS_COS.filter(c=>c.s===s).map(c=>'<option value="'+c.k+'"'+(c.k===k?' selected':'')+'>'+c.n+'</option>').join('')+'</optgroup>').join('')+'</select>'+
 '<select id="isca_dir">'+['앞모습','뒷모습','옆모습'].map((n,i)=>'<option value="'+i+'"'+(i===ISCA.dir?' selected':'')+'>'+n+'</option>').join('')+'</select><button class="btn sm ghost" data-isa="cash">보기</button></div>'+
 '<canvas id="isca_cv" width="1152" height="200" style="width:100%;max-width:1152px;image-rendering:pixelated;background:#7fa36f;border-radius:8px;margin-top:6px"></canvas>'+
 ['*','this'].map(w=>{const v=w==='*'?all:cur;return '<div class="row" style="gap:6px;align-items:center;margin-top:4px"><b style="min-width:80px">'+(w==='*'?'모든 옷':'이 옷만')+'</b><span style="min-width:70px">'+v[0]+', '+v[1]+'</span>'+[['←',-1,0],['→',1,0],['↑',0,-1],['↓',0,1]].map(([t,dx,dy])=>'<button class="btn sm ghost" data-isa="canc" data-w="'+w+'" data-dx="'+dx+'" data-dy="'+dy+'">'+t+'</button>').join('')+'<button class="btn sm ghost" data-isa="canc" data-w="'+w+'" data-dx="0" data-dy="0" data-r="1">0으로</button></div>';}).join('')+
 (isMain()?'<button class="btn sm" data-isa="casave">위치 저장</button>':'<p class="muted">저장은 메인 운영자만 할 수 있어요.</p>');}
async function isCosAdmDraw(){const cv=document.getElementById('isca_cv');if(!cv)return;const g=cv.getContext('2d'),k=ISCA.k||(IS_COS.find(c=>c.s===ISCA.s)||{}).k,c=isCos(k);g.clearRect(0,0,cv.width,cv.height);
 try{const raw=await isImgEl('is_pl_'+ISCA.g+'_'+ISCA.o+'_walk'),sheet=isRecolor(raw,0,0);for(let i=0;i<12;i++)await isCosDraw2D(g,sheet,raw,i,c?{[c.s]:c.k}:{},ISCA.g+'_'+ISCA.o,i*96,68,1);
  g.fillStyle='rgba(255,211,110,.35)';g.fillRect(ISCA.dir*384,0,384,4);}catch(e){g.fillStyle='#fff';g.fillText('그림을 불러오지 못했어요',10,20);}}
