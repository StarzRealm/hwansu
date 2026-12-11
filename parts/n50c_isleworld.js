/* ----- 섬살이 3D 무대 (Three.js) -----
   - 공간 두 개: 'out'(섬) · 'in'(내 집 실내) · 같은 렌더러·후처리를 써요
   - 빌보드는 카메라 기울기의 35%만 눕혀 세워요 · 빛을 안 받는 재질이라 시간대 빛 색으로 물들여요
   - 게임 규칙(채집·낚시·농사·가게)은 n50d_isleplay.js 의 ISP 가 맡고, 여기는 그리기·이동·입력만 해요 */
const IS3={T:null,on:0,W:null,TXC:{}};
async function isLoadThree(){if(IS3.T)return IS3.T;IS3.T=await import(IS3_URL);return IS3.T;}
function isSeason(){const q=TEST&&/[?&]isleSeason=(\d)/.exec(location.search);if(q)return +q[1];const m=new Date(now()+9*H).getUTCMonth()+1;return m>=3&&m<=5?0:m<=8&&m>=6?1:m>=9&&m<=11?2:3;}
function isHour(){const q=TEST&&/[?&]isleHour=([\d.]+)/.exec(location.search);if(q)return +q[1];const t=new Date(now()+9*H);return t.getUTCHours()+t.getUTCMinutes()/60;}
const isMonth=()=>new Date(now()+9*H).getUTCMonth()+1;
/* 날씨: 날짜로 정해요 (모든 유저 같음) · 맑음/흐림/비/눈 */
function isWeather(){const q=TEST&&/[?&]isleWx=(\w+)/.exec(location.search);if(q)return q[1];const h=isHash('wx'+dayKey(now()))%100,w=isSeason()===3;return h<20?(w?'snow':'rain'):h<40?'cloud':'clear';}
/* 달 모양 (실제 달 · 0 그믐 ~ 0.5 보름) */
function isMoon(){const syn=29.530588853,ref=Date.UTC(2000,0,6,18,14);return(((now()-ref)/864e5)%syn+syn)%syn/syn;}
const IS_LIGHT=[[0,0x9fb2e0,.7,0x6a7aa8,0x1a1a28,.6,0x1b2236],[5,0x9fb2e0,.7,0x6a7aa8,0x1a1a28,.6,0x1b2236],[6.5,0xffb48a,1.3,0xf2d2c0,0x3a3040,.65,0xc9b4a8],[9,0xffe6c0,2.2,0xfff1d0,0x50503a,.9,0xc9c3a3],
 [16,0xffe2b8,2.1,0xfff1d0,0x50503a,.88,0xc9c3a3],[18.5,0xff9a5a,1.6,0xffc49a,0x3a2a28,.62,0xc99a7a],[20.5,0x9fb2e0,.7,0x6a7aa8,0x1a1a28,.6,0x1b2236],[24,0x9fb2e0,.7,0x6a7aa8,0x1a1a28,.6,0x1b2236]];
function isLight(X,h){let a=IS_LIGHT[0],b=IS_LIGHT[1];for(let i=0;i<IS_LIGHT.length-1;i++)if(h>=IS_LIGHT[i][0]&&h<=IS_LIGHT[i+1][0]){a=IS_LIGHT[i];b=IS_LIGHT[i+1];break;}
 const t=b[0]>a[0]?(h-a[0])/(b[0]-a[0]):0,c=i=>new X.Color(a[i]).lerp(new X.Color(b[i]),t),f=i=>a[i]+(b[i]-a[i])*t;return{sun:c(1),si:f(2),sky:c(3),gnd:c(4),hi:f(5),fog:c(6)};}
/* 그림 불러오기 (한 번 부른 건 기억) */
function isTex(f){const X=IS3.T;if(IS3.TXC[f])return IS3.TXC[f];IS3.TXC[f]=new X.TextureLoader().loadAsync(isImg(f)).then(t=>{t.magFilter=t.minFilter=X.NearestFilter;t.generateMipmaps=false;t.colorSpace=X.SRGBColorSpace;IS3.TX[f]=t;return t;}).catch(()=>{console.warn('섬 그림 없음',f);return null;});return IS3.TXC[f];}
IS3.TX={};
const isNeed=files=>Promise.all(files.map(isTex));
function isCanvasFrame(X,tex,n,i){if(!tex||!tex.image)return null;const im=tex.image,w=im.width/n,c=document.createElement('canvas');c.width=w;c.height=im.height;c.getContext('2d').drawImage(im,w*i,0,w,im.height,0,0,w,im.height);const t=new X.CanvasTexture(c);t.magFilter=t.minFilter=X.NearestFilter;t.generateMipmaps=false;t.colorSpace=X.SRGBColorSpace;t.wrapS=t.wrapT=X.RepeatWrapping;return t;}
function isFrame(tex,n,i){const t=tex.clone();t.repeat.set(1/n,1);t.offset.set(i/n,0);t.needsUpdate=true;return t;}
function isCanTex(cv){const X=IS3.T,t=new X.CanvasTexture(cv);t.magFilter=t.minFilter=X.NearestFilter;t.generateMipmaps=false;t.colorSpace=X.SRGBColorSpace;return t;}
/* 빌보드: 그림 한 칸(n칸 중 f번째)을 바닥 가운데 기준으로 세워요 */
function isSpr(S,tex,x,z,o){o=o||{};if(!tex||!tex.image)return null;const X=IS3.T,n=o.n||1,w=tex.image.width/n,h=tex.image.height,s=(o.s||1)/64,y=o.y!=null?o.y:isGroundY(S.G,x,z);
 const map=n>1?isFrame(tex,n,o.f||0):tex,geo=new X.PlaneGeometry(w*s,h*s);geo.translate(0,h*s/2,0);
 const mat=new X.MeshBasicMaterial({map,alphaTest:.5,side:X.DoubleSide,color:S.tint?S.tint.clone():0xffffff,transparent:!!o.ghost,opacity:o.ghost?.55:1});const m=new X.Mesh(geo,mat);m.position.set(x,y+(o.dy||0),z);m.quaternion.copy(IS3.W.tilt);
 if(o.flip)m.scale.x=-1;if(o.shadow!==false&&!o.ghost){m.castShadow=true;m.customDepthMaterial=new X.MeshDepthMaterial({map,alphaTest:.5,depthPacking:X.RGBADepthPacking});}
 S.scene.add(m);S.bills.push(m);if(o.blob){const b=new X.Mesh(new X.CircleGeometry(w*s*.26,16),new X.MeshBasicMaterial({color:0,transparent:true,opacity:.28,depthWrite:false}));b.rotation.x=-Math.PI/2;b.scale.y=.55;b.position.set(x,y+.02,z);S.scene.add(b);m.userData.blob=b;}return m;}
function isUnspr(S,m){if(!m)return;S.scene.remove(m);if(m.userData.blob)S.scene.remove(m.userData.blob);const i=S.bills.indexOf(m);if(i>=0)S.bills.splice(i,1);try{m.geometry.dispose();m.material.dispose();}catch(e){}}
/* ----- 섬(밖) 만들기 ----- */
async function isBuildOut(doc){const X=IS3.T,W=IS3.W,day=isleDay(),G=isleGen(doc.seed,day,doc.ex|0),sea=isSeason(),winter=sea===3;IS3.G=G;
 const S={name:'out',scene:new X.Scene(),G,bills:[],camOff:new X.Vector3(0,12.5,17.5),zoom:[.7,1.4]};
 const files=['is_t_grass1','is_t_grass2','is_t_grass3','is_t_grass4','is_t_grass_snow','is_t_sand','is_t_dirt','is_t_path_stone','is_t_path_dirt','is_t_cliff_moss1','is_t_cliff_moss2','is_t_cliff_sand','is_t_river','is_t_sea','is_t_shore','is_t_waterfall','is_t_field_dry','is_t_field_wet','is_t_path_wood','is_fur_hongsal',
  'is_bridge_wood_h','is_tree_zelkova','is_tree_pine','is_tree_bamboo','is_tree_willow','is_tree_peach','is_tree_'+G.fruit,'is_tree_sapling','is_obj_rock','is_obj_weed','is_obj_branch','is_obj_shell','is_obj_glow','is_obj_hole',
  ...new Set(G.objs.filter(o=>o.t==='flower').map(o=>'is_flower_'+o.k))];
 await isNeed(files);const TX=IS3.TX;
 const lam={},LM=k=>lam[k]||(lam[k]=new X.MeshLambertMaterial({map:TX[k]||null,color:TX[k]?0xffffff:0x888888}));
 const cube=new X.BoxGeometry(1,1,1),groups={},m4=new X.Matrix4(),rr=isRng(doc.seed+7);
 const add=(top,side,x,y,z,sy)=>{const key=top+'|'+side;(groups[key]||(groups[key]={mats:[LM(side),LM(side),LM(top),LM(side),LM(side),LM(side)],list:[]})).list.push([x,y,z,sy||1]);};
 const GR=winter?['is_t_grass_snow']:['is_t_grass1','is_t_grass2','is_t_grass3','is_t_grass4'];
 for(let z=0;z<G.D;z++)for(let x=0;x<G.W;x++){const i=z*G.W+x,l=G.lv[i],t=G.ty[i];if(!l)continue;
  if(t===IST.PIER){add('is_t_path_wood','is_t_path_wood',x,.92,z,.16);continue;}
  if(t===IST.RIVER||t===IST.BRIDGE){if(l>1)add('is_t_cliff_moss2','is_t_cliff_moss2',x,.5,z);add('is_t_dirt','is_t_cliff_moss2',x,l-1+.25,z,.5);continue;}
  for(let y=0;y<l;y++){if(y<l-1){add('is_t_cliff_moss2','is_t_cliff_moss2',x,y+.5,z);continue;}
   const top=t===IST.SAND?'is_t_sand':t===IST.PLAZA?'is_t_path_stone':t===IST.PATH||t===IST.RAMP?'is_t_path_dirt':GR[Math.floor(rr()*GR.length)];
   const side=t===IST.SAND?'is_t_cliff_sand':l>1||y>0?'is_t_cliff_moss2':'is_t_cliff_moss1';add(top,side,x,y+.5,z);}}
 for(const k in groups){const g=groups[k],im=new X.InstancedMesh(cube,g.mats,g.list.length);g.list.forEach((p,i)=>{m4.makeScale(1,p[3],1);m4.setPosition(p[0],p[1],p[2]);im.setMatrixAt(i,m4);});im.receiveShadow=true;im.castShadow=true;S.scene.add(im);}
 G.ramps.forEach(rp=>{const pl=new X.Mesh(new X.PlaneGeometry(2,Math.SQRT2),LM('is_t_path_dirt'));pl.rotation.x=-Math.PI/4;pl.position.set(rp.x,1.5,rp.z);pl.receiveShadow=true;S.scene.add(pl);});
 /* 물 */
 const wtex=(k,rx,ry)=>{const t=isCanvasFrame(X,TX[k],4,0);if(t)t.repeat.set(rx,ry);return t;};
 const seaT=wtex('is_t_sea',260,260),seaM=new X.Mesh(new X.PlaneGeometry(260,260),new X.MeshLambertMaterial({map:seaT,color:seaT?0xffffff:0x2f5f8a}));seaM.rotation.x=-Math.PI/2;seaM.position.set(40,.55,32);seaM.receiveShadow=true;S.scene.add(seaM);
 const rivT=isCanvasFrame(X,TX.is_t_river,4,0),rivM=new X.MeshLambertMaterial({map:rivT,color:rivT?0xffffff:0x3f8fa8,transparent:true,opacity:.95}),plane=new X.PlaneGeometry(1,1),rivList=[];
 for(let i=0;i<G.W*G.D;i++)if(G.ty[i]===IST.RIVER||G.ty[i]===IST.BRIDGE)rivList.push(i);
 {const im=new X.InstancedMesh(plane,rivM,rivList.length),q=new X.Quaternion().setFromEuler(new X.Euler(-Math.PI/2,0,0)),s=new X.Vector3(1,1,1);rivList.forEach((i,n)=>{const x=i%G.W,z=(i-x)/G.W;m4.compose(new X.Vector3(x,G.lv[i]-.22,z),q,s);im.setMatrixAt(n,m4);});im.receiveShadow=true;S.scene.add(im);}
 const fallT=isCanvasFrame(X,TX.is_t_waterfall,4,0),fallM=new X.MeshLambertMaterial({map:fallT,color:fallT?0xffffff:0xbfe6ff});G.falls=[];
 for(const i of rivList){const x=i%G.W,z=(i-x)/G.W;if(z+1<G.D&&G.lv[i]===2&&G.lv[i+G.W]===1){const f=new X.Mesh(new X.PlaneGeometry(1,1),fallM);f.position.set(x,1.28,z+.5);S.scene.add(f);G.falls.push([x,z]);}}
 const shoreT=isCanvasFrame(X,TX.is_t_shore,4,0);
 if(shoreT){const sm=new X.MeshBasicMaterial({map:shoreT,transparent:true,alphaTest:.4,color:0xfff8ee}),L=[];
  for(let z=1;z<G.D-1;z++)for(let x=1;x<G.W-1;x++){const i=z*G.W+x;if(G.lv[i])continue;[[0,-1,0],[0,1,Math.PI],[-1,0,Math.PI/2],[1,0,-Math.PI/2]].forEach(([dx,dz,ry])=>{const j=(z+dz)*G.W+x+dx;if(G.lv[j]&&G.ty[j]===IST.SAND)L.push([x,z,ry]);});}
  const im=new X.InstancedMesh(plane,sm,L.length),s=new X.Vector3(1,1,1);L.forEach((p,n)=>{m4.compose(new X.Vector3(p[0],.57,p[1]),new X.Quaternion().setFromEuler(new X.Euler(-Math.PI/2,p[2],0,'YXZ')),s);im.setMatrixAt(n,m4);});S.scene.add(im);}
 S.anim=dt=>{if(seaT)seaT.offset.x=(seaT.offset.x+dt*.004)%1;if(rivT)rivT.offset.y=(rivT.offset.y-dt*.25)%1;if(fallT)fallT.offset.y=(fallT.offset.y+dt*.8)%1;};
 S.tint=new X.Color(1,1,1);W.out=S;
 /* 하늘 길: 부두 기둥 · 끝에 홍살문 · 바다 위 구름 */
 if(G.pier){const P=G.pier,post=new X.MeshLambertMaterial({color:0x5a3a22});for(let z=P.z0;z<=P.z1;z+=2)for(const dx of [-1.05,1.05]){const m=new X.Mesh(new X.BoxGeometry(.14,.9,.14),post);m.position.set(P.x+dx,.45,z);m.castShadow=true;S.scene.add(m);}
  const cv=document.createElement('canvas');cv.width=48;cv.height=24;const g=cv.getContext('2d');[[12,14,9],[24,10,11],[36,14,9],[24,16,10]].forEach(([x,y,r])=>{g.fillStyle='#f4f6ff';g.beginPath();g.arc(x,y,r,0,7);g.fill();});g.fillStyle='#c8d4f0';g.fillRect(4,19,40,3);
  const ct=isCanTex(cv);S.clouds=[];for(let i=0;i<9;i++){const m=isSpr(S,ct,P.x+(i%3-1)*2.2+(Math.random()-.5),P.z1+1.5+Math.floor(i/3)*1.6,{y:.75+Math.random()*.3,s:2.2+Math.random(),shadow:false});if(m){m.userData.b=Math.random()*6;S.clouds.push(m);}}
  isSpr(S,TX.is_fur_hongsal,P.x,P.z1+.1,{y:1,s:1.2});}
 const anim0=S.anim;S.anim=dt=>{anim0(dt);(S.clouds||[]).forEach(m=>{m.userData.b+=dt;m.position.y+=Math.sin(m.userData.b)*dt*.05;});};
 /* 꽃 (장식) · 다리 */
 G.bridges.forEach(b=>isSpr(S,TX.is_bridge_wood_h,b.x+.5,b.z+1.45,{y:.55,shadow:false}));
 G.objs.forEach(o=>{if(o.t==='flower')isSpr(S,TX['is_flower_'+o.k],o.x,o.z,{n:3,f:o.c,s:.8,shadow:false});});
 return S;}
/* ----- 집 안 만들기: 방 n×n · 뒷벽·옆벽 · 문은 앞 가운데 ----- */
async function isBuildIn(doc){const X=IS3.T,W=IS3.W,n=IS_HOUSE[doc.hs|0][3],wk='is_wall_'+(doc.wall||'hanji'),fk='is_floor_'+(doc.floor||'jangpan');await isNeed([wk,fk]);const TX=IS3.TX;
 const Wd=n+2,D=n+3,N=Wd*D,ty=new Uint8Array(N),lv=new Uint8Array(N),blk=new Uint8Array(N),occ=new Uint8Array(N);
 for(let z=1;z<=n;z++)for(let x=1;x<=n;x++){ty[z*Wd+x]=IST.PLAZA;lv[z*Wd+x]=1;}const door=Math.floor((n+1)/2)+(n%2?0:.5);
 for(const dx of n%2?[0]:[-.5,.5]){const i=(n+1)*Wd+Math.round(door+dx);ty[i]=IST.PLAZA;lv[i]=1;}
 const G={W:Wd,D,ty,lv,blk,occ,room:1,n,door,trees:[],objs:[],picks:[],blds:[]};
 const S={name:'in',scene:new X.Scene(),G,bills:[],camOff:new X.Vector3(0,7.5,10.5),zoom:[.8,1.3],tint:new X.Color(1,.96,.9)};
 const fT=TX[fk]?TX[fk].clone():null;if(fT){fT.wrapS=fT.wrapT=X.RepeatWrapping;fT.repeat.set(n,n);fT.needsUpdate=true;}
 const fl=new X.Mesh(new X.BoxGeometry(n,1,n),[0,0,0,0,0,0].map((_,i)=>new X.MeshLambertMaterial(i===2?{map:fT,color:fT?0xffffff:0xb89a6a}:{color:0x3a2a1a})));fl.position.set((n+1)/2,.5,(n+1)/2);fl.receiveShadow=true;S.scene.add(fl);
 const sill=new X.Mesh(new X.BoxGeometry(n%2?1:2,1,1),new X.MeshLambertMaterial({color:0x6b4a2b}));sill.position.set(door,.5,n+1);S.scene.add(sill);
 const wT=(rx)=>{const t=TX[wk]?TX[wk].clone():null;if(t){t.wrapS=t.wrapT=X.RepeatWrapping;t.repeat.set(rx,1.25);t.needsUpdate=true;}return t;};
 const wall=(w,x,z,ry)=>{const m=new X.Mesh(new X.PlaneGeometry(w,2.5),new X.MeshLambertMaterial({map:wT(w),color:TX[wk]?0xffffff:0xe8dcc0,side:X.DoubleSide}));m.position.set(x,2.25,z);m.rotation.y=ry;m.receiveShadow=true;S.scene.add(m);};
 wall(n,(n+1)/2,.5,0);wall(n,.5,(n+1)/2,Math.PI/2);wall(n,n+.5,(n+1)/2,-Math.PI/2);
 const lamp=new X.PointLight(0xffd8a0,18,14,1.6);lamp.position.set((n+1)/2,3.2,(n+1)/2+1);lamp.castShadow=true;S.scene.add(lamp);S.lamp=lamp;
 S.amb=new X.AmbientLight(0xfff0dc,1.1);S.scene.add(S.amb);S.scene.background=new X.Color(0x0b0908);S.inLight=1;W.in=S;if(typeof isGlowPool==='function'){isGlowPool(S);isRoomLight(S);}return S;}
/* ----- 시작 ----- */
IS3.start=async function(canvas,doc){const X=await isLoadThree();IS3.TX=IS3.TX||{};isDayRoll(doc);
 const cam=new X.PerspectiveCamera(30,1,.1,300),tilt=new X.Quaternion();cam.position.set(0,12.5,17.5);cam.lookAt(0,0,0);tilt.setFromEuler(new X.Euler(cam.rotation.x*.35,0,0));
 const W=IS3.W={X,cam,tilt,K:{},zoom:1,fx:[],cur:null};
 const ren=new X.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio||1,1.5));ren.shadowMap.enabled=true;ren.shadowMap.type=X.PCFSoftShadowMap;ren.toneMapping=X.ACESFilmicToneMapping;W.ren=ren;
 const out=await isBuildOut(doc);
 /* 빛 (밖) */
 const hemi=new X.HemisphereLight(0xfff1d0,0x50503a,.9),sun=new X.DirectionalLight(0xffd39a,2.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0008;Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:70});out.scene.add(hemi,sun,sun.target);
 out.scene.fog=new X.Fog(0xc9c3a3,30,62);if(typeof isGlowPool==='function')isGlowPool(out);out.scene.background=new X.Color(0xc9c3a3);
 W.setLight=()=>{const L=isLight(X,isHour()),wx=isWeather();const dim=wx==='rain'||wx==='snow'?.72:wx==='cloud'?.85:1;sun.color.copy(L.sun);sun.intensity=L.si*dim;hemi.color.copy(L.sky);hemi.groundColor.copy(L.gnd);hemi.intensity=L.hi;out.scene.fog.color.copy(L.fog);if(dim<1)out.scene.fog.color.lerp(new X.Color(0x8a8f98),.35);out.scene.background.copy(out.scene.fog.color);W.night=L.si<1;
  out.tint.setRGB(.12,.12,.14).add(L.sky.clone().multiplyScalar(L.hi*.75)).add(L.sun.clone().multiplyScalar(L.si*.2*dim));out.tint.r=Math.min(1,out.tint.r);out.tint.g=Math.min(.97,out.tint.g);out.tint.b=Math.min(.92,out.tint.b);out.bills.forEach(m=>m.material.color.copy(out.tint));};
 /* 날씨 입자 (비·눈) */
 const wx=isWeather();if(wx==='rain'||wx==='snow'){const N=wx==='rain'?900:600,g=new X.BufferGeometry(),p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=Math.random()*40-20;p[i*3+1]=Math.random()*14;p[i*3+2]=Math.random()*30-15;}g.setAttribute('position',new X.BufferAttribute(p,3));
  const pts=new X.Points(g,new X.PointsMaterial({color:wx==='rain'?0xaac4e8:0xffffff,size:wx==='rain'?.06:.12,transparent:true,opacity:.75,depthWrite:false}));out.scene.add(pts);W.wx={pts,p,N,sp:wx==='rain'?16:1.6};}
 /* 후처리: 위아래 흐림 + 색감 + 비네팅 */
 const rtO={type:X.HalfFloatType},rtA=new X.WebGLRenderTarget(4,4,rtO),rtB=new X.WebGLRenderTarget(4,4,rtO),VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const BLUR='uniform sampler2D tD;uniform vec2 dir;uniform vec2 res;uniform float band;varying vec2 vUv;vec4 blur(){float d=max(abs(vUv.y-.5)-band,0.);float a=clamp(d*3.,0.,1.);vec4 s=vec4(0.);float ws=0.;for(int i=-6;i<=6;i++){float w=exp(-float(i*i)/18.);s+=texture2D(tD,vUv+dir/res*float(i)*a*2.)*w;ws+=w;}return s/ws;}';
 const mH=new X.ShaderMaterial({uniforms:{tD:{value:null},dir:{value:new X.Vector2(1,0)},res:{value:new X.Vector2(1,1)},band:{value:.2}},vertexShader:VS,fragmentShader:BLUR+'void main(){gl_FragColor=blur();}',toneMapped:false,depthTest:false,depthWrite:false});
 const mV=new X.ShaderMaterial({uniforms:{tD:{value:null},dir:{value:new X.Vector2(0,1)},res:{value:new X.Vector2(1,1)},band:{value:.2},night:{value:0}},vertexShader:VS,
  fragmentShader:BLUR+'uniform float night;void main(){vec4 c=blur();c.rgb=mix(c.rgb,c.rgb*vec3(1.06,1.,.86),.8*(1.-night));c.rgb=mix(c.rgb,c.rgb*vec3(.8,.9,1.15),night*.6);vec2 p=vUv-.5;float v=smoothstep(.85,.25,length(p*vec2(1.1,1.)));c.rgb*=mix(.62,1.,v);gl_FragColor=c;\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',depthTest:false,depthWrite:false});
 const qs=new X.Scene(),qc=new X.OrthographicCamera(-1,1,1,-1,0,1),quad=new X.Mesh(new X.PlaneGeometry(2,2),mH);quad.frustumCulled=false;qs.add(quad);
 const size=()=>{const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;ren.setSize(w,h,false);const pr=ren.getPixelRatio();rtA.setSize(w*pr,h*pr);rtB.setSize(w*pr,h*pr);mH.uniforms.res.value.set(w*pr,h*pr);mV.uniforms.res.value.set(w*pr,h*pr);cam.aspect=w/h;cam.updateProjectionMatrix();};size();
 /* 플레이어 */
 W.cam=cam;const PL=W.PL={x:0,z:0,y:1,dir:0,fl:0,ft:0,fi:0,frames:[],tool:[],farm:[],anim:null};
 await IS3.setLook(doc);
 /* 공간 바꾸기 */
 W.go=async(where,x,z)=>{const S=where==='in'?(W.in||await isBuildIn(doc)):W.out;if(W.cur&&W.cur!==S&&typeof isSfx==='function')isSfx('sfx_door');if(W.cur&&PL.m){if(typeof isCosDetach==='function')isCosDetach();isUnspr(W.cur,PL.m);PL.m=null;}W.cur=S;W.S=S;
  PL.m=isSpr(S,PL.frames[0],x,z,{n:12,blob:true});PL.x=x;PL.z=z;PL.y=isGroundY(S.G,x,z);if(PL.m)PL.m.material.map=PL.frames[0];if(typeof isCosAttach==='function')await isCosAttach(S);
  W.zoom=1;W.tgt=new X.Vector3(x,PL.y+1,z);mH.uniforms.band.value=mV.uniforms.band.value=where==='in'?.32:.2;if(typeof ISP!=='undefined')await ISP.onSpace(S);size();if(typeof isleBgm==='function')isleBgm();};
 W.rebuildIn=async()=>{if(W.in){W.in.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();});W.in=null;}};
 /* 입력 */
 const K=W.K,kd=e=>{if(!IS3.on)return;const k=e.key;if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(k))e.preventDefault();K[k.length===1?k.toLowerCase():k]=1;
  if(!e.repeat&&typeof isStarKey==='function'&&isStarKey(k))return;if(!e.repeat&&typeof isSsKey==='function'&&isSsKey(k))return;if(!e.repeat&&typeof ISP!=='undefined')ISP.key(k,e);};
 const ku=e=>{K[e.key.length===1?e.key.toLowerCase():e.key]=0;};
 const wh=e=>{if(!IS3.on||!W.S)return;e.preventDefault();const zr=W.S.zoom;W.zoom=Math.max(zr[0],Math.min(zr[1],W.zoom*(e.deltaY>0?1.08:.93)));};
 const bl=()=>{for(const k in K)K[k]=0;};
 addEventListener('keydown',kd);addEventListener('keyup',ku);canvas.addEventListener('wheel',wh,{passive:false});addEventListener('resize',size);addEventListener('blur',bl);
 IS3.off=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',ku);canvas.removeEventListener('wheel',wh);removeEventListener('resize',size);removeEventListener('blur',bl);};
 /* 움직임 · 동작 */
 const face=(c,dx,dz)=>{if(Math.abs(dx)>Math.abs(dz)){c.dir=2;c.fl=dx>0?1:0;}else{c.dir=dz<0?1:0;c.fl=0;}};W.face=face;
 const step=(c,dx,dz,dt,sp)=>{const G=W.S.G,nx=c.x+dx*sp*dt,nz=c.z+dz*sp*dt,R=.25,E=.14;let moved=false;
  if(dx&&isWalk(G,nx+Math.sign(dx)*R,c.z,c.y)&&isWalk(G,nx+Math.sign(dx)*R,c.z-E,c.y)&&isWalk(G,nx+Math.sign(dx)*R,c.z+E,c.y)){c.x=nx;moved=true;}
  if(dz&&isWalk(G,c.x,nz+Math.sign(dz)*R,c.y)&&isWalk(G,c.x-E,nz+Math.sign(dz)*R,c.y)&&isWalk(G,c.x+E,nz+Math.sign(dz)*R,c.y)){c.z=nz;moved=true;}
  c.y=isGroundY(G,c.x,c.z);return moved;};W.step=step;
 const setMap=(c,f)=>{if(c.m&&f&&c.m.material.map!==f){c.m.material.map=f;if(c.m.customDepthMaterial)c.m.customDepthMaterial.map=f;}};
 const pose=(c,walking,dt,fps)=>{if(!c.m)return;if(walking){c.ft+=dt*fps;c.fi=[1,2,3,0][Math.floor(c.ft)%4];}else{c.ft=0;c.fi=0;}setMap(c,c.frames[c.dir*4+c.fi]);
  c.m.scale.x=c.fl?-1:1;c.m.position.set(c.x,c.y,c.z);if(c.m.userData.blob)c.m.userData.blob.position.set(c.x,c.y+.02,c.z);};W.pose=pose;W.setMap=setMap;
 /* 동작 시트: 도구(0 낚시·1 삽·2 도끼·3 곡괭이) · 농사(0 물·1 줍기·2 심기·3 뽑기) · 옆모습만이라 위·아래를 볼 땐 옆으로 돌아요 */
 W.act=(sheet,row,dur,cb,hold)=>{PL.anim={fr:PL[sheet],row,t:0,dur,cb,hold};};
 /* 앞 칸 */
 W.front=(d)=>{d=d||1;const dx=PL.dir===2?(PL.fl?1:-1):0,dz=PL.dir===0?1:PL.dir===1?-1:0;return{x:Math.round(PL.x)+dx*d,z:Math.round(PL.z)+dz*d,dx,dz};};
 const clock=new X.Clock();let lightT=0;W.setLight();mV.uniforms.night.value=W.night?1:0;
 const loop=()=>{if(!IS3.on)return;IS3.raf=requestAnimationFrame(loop);const dt=Math.min(.1,clock.getDelta()),S=W.S;if(!S)return;
  let dx=(K.ArrowRight||K.d?1:0)-(K.ArrowLeft||K.a?1:0),dz=(K.ArrowDown||K.s?1:0)-(K.ArrowUp||K.w?1:0);const run=!!K.Shift;if(ISLE.ward||ISLE.panel||PL.anim||(typeof ISP!=='undefined'&&ISP.lock()))dx=dz=0;
  let walking=false;if(dx||dz){const l=Math.hypot(dx,dz);dx/=l;dz/=l;face(PL,dx,dz);walking=step(PL,dx,dz,dt,run?5.6:3.2);}
  if(PL.anim){const A=PL.anim;A.t+=dt;const i=Math.min(3,Math.floor(A.t/A.dur*4));setMap(PL,A.fr[A.row*4+(A.hold&&A.t>=A.dur?A.hold:i)]);PL.m&&(PL.m.scale.x=PL.fl?-1:1);if(A.t>=A.dur&&!A.hold){PL.anim=null;A.cb&&A.cb();}}
  else pose(PL,walking,dt,run?12:8);
  if(typeof isCosTick==='function')isCosTick(dt,walking);
  if(typeof isStarTick==='function')isStarTick(dt);
  if(typeof isSndTick==='function')isSndTick(dt);
  if(typeof isSsTick==='function')isSsTick(dt);
  if(typeof ISP!=='undefined')ISP.tick(dt,S);
  W.fx=W.fx.filter(f=>{f.t+=dt;const i=Math.floor(f.t*16);if(i>=f.fr.length){isUnspr(f.S,f.m);return false;}setMap({m:f.m},f.fr[i]);return true;});
  if(S.anim)S.anim(dt);
  if(W.wx&&S===W.out){const P=W.wx.p;for(let i=0;i<W.wx.N;i++){P[i*3+1]-=W.wx.sp*dt;if(W.wx.sp<3)P[i*3]+=Math.sin((P[i*3+1]+i)*.7)*dt*.3;if(P[i*3+1]<0)P[i*3+1]+=14;}W.wx.pts.geometry.attributes.position.needsUpdate=true;W.wx.pts.position.set(W.tgt.x,0,W.tgt.z);}
  W.tgt.lerp(new X.Vector3(PL.x,PL.y+1,PL.z),Math.min(1,dt*6));cam.position.copy(W.tgt).addScaledVector(S.camOff,W.zoom);if(W.skyK>0){const sk=W.skyK*W.skyK*(3-2*W.skyK);cam.position.lerp(new X.Vector3(PL.x,PL.y+2.2,PL.z+1.2),sk);cam.lookAt(W.tgt.clone().lerp(new X.Vector3(PL.x,PL.y+9,PL.z-16),sk));}else cam.lookAt(W.tgt);{const bb=S===W.in?.32:.2;mH.uniforms.band.value=mV.uniforms.band.value=bb+(1-bb)*(W.skyK||0);}
  if(S===W.out){sun.position.set(W.tgt.x-12,W.tgt.y+18,W.tgt.z-14);sun.target.position.copy(W.tgt);}
  lightT-=dt;if(lightT<=0){lightT=30;W.setLight();mV.uniforms.night.value=W.night&&S===W.out?1:0;}
  ren.setRenderTarget(rtA);ren.render(S.scene,cam);quad.material=mH;mH.uniforms.tD.value=rtA.texture;ren.setRenderTarget(rtB);ren.render(qs,qc);
  quad.material=mV;mV.uniforms.tD.value=rtB.texture;ren.setRenderTarget(null);ren.render(qs,qc);
  if(W.snap){W.snap=0;canvas.toBlob(b=>{if(!b)return;const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='아랫마을섬살이_'+dayKey(now())+'.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);});}};
 IS3.on=1;IS3.disp=()=>{rtA.dispose();rtB.dispose();ren.dispose();try{ren.forceContextLoss();}catch(e){}};
 await ISP.init(doc);
 let sx=doc.px,sz=doc.pz;const G=out.G;if(sx==null||!isWalk(G,sx,sz,isGroundY(G,sx,sz)))sx=G.hut.x,sz=G.hut.z+1;
 await W.go('out',sx,sz);canvas.focus();loop();
 setTimeout(()=>{try{isTutStart();isTutBar();isNewsShow();}catch(e){console.warn(e);}},600);
 if(TEST)window.__ISLE=W;};
/* 옷 갈아입기: 걷기·도구·농사 시트를 다시 칠해요 */
IS3.setLook=async d=>{const W=IS3.W,PL=W&&W.PL;if(!PL)return;const L=isLook(d),pre='is_pl_'+L.g+'_'+L.o+'_';
 const [a,b,c]=await Promise.all(['walk','tool','farm'].map(k=>isImgEl(pre+k).catch(()=>null)));
 const neon=typeof isDye==='function'&&isDye(L.cc)&&isDye(L.cc).t==='neon',gm=new Map();
 const cut=(im,n)=>{if(!im)return[];const mo={},t=isCanTex(isRecolor(im,L.hc,L.cc,0,0,0,0,neon?mo:null)),F=[...Array(n)].map((_,i)=>isFrame(t,n,i));if(neon&&mo.c){const mt=isCanTex(mo.c);F.forEach((f,i)=>gm.set(f,isFrame(mt,n,i)));}return F;};
 PL.anc=a&&typeof isAnchors==='function'?isAnchors(a):null;PL.glowMap=neon?gm:null;PL.frames=cut(a,12);PL.tool=cut(b,16);PL.farm=cut(c,16);if(!PL.tool.length)PL.tool=[...Array(16)].map((_,i)=>PL.frames[i%12]);if(!PL.farm.length)PL.farm=PL.tool;if(PL.m){W.setMap(PL,PL.frames[0]);if(typeof isCosAttach==='function')await isCosAttach(W.S);}};
IS3.stop=function(){if(!IS3.on)return;IS3.on=0;cancelAnimationFrame(IS3.raf);try{typeof ISP!=='undefined'&&ISP.leave();}catch(e){console.warn(e);}try{IS3.off&&IS3.off();}catch(e){}try{IS3.disp&&IS3.disp();}catch(e){}IS3.W=null;IS3.G=null;IS3.TXC={};IS3.TX={};};
